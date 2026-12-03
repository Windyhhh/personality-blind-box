/**
 * 自包含测试模块：讨好型人格测试（people_pleaser）· 心理趣味类
 * 4 型：内核稳定 / 偶尔讨好 / 资深讨好 / 讨好黑洞（generic 最高分映射）
 * 每题 A/B/C/D → steady/mild/heavy/blackhole，各 +3。轻松口吻、不病理化。
 */

const QUIZ = {
  code: 'people_pleaser',
  title: '讨好型人格测试',
  subtitle: '你有多害怕让别人失望？',
  contentVersion: 2,
  description:
    '有人天生把别人的情绪放第一位，委屈了自己还要笑着说"没关系" 🥺\n' +
    '8 道题测出你的讨好指数。本测试为趣味向，仅供娱乐，不构成心理诊断。',
  category: 'wellbeing',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '测我的讨好指数 🥺', optionsRandomize: false, typeMapping: 'generic', resultType: 'people_pleaser' },
  dimensions: [
    { code: 'steady', name: '内核稳定', minScore: 0, maxScore: 24, description: '边界清晰，不为取悦委屈自己' },
    { code: 'mild', name: '偶尔讨好', minScore: 0, maxScore: 24, description: '在意他人但守得住底线' },
    { code: 'heavy', name: '资深讨好', minScore: 0, maxScore: 24, description: '习惯优先照顾别人，常忽略自己' },
    { code: 'blackhole', name: '讨好黑洞', minScore: 0, maxScore: 24, description: '极度怕冲突，把自己的需要藏到最后' }
  ],
  questions: [
    { content: '朋友约了个你其实不想去的局，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '直接说不想去，坦坦荡荡', value: 'A', scores: { steady: 3 } },
      { content: '委婉拒绝，给个理由', value: 'B', scores: { mild: 3 } },
      { content: '不好意思拒绝，硬着头皮去', value: 'C', scores: { heavy: 3 } },
      { content: '秒答应，还怕对方不高兴', value: 'D', scores: { blackhole: 3 } }
    ]},
    { content: '和别人意见不合时，你通常？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '有理有据地坚持自己', value: 'A', scores: { steady: 3 } },
      { content: '表达一下，但也听对方的', value: 'B', scores: { mild: 3 } },
      { content: '算了，不想起冲突', value: 'C', scores: { heavy: 3 } },
      { content: '立刻附和，假装我也这么想', value: 'D', scores: { blackhole: 3 } }
    ]},
    { content: '外卖/服务不满意，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '该反馈反馈，该差评差评', value: 'A', scores: { steady: 3 } },
      { content: '会说，但语气很客气', value: 'B', scores: { mild: 3 } },
      { content: '忍了，多一事不如少一事', value: 'C', scores: { heavy: 3 } },
      { content: '还反过来安慰对方"没关系"', value: 'D', scores: { blackhole: 3 } }
    ]},
    { content: '别人麻烦你帮忙，但你很忙，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '直说现在没空', value: 'A', scores: { steady: 3 } },
      { content: '看情况，重要就帮', value: 'B', scores: { mild: 3 } },
      { content: '再累也答应，怕对方失望', value: 'C', scores: { heavy: 3 } },
      { content: '放下自己的事也要先帮 TA', value: 'D', scores: { blackhole: 3 } }
    ]},
    { content: '聊天时对方突然冷淡，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '正常，可能 TA 忙吧', value: 'A', scores: { steady: 3 } },
      { content: '留意一下，但不多想', value: 'B', scores: { mild: 3 } },
      { content: '开始回想是不是我说错了', value: 'C', scores: { heavy: 3 } },
      { content: '反复检查聊天记录，焦虑自责', value: 'D', scores: { blackhole: 3 } }
    ]},
    { content: '被夸的时候，你的反应是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '大方接受，谢谢', value: 'A', scores: { steady: 3 } },
      { content: '有点不好意思，但开心', value: 'B', scores: { mild: 3 } },
      { content: '连忙否认"没有没有"', value: 'C', scores: { heavy: 3 } },
      { content: '慌张谦虚，还怕别人觉得我骄傲', value: 'D', scores: { blackhole: 3 } }
    ]},
    { content: '一群人点餐，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '点我想吃的，也照顾大家', value: 'A', scores: { steady: 3 } },
      { content: '说个偏好，随大流也行', value: 'B', scores: { mild: 3 } },
      { content: '都行都行，你们定就好', value: 'C', scores: { heavy: 3 } },
      { content: '默默迁就，哪怕自己不爱吃', value: 'D', scores: { blackhole: 3 } }
    ]},
    { content: '选一句最戳你的话？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '「我的感受，也很重要。」', value: 'A', scores: { steady: 3 } },
      { content: '「照顾别人，也别忘了自己。」', value: 'B', scores: { mild: 3 } },
      { content: '「我总是先想别人怎么办。」', value: 'C', scores: { heavy: 3 } },
      { content: '「只要你开心，我怎样都行。」', value: 'D', scores: { blackhole: 3 } }
    ]}
  ]
}

