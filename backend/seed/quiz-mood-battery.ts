/**
 * 自包含测试模块：情绪电量测试（mood_battery）· 指数型玩法（mapping: 'index'）
 * 单指数维度 energy，7 道状态题（0~3 分）→ 0–100% 情绪电量 → 4 档正向解读。
 * 测"现在的状态"而非"你是谁"，鼓励反复测。
 */

const QUIZ = {
  code: 'mood_battery',
  title: '情绪电量测试',
  subtitle: '测测你现在的情绪电量还剩多少？',
  description:
    '每个人心里都有一块看不见的电池 🔋\n' +
    '7 道题测出你此刻的情绪电量。状态会变，欢迎隔段时间再测一次。本测试纯属趣味。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '查看我的情绪电量 🔋', optionsRandomize: false, resultType: 'mood_battery' },
  dimensions: [
    { code: 'energy', name: '情绪电量', minScore: 0, maxScore: 21, description: '当下的情绪能量水平' }
  ],
  questions: [
    { content: '最近一周，你睡醒的第一感觉是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '充满活力，新的一天开始啦', value: 'A', scores: { energy: 3 } },
      { content: '还行，正常起床', value: 'B', scores: { energy: 2 } },
      { content: '不太想起，有点累', value: 'C', scores: { energy: 1 } },
      { content: '一点都不想动，眼睛都睁不开', value: 'D', scores: { energy: 0 } }
    ]},
    { content: '你最近最常说的一句话是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '好呀！走起！', value: 'A', scores: { energy: 3 } },
      { content: '嗯嗯，可以', value: 'B', scores: { energy: 2 } },
      { content: '随便吧…', value: 'C', scores: { energy: 1 } },
      { content: '好累啊 / 不想说话', value: 'D', scores: { energy: 0 } }
    ]},
    { content: '最近你跟朋友的联系频率？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '经常联系，有说不完的话', value: 'A', scores: { energy: 3 } },
      { content: '偶尔聊几句', value: 'B', scores: { energy: 2 } },
      { content: '基本不太主动', value: 'C', scores: { energy: 1 } },
      { content: '只想一个人待着', value: 'D', scores: { energy: 0 } }
    ]},
    { content: '最近你的睡眠质量怎么样？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '一觉到天亮，睡得很香', value: 'A', scores: { energy: 3 } },
      { content: '还可以', value: 'B', scores: { energy: 2 } },
      { content: '一般，偶尔失眠', value: 'C', scores: { energy: 1 } },
      { content: '很差，翻来覆去睡不着', value: 'D', scores: { energy: 0 } }
    ]},
    { content: '你觉得最近的生活有意思吗？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '很有意思，每天都有新鲜感', value: 'A', scores: { energy: 3 } },
      { content: '还行，平平淡淡', value: 'B', scores: { energy: 2 } },
      { content: '有点无聊、重复', value: 'C', scores: { energy: 1 } },
      { content: '提不起任何兴趣', value: 'D', scores: { energy: 0 } }
    ]},
    { content: '遇到一件小麻烦，你现在的反应？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '小 case，分分钟搞定', value: 'A', scores: { energy: 3 } },
      { content: '处理一下就好', value: 'B', scores: { energy: 2 } },
      { content: '有点烦，但还是做了', value: 'C', scores: { energy: 1 } },
      { content: '直接崩溃 / 摆烂', value: 'D', scores: { energy: 0 } }
    ]},
    { content: '此刻给自己的状态，你想说？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '满血在线，元气满满', value: 'A', scores: { energy: 3 } },
      { content: '电量还够用', value: 'B', scores: { energy: 2 } },
      { content: '有点低电量了', value: 'C', scores: { energy: 1 } },
      { content: '电量告急，急需充电', value: 'D', scores: { energy: 0 } }
    ]}
  ]
}

const INDEX_BANDS = [
  { min: 0, max: 25, key: 'empty', label: '电量耗尽', catch: '🪫 0%，快自动关机了。',
    desc: '你的情绪电量几乎见底了。最近的你可能被生活反复消耗，累到连情绪都懒得起伏。这不是矫情，是真的需要休息——请务必给自己放个假，好好睡一觉、吃顿热乎的。如果这种"没电"的状态持续很久、影响到日常，别硬扛，找信任的人聊聊，或寻求专业帮助。你值得被好好充电。' },
  { min: 26, max: 50, key: 'low', label: '省电模式', catch: '🔋 电量偏低，非必要不启动。',
    desc: '你正处在"省电模式"：还能运转，但明显有点乏力，很多事都提不起劲。你在用最低功耗硬撑着完成日常。这是身体和情绪在提醒你：该减负了。试着推掉一些非必要的消耗，留点电给真正让你开心的人和事。' },
  { min: 51, max: 75, key: 'healthy', label: '电量健康', catch: '🔋 稳定续航，状态在线。',
    desc: '你的情绪电量处在健康区间——不亢奋也不低落，能量够用，情绪平稳。你既能应付日常，也留有余力享受生活。这是很棒的状态，继续保持你现在的作息与节奏，记得电量再足也要适时充电。' },
  { min: 76, max: 100, key: 'full', label: '满电元气', catch: '⚡ 100%，元气满满，反向充电别人。',
    desc: '恭喜，你正满电在线！眼里有光、脚下带风，做什么都劲头十足，甚至能给身边人反向充电。享受这份难得的高能量状态吧，去做想做的事、见想见的人。也别忘了顺手记下：是什么让你这么有电？下次没电时，这就是你的充电指南。' }
]

export const MOOD_BATTERY_MODULE = {
  quiz: QUIZ,
  mapping: 'index' as const,
  indexName: '情绪电量',
  indexBands: INDEX_BANDS,
  psychNote:
    '"情绪电量"借用了心理能量与状态的通俗说法，题目覆盖睡眠、社交、兴趣、应对等与情绪状态相关的日常信号。' +
    '它测的是"此刻的你"而非"你是谁"——状态本就会起落，欢迎隔段时间再测，观察自己的变化。'
}
