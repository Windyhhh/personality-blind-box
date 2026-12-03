/**
 * 自包含测试模块：男女通杀指数测试（charm_kill）· 魅力趣味类
 * 4 型：男女通杀 / 只杀异性 / 只杀同性 / 魅力绝缘（generic 最高分映射）
 * 中性"魅力吸引"框架，不做性取向判定。每题 A/B/C/D → both/hetero/homo/none，各 +3
 */

const QUIZ = {
  code: 'charm_kill',
  title: '男女通杀指数测试',
  subtitle: '这该死的魅力，何处安放？',
  contentVersion: 2,
  description:
    '有的人魅力全场通吃，有的人只在某个圈子里发光 ✨\n' +
    '8 道题测测你的魅力覆盖范围。本测试纯属趣味，仅供娱乐，只谈"被谁欣赏"，不涉及任何取向判定。',
  category: 'relationship',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '测我的通杀指数 ✨', optionsRandomize: false, typeMapping: 'generic', resultType: 'charm_kill' },
  dimensions: [
    { code: 'both', name: '男女通杀', minScore: 0, maxScore: 24, description: '气场全开，谁都会被吸引' },
    { code: 'hetero', name: '只杀异性', minScore: 0, maxScore: 24, description: '异性缘极佳的心动制造机' },
    { code: 'homo', name: '只杀同性', minScore: 0, maxScore: 24, description: '同性团宠，越处越圈粉' },
    { code: 'none', name: '魅力绝缘', minScore: 0, maxScore: 24, description: '不爱营业，做自己最舒服' }
  ],
  questions: [
    { content: '你觉得自己的魅力，主要靠？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '综合气场，谁都能被我吸引', value: 'A', scores: { both: 3 } },
      { content: '外形与感觉，异性容易心动', value: 'B', scores: { hetero: 3 } },
      { content: '有趣有梗，同性爱围着我转', value: 'C', scores: { homo: 3 } },
      { content: '说不太上来，可能没什么魅力', value: 'D', scores: { none: 3 } }
    ]},
    { content: '聚会时，你通常是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '全场焦点，男女都爱找我聊', value: 'A', scores: { both: 3 } },
      { content: '异性会主动来搭话', value: 'B', scores: { hetero: 3 } },
      { content: '同性朋友拉着我不放', value: 'C', scores: { homo: 3 } },
      { content: '安静待在角落，做自己就好', value: 'D', scores: { none: 3 } }
    ]},
    { content: '别人夸你最多的是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '好相处、有魅力', value: 'A', scores: { both: 3 } },
      { content: '好看、让人心动', value: 'B', scores: { hetero: 3 } },
      { content: '有趣、够义气', value: 'C', scores: { homo: 3 } },
      { content: '靠谱、实在', value: 'D', scores: { none: 3 } }
    ]},
    { content: '面对想亲近的人，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '收放自如，气场拿捏得当', value: 'A', scores: { both: 3 } },
      { content: '精心准备，展现最好的一面', value: 'B', scores: { hetero: 3 } },
      { content: '用玩笑和默契拉近距离', value: 'C', scores: { homo: 3 } },
      { content: '容易紧张，甚至有点冷场', value: 'D', scores: { none: 3 } }
    ]},
    { content: '你觉得自己最迷人的瞬间是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '自信发光时，谁都会多看两眼', value: 'A', scores: { both: 3 } },
      { content: '温柔体贴时，异性容易沦陷', value: 'B', scores: { hetero: 3 } },
      { content: '插科打诨时，同性笑到不行', value: 'C', scores: { homo: 3 } },
      { content: '我有迷人瞬间吗？没太注意', value: 'D', scores: { none: 3 } }
    ]},
    { content: '回想一下，被表白/示好的经历？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '男女都遇到过', value: 'A', scores: { both: 3 } },
      { content: '主要来自异性', value: 'B', scores: { hetero: 3 } },
      { content: '主要是同性的偏爱', value: 'C', scores: { homo: 3 } },
      { content: '几乎没有过', value: 'D', scores: { none: 3 } }
    ]},
    { content: '你更享受哪种关注？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '来者不拒，多多益善', value: 'A', scores: { both: 3 } },
      { content: '心仪异性的注视', value: 'B', scores: { hetero: 3 } },
      { content: '好哥们好姐妹的偏爱', value: 'C', scores: { homo: 3 } },
      { content: '我不太需要被关注', value: 'D', scores: { none: 3 } }
    ]},
    { content: '用一句话形容你的气场？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '通杀全场，雨露均沾', value: 'A', scores: { both: 3 } },
      { content: '异性缘满格', value: 'B', scores: { hetero: 3 } },
      { content: '同性团宠预定', value: 'C', scores: { homo: 3 } },
      { content: '小透明一枚，主打低调', value: 'D', scores: { none: 3 } }
    ]}
  ]
}