// __APPEND_PP__

const TYPES = {
  steady: { label: '内核稳定 🧱', desc: '你是稀有的"课题分离"高手，讨好指数触底。别人的情绪是别人的事，你的边界清清楚楚——能拒绝、能表达、能坦然接受夸奖。你不是冷漠，是真正尊重自己也尊重别人。这种稳，是很多人练一辈子的功课。' },
  mild: { label: '偶尔讨好 🙂', desc: '你在意别人，但守得住底线，讨好指数刚刚好。会照顾气氛，也会为自己发声；偶尔迁就，但不会把自己弄丢。这种"温柔又有原则"的分寸，其实是最健康、最让人舒服的状态。' },
  heavy: { label: '资深讨好 🥺', desc: '你总是先想别人怎么办，把自己的需要排到最后。不好意思拒绝、被夸就摆手否认、点餐永远"都行"。你太懂事了，懂事到常常委屈自己。请记得：你的感受同样重要，偶尔"任性"一次天不会塌。' },
  blackhole: { label: '讨好黑洞 🕳️', desc: '你怕冲突怕到骨子里，别人一冷淡就开始翻聊天记录自我检讨。你能原谅所有人，除了那个"没让大家都满意"的自己。这份极致的善良很珍贵，但它不该以消耗你为代价——学会把自己也放进被善待的名单，真的很重要。' }
}

const DIMS = {
  steady: { zh: '内核稳定', copy: '内核稳定：边界清晰，不为取悦委屈自己' },
  mild: { zh: '偶尔讨好', copy: '偶尔讨好：在意他人但守得住底线' },
  heavy: { zh: '资深讨好', copy: '资深讨好：习惯优先照顾别人，常忽略自己' },
  blackhole: { zh: '讨好黑洞', copy: '讨好黑洞：极度怕冲突，把自己的需要藏到最后' }
}

const CATCHPHRASES = {
  steady: '我的感受，也很重要。',
  mild: '照顾别人，也没忘了自己。',
  heavy: '我总是先想别人怎么办。',
  blackhole: '只要你开心，我怎样都行。'
}

