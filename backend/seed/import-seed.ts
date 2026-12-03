/**
 * 种子数据导入脚本
 * 用法：node dist/seed/import-seed.js（或 npx ts-node seed/import-seed.ts）
 *
 * 将 registry 登记的全部量表灌入数据库：quiz / dimension / question / option
 *  - 幂等：已存在的测试只更新 config(about/credibility) 与 dimension 的可达范围，不动题目
 *  - 维度的 minScore/maxScore **由题目选项自动推导**（不再依赖手写值），避免 pct 归一化失真
 *
 * 关键：大五的 opinion_scale 题型在此展开为 5 个标准选项（含反向计分），
 *      归一化在推导范围之前完成，保证"生成逻辑只写一遍"。
 */

import { DataSource, In } from 'typeorm'
import { Quiz } from '../src/modules/quiz/quiz.entity'
import { Dimension } from '../src/modules/quiz/dimension.entity'
import { Question } from '../src/modules/question/question.entity'
import { Option } from '../src/modules/question/option.entity'
import { QUIZ_MODULES } from './registry'
import { QUIZ_META } from './quiz-meta'

/* eslint-disable no-console */

interface NormOption {
  content: string
  value: string | null
  scores: Record<string, number>
}
interface NormQuestion {
  content: string
  qtype: string
  dimensionCode: string | null
  properties: any
  isSensitive: boolean
  options: NormOption[]
}

/** 把集中登记的专业元信息合并进 config（about/credibility） */
function withMeta(code: string, config: any) {
  const meta = QUIZ_META[code]
  const base = config || {}
  if (!meta) return base
  return { ...base, about: meta.about, credibility: meta.credibility }
}
// __APPEND_SEED__

/** 归一化题目：把 opinion_scale 展开为标准选项，产出含最终 options 的列表（只执行一次） */
function normalizeQuestions(quizData: any): NormQuestion[] {
  const labels: string[] =
    quizData.config?.likertLabels || ['非常不同意', '比较不同意', '一般', '比较同意', '非常同意']
  return (quizData.questions || []).map((q: any): NormQuestion => {
    let options = q.options
    if (q.qtype === 'opinion_scale' && !q.options) {
      options = labels.map((label: string, i: number) => {
        // 计分：正向 1~5，反向 5~1；维度为 dimensionCode
        const score = q.reverse ? 5 - i : i + 1
        return {
          content: label,
          value: String(i + 1),
          scores: q.dimensionCode ? { [q.dimensionCode]: score } : {}
        }
      })
    }
    return {
      content: q.content,
      qtype: q.qtype,
      dimensionCode: q.dimensionCode || null,
      properties: q.properties || null,
      isSensitive: !!q.isSensitive,
      options: (options || []).map((o: any) => ({
        content: o.content,
        value: o.value || null,
        scores: o.scores || {}
      }))
    }
  })
}

/**
 * 推导每个维度的可达范围：每题取该维度的最大/最小可得分再求和。
 * 这是 pct 归一化的正确依据；手写声明值仅作兜底。
 */
function deriveDimRanges(questions: NormQuestion[], dimCodes: string[]) {
  const out: Record<string, { min: number; max: number }> = {}
  for (const code of dimCodes) {
    let min = 0
    let max = 0
    for (const q of questions) {
      if (!q.options.length) continue
      const vals = q.options.map((o) => Number(o.scores?.[code] || 0))
      max += Math.max(...vals)
      min += Math.min(...vals)
    }
    out[code] = { min, max }
  }
  return out
}

/**
 * 合成 domain 与 facet 的最终可达范围。
 * - facet（code 含 `.`）：直接由题目选项推导。
 * - domain：若拥有子 facet，则范围 = 子 facet 范围之和（保证 domain.raw === Σ facet.raw）；
 *   否则（无 facet 的普通量表）沿用按自身 code 的推导，行为不变。
 */
