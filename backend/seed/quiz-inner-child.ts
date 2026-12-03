/**
 * 自包含测试模块：童心指数测试（inner_child）· 人格趣味类
 * 4 型：老灵魂 / 成熟稳重 / 童心满满 / 放飞自我（generic 最高分映射）
 * 每题 A/B/C/D → old/calm/playful/wild，各 +3。
 */

const QUIZ = {
  code: 'inner_child',
  title: '童心指数测试',
  subtitle: '你心里那个小孩，还好吗？',
  contentVersion: 2,
  description:
    '有人年纪轻轻已是老干部，有人白发苍苍仍是老顽童 🎈\n' +
    '8 道题测出你的童心浓度。本测试纯属趣味，仅供娱乐。',
  category: 'personality',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '测我的童心指数 🎈', optionsRandomize: false, typeMapping: 'generic', resultType: 'inner_child' },
  dimensions: [
    { code: 'old', name: '资深老灵魂', minScore: 0, maxScore: 24, description: '心理年龄超龄，淡定通透' },
    { code: 'calm', name: '成熟稳重', minScore: 0, maxScore: 24, description: '沉稳可靠，偶尔也想放松' },
    { code: 'playful', name: '童心满满', minScore: 0, maxScore: 24, description: '好奇好玩，快乐很简单' },
    { code: 'wild', name: '放飞自我', minScore: 0, maxScore: 24, description: '永远长不大的快乐小孩' }
  ],
  questions: [
    { content: '路边突然冒出一只小猫小狗，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '看一眼，继续走', value: 'A', scores: { old: 3 } },
      { content: '停下欣赏一下', value: 'B', scores: { calm: 3 } },
      { content: '蹲下来逗一逗，超开心', value: 'C', scores: { playful: 3 } },
      { content: '当场发出海豚音，冲过去撸', value: 'D', scores: { wild: 3 } }
    ]},
    { content: '游乐园的旋转木马/过山车，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '没兴趣，坐着等就好', value: 'A', scores: { old: 3 } },
      { content: '陪朋友玩玩也行', value: 'B', scores: { calm: 3 } },
      { content: '每个都想玩，排队也愿意', value: 'C', scores: { playful: 3 } },
      { content: '第一个冲，还要玩三遍', value: 'D', scores: { wild: 3 } }
    ]},
    { content: '朋友甩来一张沙雕梗图，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '已读，觉得有点无聊', value: 'A', scores: { old: 3 } },
      { content: '笑一下，回个"哈哈"', value: 'B', scores: { calm: 3 } },
      { content: '立刻回一张更沙雕的', value: 'C', scores: { playful: 3 } },
      { content: '收藏进我的表情包军火库', value: 'D', scores: { wild: 3 } }
    ]},
    { content: '面对新出的网红玩具/盲盒，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '这有什么好玩的', value: 'A', scores: { old: 3 } },
      { content: '偶尔跟个风', value: 'B', scores: { calm: 3 } },
      { content: '好奇，忍不住想试试', value: 'C', scores: { playful: 3 } },
      { content: '已经买了一整套', value: 'D', scores: { wild: 3 } }
    ]},
    { content: '别人形容你，最常用的词是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '成熟、稳重、靠谱', value: 'A', scores: { old: 3 } },
      { content: '踏实、温和', value: 'B', scores: { calm: 3 } },
      { content: '有趣、可爱', value: 'C', scores: { playful: 3 } },
      { content: '这人怎么这么疯（褒义）', value: 'D', scores: { wild: 3 } }
    ]},
    { content: '周末最理想的状态是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '喝茶看书，安静养神', value: 'A', scores: { old: 3 } },
      { content: '收拾家务，规律作息', value: 'B', scores: { calm: 3 } },
      { content: '找点新鲜好玩的去体验', value: 'C', scores: { playful: 3 } },
      { content: '通宵打游戏/蹦迪/追星，嗨到飞起', value: 'D', scores: { wild: 3 } }
    ]},
    { content: '过生日，你希望怎么过？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '不用特别庆祝，平常心', value: 'A', scores: { old: 3 } },
      { content: '和家人朋友吃顿饭', value: 'B', scores: { calm: 3 } },
      { content: '要蛋糕要仪式感要礼物', value: 'C', scores: { playful: 3 } },
      { content: '搞个主题派对，全场最靓', value: 'D', scores: { wild: 3 } }
    ]},
    { content: '选一句最像你的口头禅？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '「都行，随缘。」', value: 'A', scores: { old: 3 } },
      { content: '「稳一点，别折腾。」', value: 'B', scores: { calm: 3 } },
      { content: '「哇这个好好玩！」', value: 'C', scores: { playful: 3 } },
      { content: '「冲冲冲，人生苦短！」', value: 'D', scores: { wild: 3 } }
    ]}
  ]
}

// __APPEND_IC__

const TYPES = {
  old: { label: '资深老灵魂 🍵', desc: '你的身份证年龄和心理年龄严重不符——朋友还在追星蹦迪，你已经在研究养生和普洱。淡定、通透、看得开，热闹的东西对你吸引力有限。别人说你"老成"，其实你只是提前看懂了很多事。这份沉静，是同龄人里稀缺的通透。' },
  calm: { label: '成熟稳重 🌳', desc: '你是那种让人特别安心的存在——踏实、可靠、情绪稳定，朋友有事第一个想到你。你不是不会玩，只是更享受规律和从容。偶尔也想放肆一下，记得给心里那个小孩放放风，别把自己绷太紧。' },
  playful: { label: '童心满满 🎈', desc: '你把生活过成了游乐场：看到小猫会蹲下、遇到新鲜事就两眼放光、快乐的阈值低到令人羡慕。你的好奇心和松弛感，是很多成年人弄丢的宝藏。请继续保护好心里这个小孩——他是你最好的运气。' },
  wild: { label: '放飞自我 🎉', desc: '你是永远长不大的快乐来源，走到哪儿嗨到哪儿。撸猫发海豚音、盲盒买整套、生日办派对——人生苦短，你选择尽兴。有人觉得你"疯"，其实是羡慕你活得这么畅快。这种纯粹的生命力，全场找不出第二个。' }
}

