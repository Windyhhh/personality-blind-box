/**
 * 自包含测试模块：专属超能力测试（superpower）· 画像匹配型玩法（mapping: 'profile'）
 * 7 道情景题 → 4 维（掌控/洞察/自由/利他）→ 匹配 5 种专属超能力。
 */

const QUIZ = {
  code: 'superpower',
  title: '专属超能力测试',
  subtitle: '如果能拥有一种超能力，你的会是？',
  description:
    '命运递给你一枚发光的能力核心 🦸\n' +
    '7 道情景题，测出最契合你灵魂的那一种超能力。本测试纯属趣味。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '觉醒我的超能力 🦸', optionsRandomize: false, resultType: 'superpower' },
  dimensions: [
    { code: 'control', name: '掌控', minScore: 0, maxScore: 13, description: '主导 / 安排 / 尽在掌握' },
    { code: 'insight', name: '洞察', minScore: 0, maxScore: 13, description: '敏锐 / 看穿 / 通透' },
    { code: 'escape', name: '自由', minScore: 0, maxScore: 13, description: '逃离 / 独处 / 无拘无束' },
    { code: 'care', name: '利他', minScore: 0, maxScore: 14, description: '温暖 / 治愈 / 被人需要' }
  ],
  questions: [
    { content: '只能选一种超能力，你最想解决的困扰是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '看穿别人心里到底在想什么', value: 'A', scores: { insight: 2 } },
      { content: '让时间为我暂停，多一点掌控', value: 'B', scores: { control: 2 } },
      { content: '想消失的时候就彻底消失', value: 'C', scores: { escape: 2 } },
      { content: '治好身边人的伤痛', value: 'D', scores: { care: 2 } }
    ]},
    { content: '你最受不了的处境是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '被人误解，怎么也说不清', value: 'A', scores: { insight: 2 } },
      { content: '局面失控、身不由己', value: 'B', scores: { control: 2 } },
      { content: '被困住、动弹不得', value: 'C', scores: { escape: 2 } },
      { content: '眼睁睁看别人受苦却帮不上', value: 'D', scores: { care: 2 } }
    ]},
    { content: '拥有超能力后，你第一件想做的事？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '搞懂那些一直看不透的人', value: 'A', scores: { insight: 2 } },
      { content: '把搞砸的事重来一遍', value: 'B', scores: { control: 2 } },
      { content: '去任何我想去的地方', value: 'C', scores: { escape: 1, control: 1 } },
      { content: '去帮助真正需要帮助的人', value: 'D', scores: { care: 2 } }
    ]},
    { content: '朋友眼中的你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '很敏锐，一眼看穿套路', value: 'A', scores: { insight: 2 } },
      { content: '掌控欲强，喜欢安排', value: 'B', scores: { control: 2 } },
      { content: '自由散漫，有点抓不住', value: 'C', scores: { escape: 2 } },
      { content: '特别暖，总在照顾别人', value: 'D', scores: { care: 2 } }
    ]},
    { content: '面对麻烦，你的本能反应是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '先看清背后到底发生了什么', value: 'A', scores: { insight: 2 } },
      { content: '稳住局面，按我的节奏来', value: 'B', scores: { control: 2 } },
      { content: '溜，惹不起还躲不起？', value: 'C', scores: { escape: 2 } },
      { content: '先看看有没有人需要搭把手', value: 'D', scores: { care: 2 } }
    ]},
    { content: '你理想中的"爽"是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '洞察一切、通透明白', value: 'A', scores: { insight: 1, control: 1 } },
      { content: '一切按计划推进的掌控感', value: 'B', scores: { control: 2 } },
      { content: '无拘无束、说走就走', value: 'C', scores: { escape: 2 } },
      { content: '被人需要、被人感激', value: 'D', scores: { care: 2 } }
    ]},
    { content: '你希望超能力最终带给你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '再也不被人蒙骗', value: 'A', scores: { insight: 2 } },
      { content: '人生尽在掌握', value: 'B', scores: { control: 2 } },
      { content: '随时逃离不喜欢的一切', value: 'C', scores: { escape: 2 } },
      { content: '成为别人的一束光', value: 'D', scores: { care: 2 } }
    ]}
  ]
}

const TYPES = {
  mindread: { label: '🧠 读心术', desc: '你的超能力是「读心术」——因为你本就是个洞察高手。你敏锐、通透，能从一个眼神、一句停顿里读出别人没说出口的东西。别人在你面前几乎无所遁形。这份看穿一切的能力很爽，只是记得：有些真相，选择不拆穿也是一种温柔。' },
  timestop: { label: '⏱️ 时间静止', desc: '你的超能力是「时间静止」——因为你最渴望掌控。你讨厌失控与身不由己，喜欢一切按自己的节奏推进。让时间为你暂停，你就能永远快人一步、从容不迫。掌控感让你安心，只是别忘了：有些美好，恰恰发生在计划之外。' },
  invisible: { label: '👻 隐身遁地', desc: '你的超能力是「隐身遁地」——因为你太需要属于自己的空间。你享受独处、向往自由，想消失的时候就希望彻底不被打扰。隐身是你的充电方式，也是你的保护色。享受自由的同时，也别把真正在乎你的人一起隐藏掉。' },
  teleport: { label: '🌀 瞬间移动', desc: '你的超能力是「瞬间移动」——自由与掌控的完美结合。你既想说走就走、去任何想去的地方，又希望一切尽在自己安排。你是行动派中的行动派，机动灵活、雷厉风行。这份"想到就能到"的能力，会带你去很远的地方。' },
  heal: { label: '💗 治愈之手', desc: '你的超能力是「治愈之手」——因为你有一颗最柔软的心。你温暖、共情、见不得别人受苦，被人需要时会由衷地快乐。你是身边人的避风港与充电站。治愈别人的同时，也请把这双手偶尔留给自己——你也值得被好好照顾。' }
}

const PROTOTYPES: Array<{ key: string; weights: Record<string, number> }> = [
  { key: 'mindread', weights: { insight: 2.5 } },
  { key: 'timestop', weights: { control: 2.5 } },
  { key: 'invisible', weights: { escape: 2.5, care: -0.5 } },
  { key: 'teleport', weights: { escape: 1.5, control: 1.5 } },
  { key: 'heal', weights: { care: 2.5 } }
]

const CATCHPHRASES = {
  mindread: '你没说的，我都听见了。',
  timestop: '世界暂停，从容的只有我。',
  invisible: '别找我，我想一个人待会儿。',
  teleport: '想到了？那我已经在路上了。',
  heal: '别怕，有我在。'
}

const DIMS = {
  control: { zh: '掌控', copy: '越高越渴望主导，喜欢一切按自己的节奏来。' },
  insight: { zh: '洞察', copy: '越高越敏锐，一眼看穿别人没说出口的东西。' },
  escape: { zh: '自由', copy: '越高越向往独处与自由，想消失就彻底消失。' },
  care: { zh: '利他', copy: '越高越温暖共情，被人需要时由衷快乐。' }
}

export const SUPERPOWER_MODULE = {
  quiz: QUIZ,
  mapping: 'profile' as const,
  types: TYPES,
  prototypes: PROTOTYPES,
  catchphrases: CATCHPHRASES,
  dims: DIMS,
  intro: { intro: '午夜，一枚发光的核心落进你掌心……', quote: '“它选择了你。现在，说出你心底最想要的那种力量。”' }
}