// __APPEND_CHARM__

const TYPES = {
  both: { label: '男女通杀 ✨', desc: '你是行走的魅力发射器，走到哪都自带聚光灯。男生想跟你处成兄弟，女生想跟你做闺蜜，结果谁都先动了心。表面云淡风轻，其实全场余光都在追你。这该死的通杀气场，一百人里也难挑出一个——请合理使用，别把人心撩乱了。' },
  hetero: { label: '只杀异性 💘', desc: '你是异性缘拉满的心动制造机。一个不经意的回眸、一句随口的关心，就能让对面小鹿乱撞。表面上你没使劲，其实你的电力精准命中异性。同性顶多说你"人挺好"，异性却already 沦陷——异性魅力值 85%，稳。' },
  homo: { label: '只杀同性 🫶', desc: '你是同性团宠体质，越处越圈粉。哥们把你当亲人，姐妹拿你当宝贝，谁都想"把你娶回家（友情版）"。面对心仪异性反而突然笨拙——但没关系，能被同性偏爱到这个程度，本身就是稀缺的人格魅力。' },
  none: { label: '魅力绝缘 🧊', desc: '你是佛系魅力选手，主打一个"不营业"。不是没魅力，是懒得展示、也不在乎——你的注意力全花在让自己过得舒服上。表面小透明，其实内心一片辽阔。真正懂你的人会像挖到宝一样惊喜：原来你这么有意思。' }
}

const DIMS = {
  both: { zh: '男女通杀', copy: '男女通杀：气场全开，谁都会被吸引' },
  hetero: { zh: '只杀异性', copy: '只杀异性：异性缘极佳的心动制造机' },
  homo: { zh: '只杀同性', copy: '只杀同性：同性团宠，越处越圈粉' },
  none: { zh: '魅力绝缘', copy: '魅力绝缘：不爱营业，做自己最舒服' }
}

const CATCHPHRASES = {
  both: '这该死的魅力，走到哪杀到哪。',
  hetero: '异性缘，是我的隐藏天赋。',
  homo: '同性朋友：请把我娶回家（友情版）。',
  none: '不营业，主打一个自在。'
}