function deriveRangesWithFacets(
  questions: NormQuestion[],
  domainCodes: string[],
  facets: Array<{ code: string; parent: string }>
) {
  const facetCodes = facets.map((f) => f.code)
  const ranges = deriveDimRanges(questions, [...domainCodes, ...facetCodes])
  for (const dom of domainCodes) {
    const children = facets.filter((f) => f.parent === dom)
    if (!children.length) continue
    let min = 0
    let max = 0
    for (const c of children) {
      min += ranges[c.code]?.min || 0
      max += ranges[c.code]?.max || 0
    }
    ranges[dom] = { min, max }
  }
  return ranges
}
// __APPEND_SEED2__

async function importQuiz(dataSource: DataSource, quizData: any) {
  const quizRepo = dataSource.getRepository(Quiz)
  const dimRepo = dataSource.getRepository(Dimension)
  const qRepo = dataSource.getRepository(Question)
  const optRepo = dataSource.getRepository(Option)

  const declared: any[] = quizData.dimensions || []
  const facetDefs: Array<{ code: string; name: string; parent: string; desc?: string }> = quizData.facets || []
  const normQuestions = normalizeQuestions(quizData)
  const ranges = deriveRangesWithFacets(
    normQuestions,
    declared.map((d) => d.code),
    facetDefs
  )
  /** 推导值优先；若推导无效（max<=min，理论上不会出现）回退声明值 */
  const rangeOf = (d: any) => {
    const r = ranges[d.code]
    if (r && r.max > r.min) return r
    return { min: d.minScore || 0, max: d.maxScore || 100 }
  }
  /** facet 行的可达范围（无声明兜底，直接用推导） */
  const facetRangeOf = (code: string) => ranges[code] || { min: 0, max: 0 }
  /** 题库内容版本：升级则重建题目/选项/维度 */
  const version = Number(quizData.contentVersion || 1)

  /** 写入维度（domain + facet） + 题目/选项（新建与重建共用） */
  const writeContent = async (quizId: number) => {
    for (const d of declared) {
      const r = rangeOf(d)
      await dimRepo.save(
        dimRepo.create({
          quizId,
          code: d.code,
          name: d.name,
          description: d.description || null,
          minScore: r.min,
          maxScore: r.max,
          levels: d.levels || null
        })
      )
    }
    // 二级维度（facet）：与 domain 同表，code 用 `父.子` 形式
    for (const f of facetDefs) {
      const r = facetRangeOf(f.code)
      await dimRepo.save(
        dimRepo.create({
          quizId,
          code: f.code,
          name: f.name,
          description: f.desc || null,
          minScore: r.min,
          maxScore: r.max,
          levels: null
        })
      )
    }
    let qOrder = 0
    for (const q of normQuestions) {
      const question = await qRepo.save(
        qRepo.create({
          quizId,
          content: q.content,
          qtype: q.qtype,
          dimensionCode: q.dimensionCode,
          properties: q.properties,
          isSensitive: q.isSensitive,
          sortOrder: qOrder++
        })
      )
      let oOrder = 0
      for (const opt of q.options) {
        await optRepo.save(
          optRepo.create({ questionId: question.id, content: opt.content, value: opt.value, scores: opt.scores, sortOrder: oOrder++ })
        )
      }
    }
  }

  /** 清空该测试的维度/题目/选项（重建前；先删选项再删题目） */
  const clearContent = async (quizId: number) => {
    const qs = await qRepo.find({ where: { quizId } })
    if (qs.length) {
      await optRepo.delete({ questionId: In(qs.map((q) => q.id)) })
      await qRepo.delete({ quizId })
    }
    await dimRepo.delete({ quizId })
  }

  // 幂等：已存在 → 版本升级则重建题库；否则只更新元信息 + 修正维度可达范围
  const exists = await quizRepo.findOne({ where: { code: quizData.code } })
  if (exists) {
    const storedVer = Number((exists.config as any)?.contentVersion || 1)
    if (version > storedVer) {
      await clearContent(exists.id)
      await writeContent(exists.id)
      exists.title = quizData.title
      exists.subtitle = quizData.subtitle
      exists.description = quizData.description
      exists.config = { ...withMeta(quizData.code, quizData.config), contentVersion: version }
      await quizRepo.save(exists)
      console.log(`♻️  ${quizData.code} 题库已重建 v${storedVer}→v${version}：${normQuestions.length} 题`)
      return
    }
    const meta = QUIZ_META[quizData.code]
    // 展示级 config 白名单：可在不重建题库的情况下随时更新（不含计分字段）
    const DISPLAY_KEYS = ['series', 'estimatedMinutes', 'submitText'] as const
    const declaredCfg = (quizData.config as any) || {}
    const displayPatch: Record<string, any> = {}
    for (const k of DISPLAY_KEYS) if (declaredCfg[k] !== undefined) displayPatch[k] = declaredCfg[k]
    if (meta || Object.keys(displayPatch).length) {
      exists.config = {
        ...(exists.config || {}),
        ...(meta ? { about: meta.about, credibility: meta.credibility } : {}),
        ...displayPatch
      }
      await quizRepo.save(exists)
    }
    // 定价可在不重建题库时更新（付费墙依赖 priceFen）
    const declaredPrice = Number(quizData.priceFen || 0)
    if (exists.priceFen !== declaredPrice) {
      exists.priceFen = declaredPrice
      await quizRepo.save(exists)
      console.log(`💰 ${quizData.code} 定价更新：priceFen=${declaredPrice}`)
    }
    let fixed = 0
    const rangeFix = async (code: string, r: { min: number; max: number }) => {
      const row = await dimRepo.findOne({ where: { quizId: exists.id, code } })
      if (!row) return
      if (row.minScore !== r.min || row.maxScore !== r.max) {
        row.minScore = r.min
        row.maxScore = r.max
        await dimRepo.save(row)
        fixed++
      }
    }
    for (const d of declared) await rangeFix(d.code, rangeOf(d))
    for (const f of facetDefs) await rangeFix(f.code, facetRangeOf(f.code))
    console.log(`🔁 ${quizData.code} 已存在：元信息已更新${fixed ? `，修正 ${fixed} 个维度范围` : ''}`)
    return
  }

  // 1. 创建 quiz
  const quiz = await quizRepo.save(
    quizRepo.create({
      code: quizData.code,
      title: quizData.title,
      subtitle: quizData.subtitle,
      description: quizData.description,
      category: quizData.category,
      questionMode: quizData.questionMode || 1,
      isDyadic: quizData.isDyadic || false,
      isFree: quizData.isFree !== false,
      priceFen: quizData.priceFen || 0,
      config: { ...withMeta(quizData.code, quizData.config), contentVersion: version },
      status: 1,
      sort: 0,
      createdBy: 'seed'
    })
  )

  await writeContent(quiz.id)

  console.log(`🎉 ${quizData.code} 导入完成：${normQuestions.length} 题`)
}
// __APPEND_SEED3__