const DIMS = {
  old: { zh: '资深老灵魂', copy: '资深老灵魂：心理年龄超龄，淡定通透' },
  calm: { zh: '成熟稳重', copy: '成熟稳重：沉稳可靠，偶尔也想放松' },
  playful: { zh: '童心满满', copy: '童心满满：好奇好玩，快乐很简单' },
  wild: { zh: '放飞自我', copy: '放飞自我：永远长不大的快乐小孩' }
}

const CATCHPHRASES = {
  old: '看淡了，随缘就好。',
  calm: '稳稳的，才安心。',
  playful: '哇，这个也太好玩了吧！',
  wild: '人生苦短，必须尽兴！'
}

const CONTENT: Record<string, any> = {
  old: {
    intro: '你像一个提前毕业的灵魂——同龄人还在为小事激动，你已经云淡风轻。养生、独处、看开，是你的日常。你不是没趣，是把热闹看透之后选择了平静。这份通透，很多人到中年才修得。', quote: '「热闹是他们的，清净是我的。」',
    characteristics: ['淡定通透', '心理超龄', '享受安静'],
    strengths: [ { name: '情绪稳定', desc: '很少大起大落。' }, { name: '看得通透', desc: '不为小事内耗。' }, { name: '独立自洽', desc: '一个人也很充实。' } ],
    weaknesses: [ { name: '略显疏离', desc: '对新鲜事提不起劲。' }, { name: '偶尔太淡', desc: '少了点鲜活的热气。' } ],
    relationship: '你沉稳可靠；偶尔陪身边人"幼稚"一下，关系会更亲密。',
    bestMatches: [ { type: 'wild', name: '放飞自我' } ]
  },
  calm: {
    intro: '你是朋友圈里的定海神针——踏实、稳重、靠得住，大家有事都爱找你。你享受规律和从容，但心里其实也住着一个想撒欢的小孩。别把自己绷太紧，偶尔放肆一次也很好。', quote: '「稳一点，心里才踏实。」',
    characteristics: ['沉稳可靠', '情绪平和', '有责任感'],
    strengths: [ { name: '靠谱担当', desc: '是大家的定心丸。' }, { name: '张弛有度', desc: '能稳也能偶尔放松。' }, { name: '温和成熟', desc: '相处让人安心。' } ],
    weaknesses: [ { name: '偏于克制', desc: '想玩又怕不稳重。' }, { name: '有点端着', desc: '很少完全放开。' } ],
    relationship: '你是可靠的伙伴；给心里的小孩多放放风，会更快乐。',
    bestMatches: [ { type: 'playful', name: '童心满满' } ]
  },
  playful: {
    intro: '你的快乐阈值低得让人羡慕——一只路过的猫、一个新奇的玩意，就能让你两眼放光。你保留着难得的好奇心和松弛感，把普通日子过出了趣味。这个心里的小孩，是你最珍贵的财富，请好好守护。', quote: '「快乐，其实很简单。」',
    characteristics: ['好奇好玩', '快乐易得', '松弛有趣'],
    strengths: [ { name: '好奇心强', desc: '对世界永远新鲜。' }, { name: '情绪明亮', desc: '自带快乐感染力。' }, { name: '松弛感足', desc: '不给自己太大压力。' } ],
    weaknesses: [ { name: '偶尔贪玩', desc: '容易被新鲜事带跑。' }, { name: '注意力散', desc: '兴趣多，专注要练。' } ],
    relationship: '你是关系里的快乐源泉；把这份童心分给身边人，大家都会被治愈。',
    bestMatches: [ { type: 'calm', name: '成熟稳重' } ]
  },
  wild: {
    intro: '你是永远长不大的快乐制造机——撸猫发海豚音、盲盒买整套、生日必办派对。别人算计得失，你只问"好不好玩"。有人说你疯，其实全是羡慕。你这种纯粹尽兴的生命力，才是最治愈的存在。', quote: '「人生苦短，必须尽兴！」',
    characteristics: ['放飞尽兴', '活力爆表', '热爱生活'],
    strengths: [ { name: '生命力强', desc: '走到哪都点亮气氛。' }, { name: '敢玩敢爱', desc: '尽兴地投入每件事。' }, { name: '治愈他人', desc: '你的快乐会传染。' } ],
    weaknesses: [ { name: '偶尔用力过猛', desc: '嗨过头也会累。' }, { name: '缺点收敛', desc: '需要时的"稳"要练。' } ],
    relationship: '你是全场的快乐担当；偶尔慢下来，也让别人照顾照顾你。',
    bestMatches: [ { type: 'old', name: '资深老灵魂' } ]
  }
}

const INTRO = {
  quote: '「长大是必修课，童心是选修课——但选了的人，都活得更快乐。」',
  intro: '这是一份纯趣味的"童心指数"测试——看看你心里那个小孩，还剩几分。成熟或童真都很好，都是你可爱的样子 🎈。'
}

export const INNER_CHILD_MODULE = {
  quiz: QUIZ,
  mapping: 'generic' as const,
  types: TYPES,
  dims: DIMS,
  content: CONTENT,
  catchphrases: CATCHPHRASES,
  intro: INTRO
}
