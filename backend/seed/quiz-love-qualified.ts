/**
 * 自包含测试模块：测测你配谈恋爱吗（love_qualified）· 情感趣味类
 * 4 型：天选CP诱捕器 / 潜力股恋爱选手 / 过路寡王陪跑人 / 单身贵族本族（generic 最高分映射）
 * 每题 A/B/C/D → cp/potential/bystander/single，各 +3
 */

const QUIZ = {
  code: 'love_qualified',
  title: '测测你配谈恋爱吗',
  subtitle: '是过路寡王陪跑人 or 天选 CP 诱捕器？',
  contentVersion: 2,
  description:
    '有人天生桃花体质，有人总在陪跑错过 🍑\n' +
    '8 道题测测你此刻的恋爱段位。本测试纯属趣味，仅供娱乐。',
  category: 'relationship',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '测我的恋爱段位 🍑', optionsRandomize: false, typeMapping: 'generic', resultType: 'love_qualified' },
  dimensions: [
    { code: 'cp', name: '天选CP诱捕器', minScore: 0, maxScore: 24, description: '桃花体质，谈恋爱信手拈来' },
    { code: 'potential', name: '潜力股选手', minScore: 0, maxScore: 24, description: '实力在线，只差对的人' },
    { code: 'bystander', name: '过路陪跑人', minScore: 0, maxScore: 24, description: '总在暧昧，总在错过' },
    { code: 'single', name: '单身贵族', minScore: 0, maxScore: 24, description: '主动单身，一个人很精彩' }
  ],
  questions: [
    { content: '你觉得谈恋爱最需要什么？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '我这种自带吸引力的体质', value: 'A', scores: { cp: 3 } },
      { content: '遇到对的人，加上自己够好', value: 'B', scores: { potential: 3 } },
      { content: '缘分，可惜缘分总差一点', value: 'C', scores: { bystander: 3 } },
      { content: '不太需要，单身也挺好', value: 'D', scores: { single: 3 } }
    ]},
    { content: '面对心动的人，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '主动出击，节奏我来拿捏', value: 'A', scores: { cp: 3 } },
      { content: '慢慢靠近，找准时机再表达', value: 'B', scores: { potential: 3 } },
      { content: '默默喜欢，等对方先动', value: 'C', scores: { bystander: 3 } },
      { content: '心动？我更想自己待着', value: 'D', scores: { single: 3 } }
    ]},
    { content: '你的恋爱史，更像哪一种？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '桃花不断，谈得甜甜的', value: 'A', scores: { cp: 3 } },
      { content: '谈过，认真投入也用心过', value: 'B', scores: { potential: 3 } },
      { content: '总在暧昧，总在错过', value: 'C', scores: { bystander: 3 } },
      { content: '母胎或佛系，无所谓', value: 'D', scores: { single: 3 } }
    ]},
    { content: '朋友眼里的你是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '很会撩，恋爱天赋型选手', value: 'A', scores: { cp: 3 } },
      { content: '潜力股，就差一个对象', value: 'B', scores: { potential: 3 } },
      { content: '老好人，总当红娘或备胎', value: 'C', scores: { bystander: 3 } },
      { content: '独立又自我的那一个', value: 'D', scores: { single: 3 } }
    ]},
    { content: '有人追你的时候，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '游刃有余，进退自如', value: 'A', scores: { cp: 3 } },
      { content: '认真考虑，慎重回应', value: 'B', scores: { potential: 3 } },
      { content: '手足无措，容易搞砸', value: 'C', scores: { bystander: 3 } },
      { content: '礼貌婉拒，谢谢不用', value: 'D', scores: { single: 3 } }
    ]},
    { content: '你理想中的关系是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '甜蜜黏糊，天天腻在一起', value: 'A', scores: { cp: 3 } },
      { content: '势均力敌，一起变得更好', value: 'B', scores: { potential: 3 } },
      { content: '有就行，别太麻烦', value: 'C', scores: { bystander: 3 } },
      { content: '保持距离，各自精彩', value: 'D', scores: { single: 3 } }
    ]},
    { content: '此刻单身的你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '只是暂时，桃花随时会来', value: 'A', scores: { cp: 3 } },
      { content: '在变好，等一个对的人', value: 'B', scores: { potential: 3 } },
      { content: '想脱单，却总差临门一脚', value: 'C', scores: { bystander: 3 } },
      { content: '主动选择，享受自由', value: 'D', scores: { single: 3 } }
    ]},
    { content: '说实话，你现在想谈恋爱吗？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '非常想，而且很有信心', value: 'A', scores: { cp: 3 } },
      { content: '有点想，顺其自然', value: 'B', scores: { potential: 3 } },
      { content: '想，但没什么把握', value: 'C', scores: { bystander: 3 } },
      { content: '不想，一个人很好', value: 'D', scores: { single: 3 } }
    ]}
  ]
}

