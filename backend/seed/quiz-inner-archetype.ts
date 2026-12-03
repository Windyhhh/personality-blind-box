/**
 * 自包含测试模块：内在原型（inner_archetype）· 玄学/占卜品类
 * 理论：荣格 12 原型（Jungian Archetypes）· 心理投射，非预言，仅供娱乐参考
 * 12 原型：天真者/探险家/智者/英雄/反叛者/魔法师/凡人/情人/弄臣/照顾者/创造者/统治者
 * 模块内含：quiz + types + dims + catchphrases + intro（generic 最高分映射）
 */

const QUIZ = {
  code: 'inner_archetype',
  title: '内在原型',
  subtitle: '住在你心底的，是哪一种原型？',
  contentVersion: 2,
  description:
    '荣格说，每个人心里都住着一组「原型」，在暗中塑造着我们的选择。🧭\n' +
    '这是一套基于荣格 12 原型的心理投射测验，12 道情境题照见你最主导的内在原型。\n' +
    '结果仅供自我探索与娱乐参考，并非命运预测。',
  category: 'divination',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '唤醒我的内在原型 🧭', optionsRandomize: false, typeMapping: 'generic', resultType: 'inner_archetype' },
  dimensions: [
    { code: 'innocent', name: '天真者', minScore: 0, maxScore: 40, description: '乐观、纯粹、相信美好' },
    { code: 'explorer', name: '探险家', minScore: 0, maxScore: 40, description: '自由、好奇、爱远方' },
    { code: 'sage', name: '智者', minScore: 0, maxScore: 40, description: '理性、求知、爱真相' },
    { code: 'hero', name: '英雄', minScore: 0, maxScore: 40, description: '勇气、担当、爱挑战' },
    { code: 'outlaw', name: '反叛者', minScore: 0, maxScore: 40, description: '打破规则、敢于不同' },
    { code: 'magician', name: '魔法师', minScore: 0, maxScore: 40, description: '洞察、转化、创造可能' },
    { code: 'everyman', name: '凡人', minScore: 0, maxScore: 40, description: '踏实、亲和、接地气' },
    { code: 'lover', name: '情人', minScore: 0, maxScore: 40, description: '热情、深情、重感受' },
    { code: 'jester', name: '弄臣', minScore: 0, maxScore: 40, description: '幽默、活在当下、爱玩' },
    { code: 'caregiver', name: '照顾者', minScore: 0, maxScore: 40, description: '温暖、奉献、爱守护' },
    { code: 'creator', name: '创造者', minScore: 0, maxScore: 40, description: '想象、表达、爱创造' },
    { code: 'ruler', name: '统治者', minScore: 0, maxScore: 40, description: '掌控、秩序、有担当' }
  ],
  questions: [] as any[]
}
QUIZ.questions.push(
  { content: '哪句人生信条最戳中你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
    { content: '世界本是美好的', value: 'A', scores: { innocent: 3 } },
    { content: '生活在别处，出发吧', value: 'B', scores: { explorer: 3 } },
    { content: '真相会让你自由', value: 'C', scores: { sage: 3 } },
    { content: '有志者事竟成', value: 'D', scores: { hero: 3 } }
  ]},
  { content: '面对不合理的规则，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
    { content: '规则就是用来打破的', value: 'A', scores: { outlaw: 3 } },
    { content: '想办法把它彻底改造掉', value: 'B', scores: { magician: 3 } },
    { content: '先适应，稳妥要紧', value: 'C', scores: { everyman: 3 } },
    { content: '据理力争，讲清逻辑', value: 'D', scores: { sage: 3 } }
  ]},
  { content: '周末的理想状态是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
    { content: '和喜欢的人腻在一起', value: 'A', scores: { lover: 3 } },
    { content: '找乐子、把气氛玩嗨', value: 'B', scores: { jester: 3 } },
    { content: '照顾家人、把家收拾妥帖', value: 'C', scores: { caregiver: 3 } },
    { content: '捣鼓一个自己的作品', value: 'D', scores: { creator: 3 } }
  ]},
  { content: '朋友眼中的你更像？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
    { content: '心思纯净、好相处', value: 'A', scores: { innocent: 3 } },
    { content: '说走就走的行动派', value: 'B', scores: { explorer: 3 } },
    { content: '靠谱的军师', value: 'C', scores: { sage: 3 } },
    { content: '关键时刻顶上的人', value: 'D', scores: { hero: 3 } }
  ]},
  { content: '你更认同哪种「厉害」？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
    { content: '敢和主流不一样', value: 'A', scores: { outlaw: 3 } },
    { content: '能把不可能变可能', value: 'B', scores: { magician: 3 } },
    { content: '把平凡日子过好', value: 'C', scores: { everyman: 3 } },
    { content: '能带领和掌控大局', value: 'D', scores: { ruler: 3 } }
  ]},
  { content: '做一件事的动力更多来自？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
    { content: '爱与情感的联结', value: 'A', scores: { lover: 3 } },
    { content: '好玩、开心就够了', value: 'B', scores: { jester: 3 } },
    { content: '能帮到别人', value: 'C', scores: { caregiver: 3 } },
    { content: '创造出前所未有的东西', value: 'D', scores: { creator: 3 } }
  ]},
  { content: '面对未知的领域，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
    { content: '兴奋，先一头扎进去', value: 'A', scores: { explorer: 3 } },
    { content: '先研究透了再说', value: 'B', scores: { sage: 3 } },
    { content: '当成一次挑战去征服', value: 'C', scores: { hero: 3 } },
    { content: '相信总会有好结果', value: 'D', scores: { innocent: 3 } }
  ]},
  { content: '你理想中的角色是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
    { content: '打破旧秩序的先锋', value: 'A', scores: { outlaw: 3 } },
    { content: '点石成金的引路人', value: 'B', scores: { magician: 3 } },
    { content: '运筹帷幄的掌舵者', value: 'C', scores: { ruler: 3 } },
    { content: '大家都离不开的暖心人', value: 'D', scores: { caregiver: 3 } }
  ]},
  { content: '你最怕失去的是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
    { content: '所爱之人与深刻的感情', value: 'A', scores: { lover: 3 } },
    { content: '生活的乐趣与轻松', value: 'B', scores: { jester: 3 } },
    { content: '自由与选择的权利', value: 'C', scores: { explorer: 3 } },
    { content: '亲手创造的价值', value: 'D', scores: { creator: 3 } }
  ]},
  { content: '团队里你更常扮演？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
    { content: '定方向、扛结果的人', value: 'A', scores: { ruler: 3 } },
    { content: '冲在最前面的人', value: 'B', scores: { hero: 3 } },
    { content: '出主意、想点子的人', value: 'C', scores: { creator: 3 } },
    { content: '照顾大家情绪的人', value: 'D', scores: { caregiver: 3 } }
  ]},
  { content: '你更享受哪种氛围？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
    { content: '轻松搞笑、无拘无束', value: 'A', scores: { jester: 3 } },
    { content: '温暖亲密、有人情味', value: 'B', scores: { everyman: 3 } },
    { content: '深情浪漫、心意相通', value: 'C', scores: { lover: 3 } },
    { content: '纯粹简单、没有心机', value: 'D', scores: { innocent: 3 } }
  ]},
  { content: '只能拥有一种超能力，你翻牌？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
    { content: '看透事物本质的洞察力', value: 'A', scores: { magician: 3 } },
    { content: '通晓一切知识的智慧', value: 'B', scores: { sage: 3 } },
    { content: '打破任何束缚的力量', value: 'C', scores: { outlaw: 3 } },
    { content: '瞬间抵达任何远方', value: 'D', scores: { explorer: 3 } }
  ]}
)

