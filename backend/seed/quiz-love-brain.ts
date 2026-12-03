/**
 * 自包含测试模块：恋爱脑指数（love_brain）· 关系类
 * 4 型：清醒型 / 微醺型 / 上头型 / 沦陷型（generic 最高分映射）
 */

const QUIZ = {
  code: 'love_brain',
  title: '恋爱脑指数测试',
  subtitle: '谈起恋爱，你有多上头？',
  contentVersion: 2,
  description:
    '有人清醒理智，有人一恋爱就智商下线。💘\n' +
    '10 道情境题，测测你的"恋爱脑指数"——爱得投入没错，别爱到弄丢自己就好。\n' +
    '本测试仅供自我探索与娱乐参考。',
  category: 'relationship',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '测测我的恋爱脑指数 💘', optionsRandomize: false, typeMapping: 'generic', resultType: 'love_brain' },
  dimensions: [
    { code: 'clear', name: '清醒型', minScore: 0, maxScore: 30, description: '理智在线，爱人也爱自己' },
    { code: 'tipsy', name: '微醺型', minScore: 0, maxScore: 30, description: '会心动，也守得住底线' },
    { code: 'high', name: '上头型', minScore: 0, maxScore: 30, description: '一恋爱就全情投入' },
    { code: 'sunk', name: '沦陷型', minScore: 0, maxScore: 30, description: '为爱付出一切，容易失去自我' }
  ],
  questions: [
    { content: '喜欢的人突然发来消息，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '看到了就回，不刻意', value: 'A', scores: { clear: 3 } },
      { content: '会开心，但不至于放下手头事', value: 'B', scores: { tipsy: 3 } },
      { content: '秒回，还反复琢磨怎么回更好', value: 'C', scores: { high: 3 } },
      { content: '一整天心情都被 TA 牵着走', value: 'D', scores: { sunk: 3 } }
    ]},
    { content: '恋爱和朋友聚会冲突，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '按约定来，不为谁临时爽约', value: 'A', scores: { clear: 3 } },
      { content: '看情况平衡一下', value: 'B', scores: { tipsy: 3 } },
      { content: '多半会选 TA', value: 'C', scores: { high: 3 } },
      { content: '当然陪 TA，朋友以后再约', value: 'D', scores: { sunk: 3 } }
    ]},
    { content: '对方缺点很明显，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '理性评估合不合适', value: 'A', scores: { clear: 3 } },
      { content: '能接受的就包容', value: 'B', scores: { tipsy: 3 } },
      { content: '爱了就先忽略缺点', value: 'C', scores: { high: 3 } },
      { content: '在我眼里那都是可爱', value: 'D', scores: { sunk: 3 } }
    ]},
    { content: '恋爱中的花销，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: 'AA 或量力而行', value: 'A', scores: { clear: 3 } },
      { content: '偶尔大方，但有分寸', value: 'B', scores: { tipsy: 3 } },
      { content: '愿意为 TA 多花一些', value: 'C', scores: { high: 3 } },
      { content: '掏空自己也心甘情愿', value: 'D', scores: { sunk: 3 } }
    ]},
    { content: '消息发出去，对方迟迟没回，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: 'TA 在忙吧，无所谓', value: 'A', scores: { clear: 3 } },
      { content: '有点在意，但能放下', value: 'B', scores: { tipsy: 3 } },
      { content: '开始胡思乱想', value: 'C', scores: { high: 3 } },
      { content: '坐立难安，反复查看手机', value: 'D', scores: { sunk: 3 } }
    ]},
    { content: '恋爱后，你的生活重心？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '照旧，爱情是加分项不是全部', value: 'A', scores: { clear: 3 } },
      { content: '多分一些给 TA，但仍有自我', value: 'B', scores: { tipsy: 3 } },
      { content: '大半心思都在 TA 身上', value: 'C', scores: { high: 3 } },
      { content: 'TA 就是我的整个世界', value: 'D', scores: { sunk: 3 } }
    ]},
    { content: '发生争吵，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '就事论事，该讲清就讲清', value: 'A', scores: { clear: 3 } },
      { content: '各退一步，好好沟通', value: 'B', scores: { tipsy: 3 } },
      { content: '很怕失去，容易先低头', value: 'C', scores: { high: 3 } },
      { content: '只要不分开，认错都行', value: 'D', scores: { sunk: 3 } }
    ]},
    { content: '朋友说对方可能不太合适，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '认真听，理性判断', value: 'A', scores: { clear: 3 } },
      { content: '参考一下，自己再想想', value: 'B', scores: { tipsy: 3 } },
      { content: '有点不高兴，但会记在心里', value: 'C', scores: { high: 3 } },
      { content: '他们不懂我们的感情', value: 'D', scores: { sunk: 3 } }
    ]},
    { content: '分手后，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '难过一阵，很快回到生活', value: 'A', scores: { clear: 3 } },
      { content: '需要点时间，但会走出来', value: 'B', scores: { tipsy: 3 } },
      { content: '很久缓不过来', value: 'C', scores: { high: 3 } },
      { content: '感觉整个人被掏空了', value: 'D', scores: { sunk: 3 } }
    ]},
    { content: '一句话，爱情在你心里是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '两个独立的人彼此加分', value: 'A', scores: { clear: 3 } },
      { content: '亲密又各有空间', value: 'B', scores: { tipsy: 3 } },
      { content: '为爱奋不顾身很浪漫', value: 'C', scores: { high: 3 } },
      { content: '爱就要把一切都给对方', value: 'D', scores: { sunk: 3 } }
    ]}
  ]
}

