/* eslint-disable no-console */
/**
 * 一次性回归验证脚本（非产物）：把「全部已上线量表」都跑一遍
 * 计分 → 类型映射 → 免费报告 装配，断言每个量表都能产出结构合法的报告、
 * 不抛错、不泄漏裸 facet 码。用于确认 big5-facet-norms / synthesis / 深度报告
 * 等改动未回归破坏存量量表。
 * 用法：DB_PATH=/tmp/e2e.sqlite npx ts-node ops/e2e-all-quizzes.ts
 */
import Database from 'better-sqlite3'
import { ScoringEngine } from '../src/modules/answer/scoring.engine'
import { mapMbti16, mapPsychAge, mapGenericType, mapBrainAge, mapClinical, mapAttachment } from '../src/modules/answer/type-mapping'
import { MODULE_BY_CODE } from '../src/modules/answer/dimension.dict'
import { buildFreeReport } from '../src/modules/answer/free-report.builder'
import { computeBig5120Norm, extractDemographics } from '../src/modules/answer/norm/big5-120.norm-apply'

const db = new Database(process.env.DB_PATH || 'data/mindtest.sqlite', { readonly: true })
const engine = new ScoringEngine()
const bareCode = /[a-z_]+\.[a-z_]+/
const txt = (blocks: any[]) => blocks.map((b) => `${b.title || ''} ${b.content || ''} ${b.summary || ''}`).join('\n')

const quizzes: any[] = db.prepare('SELECT * FROM quiz WHERE status=1 ORDER BY id').all()
let pass = 0
const problems: string[] = []

for (const qrow of quizzes) {
  const quiz: any = { ...qrow, config: JSON.parse(qrow.config || '{}') }
  const questions: any[] = db.prepare('SELECT * FROM question WHERE quizId=? ORDER BY sortOrder').all(quiz.id)
  if (!questions.length) continue
  const optRows: any[] = db
    .prepare('SELECT o.* FROM option o JOIN question q ON q.id=o.questionId WHERE q.quizId=?')
    .all(quiz.id)
  const byQ = new Map<number, any[]>()
  for (const o of optRows) {
    o.scores = JSON.parse(o.scores || '{}')
    if (!byQ.has(o.questionId)) byQ.set(o.questionId, [])
    byQ.get(o.questionId)!.push(o)
  }
  const qws = questions.map((q) => ({ question: q, options: (byQ.get(q.id) || []).sort((a, b) => a.sortOrder - b.sortOrder) }))

  // 模拟作答：每题取中间选项（无则第一个）
  const answers: Record<string, any> = {}
  for (const qw of qws) {
    if (!qw.options.length) continue
    const opt = qw.options[Math.floor(qw.options.length / 2)]
    answers[String(qw.question.id)] = { optionIds: [opt.id] }
  }
  answers['__demo'] = { sex: 'M', age: 28 } // 仅 big5_120 会用

  try {
    const result = engine.execute('sum_dimension', answers, qws)
    const dims: any[] = db.prepare('SELECT code,minScore,maxScore FROM dimension WHERE quizId=?').all(quiz.id)
    const dimMap = new Map(dims.map((d) => [d.code, d]))
    const scores: Record<string, { raw: number; pct: number }> = {}
    for (const [dim, { raw }] of Object.entries(result.dimensionScores)) {
      const cfg: any = dimMap.get(dim)
      const pct = cfg && cfg.maxScore > cfg.minScore ? Math.round(((raw - cfg.minScore) / (cfg.maxScore - cfg.minScore)) * 100) : raw
      scores[dim] = { raw, pct: Math.min(100, Math.max(0, pct)) }
    }
    let typeResult: any = result.typeResult || null
    const strat = MODULE_BY_CODE.get(quiz.code)?.mapping || 'generic'
    if (strat === 'mbti16') typeResult = mapMbti16(scores)
    else if (strat === 'psych_age') typeResult = mapPsychAge(scores)
    else if (strat === 'brain_age') typeResult = mapBrainAge(scores)
    else if (strat === 'generic') {
      const types = MODULE_BY_CODE.get(quiz.code)?.types
      if (types) typeResult = mapGenericType(scores, types)
    } else if (strat === 'clinical') typeResult = mapClinical(scores, MODULE_BY_CODE.get(quiz.code)?.levels)
    else if (strat === 'attachment') typeResult = mapAttachment(scores, MODULE_BY_CODE.get(quiz.code)?.types)
    else if (strat === 'big5_120') {
      const demo = extractDemographics(answers)
      if (demo) {
        const normed = computeBig5120Norm(scores, demo)
        for (const [c, v] of Object.entries(normed.scores)) scores[c] = v
        typeResult = { norm: normed.meta }
      } else typeResult = { norm: null }
    }

    const blocks = buildFreeReport(quiz, scores as any, typeResult) as any[]
    // 断言
    if (!Array.isArray(blocks) || blocks.length === 0) problems.push(`${quiz.code}: 报告为空`)
    if (!blocks.some((b) => b.type === 'hero')) problems.push(`${quiz.code}: 缺 hero`)
    if (bareCode.test(txt(blocks))) problems.push(`${quiz.code}: 报告泄漏裸 facet 码`)
    if (problems.every((p) => !p.startsWith(quiz.code + ':'))) {
      pass++
      console.log(`  ✅ ${quiz.code.padEnd(16)} ${strat.padEnd(10)} 块数=${blocks.length}`)
    }
  } catch (e) {
    problems.push(`${quiz.code}: 抛错 ${(e as Error).message}`)
    console.log(`  ❌ ${quiz.code} 抛错: ${(e as Error).message}`)
  }
}

console.log(`\n通过 ${pass}/${quizzes.length} 个量表`)
if (problems.length) {
  console.log('问题:')
  problems.forEach((p) => console.log('  ❌', p))
  process.exit(1)
}
console.log('🎉 全部量表报告链路正常，无回归')
db.close()