const CONTENT: Record<string, any> = {
  steady: {
    intro: '你把"别人的情绪归别人"这件事拎得很清。能坦然拒绝、能大方接受好意，也不会因为怕得罪谁而委屈自己。你的稳定不是无情，而是对自己和他人都有真正的尊重。', quote: '「我可以对你好，但不必讨好你。」',
    characteristics: ['边界清晰', '不怕拒绝', '自我稳定'],
    strengths: [ { name: '课题分离', desc: '分得清谁的情绪该谁负责。' }, { name: '敢于表达', desc: '需求和立场都说得出口。' }, { name: '内核笃定', desc: '不靠别人的认可活着。' } ],
    weaknesses: [ { name: '偶显疏离', desc: '边界太清晰，别人觉得难靠近。' }, { name: '不够圆融', desc: '直接有时会硬了点。' } ],
    relationship: '你是关系里让人安心的存在；把清晰的边界配上一点柔软，会更圆满。',
    bestMatches: [ { type: 'blackhole', name: '讨好黑洞' } ]
  },
  mild: {
    intro: '你懂得照顾别人，也没忘了自己。会为气氛让一步，但底线被踩时也会亮明态度。这种"温柔但有原则"的平衡，是最舒服的相处方式。', quote: '「对你好，是心甘情愿，不是害怕。」',
    characteristics: ['体贴有度', '有原则', '好相处'],
    strengths: [ { name: '共情适度', desc: '在意他人也不丢自己。' }, { name: '进退有据', desc: '该让让、该争争。' }, { name: '情绪成熟', desc: '不轻易被别人牵着走。' } ],
    weaknesses: [ { name: '偶尔心软', desc: '碰到亲近的人还是会让太多。' }, { name: '想得略多', desc: '有时会替别人操心。' } ],
    relationship: '你是舒服的伙伴；继续守住这份"温柔有边界"的平衡就好。',
    bestMatches: [ { type: 'heavy', name: '资深讨好' } ]
  },
  heavy: {
    intro: '你是朋友眼里"最好说话"的那个：帮忙从不推辞、点餐永远都行、被夸第一反应是摆手。你把别人的舒服放在自己前面，懂事得让人心疼。可是啊，先照顾好自己，才有力气好好爱别人。', quote: '「我总是先想别人，什么时候轮到我？」',
    characteristics: ['极度体贴', '不擅拒绝', '易忽略自己'],
    strengths: [ { name: '共情力强', desc: '总能照顾到别人的感受。' }, { name: '温柔可靠', desc: '是大家的情绪避风港。' }, { name: '责任心重', desc: '答应的事一定做到。' } ],
    weaknesses: [ { name: '难说不', desc: '委屈自己也要成全别人。' }, { name: '自我压抑', desc: '需求藏太深，容易积压。' } ],
    relationship: '你值得被同样温柔地对待；练习说一次"不"，天不会塌。',
    bestMatches: [ { type: 'mild', name: '偶尔讨好' } ]
  },
  blackhole: {
    intro: '别人一句冷淡，你能翻半小时聊天记录自我检讨；聚会散场，你复盘自己有没有让谁不舒服。你怕冲突、怕被讨厌，把自己的需要压到最底。你的善良太重了——请一定记得，你也值得被好好对待，累了就找人聊聊。', quote: '「我怕的不是麻烦，是让你失望。」',
    characteristics: ['极度怕冲突', '过度自省', '习惯性讨好'],
    strengths: [ { name: '善解人意', desc: '能敏锐接住每个人的情绪。' }, { name: '极度真诚', desc: '对人好从不掺假。' }, { name: '细腻周到', desc: '把别人照顾得无微不至。' } ],
    weaknesses: [ { name: '自我消耗', desc: '把自己排在所有人后面。' }, { name: '过度自责', desc: '别人的情绪都往自己身上揽。' } ],
    relationship: '你把温柔给了全世界，请也留一份给自己；必要时向外求助，从不是软弱。',
    bestMatches: [ { type: 'steady', name: '内核稳定' } ]
  }
}

const INTRO = {
  quote: '「你有多会照顾别人，就有多需要被人照顾。」',
  intro: '这是一份纯趣味的"讨好指数"测试——照见你在关系里有多把别人放前面。仅供娱乐、不做诊断；讨好或不讨好都没有对错，舒服最重要 🥺。'
}

export const PEOPLE_PLEASER_MODULE = {
  quiz: QUIZ,
  mapping: 'generic' as const,
  types: TYPES,
  dims: DIMS,
  content: CONTENT,
  catchphrases: CATCHPHRASES,
  intro: INTRO
}