// __APPEND_LOVE_QUAL__

const TYPES = {
  cp: { label: '天选 CP 诱捕器 🍑', desc: '你就是天生谈恋爱的料，桃花指数 99%。会撩、会哄、会把感情越捂越甜，恋爱在你手里像开了简单模式。表面佛系，其实随手就能收获一片好感。这种"一谈一个准"的体质全场罕见——请把天赋用在对的人身上，别祸害无辜。' },
  potential: { label: '潜力股恋爱选手 🌱', desc: '你是被严重低估的潜力股，桃花指数 70%。真心和实力都在线，只差一个对的人和一点点勇气。表面单身，其实是在偷偷变好、攒着大招。好饭不怕晚——你的春天，可能就差你主动迈出的那一步。' },
  bystander: { label: '过路寡王陪跑人 🏃', desc: '桃花指数 40%，你总在暧昧里打转、在错过里叹气：喜欢的人不喜欢你，喜欢你的你没感觉。表面老好人，常年担任红娘或备胎，其实心里也很想被爱一次。真的不是你不够好，是还没轮到你上场——下次别只当观众了。' },
  single: { label: '单身贵族本族 👑', desc: '桃花指数 20%，但你是主动选择单身的那种精彩。有热爱、有圈子、有自己的节奏，一个人过得有声有色，绝不为脱单将就。表面高冷，其实心门只是关着、没锁。若有人能让你觉得"两个人更好"，记得别急着拒绝。' }
}

const DIMS = {
  cp: { zh: '天选CP诱捕器', copy: '天选CP诱捕器：桃花体质，谈恋爱信手拈来' },
  potential: { zh: '潜力股选手', copy: '潜力股选手：实力在线，只差对的人' },
  bystander: { zh: '过路陪跑人', copy: '过路陪跑人：总在暧昧，总在错过' },
  single: { zh: '单身贵族', copy: '单身贵族：主动单身，一个人很精彩' }
}

const CATCHPHRASES = {
  cp: '谈恋爱嘛，我熟。',
  potential: '我很好，只是还在等对的人。',
  bystander: '又是陪跑的一天，呜。',
  single: '一个人，也可以很精彩。'
}