const TYPES = {
  innocent: { label: '天真者 · 纯粹的乐观派 🌼', desc: '你相信世界本是美好的，心思纯净、不设防。这份天真让你自带治愈感。也记得，看清现实并不会弄脏你的纯粹，反而让善良更有力量。' },
  explorer: { label: '探险家 · 自由的行者 🧭', desc: '你渴望自由与远方，好奇心是你的引擎，最怕被困在一成不变里。你的开阔很迷人——偶尔停下扎根，会让远行更有归处。' },
  sage: { label: '智者 · 求真的思考者 📚', desc: '你追求真相与理解，凡事想弄明白背后的道理。理性与洞察是你的底色。别让「想清楚」拖住行动，有些答案要在路上才会浮现。' },
  hero: { label: '英雄 · 勇敢的担当者 ⚔️', desc: '你有勇气和责任感，越是挑战越能激发斗志。你是关键时刻顶上的人。记得，示弱与休息不是失败，英雄也需要被照顾。' },
  outlaw: { label: '反叛者 · 破局的先锋 🔥', desc: '你敢于和主流不同，讨厌被规则束缚，天生带着改变的冲动。你的叛逆是推动世界前进的力量——把它用在建设而非对抗上，会更有分量。' },
  magician: { label: '魔法师 · 转化的洞察者 🔮', desc: '你善于看透本质、把想法变成现实，相信一切皆可转化。你的洞察力像魔法。留意别沉迷掌控，有些改变需要顺势而为。' },
  everyman: { label: '凡人 · 踏实的同行者 🤝', desc: '你亲和、接地气，懂得把平凡日子过好，让人感到安心与归属。你的普通恰恰是稀缺的踏实。也别忘了，你同样值得闪光。' },
  lover: { label: '情人 · 深情的联结者 💗', desc: '你热情而深情，重视感受与亲密关系，爱得认真也活得浓烈。你的深情是天赋——先把这份爱也留一些给自己。' },
  jester: { label: '弄臣 · 快乐的当下派 🎭', desc: '你幽默风趣、活在当下，总能把气氛点亮，用玩笑消解沉重。你的快乐能力很珍贵。偶尔允许自己认真与脆弱，也没关系。' },
  caregiver: { label: '照顾者 · 温暖的守护者 🕊️', desc: '你温暖无私，乐于付出与守护，是身边人的定心丸。你的奉献让世界更柔软。记住：先照顾好自己，才能照顾更多人。' },
  creator: { label: '创造者 · 想象的造物主 🎨', desc: '你想象力丰富，热爱表达与创造，享受把脑海里的东西变成作品。你的创意是内在驱动力。别被「完美」困住，先创造，再打磨。' },
  ruler: { label: '统治者 · 掌控的领导者 👑', desc: '你有秩序感和担当，善于运筹全局、承担责任。你的掌控力让事情稳稳落地。也记得给身边人留出空间，信任是更高级的掌控。' }
}

