/**
 * 自包含测试模块：纯爱浓度测试（pure_love）· 情感趣味类
 * 4 型：精神纯爱 / 顶配纯爱 / 不够纯 / 有点脏（generic 最高分映射）
 * 计分：每题 A/B/C/D → spirit/top/mid/dirty，各 +3
 */

const QUIZ = {
  code: 'pure_love',
  title: '纯爱浓度测试',
  subtitle: '你在感情中是纯 or 欲 or 脏？',
  contentVersion: 2,
  description:
    '爱情里的浓度因人而异，没有高低对错，只有属于你的那把刻度尺 💗\n' +
    '8 道情境题，测出你的纯爱浓度。本测试纯属趣味，仅供娱乐。',
  category: 'relationship',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '测我的纯爱浓度 💗', optionsRandomize: false, typeMapping: 'generic', resultType: 'pure_love' },
  dimensions: [
    { code: 'spirit', name: '精神纯爱', minScore: 0, maxScore: 24, description: '灵魂共鸣至上，牵手胜过一切' },
    { code: 'top', name: '顶配纯爱', minScore: 0, maxScore: 24, description: '精神与陪伴并重，认真投入' },
    { code: 'mid', name: '不够纯', minScore: 0, maxScore: 24, description: '被现实磨过，开始权衡' },
    { code: 'dirty', name: '有点脏', minScore: 0, maxScore: 24, description: '只享受当下，开心就好' }
  ],
  questions: [
    { content: '谈恋爱，你最看重哪一样？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '精神共鸣，灵魂伴侣', value: 'A', scores: { spirit: 3 } },
      { content: '互相陪伴，日常温暖', value: 'B', scores: { top: 3 } },
      { content: '身体吸引，化学反应', value: 'C', scores: { mid: 3 } },
      { content: '开心就好，不用想太多', value: 'D', scores: { dirty: 3 } }
    ]},
    { content: '看到喜欢的人，你的第一反应是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '脸红心跳，不敢直视', value: 'A', scores: { spirit: 3 } },
      { content: '想靠近，想更了解 TA', value: 'B', scores: { top: 3 } },
      { content: '想抱抱，想亲亲', value: 'C', scores: { mid: 3 } },
      { content: '直接冲，先撩了再说', value: 'D', scores: { dirty: 3 } }
    ]},
    { content: '你能接受柏拉图式恋爱吗？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '完全可以，精神恋爱最浪漫', value: 'A', scores: { spirit: 3 } },
      { content: '可以，但也想要拥抱与陪伴', value: 'B', scores: { top: 3 } },
      { content: '有点难，亲密接触也很重要', value: 'C', scores: { mid: 3 } },
      { content: '不太行，我比较看重感觉', value: 'D', scores: { dirty: 3 } }
    ]},
    { content: '你觉得暧昧期最迷人的是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '互相试探的心动感', value: 'A', scores: { spirit: 3 } },
      { content: '慢慢靠近的温柔感', value: 'B', scores: { top: 3 } },
      { content: '若即若离的拉扯感', value: 'C', scores: { mid: 3 } },
      { content: '直接挑明，别磨叽', value: 'D', scores: { dirty: 3 } }
    ]},
    { content: '恋爱后，你会把对方设成壁纸吗？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '会，想天天看到 TA', value: 'A', scores: { spirit: 3 } },
      { content: '会，设成聊天背景刚刚好', value: 'B', scores: { top: 3 } },
      { content: '不太会，觉得有点羞耻', value: 'C', scores: { mid: 3 } },
      { content: '看心情，无所谓', value: 'D', scores: { dirty: 3 } }
    ]},
    { content: '你觉得"纯爱"是什么意思？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '一心一意，只爱一个人', value: 'A', scores: { spirit: 3 } },
      { content: '真诚投入，认真对待', value: 'B', scores: { top: 3 } },
      { content: '天真浪漫，但也现实', value: 'C', scores: { mid: 3 } },
      { content: '不太懂，也不想深究', value: 'D', scores: { dirty: 3 } }
    ]},
    { content: '如果对方说"我们先慢慢来"，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '完全理解，尊重 TA 的节奏', value: 'A', scores: { spirit: 3 } },
      { content: '有点着急，但愿意等', value: 'B', scores: { top: 3 } },
      { content: '会怀疑是不是没那么喜欢我', value: 'C', scores: { mid: 3 } },
      { content: '无所谓，顺其自然', value: 'D', scores: { dirty: 3 } }
    ]},
    { content: '关于"心动"，哪句最像你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '一句话就能记一辈子', value: 'A', scores: { spirit: 3 } },
      { content: '日久生情，细水长流', value: 'B', scores: { top: 3 } },
      { content: '新鲜感一过就容易平淡', value: 'C', scores: { mid: 3 } },
      { content: '心动很短，快乐要紧', value: 'D', scores: { dirty: 3 } }
    ]}
  ]
}