const CONTENT: Record<string, any> = {
  cp: {
    intro: '你天生懂怎么让人心动——一个眼神拿捏、一句话到位，暧昧到确定关系行云流水。别人为脱单发愁，你在挑选。恋爱在你这儿就是天赋技能。唯一的功课是：把这份甜，专一地留给那个值得的人。', quote: '「谈恋爱嘛，我熟。」',
    characteristics: ['桃花体质', '会撩会哄', '情感自信'],
    strengths: [ { name: '天然吸引力', desc: '走到哪都不缺心动的人。' }, { name: '高情商相处', desc: '懂得让关系保鲜升温。' }, { name: '主动果敢', desc: '喜欢就上，不扭捏。' } ],
    weaknesses: [ { name: '选择太多', desc: '桃花太旺，反而难定下来。' }, { name: '易被质疑', desc: '太会来事，容易被说"花"。' } ],
    relationship: '你是关系里的甜蜜担当；认定一个人时，把专一也拿出来。',
    bestMatches: [ { type: 'potential', name: '潜力股选手' } ]
  },
  potential: {
    intro: '你条件不差、真心也够，只是习惯了慢慢来、等对的时机。好机会常常因为你的一句"再看看"擦肩而过。其实你缺的从来不是魅力，是那一点点主动的勇气。勇敢一次，你的桃花可能就集体上线了。', quote: '「我很好，只是还在等对的人。」',
    characteristics: ['真诚可靠', '成长型', '慢热但走心'],
    strengths: [ { name: '真心实意', desc: '一旦认真就全力以赴。' }, { name: '不断变好', desc: '把自己经营得越来越好。' }, { name: '稳定长情', desc: '适合走进长期关系。' } ],
    weaknesses: [ { name: '略被动', desc: '好机会常因犹豫溜走。' }, { name: '想太多', desc: '在意得失，迟迟不表达。' } ],
    relationship: '你会是很好的伴侣；遇到心动的人，勇敢一点、主动一点。',
    bestMatches: [ { type: 'cp', name: '天选CP诱捕器' } ]
  },
  bystander: {
    intro: '你总是那个默默付出、又默默退场的人——帮朋友牵线一流，轮到自己就卡壳。喜欢藏着不说，等鼓起勇气时对方已经名花有主。这真不怪你，你只是太温柔、太怕打扰。下一次，请把"喜欢"大声说出来一次试试。', quote: '「又是陪跑的一天，呜。」',
    characteristics: ['被动', '容易错过', '心软'],
    strengths: [ { name: '温柔体贴', desc: '总为别人着想。' }, { name: '真诚不套路', desc: '感情里从不玩心机。' }, { name: '耐心长情', desc: '愿意慢慢等、慢慢暖。' } ],
    weaknesses: [ { name: '太被动', desc: '习惯等待，容易痛失机会。' }, { name: '不敢表达', desc: '把喜欢藏着，直到错过。' } ],
    relationship: '你值得更主动地被爱，也值得更勇敢地去爱——下次别只当红娘了。',
    bestMatches: [ { type: 'single', name: '单身贵族' } ]
  },
  single: {
    intro: '你把一个人的日子过得热气腾腾——有爱好、有朋友、有掌控感，单身对你是选择不是将就。你不缺人追，只是宁缺毋滥。这份清醒很酷，但也别把心门锁死：能让你觉得"两个人更好"的人，值得你破一次例。', quote: '「一个人，也可以很精彩。」',
    characteristics: ['独立自洽', '主动单身', '热爱生活'],
    strengths: [ { name: '独立自足', desc: '不靠恋爱定义幸福。' }, { name: '生活丰盈', desc: '有热爱、有圈子、有节奏。' }, { name: '清醒不将就', desc: '宁缺毋滥，标准清晰。' } ],
    weaknesses: [ { name: '略显封闭', desc: '太舒适，容易关上心门。' }, { name: '不易妥协', desc: '习惯自我，磨合需练习。' } ],
    relationship: '你一个人很好；若有人能让你觉得"两个人更好"，别急着拒绝。',
    bestMatches: [ { type: 'bystander', name: '过路陪跑人' } ]
  }
}

const INTRO = {
  quote: '「你配不配谈恋爱？先看看你此刻的段位。」',
  intro: '这是一份纯趣味的"恋爱段位"测试——照见你此刻的桃花状态与恋爱姿态。别当真，图个乐 🍑。'
}

export const LOVE_QUALIFIED_MODULE = {
  quiz: QUIZ,
  mapping: 'generic' as const,
  types: TYPES,
  dims: DIMS,
  content: CONTENT,
  catchphrases: CATCHPHRASES,
  intro: INTRO
}
