/**
 * 自包含测试模块：精神内耗指数（neihao_index）· 指数型玩法（mapping: 'index'）
 * 单指数维度 neihao，7 道情景题（0~3 分）→ 0–100% 内耗指数 → 4 档解读。越高越内耗。
 */

const QUIZ = {
  code: 'neihao_index',
  title: '精神内耗指数',
  subtitle: '测测你的脑内小剧场有多热闹？',
  description:
    '同一件事，有人转头就忘，有人能在脑子里演八十集 🎬\n' +
    '7 道题测出你的精神内耗指数。本测试纯属趣味，仅供娱乐。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '测我的内耗指数 🧠', optionsRandomize: false, resultType: 'neihao_index' },
  dimensions: [
    { code: 'neihao', name: '内耗指数', minScore: 0, maxScore: 21, description: '精神反刍与自我消耗的程度' }
  ],
  questions: [
    { content: '发完一条消息后，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '发完就忘，该干嘛干嘛', value: 'A', scores: { neihao: 0 } },
      { content: '偶尔回看一眼有没有回复', value: 'B', scores: { neihao: 1 } },
      { content: '反复检查措辞是不是不妥', value: 'C', scores: { neihao: 2 } },
      { content: '脑补对方所有可能的反应', value: 'D', scores: { neihao: 3 } }
    ]},
    { content: '躺下准备睡觉时，你的大脑？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '沾枕头就睡', value: 'A', scores: { neihao: 0 } },
      { content: '想一会儿明天的事', value: 'B', scores: { neihao: 1 } },
      { content: '开始回放今天的尴尬瞬间', value: 'C', scores: { neihao: 2 } },
      { content: '连十年前的黑历史都翻出来了', value: 'D', scores: { neihao: 3 } }
    ]},
    { content: '别人一句模棱两可的话，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '没多想，字面理解', value: 'A', scores: { neihao: 0 } },
      { content: '稍微琢磨一下', value: 'B', scores: { neihao: 1 } },
      { content: '分析他是不是话里有话', value: 'C', scores: { neihao: 2 } },
      { content: '解读出三层含义并对号入座', value: 'D', scores: { neihao: 3 } }
    ]},
    { content: '做了一个决定后，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '做了就做了，不回头', value: 'A', scores: { neihao: 0 } },
      { content: '偶尔想想有没有更好的选择', value: 'B', scores: { neihao: 1 } },
      { content: '经常怀疑自己是不是选错了', value: 'C', scores: { neihao: 2 } },
      { content: '反复推翻重来，纠结到崩溃', value: 'D', scores: { neihao: 3 } }
    ]},
    { content: '被人夸了一句，你的第一反应？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '开心地收下', value: 'A', scores: { neihao: 0 } },
      { content: '有点不好意思', value: 'B', scores: { neihao: 1 } },
      { content: '怀疑对方是不是在客套', value: 'C', scores: { neihao: 2 } },
      { content: '琢磨他夸我是不是别有目的', value: 'D', scores: { neihao: 3 } }
    ]},
    { content: '一件小事没做好，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '下次注意就好', value: 'A', scores: { neihao: 0 } },
      { content: '有点懊恼，很快过去', value: 'B', scores: { neihao: 1 } },
      { content: '自责好一阵子', value: 'C', scores: { neihao: 2 } },
      { content: '上升到"我怎么这么没用"', value: 'D', scores: { neihao: 3 } }
    ]},
    { content: '面对一个还没发生的挑战，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '船到桥头自然直', value: 'A', scores: { neihao: 0 } },
      { content: '做点准备就好', value: 'B', scores: { neihao: 1 } },
      { content: '提前担心各种意外', value: 'C', scores: { neihao: 2 } },
      { content: '已经在脑内彩排了最坏结局', value: 'D', scores: { neihao: 3 } }
    ]}
  ]
}

const INDEX_BANDS = [
  { min: 0, max: 25, key: 'calm', label: '内心毫无波澜', catch: '钝感力 MAX，天生反内耗体质。',
    desc: '你几乎不内耗——事情做了就翻篇，别人的话不往心里去，睡前脑子是关机状态。这份"钝感力"是当代稀缺天赋，让你活得轻盈又自洽。请务必守住它：不是你冷漠，而是你懂得把能量留给真正重要的事。' },
  { min: 26, max: 50, key: 'mild', label: '偶尔内耗', catch: '小剧场偶尔营业，散场也快。',
    desc: '你偶尔会想太多，但整体还算拎得清——纠结一阵子也能自己走出来，不至于陷进去。你在"有点在乎"和"及时止损"之间保持着不错的平衡。继续保持，累了就提醒自己：想那么多，事情也不会因此变好。' },
  { min: 51, max: 75, key: 'heavy', label: '内耗选手', catch: '脑内小剧场，日更八十集。',
    desc: '内耗警告 🟠 你很容易陷进反复咀嚼里：一句话能品半天，一个决定能推翻十遍，睡前还要复盘今天的尴尬。你对自己太苛刻了。试着把"我是不是错了"换成"我已经尽力了"，很多内耗，本质是你太想做好。' },
  { min: 76, max: 100, key: 'king', label: '内耗之王', catch: '还没发生，我已经后悔了。',
    desc: '内耗封顶 🔴 你的大脑几乎 24 小时连轴转，把大量能量花在了还没发生或已经过去的事上，累到心力交瘁。这不是矫情——长期高强度内耗真的很消耗人。请认真对自己好一点：允许自己犯错、允许事情不完美。如果内耗已严重影响生活，别硬扛，找人聊聊或寻求专业帮助。' }
]

export const NEIHAO_INDEX_MODULE = {
  quiz: QUIZ,
  mapping: 'index' as const,
  indexName: '内耗指数',
  indexBands: INDEX_BANDS,
  psychNote:
    '"精神内耗"在心理学里最接近"反刍思维（rumination）"与过度自我关注：反复咀嚼已发生或还没发生的事，' +
    '是焦虑与低落情绪的常见推手。适度的自我觉察有益，但长期、高强度的内耗值得被看见与调节。'
}
