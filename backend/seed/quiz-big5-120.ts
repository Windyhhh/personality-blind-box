/**
 * 题库种子：大五人格 · 完整版（IPIP-NEO-120）
 *
 * 来源：IPIP-NEO-120（John A. Johnson, 公共领域），题序与计分对齐参考实现
 *       NeuroQuestAi/five-factor-e（MIT）。
 * 结构：5 个 domain × 6 个 facet，每 facet 4 题，共 120 题；opinion_scale 5 级李克特。
 * 计分：facet 全码（如 neuroticism.anxiety）为计分维度，domain 分由子 facet 求和派生；
 *       反向题清单见 REVERSED_120，展开选项时 5-i 生效。
 * 常模：提交时结合性别/年龄查 IPIP-NEO-120 常模，产出人群百分位（见 answer.service）。
 *
 * ⚠️ 常模建立在英文样本上，中文题面为本项目翻译，跨语言等值性未经正式验证；
 *    报告须标注参照源与该限制。
 *
 * 每条题目保留英文原文（en）作为翻译校对锚点。
 */
import {
  FACET_NAMES,
  DOMAIN_CODE,
  facetCodeOf,
  domainOf,
  facetIndexOf,
  isReversed,
  TOTAL_ITEMS
} from '../src/modules/answer/norm/ipip-neo.layout'
import { DOMAIN_ORDER } from '../src/modules/answer/norm/ipip-neo.norm'

/** domain 维度的中文名与说明（与 quiz-big5 五维口径一致，neuroticism 为神经质） */
const DOMAIN_META: Record<string, { name: string; desc: string }> = {
  openness: { name: '开放性', desc: '想象、审美、情感、冒险、求知、自由' },
  conscientiousness: { name: '尽责性', desc: '胜任、条理、尽职、成就、自律、审慎' },
  extraversion: { name: '外向性', desc: '热情、乐群、果断、活跃、寻求刺激、快乐' },
  agreeableness: { name: '宜人性', desc: '信任、坦诚、利他、顺从、谦逊、共情' },
  neuroticism: { name: '神经质', desc: '焦虑、愤怒、抑郁、自我意识、放纵、脆弱（得分越低情绪越稳定）' }
}

/**
 * 120 条题目：zh 为中文题面，en 为英文原文锚点。
 * 顺序即题号 1..120，domain/facet/反向 全部由题号纯计算得出（见 ipip-neo.layout）。
 */