/** 幂等清理：把「没有任何题目」的测试下架（如历史遗留的 AI 空壳测试） */
async function retireEmptyQuizzes(dataSource: DataSource) {
  const quizRepo = dataSource.getRepository(Quiz)
  const qRepo = dataSource.getRepository(Question)
  const all = await quizRepo.find()
  for (const q of all) {
    const cnt = await qRepo.count({ where: { quizId: q.id } })
    if (cnt === 0 && q.status !== 0) {
      q.status = 0
      await quizRepo.save(q)
      console.log(`🚫 ${q.code} 无题目，已下架(status=0)`)
    }
  }
}

async function main() {
  // 连接数据库（与 app.module.ts 同一配置源；开发环境 SQLite，生产 MySQL）
  const dataSource = new DataSource({
    type: 'better-sqlite3',
    database: process.env.DB_PATH || 'data/mindtest.sqlite',
    entities: [Quiz, Dimension, Question, Option],
    // 开发环境自动建表（生产用 migration）
    synchronize: true
  })

  await dataSource.initialize()
  console.log('📦 数据库连接成功\n')

  try {
    for (const m of QUIZ_MODULES) {
      await importQuiz(dataSource, m.quiz)
    }
    await retireEmptyQuizzes(dataSource)
    console.log('\n✅ 全部题库导入完成！')
  } finally {
    await dataSource.destroy()
  }
}

main().catch((e) => {
  console.error('❌ 导入失败:', e)
  process.exit(1)
})