const TYPES = {
  clear: { label: '清醒恋爱型 🧊', desc: '你在爱里始终保有理智与自我，爱人也爱自己。这份清醒让你少受伤，也别让它变成不敢投入——适度上头，爱才有温度。' },
  tipsy: { label: '微醺恋爱型 🍷', desc: '你会心动、会投入，但守得住底线与自我，是最舒服的恋爱状态。享受这份平衡，你既能给出爱，也不会弄丢自己。' },
  high: { label: '上头恋爱型 💓', desc: '一恋爱就全情投入，热烈而真诚，也容易患得患失。爱得深没有错，记得留一部分注意力给自己的生活与朋友。' },
  sunk: { label: '沦陷恋爱型 🌊', desc: '你愿意为爱付出一切，浓烈到常常失去自我。你的深情很珍贵，但请记住：先把自己爱好，才能更长久地爱别人。' }
}

const DIMS = {
  clear: { zh: '清醒型', copy: '清醒型：理智在线，爱人也爱自己' },
  tipsy: { zh: '微醺型', copy: '微醺型：会心动，也守得住底线' },
  high: { zh: '上头型', copy: '上头型：一恋爱就全情投入' },
  sunk: { zh: '沦陷型', copy: '沦陷型：为爱付出一切，容易失去自我' }
}

const CATCHPHRASES = {
  clear: '爱你，但我依然是完整的我。',
  tipsy: '心动会有，底线也在。',
  high: '一旦爱上，我就藏不住。',
  sunk: '你是我的软肋，也是我的整个世界。'
}

const CONTENT: Record<string, any> = {
  clear: {
    intro: '你在关系里始终清醒，爱是加分项而非全部世界。理智让你稳，也别让它挡住投入。', quote: '「我很爱你，但我依然是完整的我。」',
    characteristics: ['理智克制', '自我完整', '边界清晰'],
    strengths: [ { name: '独立稳定', desc: '不把安全感全押在对方身上。' }, { name: '判断清醒', desc: '看得清关系是否健康。' }, { name: '情绪自持', desc: '很少被爱冲昏头脑。' } ],
    weaknesses: [ { name: '略显疏离', desc: '太克制会让对方觉得不够热烈。' }, { name: '不易全情', desc: '偶尔错过奋不顾身的浪漫。' } ],
    relationship: '你是让人安心的伴侣；适度表达热烈，会让关系更有温度。',
    bestMatches: [ { type: 'high', name: '上头型' } ]
  },
  tipsy: {
    intro: '你会为对的人心动、投入，却始终守得住自我与底线——最舒服的恋爱状态。', quote: '「亲密有间，才是刚刚好的爱。」',
    characteristics: ['投入有度', '亲密独立兼得', '情绪平衡'],
    strengths: [ { name: '张弛有度', desc: '既能靠近，也保有自我。' }, { name: '沟通成熟', desc: '冲突时能好好说话。' }, { name: '安全感足', desc: '不轻易患得患失。' } ],
    weaknesses: [ { name: '偶尔犹豫', desc: '过于理性时会压抑冲动的浪漫。' } ],
    relationship: '你是很好的长期伴侣，亲密与自由都照顾得到。',
    bestMatches: [ { type: 'clear', name: '清醒型' }, { type: 'high', name: '上头型' } ]
  },
  high: {
    intro: '一旦爱上，你就全情投入、藏不住心意，热烈也伴随患得患失。', quote: '「爱得深，也怕得深。」',
    characteristics: ['热烈投入', '真诚', '易患得患失'],
    strengths: [ { name: '深情坦荡', desc: '爱就大方表达，不玩套路。' }, { name: '愿意付出', desc: '为关系全力以赴。' }, { name: '共情浓烈', desc: '能敏锐感受对方情绪。' } ],
    weaknesses: [ { name: '患得患失', desc: '对方一点变化就不安。' }, { name: '重心偏移', desc: '容易把生活重心全给对方。' }, { name: '过度低头', desc: '因怕失去而委屈自己。' } ],
    relationship: '你的热烈很动人；把一部分注意力留给自己的生活，爱会更从容。',
    bestMatches: [ { type: 'clear', name: '清醒型' } ]
  },
  sunk: {
    intro: '你愿为爱付出一切，浓烈到常常弄丢自己——深情是天赋，也需要边界守护。', quote: '「先把自己爱好，才能长久地爱别人。」',
    characteristics: ['全情奉献', '浓烈', '易失自我'],
    strengths: [ { name: '极致投入', desc: '爱起来毫无保留。' }, { name: '忠诚专一', desc: '认定就长久守护。' }, { name: '温柔体贴', desc: '把对方照顾得无微不至。' } ],
    weaknesses: [ { name: '失去自我', desc: '生活被对方完全占据。' }, { name: '过度牺牲', desc: '掏空自己也不喊停。' }, { name: '难以抽离', desc: '关系结束后长期缓不过来。' } ],
    relationship: '你的爱很深；请务必保留自己的朋友、爱好与底线——那不是不爱，而是更健康地爱。',
    bestMatches: [ { type: 'clear', name: '清醒型' } ]
  }
}

const INTRO = {
  quote: '「爱得投入没有错，别爱到弄丢自己就好。」',
  intro: '"恋爱脑"不是贬义，它衡量的是你在关系中的投入程度与自我边界。看清自己的位置，才能爱得既热烈又健康。'
}

export const LOVE_BRAIN_MODULE = {
  quiz: QUIZ,
  mapping: 'generic' as const,
  types: TYPES,
  dims: DIMS,
  content: CONTENT,
  catchphrases: CATCHPHRASES,
  intro: INTRO
}

