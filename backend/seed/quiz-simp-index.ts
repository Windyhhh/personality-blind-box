/**
 * 自包含测试模块：舔狗指数测试（simp_index）· 指数型玩法（mapping: 'index'）
 * 单指数维度 simp，7 道恋爱情景题（0~3 分）→ 0–100% 舔狗指数 → 4 档解读。越高越卑微。
 * 自嘲网络梗，顶档含善意提醒（爱人先爱己）。
 */

const QUIZ = {
  code: 'simp_index',
  title: '舔狗指数测试',
  subtitle: '谈起恋爱，你有多"舔"？',
  description:
    '有人恋爱里拎得很清，有人一喜欢就把自己放得很低 🐶\n' +
    '7 道题测出你的"舔狗指数"。本测试纯属趣味，仅供娱乐——爱人之前，先好好爱自己。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '测我的舔狗指数 🐶', optionsRandomize: false, resultType: 'simp_index' },
  dimensions: [
    { code: 'simp', name: '舔狗指数', minScore: 0, maxScore: 21, description: '在感情里的卑微与过度付出程度' }
  ],
  questions: [
    { content: '喜欢的人迟迟不回消息，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: 'TA 忙吧，我该干嘛干嘛', value: 'A', scores: { simp: 0 } },
      { content: '偶尔看一眼有没有回', value: 'B', scores: { simp: 1 } },
      { content: '反复刷手机，有点坐不住', value: 'C', scores: { simp: 2 } },
      { content: '找各种借口再发，怕打扰又忍不住', value: 'D', scores: { simp: 3 } }
    ]},
    { content: '为了对方，你愿意付出到什么程度？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '做自己，顺其自然', value: 'A', scores: { simp: 0 } },
      { content: '适当迁就，有商有量', value: 'B', scores: { simp: 1 } },
      { content: '常常委屈自己成全 TA', value: 'C', scores: { simp: 2 } },
      { content: '掏空钱包和时间，有求必应', value: 'D', scores: { simp: 3 } }
    ]},
    { content: '对方忽冷忽热，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '不玩了，拜拜就拜拜', value: 'A', scores: { simp: 0 } },
      { content: '会在意，但有自己的底线', value: 'B', scores: { simp: 1 } },
      { content: '患得患失，情绪被牵着走', value: 'C', scores: { simp: 2 } },
      { content: '越冷越想抓住，姿态更低', value: 'D', scores: { simp: 3 } }
    ]},
    { content: '发消息被"已读不回"，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '正常，TA 可能在忙', value: 'A', scores: { simp: 0 } },
      { content: '有点小失落', value: 'B', scores: { simp: 1 } },
      { content: '开始反思自己哪里说错了', value: 'C', scores: { simp: 2 } },
      { content: '连发好几条解释，生怕误会', value: 'D', scores: { simp: 3 } }
    ]},
    { content: '这段关系里，谁更主动？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '对等，谁主动都行', value: 'A', scores: { simp: 0 } },
      { content: '我略主动一点', value: 'B', scores: { simp: 1 } },
      { content: '基本都是我在追', value: 'C', scores: { simp: 2 } },
      { content: '全程我在倒贴', value: 'D', scores: { simp: 3 } }
    ]},
    { content: '对方提出要求，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '合理才答应', value: 'A', scores: { simp: 0 } },
      { content: '大多会尽量满足', value: 'B', scores: { simp: 1 } },
      { content: '几乎都答应', value: 'C', scores: { simp: 2 } },
      { content: '无条件满足，哪怕为难自己', value: 'D', scores: { simp: 3 } }
    ]},
    { content: '如果分手了，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '难过一阵，很快翻篇', value: 'A', scores: { simp: 0 } },
      { content: '需要点时间，但会走出来', value: 'B', scores: { simp: 1 } },
      { content: '久久放不下', value: 'C', scores: { simp: 2 } },
      { content: '还想复合，怎样都愿意', value: 'D', scores: { simp: 3 } }
    ]}
  ]
}

const INDEX_BANDS = [
  { min: 0, max: 25, key: 'clear', label: '恋爱清醒区', catch: '爱得起，也拎得清。',
    desc: '你在感情里相当清醒——爱得投入，但从不丢掉自己。你懂得对等的关系才长久，不会为了留住谁而卑微讨好。这份"清醒的深情"很迷人：既能好好爱人，也始终记得爱自己。继续保持这份分寸感。' },
  { min: 26, max: 50, key: 'mild', label: '偶尔上头', catch: '偶尔心软，但底线还在。',
    desc: '你偶尔会为喜欢的人上头、多付出一点，但整体还守得住底线，不至于失了自我。心动时愿意主动，是你的真诚；关键时刻拎得清，是你的清醒。保持这种平衡，别让一时的喜欢，盖过了长久的舒服。' },
  { min: 51, max: 75, key: 'senior', label: '资深舔狗预备役', catch: '在吗？在的，一直在的。',
    desc: '舔狗浓度偏高 🐶 你很容易在喜欢的人面前姿态放低：秒回、迁就、患得患失，常常把对方放在自己前面。喜欢一个人没有错，但请记得——真正适合你的人，不需要你低到尘埃里去换。试着把一部分在意，留给自己。' },
  { min: 76, max: 100, key: 'king', label: '舔狗本狗', catch: '只要你回头，我随时都在。',
    desc: '舔狗指数封顶 🐶 你在感情里付出到几乎没有自己——有求必应、患得患失、低到尘埃也要留住对方。你的深情很珍贵，但不该被这样消耗。请认真记住：你值得被同样用力地爱，而不是单方面的倒贴。先把那份好，分一些给自己——会爱自己的人，才更值得被爱。' }
]

export const SIMP_INDEX_MODULE = {
  quiz: QUIZ,
  mapping: 'index' as const,
  indexName: '舔狗指数',
  indexBands: INDEX_BANDS,
  psychNote:
    '"舔狗"是网络自嘲梗，背后其实是心理学里常谈的**关系中的自我价值感与付出—回报平衡**：健康的爱是双向流动的，' +
    '长期单方面讨好与过度付出，容易耗损自我。它测的是倾向、会随关系与状态变化——爱人之前，先好好爱自己。'
}