export const BIG5_120_ITEMS: Array<{ zh: string; en: string }> = [
  { zh: '我常常为各种事情操心。', en: 'Worry about things.' },
  { zh: '我很容易交到朋友。', en: 'Make friends easily.' },
  { zh: '我有着丰富生动的想象力。', en: 'Have a vivid imagination.' },
  { zh: '我倾向于信任别人。', en: 'Trust others.' },
  { zh: '我总能顺利完成手头的任务。', en: 'Complete tasks successfully.' },
  { zh: '我很容易发火。', en: 'Get angry easily.' },
  { zh: '我喜欢热闹的大型聚会。', en: 'Love large parties.' },
  { zh: '我认为艺术非常重要。', en: 'Believe in the importance of art.' },
  { zh: '我会为达到自己的目的而利用别人。', en: 'Use others for my own ends.' },
  { zh: '我喜欢把东西收拾整齐。', en: 'Like to tidy up.' },
  { zh: '我常常感到情绪低落。', en: 'Often feel blue.' },
  { zh: '我习惯主动挑起主导的责任。', en: 'Take charge.' },
  { zh: '我的情绪体验很强烈。', en: 'Experience my emotions intensely.' },
  { zh: '我乐于帮助别人。', en: 'Love to help others.' },
  { zh: '我会信守自己的承诺。', en: 'Keep my promises.' },
  { zh: '我觉得主动接近别人很难。', en: 'Find it difficult to approach others.' },
  { zh: '我总是忙个不停。', en: 'Am always busy.' },
  { zh: '比起一成不变，我更喜欢变化。', en: 'Prefer variety to routine.' },
  { zh: '我喜欢针锋相对地争一场。', en: 'Love a good fight.' },
  { zh: '我做事很努力。', en: 'Work hard.' },
  { zh: '我有时会毫无节制地放纵一番。', en: 'Go on binges.' },
  { zh: '我热爱刺激与兴奋。', en: 'Love excitement.' },
  { zh: '我喜欢读有挑战性的材料。', en: 'Love to read challenging material.' },
  { zh: '我觉得自己比别人更出色。', en: 'Believe that I am better than others.' },
  { zh: '我总是准备充分。', en: 'Am always prepared.' },
  { zh: '我很容易惊慌失措。', en: 'Panic easily.' },
  { zh: '我浑身散发着快乐。', en: 'Radiate joy.' },
  { zh: '我倾向于支持开明派的政治主张。', en: 'Tend to vote for liberal political candidates.' },
  { zh: '我很同情无家可归的人。', en: 'Sympathize with the homeless.' },
  { zh: '我做事常常不假思索就一头扎进去。', en: 'Jump into things without thinking.' },
  { zh: '我总担心会发生最坏的情况。', en: 'Fear for the worst.' },
  { zh: '和人在一起时我感到自在。', en: 'Feel comfortable around people.' },
  { zh: '我享受天马行空的幻想。', en: 'Enjoy wild flights of fantasy.' },
  { zh: '我相信别人多半是出于善意。', en: 'Believe that others have good intentions.' },
  { zh: '我在自己做的事情上表现出色。', en: 'Excel in what I do.' },
  { zh: '我很容易被惹烦。', en: 'Get irritated easily.' },
  { zh: '在聚会上我会和很多不同的人聊天。', en: 'Talk to a lot of different people at parties.' },
  { zh: '我能在别人忽略的地方发现美。', en: 'See beauty in things that others might not notice.' },
  { zh: '为了占先，我会不择手段。', en: 'Cheat to get ahead.' },
  { zh: '我常忘了把东西放回原位。', en: 'Often forget to put things back in their proper place.' },
  { zh: '我不太喜欢自己。', en: 'Dislike myself.' },
  { zh: '我会尝试去带领别人。', en: 'Try to lead others.' },
  { zh: '我能感受到别人的情绪。', en: "Feel others' emotions." },
  { zh: '我很在意别人的处境。', en: 'Am concerned about others.' },
  { zh: '我说的都是实话。', en: 'Tell the truth.' },
  { zh: '我害怕引起别人对我的注意。', en: 'Am afraid to draw attention to myself.' },
  { zh: '我总是马不停蹄。', en: 'Am always on the go.' },
  { zh: '我更愿意守着自己熟悉的东西。', en: 'Prefer to stick with things that I know.' },
  { zh: '我会冲别人大吼。', en: 'Yell at people.' },
  { zh: '我做的往往比别人期望的更多。', en: "Do more than what's expected of me." },
  { zh: '我很少过度放纵自己。', en: 'Rarely overindulge.' },
  { zh: '我会主动寻求冒险。', en: 'Seek adventure.' },
  { zh: '我会回避哲学性的讨论。', en: 'Avoid philosophical discussions.' },
  { zh: '我对自己评价很高。', en: 'Think highly of myself.' },
  { zh: '我会把计划落实到底。', en: 'Carry out my plans.' },
  { zh: '事情一多我就招架不住。', en: 'Become overwhelmed by events.' },
  { zh: '我玩得很尽兴。', en: 'Have a lot of fun.' },
  { zh: '我认为世上没有绝对的对与错。', en: 'Believe that there is no absolute right or wrong.' },
  { zh: '我同情那些处境比我差的人。', en: 'Feel sympathy for those who are worse off than myself.' },
  { zh: '我做决定常常很草率。', en: 'Make rash decisions.' },
  { zh: '我害怕很多东西。', en: 'Am afraid of many things.' },
  { zh: '我会回避和别人的接触。', en: 'Avoid contacts with others.' },
  { zh: '我喜欢做白日梦。', en: 'Love to daydream.' },
  { zh: '别人说的话我大多会信。', en: 'Trust what people say.' },
  { zh: '我处理任务时得心应手。', en: 'Handle tasks smoothly.' },
  { zh: '我会控制不住脾气。', en: 'Lose my temper.' },
  { zh: '我更喜欢独处。', en: 'Prefer to be alone.' },
  { zh: '我不喜欢诗歌。', en: 'Do not like poetry.' },
  { zh: '我会占别人的便宜。', en: 'Take advantage of others.' },
  { zh: '我的房间常常乱糟糟的。', en: 'Leave a mess in my room.' },
  { zh: '我常常心情沮丧。', en: 'Am often down in the dumps.' },
  { zh: '我会把事情掌控在自己手里。', en: 'Take control of things.' },
  { zh: '我很少留意自己的情绪反应。', en: 'Rarely notice my emotional reactions.' },
  { zh: '我对别人的感受漠不关心。', en: 'Am indifferent to the feelings of others.' },
  { zh: '我会打破规则。', en: 'Break rules.' },
  { zh: '只有和朋友在一起我才自在。', en: 'Only feel comfortable with friends.' },
  { zh: '我的业余时间安排得很满。', en: 'Do a lot in my spare time.' },
  { zh: '我不喜欢变化。', en: 'Dislike changes.' },
  { zh: '我会出言伤人。', en: 'Insult people.' },
  { zh: '我做事往往只求勉强过关。', en: 'Do just enough work to get by.' },
  { zh: '我能轻松抵御诱惑。', en: 'Easily resist temptations.' },
  { zh: '我享受不管不顾的莽撞。', en: 'Enjoy being reckless.' },
  { zh: '抽象的概念我理解起来很吃力。', en: 'Have difficulty understanding abstract ideas.' },
  { zh: '我很看重自己。', en: 'Have a high opinion of myself.' },
  { zh: '我常常虚度光阴。', en: 'Waste my time.' },
  { zh: '我觉得自己应付不来眼前的事。', en: "Feel that I'm unable to deal with things." },
  { zh: '我热爱生活。', en: 'Love life.' },
  { zh: '我倾向于支持保守派的政治主张。', en: 'Tend to vote for conservative political candidates.' },
  { zh: '我对别人的烦恼不感兴趣。', en: "Am not interested in other people's problems." },
  { zh: '我做事常常操之过急。', en: 'Rush into things.' },
  { zh: '我很容易感到压力山大。', en: 'Get stressed out easily.' },
  { zh: '我会和别人保持距离。', en: 'Keep others at a distance.' },
  { zh: '我喜欢让自己沉浸在思绪里。', en: 'Like to get lost in thought.' },
  { zh: '我不太信任别人。', en: 'Distrust people.' },
  { zh: '我知道怎样把事情办成。', en: 'Know how to get things done.' },
  { zh: '我不太容易被惹恼。', en: 'Am not easily annoyed.' },
  { zh: '我会回避人多的地方。', en: 'Avoid crowds.' },
  { zh: '我不喜欢逛美术馆。', en: 'Do not enjoy going to art museums.' },
  { zh: '我会阻挠别人的计划。', en: "Obstruct others' plans." },
  { zh: '我常把自己的东西随手乱放。', en: 'Leave my belongings around.' },
  { zh: '我对自己感到坦然自在。', en: 'Feel comfortable with myself.' },
  { zh: '我习惯等别人先带头。', en: 'Wait for others to lead the way.' },
  { zh: '我不理解那些容易动感情的人。', en: "Don't understand people who get emotional." },
  { zh: '我不愿为别人花时间。', en: 'Take no time for others.' },
  { zh: '我会食言。', en: 'Break my promises.' },
  { zh: '尴尬的社交场合不会让我不安。', en: 'Am not bothered by difficult social situations.' },
  { zh: '我喜欢悠着点、不紧不慢。', en: 'Like to take it easy.' },
  { zh: '我偏爱按老办法行事。', en: 'Am attached to conventional ways.' },
  { zh: '我会伺机报复别人。', en: 'Get back at others.' },
  { zh: '我在工作上投入的时间和精力很少。', en: 'Put little time and effort into my work.' },
  { zh: '我能管住自己的欲望。', en: 'Am able to control my cravings.' },
  { zh: '我会疯疯癫癫、放飞自我。', en: 'Act wild and crazy.' },
  { zh: '我对理论性的讨论不感兴趣。', en: 'Am not interested in theoretical discussions.' },
  { zh: '我会夸耀自己的优点。', en: 'Boast about my virtues.' },
  { zh: '我很难着手开始一件事。', en: 'Have difficulty starting tasks.' },
  { zh: '压力之下我依然镇定。', en: 'Remain calm under pressure.' },
  { zh: '我看生活总看好的一面。', en: 'Look at the bright side of life.' },
  { zh: '我认为对犯罪应当严惩。', en: 'Believe that we should be tough on crime.' },
  { zh: '我尽量不去想那些需要帮助的人。', en: 'Try not to think about the needy.' },
  { zh: '我做事往往不经思考。', en: 'Act without thinking.' }
]

