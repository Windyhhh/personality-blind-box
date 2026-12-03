/**
 * 自包含测试模块：性格温度测试（char_temp）· 趣味类
 * 4 型：绝对零度 / 低温清冷 / 37℃刚好 / 105℃沸腾（generic 最高分映射）
 * 每题 A/B/C/D → frost/cool/warm/boiling，各 +3
 */

const QUIZ = {
  code: 'char_temp',
  title: '性格温度测试',
  subtitle: '你是 -273.15℃、0℃、37℃ 还是 105℃？',
  contentVersion: 2,
  description:
    '每个人待人接物都有自己的"体感温度" 🌡️ 有人清冷疏离，有人热情沸腾。\n' +
    '8 道题测出你的性格温度。本测试纯属趣味，仅供娱乐。',
  category: 'personality',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '测我的性格温度 🌡️', optionsRandomize: false, typeMapping: 'generic', resultType: 'char_temp' },
  dimensions: [
    { code: 'frost', name: '绝对零度', minScore: 0, maxScore: 24, description: '高冷理性，情绪不外露' },
    { code: 'cool', name: '低温清冷', minScore: 0, maxScore: 24, description: '疏离有分寸，慢热' },
    { code: 'warm', name: '37℃刚好', minScore: 0, maxScore: 24, description: '温暖得体，让人舒服' },
    { code: 'boiling', name: '105℃沸腾', minScore: 0, maxScore: 24, description: '热情外放，自带火力' }
  ],
  questions: [
    { content: '地铁上陌生人突然跟你搭话，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '礼貌回应，但保持距离', value: 'A', scores: { frost: 3 } },
      { content: '简短聊几句，不太主动', value: 'B', scores: { cool: 3 } },
      { content: '友好回应，聊得还挺舒服', value: 'C', scores: { warm: 3 } },
      { content: '热情接话，秒变自来熟', value: 'D', scores: { boiling: 3 } }
    ]},
    { content: '朋友吐槽了一件烦心事，你的第一反应？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '理性分析，直接给解决方案', value: 'A', scores: { frost: 3 } },
      { content: '听着，偶尔点头', value: 'B', scores: { cool: 3 } },
      { content: '先共情安慰，再一起想办法', value: 'C', scores: { warm: 3 } },
      { content: '比 TA 还激动，帮 TA 骂', value: 'D', scores: { boiling: 3 } }
    ]},
    { content: '合影时你通常？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '面无表情，酷酷的', value: 'A', scores: { frost: 3 } },
      { content: '淡淡微笑，抿嘴那种', value: 'B', scores: { cool: 3 } },
      { content: '自然大方地笑', value: 'C', scores: { warm: 3 } },
      { content: '夸张比心+咧嘴大笑', value: 'D', scores: { boiling: 3 } }
    ]},
    { content: '收到不太喜欢的礼物，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '表情管理，客气道谢', value: 'A', scores: { frost: 3 } },
      { content: '淡淡说声谢谢', value: 'B', scores: { cool: 3 } },
      { content: '真诚感谢对方的心意', value: 'C', scores: { warm: 3 } },
      { content: '夸张彩虹屁，把对方哄开心', value: 'D', scores: { boiling: 3 } }
    ]},
    { content: '别人对你的第一印象多半是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '高冷、有距离感', value: 'A', scores: { frost: 3 } },
      { content: '安静、不好接近', value: 'B', scores: { cool: 3 } },
      { content: '亲切、好相处', value: 'C', scores: { warm: 3 } },
      { content: '热情、活力满满', value: 'D', scores: { boiling: 3 } }
    ]},
    { content: '群聊里的你，是哪一种？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '潜水，几乎不发言', value: 'A', scores: { frost: 3 } },
      { content: '偶尔冒泡，点到为止', value: 'B', scores: { cool: 3 } },
      { content: '该聊聊、该应应，很在线', value: 'C', scores: { warm: 3 } },
      { content: '表情包刷屏的气氛担当', value: 'D', scores: { boiling: 3 } }
    ]},
    { content: '面对夸奖，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '面不改色，"还行吧"', value: 'A', scores: { frost: 3 } },
      { content: '有点不好意思，轻轻带过', value: 'B', scores: { cool: 3 } },
      { content: '开心道谢，也夸回去', value: 'C', scores: { warm: 3 } },
      { content: '当场膨胀，笑得合不拢嘴', value: 'D', scores: { boiling: 3 } }
    ]},
    { content: '选一句最像你的 slogan？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '「生人勿近，谢谢。」', value: 'A', scores: { frost: 3 } },
      { content: '「熟了才热，别急。」', value: 'B', scores: { cool: 3 } },
      { content: '「刚刚好的温暖最舒服。」', value: 'C', scores: { warm: 3 } },
      { content: '「我的热情，四季如夏！」', value: 'D', scores: { boiling: 3 } }
    ]}
  ]
}

// __APPEND_CT__

const TYPES = {
  frost: { label: '绝对零度 ❄️ -273.15℃', desc: '你是行走的冷气开关，体感 -273.15℃。表情管理满分、情绪深藏不露，"生人勿近"是你的默认设置。别人以为你高冷难搞，其实冰山之下是难得的清醒与忠诚——你只是把温度留给了极少数人。能被你捂热的人，都是万里挑一的幸运儿。' },
  cool: { label: '低温清冷 🧊 0℃', desc: '你体感 0℃，清爽、慢热、有分寸。初见像一杯冰水，处久了才发现清清爽爽、后劲很足。别人说你冷淡，其实你只是需要时间确认"值得"。你的疏离不是拒绝，是筛选——熬过你的加载时间，就是一辈子的朋友。' },
  warm: { label: '37℃刚好 ☀️', desc: '你是人群里最舒服的存在，体感恰好 37℃。温暖得体、进退有度，让人如沐春风又毫无压力。你天生懂得"刚刚好"的分寸，这其实是最高级的情商。请继续做那个让人一靠近就安心的人——也记得把这份温柔留一份给自己。' },
  boiling: { label: '105℃沸腾 🔥', desc: '你体感 105℃，热情外放、活力爆表，走到哪都是气氛发动机。你一开口全场就活了，你的能量能点燃一整桌。表面永远在线的太阳，偶尔也需要降降温、独处充个电。你的热，是稀缺的治愈力。' }
}

