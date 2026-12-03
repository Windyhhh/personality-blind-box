/**
 * 自包含测试模块：西游记人格测试（xiyou_persona）· 画像匹配型玩法（mapping: 'profile'）
 * 7 道情景题 → 4 维（叛逆/欲望/务实/信念）→ 与师徒四人原型匹配。
 */

const QUIZ = {
  code: 'xiyou_persona',
  title: '西游记人格测试',
  subtitle: '取经路上，你更像师徒四人里的谁？',
  description:
    '一场说走就走的取经之旅，前方九九八十一难 🐒\n' +
    '7 道情景题，看看你是孙悟空、猪八戒、沙僧还是唐僧。本测试纯属趣味。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '揭晓我的取经人格 🐒', optionsRandomize: false, resultType: 'xiyou_persona' },
  dimensions: [
    { code: 'rebel', name: '叛逆', minScore: 0, maxScore: 14, description: '不服管 / 敢斗敢闯 / 我行我素' },
    { code: 'desire', name: '欲望', minScore: 0, maxScore: 12, description: '重享受 / 会变通 / 趋利避害' },
    { code: 'steady', name: '务实', minScore: 0, maxScore: 14, description: '踏实 / 稳妥 / 埋头干活' },
    { code: 'faith', name: '信念', minScore: 0, maxScore: 14, description: '有信仰 / 有始有终 / 认死理' }
  ],
  questions: [
    { content: '领导安排了一个你觉得不合理的任务，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '当场顶回去，凭什么都听他的', value: 'A', scores: { rebel: 2 } },
      { content: '先问问有没有奖励和好处', value: 'B', scores: { desire: 2 } },
      { content: '不多说，埋头把活干了', value: 'C', scores: { steady: 2 } },
      { content: '再难也接，认定的事就要做完', value: 'D', scores: { faith: 2 } }
    ]},
    { content: '取经路上，最吸引你的是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '一路降妖除魔，打打杀杀最爽', value: 'A', scores: { rebel: 2 } },
      { content: '沿途的美食、风景和舒服日子', value: 'B', scores: { desire: 2 } },
      { content: '平平安安走到终点就好', value: 'C', scores: { steady: 2 } },
      { content: '抵达灵山、修成正果的那份信念', value: 'D', scores: { faith: 2 } }
    ]},
    { content: '遇到强敌，你的第一反应？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '管他三七二十一，先干一架', value: 'A', scores: { rebel: 2 } },
      { content: '打不过就跑，保命要紧', value: 'B', scores: { desire: 1, steady: 1 } },
      { content: '稳住阵脚，见招拆招', value: 'C', scores: { steady: 2 } },
      { content: '相信正义终会胜利，坚持到底', value: 'D', scores: { faith: 2 } }
    ]},
    { content: '队友犯了错，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '直接开怼，谁错说谁', value: 'A', scores: { rebel: 2 } },
      { content: '睁只眼闭只眼，别耽误我吃饭睡觉', value: 'B', scores: { desire: 2 } },
      { content: '默默帮ta补救', value: 'C', scores: { steady: 2 } },
      { content: '苦口婆心讲道理，劝ta改', value: 'D', scores: { faith: 2 } }
    ]},
    { content: '分到一笔意外之财，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '谁抢到算谁的，我拳头硬', value: 'A', scores: { rebel: 2 } },
      { content: '赶紧多拿点，先享受再说', value: 'B', scores: { desire: 2 } },
      { content: '平均分，别惹事', value: 'C', scores: { steady: 2 } },
      { content: '捐出去，或留作正经用途', value: 'D', scores: { faith: 2 } }
    ]},
    { content: '别人说你"太轴了"，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '轴怎么了，我就这脾气', value: 'A', scores: { rebel: 2 } },
      { content: '哪有，我可太会变通了', value: 'B', scores: { desire: 1, steady: 1 } },
      { content: '一笑而过，继续干我的', value: 'C', scores: { steady: 2 } },
      { content: '认定的道理，我不会改', value: 'D', scores: { faith: 2 } }
    ]},
    { content: '你理想中的自己是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '无拘无束、天不怕地不怕', value: 'A', scores: { rebel: 2 } },
      { content: '吃饱喝足、快活自在', value: 'B', scores: { desire: 2 } },
      { content: '踏实可靠、不出岔子', value: 'C', scores: { steady: 2 } },
      { content: '有信仰、有始有终', value: 'D', scores: { faith: 2 } }
    ]}
  ]
}

const TYPES = {
  wukong: { label: '🐒 孙悟空型', desc: '你是团队里最锋利的那把金箍棒——本事大、脾气也大，最看不惯不公与规矩束缚。你敢闯敢拼，认定的事九头牛拉不回，是关键时刻能一锤定音的人。缺点是有点冲动、不服管，但少了你这样的人，队伍可就没那么能打了。' },
  bajie: { label: '🐷 猪八戒型', desc: '你活得通透又接地气——懂得享受、会变通，绝不跟自己过不去。别人眼里你可能"贪吃贪睡爱偷懒"，其实你只是拎得清什么最重要：开心。你情商在线、能屈能伸，是队伍里最有人味儿的那个。偶尔也逼自己一把，你的潜力比想象中大。' },
  shaseng: { label: '🥷 沙僧型', desc: '你是团队最稳的定盘星——踏实、可靠、任劳任怨，脏活累活默默扛。你不争不抢，却是那个"没有你还真不行"的人。你的价值常被低估，但真正共事过的人都知道你有多重要。记得偶尔也为自己发发声。' },
  tangseng: { label: '🧘 唐僧型', desc: '你是队伍的信念内核——认准的方向绝不动摇，哪怕前路九九八十一难。你善良、执着、有原则，是那种"看起来最弱、其实最强"的人，因为你的坚持能带着一群人抵达终点。偶尔别太较真，给身边人一点弹性空间。' }
}

const PROTOTYPES: Array<{ key: string; weights: Record<string, number> }> = [
  { key: 'wukong', weights: { rebel: 2.5 } },
  { key: 'bajie', weights: { desire: 2.5 } },
  { key: 'shaseng', weights: { steady: 2.5 } },
  { key: 'tangseng', weights: { faith: 2.5 } }
]

const CATCHPHRASES = {
  wukong: '看我一棒打得他现出原形！',
  bajie: '这日子，能享受一天是一天。',
  shaseng: '大师兄说得对，二师兄说得也对。',
  tangseng: '悟空，为师认定的路，不会回头。'
}

const DIMS = {
  rebel: { zh: '叛逆', copy: '越高越不服管，看不惯的当场就怼。' },
  desire: { zh: '欲望', copy: '越高越懂享受、会变通，拎得清什么让自己开心。' },
  steady: { zh: '务实', copy: '越高越踏实稳妥，脏活累活默默扛。' },
  faith: { zh: '信念', copy: '越高越认死理，认定的方向绝不回头。' }
}

export const XIYOU_MODULE = {
  quiz: QUIZ,
  mapping: 'profile' as const,
  types: TYPES,
  prototypes: PROTOTYPES,
  catchphrases: CATCHPHRASES,
  dims: DIMS,
  intro: { intro: '一觉醒来，你成了取经队伍里的一员……', quote: '“此去灵山十万八千里，你，是哪一个？”' }
}
