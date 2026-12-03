/**
 * 自包含测试模块：精神内耗指数测试（mental_drain）· 心理趣味类
 * 4 型：佛系零内耗 / 偶尔内耗 / 内耗选手 / 内耗黑洞（generic 最高分映射）
 * 每题 A/B/C/D → zen/light/heavy/blackhole，各 +3。趣味口吻、不做医疗判定。
 */

const QUIZ = {
  code: 'mental_drain',
  title: '精神内耗指数测试',
  subtitle: '你的脑子里，是不是住着一个小剧场？',
  contentVersion: 2,
  description:
    '有人心大随缘，有人一句话能在脑内循环播放三天 🎭\n' +
    '8 道题测出你的精神内耗指数。本测试为趣味向，仅供娱乐，不构成任何心理诊断。',
  category: 'wellbeing',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '测我的内耗指数 🎭', optionsRandomize: false, typeMapping: 'generic', resultType: 'mental_drain' },
  dimensions: [
    { code: 'zen', name: '佛系零内耗', minScore: 0, maxScore: 24, description: '心大随缘，翻篇超快' },
    { code: 'light', name: '偶尔内耗', minScore: 0, maxScore: 24, description: '偶有纠结，但能自我消化' },
    { code: 'heavy', name: '内耗选手', minScore: 0, maxScore: 24, description: '想太多，情绪常在脑内加班' },
    { code: 'blackhole', name: '内耗黑洞', minScore: 0, maxScore: 24, description: '一件小事能反复咀嚼很久' }
  ],
  questions: [
    { content: '发完消息对方没秒回，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '忙呗，该干嘛干嘛', value: 'A', scores: { zen: 3 } },
      { content: '稍微留意一下，但不纠结', value: 'B', scores: { light: 3 } },
      { content: '开始想是不是我说错了什么', value: 'C', scores: { heavy: 3 } },
      { content: '脑内 8 集连续剧当场开播', value: 'D', scores: { blackhole: 3 } }
    ]},
    { content: '做完一个决定后，你通常？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '定了就不回头', value: 'A', scores: { zen: 3 } },
      { content: '偶尔回想，但很快放下', value: 'B', scores: { light: 3 } },
      { content: '反复琢磨是不是选错了', value: 'C', scores: { heavy: 3 } },
      { content: '后悔到失眠，推演所有平行结局', value: 'D', scores: { blackhole: 3 } }
    ]},
    { content: '不小心说错一句话，事后你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '过去了就过去了', value: 'A', scores: { zen: 3 } },
      { content: '有点在意，睡一觉就好', value: 'B', scores: { light: 3 } },
      { content: '反复回放那个尴尬瞬间', value: 'C', scores: { heavy: 3 } },
      { content: '半夜突然想起，脚趾抠地', value: 'D', scores: { blackhole: 3 } }
    ]},
    { content: '面对还没发生的麻烦事，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '船到桥头自然直', value: 'A', scores: { zen: 3 } },
      { content: '做点准备，不过度担心', value: 'B', scores: { light: 3 } },
      { content: '提前把各种坏结果想一遍', value: 'C', scores: { heavy: 3 } },
      { content: '还没发生就先焦虑到不行', value: 'D', scores: { blackhole: 3 } }
    ]},
    { content: '别人一句无心的评价，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '左耳进右耳出', value: 'A', scores: { zen: 3 } },
      { content: '想一下，觉得没必要在意', value: 'B', scores: { light: 3 } },
      { content: '反复琢磨 TA 是什么意思', value: 'C', scores: { heavy: 3 } },
      { content: '解读出十层含义，越想越难受', value: 'D', scores: { blackhole: 3 } }
    ]},
    { content: '睡前你的脑子通常？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '沾枕头就睡', value: 'A', scores: { zen: 3 } },
      { content: '偶尔想点事，但很快困', value: 'B', scores: { light: 3 } },
      { content: '开始回顾今天、规划明天', value: 'C', scores: { heavy: 3 } },
      { content: '往事今事未来事，一齐涌上心头', value: 'D', scores: { blackhole: 3 } }
    ]},
    { content: '一堆事同时砸过来，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '一件件来，不慌', value: 'A', scores: { zen: 3 } },
      { content: '列个清单，逐步搞定', value: 'B', scores: { light: 3 } },
      { content: '还没动手就先烦躁起来', value: 'C', scores: { heavy: 3 } },
      { content: '脑子卡死，光焦虑不行动', value: 'D', scores: { blackhole: 3 } }
    ]},
    { content: '选一句最像你的心声？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '「想那么多干嘛，开心就好。」', value: 'A', scores: { zen: 3 } },
      { content: '「偶尔emo，但我能自愈。」', value: 'B', scores: { light: 3 } },
      { content: '「我的脑子从不下班。」', value: 'C', scores: { heavy: 3 } },
      { content: '「一件小事，我能内耗一整年。」', value: 'D', scores: { blackhole: 3 } }
    ]}
  ]
}