const DIMS = {
  frost: { zh: '绝对零度', copy: '绝对零度：高冷理性，情绪不外露' },
  cool: { zh: '低温清冷', copy: '低温清冷：疏离有分寸，慢热' },
  warm: { zh: '37℃刚好', copy: '37℃刚好：温暖得体，让人舒服' },
  boiling: { zh: '105℃沸腾', copy: '105℃沸腾：热情外放，自带火力' }
}

const CATCHPHRASES = {
  frost: '生人勿近，我的温度不外借。',
  cool: '熟了才热，请耐心等待加载。',
  warm: '刚刚好的温暖，最难得。',
  boiling: '我的热情，一年四季在线！'
}

const CONTENT: Record<string, any> = {
  frost: {
    intro: '合影时你是面无表情那位，群聊里你常年潜水。别人觉得你难接近，其实你只是不轻易升温。你把有限的热量精准分配给极少数人，一旦认定就稳如磐石。冷，是你的保护色，也是你的高级感。', quote: '「生人勿近，我的温度不外借。」',
    characteristics: ['高冷理性', '情绪克制', '边界感强'],
    strengths: [ { name: '极度清醒', desc: '不被情绪牵着走，判断力在线。' }, { name: '忠诚可靠', desc: '一旦认定，稳如磐石。' }, { name: '独立自持', desc: '一个人也能过得很好。' } ],
    weaknesses: [ { name: '距离感强', desc: '容易被误解为难接近。' }, { name: '不善表达', desc: '在意却说不出口。' } ],
    relationship: '你把温度留给极少数人；偶尔主动一点点，会让在乎你的人更安心。',
    bestMatches: [ { type: 'boiling', name: '105℃沸腾' } ]
  },
  cool: {
    intro: '初次见你的人常以为你高冷，熟了才发现你又皮又暖。你不爱主动、慢慢热，像一杯需要静置的茶。你的分寸感很迷人，只是别把想靠近你的人也一起晾凉了。', quote: '「熟了才热，请耐心等待加载。」',
    characteristics: ['慢热', '有分寸', '不张扬'],
    strengths: [ { name: '清爽舒服', desc: '相处没有压力。' }, { name: '稳定内敛', desc: '情绪不大起大落。' }, { name: '真诚不做作', desc: '熟了以后特别真。' } ],
    weaknesses: [ { name: '略显被动', desc: '不主动，容易错过。' }, { name: '慢热误解', desc: '初见常被当成高冷。' } ],
    relationship: '你值得被耐心了解；也不妨偶尔主动伸出手，缩短彼此的升温时间。',
    bestMatches: [ { type: 'warm', name: '37℃刚好' } ]
  },
  warm: {
    intro: '你是那种一进门就让气氛变柔和的人——会接话、会共情、会照顾到每个人的情绪。大家都爱和你待着，因为你温暖又不越界。这份"刚刚好"很难得，只是别总把别人放在自己前面。', quote: '「刚刚好的温暖，最难得。」',
    characteristics: ['温暖得体', '高情商', '有分寸'],
    strengths: [ { name: '亲和舒服', desc: '让人如沐春风。' }, { name: '共情在线', desc: '懂得照顾他人感受。' }, { name: '进退有度', desc: '热情又不越界。' } ],
    weaknesses: [ { name: '容易顾人', desc: '太在意别人，忽略自己。' }, { name: '不好拒绝', desc: '怕破坏气氛而勉强。' } ],
    relationship: '你是关系里的舒适区；记得也把这份温柔留一份给自己。',
    bestMatches: [ { type: 'cool', name: '低温清冷' } ]
  },
  boiling: {
    intro: '你笑起来能带动一整桌，表情包永远刷屏那位就是你。热情、外放、行动力拉满，你在的地方就没有冷场。你的能量是团队的引擎，只是记得偶尔给自己按个暂停键，安静下来也很好。', quote: '「我的热情，一年四季在线！」',
    characteristics: ['热情外放', '活力足', '感染力强'],
    strengths: [ { name: '气氛发动机', desc: '在场就有热度。' }, { name: '行动力强', desc: '想到就做，带动他人。' }, { name: '真诚直接', desc: '喜怒都写在脸上。' } ],
    weaknesses: [ { name: '偶尔过火', desc: '热情用力过猛会累人。' }, { name: '不擅独处', desc: '安静下来容易空。' } ],
    relationship: '你能点燃关系；给对方也给自己留一点"降温"的空间，会更长久。',
    bestMatches: [ { type: 'frost', name: '绝对零度' } ]
  }
}

const INTRO = {
  quote: '「你对人的温度，藏着你是怎样的人。」',
  intro: '这是一份纯趣味的"性格温度"测试——用几道日常情境，测出你待人接物的体感温度。别当真，图个乐 🌡️。'
}

export const CHAR_TEMP_MODULE = {
  quiz: QUIZ,
  mapping: 'generic' as const,
  types: TYPES,
  dims: DIMS,
  content: CONTENT,
  catchphrases: CATCHPHRASES,
  intro: INTRO
}
