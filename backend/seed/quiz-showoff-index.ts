/**
 * 自包含测试模块：显眼包指数（showoff_index）· 指数型玩法（mapping: 'index'）
 * 单指数维度 showoff，7 道情景题（0~3 分）→ 0–100% 显眼包指数 → 4 档解读。越高越显眼。
 */

const QUIZ = {
  code: 'showoff_index',
  title: '显眼包指数测试',
  subtitle: '测测你在人群里有多"显眼包"？',
  description:
    '有的人走进房间悄无声息，有的人一进门全场都知道 🌟\n' +
    '7 道题测出你的显眼包指数。本测试纯属趣味，仅供娱乐。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '测我的显眼包指数 🌟', optionsRandomize: false, resultType: 'showoff_index' },
  dimensions: [
    { code: 'showoff', name: '显眼包指数', minScore: 0, maxScore: 21, description: '在人群中吸引注意力的程度' }
  ],
  questions: [
    { content: '走进一个热闹的场合，你通常？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '悄悄找个角落待着', value: 'A', scores: { showoff: 0 } },
      { content: '跟熟人打个招呼', value: 'B', scores: { showoff: 1 } },
      { content: '很快融入，聊得开', value: 'C', scores: { showoff: 2 } },
      { content: '一进门就成为全场焦点', value: 'D', scores: { showoff: 3 } }
    ]},
    { content: '合照时，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '默默站到最边上/后排', value: 'A', scores: { showoff: 0 } },
      { content: '站哪都行，配合就好', value: 'B', scores: { showoff: 1 } },
      { content: '会往 C 位附近凑一凑', value: 'C', scores: { showoff: 2 } },
      { content: '必须 C 位，还要摆个专属 pose', value: 'D', scores: { showoff: 3 } }
    ]},
    { content: '穿搭风格上，你偏向？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '低调百搭，别太扎眼', value: 'A', scores: { showoff: 0 } },
      { content: '舒服得体就行', value: 'B', scores: { showoff: 1 } },
      { content: '喜欢有点亮点、有记忆点', value: 'C', scores: { showoff: 2 } },
      { content: '大胆吸睛，就要与众不同', value: 'D', scores: { showoff: 3 } }
    ]},
    { content: '群聊里，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '常年潜水，只看不说', value: 'A', scores: { showoff: 0 } },
      { content: '偶尔冒个泡', value: 'B', scores: { showoff: 1 } },
      { content: '经常发言、爱接话', value: 'C', scores: { showoff: 2 } },
      { content: '表情包和段子的主要输出源', value: 'D', scores: { showoff: 3 } }
    ]},
    { content: '有个上台/发言的机会，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '能躲就躲，别叫我', value: 'A', scores: { showoff: 0 } },
      { content: '被点到才上', value: 'B', scores: { showoff: 1 } },
      { content: '愿意试试，享受被关注', value: 'C', scores: { showoff: 2 } },
      { content: '主动争取，舞台就是我的', value: 'D', scores: { showoff: 3 } }
    ]},
    { content: '朋友聚会冷场了，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '也跟着安静，等别人开口', value: 'A', scores: { showoff: 0 } },
      { content: '默默期待有人救场', value: 'B', scores: { showoff: 1 } },
      { content: '找个话题带一带', value: 'C', scores: { showoff: 2 } },
      { content: '立刻整活，负责把气氛顶起来', value: 'D', scores: { showoff: 3 } }
    ]},
    { content: '被大家夸"你好有意思"，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '有点不好意思，想低调', value: 'A', scores: { showoff: 0 } },
      { content: '笑一笑就过', value: 'B', scores: { showoff: 1 } },
      { content: '心里美滋滋', value: 'C', scores: { showoff: 2 } },
      { content: '那必须的，再给你们表演一个', value: 'D', scores: { showoff: 3 } }
    ]}
  ]
}

const INDEX_BANDS = [
  { min: 0, max: 25, key: 'invisible', label: '人群小透明', catch: '主打一个隐身，存在感自动隐藏。',
    desc: '你是人群里的"隐身高手"——不爱抢风头，习惯待在舒服的角落静静观察。你享受低调，热闹是别人的，安静是自己的。这份不争不抢的自在很珍贵，只是偶尔也别把自己藏得太深，你其实比想象中更值得被看见。' },
  { min: 26, max: 50, key: 'mild', label: '偶尔冒头', catch: '熟了才放飞，生人面前先观望。',
    desc: '你显眼包属性中等——熟人局里能玩能闹，陌生场合则先低调观望。你懂得看场合切换状态，既不社死也不抢戏，分寸拿捏得不错。想被看见的时候，你完全有能力发光。' },
  { min: 51, max: 75, key: 'spotlight', label: '人群焦点', catch: '走到哪，气氛都往你这儿聚。',
    desc: '显眼包指数不低！你自带聚光灯体质，爱表达、会来事，走到哪都能很快成为话题中心。大家喜欢你的活力与感染力。享受这份被关注的快乐，偶尔也把舞台分一点给身边安静的人，你会更受欢迎。' },
  { min: 76, max: 100, key: 'star', label: '显眼包本包', catch: '我一出场，全场自动让 C 位。',
    desc: '恭喜，显眼包本包认证 🌟 你就是天生的气氛发动机——一出场全场瞩目，整活、接梗、带节奏样样在行，没有你的聚会都少了灵魂。这份大方与感染力是稀缺天赋，尽情发光吧！记得偶尔也给自己一点"下线"的安静时刻。' }
]

export const SHOWOFF_INDEX_MODULE = {
  quiz: QUIZ,
  mapping: 'index' as const,
  indexName: '显眼包指数',
  indexBands: INDEX_BANDS,
  psychNote:
    '"显眼包"贴近心理学里的**外向性**与**对关注的需求**：有人从社交聚光下获得能量，有人则更偏好安静与独处。' +
    '显眼与否没有优劣之分，只是能量来源不同。它描述的是倾向，会随场合与心境变化。'
}