// __APPEND_MD__

const TYPES = {
  zen: { label: '佛系零内耗 🧘', desc: '你是传说中的"心大本大"，内耗指数触底。事情过去就翻篇，很少让情绪在脑子里加班。别人还在反刍昨天，你已经睡得香甜。这份钝感力是当代稀缺超能力——只是偶尔，别把值得在意的人和事也一起"随缘"掉了。' },
  light: { label: '偶尔内耗 🌤️', desc: '你会 emo，但自带满血复活功能。偶尔纠结、偶尔多想，睡一觉、找朋友聊聊就好。你是"能内耗也能翻篇"的平衡型选手——这种恰到好处的情绪弹性，其实比谁都健康。' },
  heavy: { label: '内耗选手 🌀', desc: '你的脑子几乎从不下班。一件小事能反复琢磨，还没发生的麻烦也要提前彩排一遍。别人一句无心的话，你能解读出十层含义。你比大多数人都敏感细腻，也因此更累——学会给思绪按下暂停键，是你今年最重要的功课。' },
  blackhole: { label: '内耗黑洞 🕳️', desc: '一件小事，你能内耗到天荒地老。脑内小剧场全年无休，半夜突然想起三年前的尴尬瞬间，脚趾在被窝里疯狂抠地。你的敏感是天赋也是负担——请一定对自己更温柔一点，累了就找人聊聊、出门走走，你值得被好好对待。' }
}

const DIMS = {
  zen: { zh: '佛系零内耗', copy: '佛系零内耗：心大随缘，翻篇超快' },
  light: { zh: '偶尔内耗', copy: '偶尔内耗：偶有纠结，但能自我消化' },
  heavy: { zh: '内耗选手', copy: '内耗选手：想太多，情绪常在脑内加班' },
  blackhole: { zh: '内耗黑洞', copy: '内耗黑洞：一件小事能反复咀嚼很久' }
}

const CATCHPHRASES = {
  zen: '想那么多干嘛，开心就好。',
  light: '偶尔 emo，但我会自愈。',
  heavy: '我的脑子，从不下班。',
  blackhole: '一件小事，我能内耗一整年。'
}