// __APPEND_PURE_LOVE__

const TYPES = {
  spirit: { label: '精神纯爱 💗', desc: '你是纯爱界的天花板，浓度 99%。别人谈恋爱，你是在谈灵魂；牵一次手能回味一星期，一句"晚安"能循环播放到天亮。表面云淡风轻，其实心里早已烟花绽放。这种把爱情供在心尖上的人，一百个里挑不出三个——请务必守护好你这份稀有的浪漫。' },
  top: { label: '顶配纯爱 💞', desc: '你是纯爱战士本人，浓度 75%。既要灵魂共振，也要抱抱亲亲，浪漫和烟火你全都要还都能要到。表面稳重，其实是个愿意为爱认真到底的行动派。恋爱里的你，就是那种"谈了都说好"的顶配款——稳稳的幸福，最难得。' },
  mid: { label: '不够纯 🌗', desc: '你的纯爱浓度 50%，被现实温柔地磨过一遍。不是不信爱情，只是学会了先看清再心动——嘴上说"随缘"，心里其实门儿清。你清醒得让人心疼，偶尔也允许自己再天真一次，好吗？' },
  dirty: { label: '有点脏 😏', desc: '恭喜，你已进阶恋爱老手，纯爱浓度 25%。爱情的各种味道你都尝过，不再执着永远，只享受此刻的心动。表面洒脱"开心就好"，其实是把认真藏得很深、怕又受伤。遇到真正对的人时，别急着装酷——你值得再奋不顾身一次。' }
}

const DIMS = {
  spirit: { zh: '精神纯爱', copy: '精神纯爱：灵魂共鸣至上，牵手胜过一切' },
  top: { zh: '顶配纯爱', copy: '顶配纯爱：精神与陪伴并重，认真投入' },
  mid: { zh: '不够纯', copy: '不够纯：被现实磨过，开始权衡' },
  dirty: { zh: '有点脏', copy: '有点脏：只享受当下，开心就好' }
}

const CATCHPHRASES = {
  spirit: '牵手，就是我能想到最浪漫的事。',
  top: '认真爱你，也认真陪你。',
  mid: '相信爱情，但也没那么天真了。',
  dirty: '心动很短，开心要紧。'
}