const DIMS = {
  innocent: { zh: '天真者', copy: '天真者：乐观纯粹，相信美好' },
  explorer: { zh: '探险家', copy: '探险家：自由好奇，向往远方' },
  sage: { zh: '智者', copy: '智者：理性求知，追寻真相' },
  hero: { zh: '英雄', copy: '英雄：勇气担当，迎难而上' },
  outlaw: { zh: '反叛者', copy: '反叛者：打破规则，敢于不同' },
  magician: { zh: '魔法师', copy: '魔法师：洞察转化，创造可能' },
  everyman: { zh: '凡人', copy: '凡人：踏实亲和，接地气' },
  lover: { zh: '情人', copy: '情人：热情深情，重感受' },
  jester: { zh: '弄臣', copy: '弄臣：幽默风趣，活在当下' },
  caregiver: { zh: '照顾者', copy: '照顾者：温暖奉献，爱守护' },
  creator: { zh: '创造者', copy: '创造者：想象表达，爱创造' },
  ruler: { zh: '统治者', copy: '统治者：掌控秩序，有担当' }
}

const CATCHPHRASES = {
  innocent: '世界的善意，我都愿意相信。',
  explorer: '我的主场，永远在下一站。',
  sage: '把事情想明白，是我的浪漫。',
  hero: '交给我，这事我扛。',
  outlaw: '凭什么要和大家一样？',
  magician: '给我一个支点，我把它变个样。',
  everyman: '把普通的日子，过成踏实的幸福。',
  lover: '爱要浓烈，也要认真。',
  jester: '开心最大，其余随缘。',
  caregiver: '你先别怕，有我在。',
  creator: '脑子里的世界，我要把它做出来。',
  ruler: '大局在我，稳稳的。'
}

const INTRO = {
  quote: '「你不是只有一种原型，而是一支由它们组成的乐队。」',
  intro: '荣格认为，原型是潜藏在我们心底的行为脚本。主导原型塑造了你最自然的样子，而次要原型则在不同场景里悄悄补位——认识它们，是认识自己的开始。'
}

export const ARCHETYPE_QUIZ = QUIZ
export const ARCHETYPE_TYPES = TYPES

export const ARCHETYPE_MODULE = {
  quiz: QUIZ,
  mapping: 'generic' as const,
  types: TYPES,
  dims: DIMS,
  catchphrases: CATCHPHRASES,
  intro: INTRO
}

