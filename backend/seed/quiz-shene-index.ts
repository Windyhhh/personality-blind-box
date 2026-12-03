/**
 * 自包含测试模块：社牛指数（shene_index）· 指数型玩法（mapping: 'index'）
 * 单指数维度 shene，7 道情景题（0~3 分）→ 0–100% 社牛指数 → 4 档解读。越高越社牛。
 */

const QUIZ = {
  code: 'shene_index',
  title: '社牛指数测试',
  subtitle: '测测你的"社交牛逼症"有多严重？',
  description:
    '有人和陌生人搭话如喝水，有人光是打个电话就要深呼吸三次 🗣️\n' +
    '7 道题测出你的社牛指数。本测试纯属趣味，仅供娱乐。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '测我的社牛指数 🗣️', optionsRandomize: false, resultType: 'shene_index' },
  dimensions: [
    { code: 'shene', name: '社牛指数', minScore: 0, maxScore: 21, description: '社交主动性与自来熟程度' }
  ],
  questions: [
    { content: '需要向陌生人问路/求助时，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '宁愿自己查半天也不开口', value: 'A', scores: { shene: 0 } },
      { content: '硬着头皮，简短问一句', value: 'B', scores: { shene: 1 } },
      { content: '自然开口，顺便聊两句', value: 'C', scores: { shene: 2 } },
      { content: '问完能跟对方称兄道弟', value: 'D', scores: { shene: 3 } }
    ]},
    { content: '打电话这件事，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '能发消息绝不打电话', value: 'A', scores: { shene: 0 } },
      { content: '必要时才打，先打个腹稿', value: 'B', scores: { shene: 1 } },
      { content: '拿起就打，没啥负担', value: 'C', scores: { shene: 2 } },
      { content: '煲电话粥选手，越聊越来劲', value: 'D', scores: { shene: 3 } }
    ]},
    { content: '电梯里遇到不太熟的邻居/同事，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '假装看手机，全程沉默', value: 'A', scores: { shene: 0 } },
      { content: '点头微笑就好', value: 'B', scores: { shene: 1 } },
      { content: '主动寒暄两句', value: 'C', scores: { shene: 2 } },
      { content: '几层楼能唠出一段友情', value: 'D', scores: { shene: 3 } }
    ]},
    { content: '参加一个几乎没熟人的聚会，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '找借口不去，或全程贴墙', value: 'A', scores: { shene: 0 } },
      { content: '跟在熟人旁边就好', value: 'B', scores: { shene: 1 } },
      { content: '主动认识几个新朋友', value: 'C', scores: { shene: 2 } },
      { content: '散场时已经加满一手好友', value: 'D', scores: { shene: 3 } }
    ]},
    { content: '点的餐/买的东西出错了，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '算了，忍了，不想找人说', value: 'A', scores: { shene: 0 } },
      { content: '纠结一下还是去反映', value: 'B', scores: { shene: 1 } },
      { content: '直接大方地要求解决', value: 'C', scores: { shene: 2 } },
      { content: '有理有据，还能顺手要个赠品', value: 'D', scores: { shene: 3 } }
    ]},
    { content: '在陌生环境里，你多久能"自来熟"？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '基本熟不起来，慢热到冰点', value: 'A', scores: { shene: 0 } },
      { content: '需要挺长时间', value: 'B', scores: { shene: 1 } },
      { content: '一会儿就能聊开', value: 'C', scores: { shene: 2 } },
      { content: '分分钟跟所有人打成一片', value: 'D', scores: { shene: 3 } }
    ]},
    { content: '让你当众做个自我介绍，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '光是想想就手心冒汗', value: 'A', scores: { shene: 0 } },
      { content: '会紧张，但能撑下来', value: 'B', scores: { shene: 1 } },
      { content: '大方讲，还挺享受', value: 'C', scores: { shene: 2 } },
      { content: '张口就来，还能逗全场笑', value: 'D', scores: { shene: 3 } }
    ]}
  ]
}

const INDEX_BANDS = [
  { min: 0, max: 25, key: 'phobia', label: '社恐晚期', catch: '打电话都要先做半天心理建设。',
    desc: '你的社牛指数很低——主动社交对你来说是实打实的消耗，能发消息绝不打电话，能不社交就不社交。这完全没问题：内向不是缺点，独处是你的充电方式。在自己舒服的节奏里，你依然能和对的人建立深度连接。' },
  { min: 26, max: 50, key: 'reserved', label: '社交保守派', catch: '熟人局话痨，生人面前小透明。',
    desc: '你社交上偏保守——熟悉的人面前能放得开，陌生场合则谨慎观望，需要点时间热身。你不抗拒社交，只是更看重舒适与安全感。这种"选择性社牛"其实很健康：把能量留给值得的人。' },
  { min: 51, max: 75, key: 'easy', label: '社交自如', catch: '见谁都能聊两句，气氛不冷场。',
    desc: '社牛指数不低！你在社交中相当自如——主动、大方、不怯场，见谁都能自然聊上几句，是让人舒服的那种"社交润滑剂"。你能轻松打开局面，也懂得适度。继续享受这份从容，它会为你带来很多机会与善缘。' },
  { min: 76, max: 100, key: 'king', label: '社牛之王', catch: '三分钟和陌生人称兄道弟。',
    desc: '恭喜，社牛之王认证 🗣️ 你的社交电量近乎无限——搭讪、寒暄、当众发言样样如鱼得水，几分钟就能和陌生人打成一片。这份自来熟与感染力是极强的社交天赋，走到哪都吃得开。唯一提醒：也给身边慢热的人留点节奏，社交是双向的舒服才最好。' }
]

export const SHENE_INDEX_MODULE = {
  quiz: QUIZ,
  mapping: 'index' as const,
  indexName: '社牛指数',
  indexBands: INDEX_BANDS,
  psychNote:
    '"社牛/社恐"最贴近心理学中的**外向—内向**维度与**社交焦虑**：主动社交的舒适度因人而异，有人越社交越充电，有人则需要独处回血。' +
    '两者都很正常、无优劣之分；它衡量的是倾向，会随场合、状态与熟悉程度变化。'
}