/** domain 维度声明（5 个） */
const dimensions = DOMAIN_ORDER.map((dom) => {
  const code = DOMAIN_CODE[dom]
  return { code, name: DOMAIN_META[code].name, minScore: 24, maxScore: 120, description: DOMAIN_META[code].desc }
})

/** facet 维度声明（30 个，code=父.子） */
const facets = DOMAIN_ORDER.flatMap((dom) =>
  FACET_NAMES[dom].map((f) => ({
    code: `${DOMAIN_CODE[dom]}.${f.key}`,
    name: f.zh,
    parent: DOMAIN_CODE[dom],
    desc: `${DOMAIN_META[DOMAIN_CODE[dom]].name}·${f.zh}（${f.en}）`
  }))
)

/** 由题号纯计算生成 120 道题；content 取中文题面 */
function buildQuestions() {
  return BIG5_120_ITEMS.map((item, i) => {
    const k = i + 1
    return {
      content: item.zh,
      qtype: 'opinion_scale' as const,
      dimensionCode: facetCodeOf(k),
      isSensitive: false,
      options: null,
      reverse: isReversed(k)
    }
  })
}

export const BIG5_120_QUIZ = {
  code: 'big5_120',
  contentVersion: 1,
  title: '大五人格 · 完整版',
  subtitle: 'IPIP-NEO-120：5 大维度 × 30 个细分面',
  description:
    '大五人格完整版基于 IPIP-NEO-120 公共领域量表（John A. Johnson），共 120 题，约 20~25 分钟。\n' +
    '相比快速版，它把每个维度拆成 6 个细分面（facet），并结合你的性别与年龄段给出人群百分位参照。\n' +
    '结果仅供自我探索，不构成心理诊断。',
  category: 'personality',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 990,
  config: {
    submitText: '查看我的 30 面细分画像 🧬',
    optionsRandomize: false,
    requireDemographics: true,
    series: { key: 'big5', tier: 'full', order: 2 },
    estimatedMinutes: 25,
    likertLabels: ['非常不同意', '比较不同意', '一般', '比较同意', '非常同意'],
    dimensions: DOMAIN_ORDER.map((d) => DOMAIN_CODE[d])
  },
  dimensions,
  facets,
  get questions() {
    return buildQuestions()
  }
}

// 结构自检：题量与 facet 数在构建期即断言，避免翻译遗漏导致错位
if (BIG5_120_ITEMS.length && BIG5_120_ITEMS.length !== TOTAL_ITEMS) {
  throw new Error(`big5_120 题量应为 ${TOTAL_ITEMS}，实际 ${BIG5_120_ITEMS.length}`)
}

/**
 * facet 维度中文名字典（仅 30 个 facet；domain 码与 big5 共用，
 * 不在此登记，避免覆盖 big5 已有的 domain 点评文案）。
 */
export const BIG5_120_DIMS: Record<string, { zh: string; copy: string }> = (() => {
  const out: Record<string, { zh: string; copy: string }> = {}
  for (const dom of DOMAIN_ORDER) {
    const code = DOMAIN_CODE[dom]
    FACET_NAMES[dom].forEach((f) => {
      out[`${code}.${f.key}`] = { zh: f.zh, copy: `${DOMAIN_META[code].name}·${f.zh}` }
    })
  }
  return out
})()

export { dimensions as BIG5_120_DOMAINS, facets as BIG5_120_FACETS, buildQuestions as buildBig5120Questions, domainOf, facetIndexOf }
