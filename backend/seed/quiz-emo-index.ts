/**
 * 自包含测试模块：emo 指数测试（emo_index）· 指数型玩法（mapping: 'index'）
 * 单指数维度 emo，7 道情景题（0~3 分）→ 0–100% emo 指数 → 4 档解读。越高越容易低落。
 * 高分档保持温柔、不渲染焦虑，并给予自我关照引导。
 */

const QUIZ = {
  code: 'emo_index',
  title: 'emo 指数测试',
  subtitle: '测测你最近有多容易 emo？',
  description:
    '有人钝感满格，有人一点小事就容易陷进情绪里 🌧️\n' +
    '7 道题测出你最近的 emo 指数。本测试为趣味向、仅供娱乐，不构成任何心理诊断。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '测我的 emo 指数 🌧️', optionsRandomize: false, resultType: 'emo_index' },
  dimensions: [
    { code: 'emo', name: 'emo 指数', minScore: 0, maxScore: 21, description: '近期情绪低落与易感程度' }
  ],
  questions: [
    { content: '最近入睡前，你的状态？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '沾枕头就睡', value: 'A', scores: { emo: 0 } },
      { content: '偶尔想点事，很快就困', value: 'B', scores: { emo: 1 } },
      { content: '容易胡思乱想', value: 'C', scores: { emo: 2 } },
      { content: '常常 emo 到失眠', value: 'D', scores: { emo: 3 } }
    ]},
    { content: '刷到伤感的文案或音乐，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '划过去，没什么感觉', value: 'A', scores: { emo: 0 } },
      { content: '有点触动，很快过去', value: 'B', scores: { emo: 1 } },
      { content: '容易被带进去', value: 'C', scores: { emo: 2 } },
      { content: '瞬间破防，鼻子一酸', value: 'D', scores: { emo: 3 } }
    ]},
    { content: '一个人独处时，你多半？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '很享受，自在得很', value: 'A', scores: { emo: 0 } },
      { content: '还行，偶尔有点闷', value: 'B', scores: { emo: 1 } },
      { content: '容易感到空虚', value: 'C', scores: { emo: 2 } },
      { content: '很容易陷入低落', value: 'D', scores: { emo: 3 } }
    ]},
    { content: '遇到一个小挫折，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '很快就调整回来', value: 'A', scores: { emo: 0 } },
      { content: '郁闷一下，睡一觉就好', value: 'B', scores: { emo: 1 } },
      { content: '低落好一阵子', value: 'C', scores: { emo: 2 } },
      { content: '容易全盘否定自己', value: 'D', scores: { emo: 3 } }
    ]},
    { content: '最近你的情绪波动？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '挺平稳的', value: 'A', scores: { emo: 0 } },
      { content: '偶有起伏', value: 'B', scores: { emo: 1 } },
      { content: '起伏比较明显', value: 'C', scores: { emo: 2 } },
      { content: '像坐过山车', value: 'D', scores: { emo: 3 } }
    ]},
    { content: '看到别人过得很好，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '真心替 TA 开心', value: 'A', scores: { emo: 0 } },
      { content: '有点小羡慕', value: 'B', scores: { emo: 1 } },
      { content: '对比之下有些失落', value: 'C', scores: { emo: 2 } },
      { content: '容易陷入自我怀疑', value: 'D', scores: { emo: 3 } }
    ]},
    { content: '"没意思""好累"这种念头，最近？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '几乎没有', value: 'A', scores: { emo: 0 } },
      { content: '偶尔冒出来', value: 'B', scores: { emo: 1 } },
      { content: '时常会有', value: 'C', scores: { emo: 2 } },
      { content: '几乎每天都在', value: 'D', scores: { emo: 3 } }
    ]}
  ]
}

const INDEX_BANDS = [
  { min: 0, max: 25, key: 'sunny', label: '心态阳光', catch: '情绪稳定，自带好天气。',
    desc: '你最近的心态很稳——情绪阳光、钝感力在线，一点小事很难把你打倒。你懂得自我调节，也能从日常里找到快乐。这份稳定是宝贵的内在资源，继续保持你喜欢的节奏和作息，把好状态延续下去。' },
  { min: 26, max: 50, key: 'mild', label: '偶尔 emo', catch: '偶尔飘点雨，很快转晴。',
    desc: '你偶尔会 emo 一下，但整体还算晴朗——情绪来了能感受，也能较快走出来。这其实很健康：允许自己有低落的时刻，不必时刻正能量。累的时候就好好休息，emo 过去，太阳照常升起。' },
  { min: 51, max: 75, key: 'emo', label: 'emo 体质', catch: '细腻又敏感，容易被情绪淋湿。',
    desc: '你最近是有点"emo 体质"——心思细腻、情绪容易被外界牵动，常在夜里想得多、也容易低落。你不是脆弱，只是感受比别人更丰富。请多给自己一些温柔：规律作息、晒晒太阳、和信任的人聊聊，都会帮你慢慢晴起来。' },
  { min: 76, max: 100, key: 'blackhole', label: 'emo 黑洞', catch: '最近的你，辛苦了。',
    desc: '最近的你，情绪确实有点沉——低落、疲惫、容易自我怀疑，像被一团雨云罩住。先给自己一个拥抱：你已经很努力了。情绪有起伏是正常的，但如果这种状态持续较久、影响到了吃饭睡觉和日常生活，请一定别一个人扛——和信任的人说说，或寻求专业的心理帮助。需要时可拨打全国心理援助热线 12356。你值得被温柔以待。' }
]

export const EMO_INDEX_MODULE = {
  quiz: QUIZ,
  mapping: 'index' as const,
  indexName: 'emo 指数',
  indexBands: INDEX_BANDS,
  psychNote:
    '"emo"对应心理学里的**情绪易感性与情绪调节**：每个人的情绪本就会起落，低落情绪是正常的心理现象，不等于"矫情"或"脆弱"。' +
    '它测的是你近期的相对状态、会波动——若长期低落并影响生活，寻求支持与专业帮助是勇敢而明智的选择。'
}