const CONTENT: Record<string, any> = {
  spirit: {
    intro: '你是那种会因为对方一句话记一整年的人。牵手时的心跳、对视时的脸红，对你来说比什么都珍贵。你把爱情当信仰，把喜欢的人放进滤镜里反复擦亮——这份不掺杂质的浪漫，如今真的不多见了。', quote: '「牵手，就是我能想到最浪漫的事。」',
    characteristics: ['专一深情', '重精神共鸣', '浪漫理想主义'],
    strengths: [ { name: '一心一意', desc: '认定一个人就全心全意。' }, { name: '情感细腻', desc: '一个眼神一句话都能记很久。' }, { name: '忠诚可靠', desc: '在感情里稳定而踏实。' } ],
    weaknesses: [ { name: '易理想化', desc: '把对方想得太完美，容易失落。' }, { name: '过度投入', desc: '有时忘了留一点爱给自己。' } ],
    relationship: '你是让人安心的伴侣；记得爱情之外，也别弄丢自己的生活。',
    bestMatches: [ { type: 'top', name: '顶配纯爱' } ]
  },
  top: {
    intro: '你谈恋爱从不敷衍——既想和 TA 聊到深夜，也想抱着一起看剧睡着。浪漫和日常你都要，还都能经营得很好。朋友分手时第一个来找你取经，因为你就是那个"把恋爱谈明白了"的人。', quote: '「认真爱你，也认真陪你。」',
    characteristics: ['认真投入', '精神陪伴并重', '踏实付出'],
    strengths: [ { name: '真诚用心', desc: '谈恋爱从不敷衍。' }, { name: '平衡感强', desc: '浪漫与现实都能兼顾。' }, { name: '愿意经营', desc: '把关系当成需要用心的事。' } ],
    weaknesses: [ { name: '要求较高', desc: '既要精神又要陪伴，偶尔累。' }, { name: '容易操心', desc: '太在意关系，患得患失。' } ],
    relationship: '你是理想的长期伴侣；给彼此留点空间，会更轻松。',
    bestMatches: [ { type: 'spirit', name: '精神纯爱' } ]
  },
  mid: {
    intro: '你不是不相信爱情，只是被生活上过几课。心动之前会先在脑子里过一遍利弊，嘴上"都行"，心里其实早有答案。你的清醒是铠甲，但偶尔卸下来一次，可能会遇到意外的惊喜。', quote: '「相信爱情，但也没那么天真了。」',
    characteristics: ['现实清醒', '会权衡', '不轻易上头'],
    strengths: [ { name: '理智成熟', desc: '不被爱情冲昏头脑。' }, { name: '边界清晰', desc: '知道自己要什么。' }, { name: '独立自持', desc: '不把幸福全押在别人身上。' } ],
    weaknesses: [ { name: '略显防备', desc: '算得太清，容易少了心动。' }, { name: '难全情投入', desc: '总留一手，错过深度联结。' } ],
    relationship: '你清醒又独立；偶尔放下算计，让自己再天真一次也无妨。',
    bestMatches: [ { type: 'top', name: '顶配纯爱' } ]
  },
  dirty: {
    intro: '你把恋爱这件事看得很开——见过太多，也就不再为"永远"焦虑，只享受此刻的怦然。别人以为你花，其实你只是懒得敷衍不喜欢的人。真遇到让你想认真的那个，你会比谁都上头。', quote: '「心动很短，开心要紧。」',
    characteristics: ['洒脱随性', '享受当下', '不纠结'],
    strengths: [ { name: '轻松自在', desc: '不给自己和对方压力。' }, { name: '经验丰富', desc: '懂得如何相处得舒服。' }, { name: '拿得起放得下', desc: '不内耗、不纠缠。' } ],
    weaknesses: [ { name: '缺乏深度', desc: '习惯浅尝，难走进真心。' }, { name: '回避认真', desc: '用洒脱躲开受伤的风险。' } ],
    relationship: '你相处起来很轻松；遇到对的人时，别怕认真一次。',
    bestMatches: [ { type: 'mid', name: '不够纯' } ]
  }
}

const INTRO = {
  quote: '「你怎么爱，就藏着你是怎样的人。」',
  intro: '这是一份纯趣味的"纯爱浓度"测试——用几道情境题，映射你在感情里的浓度与姿态。别太认真，图个开心就好 💗。'
}

export const PURE_LOVE_MODULE = {
  quiz: QUIZ,
  mapping: 'generic' as const,
  types: TYPES,
  dims: DIMS,
  content: CONTENT,
  catchphrases: CATCHPHRASES,
  intro: INTRO
}
