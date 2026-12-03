/* eslint-disable no-console */
/**
 * 一次性端到端验证脚本（非产物）：真实走 big5_120 的
 * 计分引擎 → 常模 → 免费两级报告 → 深度付费报告 全链路，断言关键不变量。
 * 用法：DB_PATH=/tmp/e2e.sqlite npx ts-node ops/e2e-big5-120.ts
 */
import Database from 'better-sqlite3'
import { ScoringEngine } from '../src/modules/answer/scoring.engine'
import { computeBig5120Norm, extractDemographics } from '../src/modules/answer/norm/big5-120.norm-apply'
import { buildFreeReport } from '../src/modules/answer/free-report.builder'
import { buildBig5120Deep } from '../src/modules/answer/deep-report.big5-120'

const db = new Database(process.env.DB_PATH || 'data/mindtest.sqlite', { readonly: true })
const quizRow: any = db.prepare("SELECT * FROM quiz WHERE code='big5_120'").get()
if (!quizRow) throw new Error('big5_120 未导入，请先 seed')
const quiz: any = { ...quizRow, config: JSON.parse(quizRow.config || '{}') }

const questions: any[] = db.prepare('SELECT * FROM question WHERE quizId=? ORDER BY sortOrder').all(quiz.id)
const optRows: any[] = db
  .prepare('SELECT o.* FROM option o JOIN question q ON q.id=o.questionId WHERE q.quizId=?')
  .all(quiz.id)
const optByQ = new Map<number, any[]>()
for (const o of optRows) {
  o.scores = JSON.parse(o.scores || '{}')
  if (!optByQ.has(o.questionId)) optByQ.set(o.questionId, [])
  optByQ.get(o.questionId)!.push(o)
}
const qws = questions.map((q) => ({
  question: q,
  options: (optByQ.get(q.id) || []).sort((a, b) => a.sortOrder - b.sortOrder)
}))

// 模拟作答：交替选「非常同意(idx4)」与「非常不同意(idx0)」制造区分度
const answers: Record<string, any> = {}
qws.forEach((qw, i) => {
  const opt = qw.options[i % 2 === 0 ? 4 : 0]
  if (opt) answers[String(qw.question.id)] = { optionIds: [opt.id] }
})
answers['__demo'] = { sex: 'F', age: 30 }

// 1. 计分
const engine = new ScoringEngine()
const result = engine.execute('sum_dimension', answers, qws)
// 2. min/max 归一（模拟 answer.service）
const dims: any[] = db.prepare('SELECT code,minScore,maxScore FROM dimension WHERE quizId=?').all(quiz.id)
const dimMap = new Map(dims.map((d) => [d.code, d]))
const scores: Record<string, { raw: number; pct: number }> = {}
for (const [code, { raw }] of Object.entries(result.dimensionScores)) {
  const cfg = dimMap.get(code)
  const pct = cfg && cfg.maxScore > cfg.minScore ? Math.round(((raw - cfg.minScore) / (cfg.maxScore - cfg.minScore)) * 100) : raw
  scores[code] = { raw, pct: Math.min(100, Math.max(0, pct)) }
}
// 3. 常模覆盖
const demo = extractDemographics(answers)!
const normed = computeBig5120Norm(scores, demo)
for (const [c, v] of Object.entries(normed.scores)) scores[c] = v
const typeResult = { norm: normed.meta }

// 4. 报告
const free = buildFreeReport(quiz, scores as any, typeResult) as any[]
const deep = buildBig5120Deep(quiz, { dimensionScores: scores, typeResult } as any) as any[]

// ===== 断言 =====
const bareCode = /[a-z_]+\.[a-z_]+/
const txt = (blocks: any[]) => blocks.map((b) => `${b.title || ''} ${b.content || ''} ${b.summary || ''}`).join('\n')
const fail: string[] = []
const ok: string[] = []
const check = (cond: boolean, msg: string) => (cond ? ok : fail).push(msg)

check(Object.keys(result.dimensionScores).length >= 35, 'sum 产出 ≥35 维度键（5 domain + 30 facet）')
check(scores['neuroticism'].raw === (['anxiety','anger','depression','self_consciousness','immoderation','vulnerability'].reduce((s,k)=>s+scores['neuroticism.'+k].raw,0)), 'domain.raw === Σfacet.raw（神经质）')
check(free.filter((b) => b.type === 'domain_facets').length === 5, '免费报告含 5 个 domain_facets 块')
check(free.some((b) => b.type === 'radar'), '免费报告含雷达')
check(!bareCode.test(txt(free)), '免费报告无裸 facet 码')
check(deep.filter((b) => b.type === 'text' && /^深度剖析/.test(b.title)).length === 5, '深度报告含 5 段域级深剖')
check(!bareCode.test(txt(deep)), '深度报告无裸 facet 码')
check(/百分位/.test(txt(deep)), '深度报告含人群百分位口径')
check(deep.some((b) => b.title === '优势全景 · 如何放大') && deep.some((b) => b.title === '盲区预警 · 成长边界'), '深度报告含优势/盲区')
check(quiz.priceFen === 990, `big5_120 priceFen=990（实际 ${quiz.priceFen}）`)

console.log('\n===== big5_120 端到端验证 =====')
console.log('domain 百分位:', Object.fromEntries(['openness','conscientiousness','extraversion','agreeableness','neuroticism'].map((c)=>[c, scores[c].pct])))
console.log('免费块序:', free.map((b) => b.type).join(' → '))
console.log('深度块序:', deep.map((b) => b.type).join(' → '))
console.log('\n通过', ok.length, '项：')
ok.forEach((m) => console.log('  ✅', m))
if (fail.length) {
  console.log('\n失败', fail.length, '项：')
  fail.forEach((m) => console.log('  ❌', m))
  process.exit(1)
}
console.log('\n🎉 全链路验证通过')
db.close()
