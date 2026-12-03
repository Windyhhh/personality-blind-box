/**
 * 只读审计：核对每个测试「维度声明的 min/max」与「题目选项实际可达范围」是否一致。
 * 不一致 → pct 归一化失真（分数系统性偏高/偏低、雷达顶格或塌缩）。
 *
 * 用法：node ops/audit-dims.mjs        （在 backend 目录下执行）
 *      DB_PATH=xxx node ops/audit-dims.mjs
 */
import Database from 'better-sqlite3'

const db = new Database(process.env.DB_PATH || 'data/mindtest.sqlite', { readonly: true })

const quizzes = db.prepare('SELECT id, code, title, status FROM quiz ORDER BY id').all()
let problems = 0

for (const qz of quizzes) {
  const dims = db.prepare('SELECT code, minScore, maxScore FROM dimension WHERE quizId = ?').all(qz.id)
  if (!dims.length) continue

  const opts = db
    .prepare(
      `SELECT o.questionId AS qid, o.scores AS scores FROM option o
       JOIN question q ON q.id = o.questionId WHERE q.quizId = ?`
    )
    .all(qz.id)

  const byQ = new Map()
  for (const o of opts) {
    let s = {}
    try {
      s = JSON.parse(o.scores || '{}')
    } catch {
      s = {}
    }
    if (!byQ.has(o.qid)) byQ.set(o.qid, [])
    byQ.get(o.qid).push(s)
  }

  const bad = []
  const dimCodes = new Set(dims.map((d) => d.code))
  /** 是否为拥有子 facet 的 domain（存在其他维度 code 以 `本码.` 开头） */
  const childrenOf = (code) => dims.filter((d) => d.code.startsWith(code + '.'))
  /** 按 code 从题目选项直接推导可达范围 */
  const reachFromOptions = (code) => {
    let mn = 0
    let mx = 0
    for (const [, list] of byQ) {
      const vals = list.map((s) => Number(s[code] || 0))
      mx += Math.max(...vals)
      mn += Math.min(...vals)
    }
    return { min: mn, max: mx }
  }

  for (const d of dims) {
    const kids = childrenOf(d.code)
    let reach
    if (kids.length) {
      // domain：可达范围 = 子 facet 可达范围之和（题目选项只携带 facet 码，不直接命中 domain 码）
      reach = { min: 0, max: 0 }
      for (const k of kids) {
        const r = reachFromOptions(k.code)
        reach.min += r.min
        reach.max += r.max
      }
    } else {
      reach = reachFromOptions(d.code)
    }
    if (reach.max !== d.maxScore || reach.min !== d.minScore) {
      problems++
      const tag = kids.length ? '(domain=Σfacet)' : ''
      bad.push(
        `  ⚠️ ${d.code.padEnd(24)} 声明 ${`${d.minScore}~${d.maxScore}`.padEnd(9)} 可达 ${reach.min}~${reach.max} ${tag}`
      )
    }
  }
  if (bad.length) {
    console.log(`\n=== ${qz.code}（${qz.title}）status=${qz.status} ===`)
    bad.forEach((l) => console.log(l))
  }
}

console.log(problems === 0 ? '\n✅ 全部维度「声明范围 = 可达范围」' : `\n共 ${problems} 个维度不一致`)
db.close()