const CONTENT: Record<string, any> = {
  both: {
    intro: '你天生自带气场，进任何场子都能三分钟成为焦点。破冰、暖场、圈粉一气呵成，男女老少通吃。别人努力社交，你只是随便一站就已赢麻。你的魅力藏不住——学会把它对准真正在意的人，杀伤力更精准。', quote: '「这该死的魅力，走到哪杀到哪。」',
    characteristics: ['气场强', '高情商', '会相处'],
    strengths: [ { name: '亲和有魅力', desc: '走到哪都容易成为焦点。' }, { name: '社交自如', desc: '和不同的人都能聊得来。' }, { name: '自信从容', desc: '在关系里进退得当。' } ],
    weaknesses: [ { name: '易被误解', desc: '太受欢迎，偶尔招来闲话。' }, { name: '边界要清', desc: '雨露均沾也需守住分寸。' } ],
    relationship: '你是关系里的发光体；把注意力聚焦在真正在意的人身上，会更幸福。',
    bestMatches: [ { type: 'none', name: '魅力绝缘' } ]
  },
  hetero: {
    intro: '你在异性面前像开了美颜和 buff——一个眼神、一句关心就能让对方上头。你未必刻意，却总能不经意撩到人。同性眼里你是普通朋友，异性眼里你是月亮。这份"异性收割"天赋，用好了很甜，用歪了很危险。', quote: '「不经意间，就把人撩到了。」',
    characteristics: ['异性缘好', '懂分寸的迷人', '会照顾人'],
    strengths: [ { name: '心动制造机', desc: '总能让异性怦然。' }, { name: '体贴细腻', desc: '懂得投其所好。' }, { name: '有代入感', desc: '让人容易产生好感。' } ],
    weaknesses: [ { name: '同性稍疏', desc: '在同性圈里存在感一般。' }, { name: '易被吃醋', desc: '异性缘太好，伴侣会介意。' } ],
    relationship: '你很懂如何让心仪的人心动；也别忽略了同性友谊的价值。',
    bestMatches: [ { type: 'homo', name: '只杀同性' } ]
  },
  homo: {
    intro: '你是同性朋友圈里的团宠——有趣、仗义、越处越上头，谁都想霸占你。聚会少了你就不齐，兄弟姐妹的合照 C 位常年是你。可一遇到心动的异性，你反而突然不会做人了。别慌，这份"同性缘"本身就很了不起。', quote: '「我的兄弟/姐妹，谁都别想抢。」',
    characteristics: ['同性缘好', '有趣仗义', '够义气'],
    strengths: [ { name: '团宠体质', desc: '同性朋友格外偏爱你。' }, { name: '幽默有梗', desc: '自带气氛组属性。' }, { name: '重情重义', desc: '朋友有事你一定在。' } ],
    weaknesses: [ { name: '异性稍笨', desc: '面对心仪异性反而放不开。' }, { name: '过度仗义', desc: '对朋友太好，容易委屈自己。' } ],
    relationship: '你在友情里闪闪发光；面对喜欢的人，试着把那份自在也拿出来。',
    bestMatches: [ { type: 'hetero', name: '只杀异性' } ]
  },
  none: {
    intro: '你对"魅力营业"毫无兴趣，社交对你来说太费电。不是没有闪光点，而是你懒得表演、也不在意别人的目光。你把能量都留给了自己热爱的事。真正靠近你的人才会发现：这人怎么这么有意思，藏得也太深了。', quote: '「我的魅力，只留给懂的人。」',
    characteristics: ['低调自在', '不爱营业', '真实'],
    strengths: [ { name: '真实不做作', desc: '从不为讨好而伪装。' }, { name: '内心笃定', desc: '不靠外界关注定义自己。' }, { name: '舒服自处', desc: '独处也很自洽。' } ],
    weaknesses: [ { name: '存在感弱', desc: '容易被忽略，机会也可能溜走。' }, { name: '不爱表达', desc: '把魅力藏得太深。' } ],
    relationship: '你安静而真实；愿意的话，稍微展露一点自己，会有人惊喜地发现你。',
    bestMatches: [ { type: 'both', name: '男女通杀' } ]
  }
}

const INTRO = {
  quote: '「魅力不分对象，只分你愿不愿意展现。」',
  intro: '这是一份纯趣味的"通杀指数"测试——只谈"你会被谁欣赏"，不涉及任何取向判定。轻松一点，图个乐 ✨。'
}

export const CHARM_KILL_MODULE = {
  quiz: QUIZ,
  mapping: 'generic' as const,
  types: TYPES,
  dims: DIMS,
  content: CONTENT,
  catchphrases: CATCHPHRASES,
  intro: INTRO
}