const CONTENT: Record<string, any> = {
  zen: {
    intro: '别人发消息秒删纠结半天，你是"已发送、下一位"。事情过去就翻篇，很少反刍。沾枕头就睡是你的特异功能。这份钝感力让你活得轻盈——只是别把该上心的人，也一起佛系掉了。', quote: '「想那么多干嘛，开心就好。」',
    characteristics: ['心态松弛', '翻篇快', '不反刍'],
    strengths: [ { name: '情绪自由', desc: '很少被小事困住。' }, { name: '行动干脆', desc: '决定了就不回头。' }, { name: '抗压能力强', desc: '压力面前依然稳。' } ],
    weaknesses: [ { name: '偶显粗线条', desc: '可能忽略他人的情绪信号。' }, { name: '过度随缘', desc: '有时该上心的也放太开。' } ],
    relationship: '你是让人安心的稳定器；多留意一点在意之人的小情绪会更暖。',
    bestMatches: [ { type: 'blackhole', name: '内耗黑洞' } ]
  },
  light: {
    intro: '你也会因为一句话 emo 一下，但很快能自己走出来——睡一觉、撸个剧、找朋友吐槽两句，第二天又是好汉一条。你懂得给情绪一个出口，这种"低落得起也翻篇得快"的弹性，其实特别难得。', quote: '「偶尔 emo，但我会自愈。」',
    characteristics: ['有觉察', '能自愈', '平衡'],
    strengths: [ { name: '情绪弹性', desc: '低落后能较快回弹。' }, { name: '自我调节', desc: '懂得用方法消化情绪。' }, { name: '共情适度', desc: '在意他人也不失自己。' } ],
    weaknesses: [ { name: '偶尔积压', desc: '事情多时也会短暂超载。' }, { name: '标准略高', desc: '对自己偶有苛责。' } ],
    relationship: '你情绪成熟、好相处；继续保持这份"能内耗也能翻篇"的平衡。',
    bestMatches: [ { type: 'heavy', name: '内耗选手' } ]
  },
  heavy: {
    intro: '你的脑子 24 小时不打烊：一条已读不回能脑补一部剧，还没发生的事先焦虑三轮。别人一句无心话，你能反复咀嚼一整晚。敏感细腻是你的天赋，也是你最累的地方——试着给思绪装个"暂停键"，把能量还给真正要紧的事。', quote: '「我的脑子，从不下班。」',
    characteristics: ['敏感细腻', '爱思考', '易反刍'],
    strengths: [ { name: '洞察力强', desc: '能察觉别人忽略的细节。' }, { name: '责任心重', desc: '凡事想在前面。' }, { name: '共情深', desc: '很懂他人的情绪。' } ],
    weaknesses: [ { name: '过度思虑', desc: '常为未发生的事焦虑。' }, { name: '自我消耗', desc: '情绪在脑内空转。' } ],
    relationship: '你体贴又用心；练习给思绪"按暂停"，把能量留给真正重要的事。',
    bestMatches: [ { type: 'light', name: '偶尔内耗' } ]
  },
  blackhole: {
    intro: '半夜突然想起多年前某个尴尬瞬间，脚趾在被窝里疯狂抠出三室一厅——这就是你的日常。一件小事能在脑内循环播放很久，情绪像黑洞一样把你往里拽。你的敏感很珍贵，但请务必先善待自己：累了就停一停，向人求助从来不是软弱。', quote: '「一件小事，我能内耗一整年。」',
    characteristics: ['极度敏感', '反复反刍', '共情过载'],
    strengths: [ { name: '细腻深刻', desc: '感受与洞察都异常丰富。' }, { name: '认真负责', desc: '把每件事都放在心上。' }, { name: '善解人意', desc: '总能接住别人的情绪。' } ],
    weaknesses: [ { name: '严重内耗', desc: '容易困在情绪里出不来。' }, { name: '苛待自己', desc: '对自己格外不宽容。' } ],
    relationship: '你值得被温柔以待，也请先温柔对待自己——需要时，向外求助从不是软弱。',
    bestMatches: [ { type: 'zen', name: '佛系零内耗' } ]
  }
}

const INTRO = {
  quote: '「你和自己相处的方式，藏着你有多累。」',
  intro: '这是一份纯趣味的"精神内耗"测试——照见你脑内小剧场的活跃度。仅供娱乐、不做诊断；若长期困扰，请认真对待并寻求专业帮助 🎭。'
}

export const MENTAL_DRAIN_MODULE = {
  quiz: QUIZ,
  mapping: 'generic' as const,
  types: TYPES,
  dims: DIMS,
  content: CONTENT,
  catchphrases: CATCHPHRASES,
  intro: INTRO
}
