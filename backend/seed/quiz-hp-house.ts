/**
 * 自包含测试模块：哈利波特分院测试（hp_house）· 画像匹配型玩法（mapping: 'profile'）
 * 7 道情景题 → 4 维（勇气/野心/智慧/忠诚）→ 与四学院原型匹配，分入最像的学院。
 */

const QUIZ = {
  code: 'hp_house',
  title: '哈利波特分院测试',
  subtitle: '分院帽会把你分到哪个学院？',
  description:
    '一封猫头鹰送来的录取信，把你带进了霍格沃茨 🏰\n' +
    '戴上分院帽，7 道情景题，看看你属于格兰芬多、斯莱特林、拉文克劳还是赫奇帕奇。本测试纯属趣味。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '戴上分院帽 🎩', optionsRandomize: false, resultType: 'hp_house' },
  dimensions: [
    { code: 'bravery', name: '勇气', minScore: 0, maxScore: 13, description: '无畏 / 见义勇为 / 敢闯敢拼' },
    { code: 'ambition', name: '野心', minScore: 0, maxScore: 13, description: '目标感 / 掌控欲 / 出人头地' },
    { code: 'wisdom', name: '智慧', minScore: 0, maxScore: 14, description: '博学 / 理性 / 好奇求知' },
    { code: 'loyalty', name: '忠诚', minScore: 0, maxScore: 14, description: '真诚 / 重情义 / 守护他人' }
  ],
  questions: [
    { content: '开学第一天，面对陌生的城堡，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '兴奋地想马上冲去探索每个角落', value: 'A', scores: { bravery: 2 } },
      { content: '盘算着怎么在这里出人头地', value: 'B', scores: { ambition: 2 } },
      { content: '先去图书馆了解学校的规则与历史', value: 'C', scores: { wisdom: 2 } },
      { content: '找几个投缘的人，先交上朋友', value: 'D', scores: { loyalty: 2 } }
    ]},
    { content: '魔药课分组，你通常是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '第一个上手尝试，哪怕会炸锅', value: 'A', scores: { bravery: 2 } },
      { content: '主导分工，确保拿到高分', value: 'B', scores: { ambition: 2 } },
      { content: '负责查配方、纠错的那个', value: 'C', scores: { wisdom: 2 } },
      { content: '打下手、顺便照顾组员情绪', value: 'D', scores: { loyalty: 2 } }
    ]},
    { content: '看到有人被欺负，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '冲上去，直接护住对方', value: 'A', scores: { bravery: 2 } },
      { content: '记在心里，找机会让施暴者付出代价', value: 'B', scores: { ambition: 1, bravery: 1 } },
      { content: '先观察，找最有效的方式解决', value: 'C', scores: { wisdom: 2 } },
      { content: '陪着受害者，给ta支持', value: 'D', scores: { loyalty: 2 } }
    ]},
    { content: '如果能拥有一种魔法天赋，你最想要？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '无所畏惧的战斗天赋', value: 'A', scores: { bravery: 2 } },
      { content: '能影响他人、掌控局面的魅力', value: 'B', scores: { ambition: 2 } },
      { content: '洞悉一切的博学与预见', value: 'C', scores: { wisdom: 2 } },
      { content: '治愈与守护身边人的力量', value: 'D', scores: { loyalty: 2 } }
    ]},
    { content: '面对一条你觉得不合理的校规，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '该破就破，对的事就去做', value: 'A', scores: { bravery: 2 } },
      { content: '研究规则漏洞，为我所用', value: 'B', scores: { ambition: 2 } },
      { content: '先搞懂它为什么存在', value: 'C', scores: { wisdom: 2 } },
      { content: '遵守，除非它伤害到我的朋友', value: 'D', scores: { loyalty: 2 } }
    ]},
    { content: '同学想抄你的作业，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '不给，但陪ta一起补到会', value: 'A', scores: { loyalty: 1, bravery: 1 } },
      { content: '给，顺便让ta欠我一个人情', value: 'B', scores: { ambition: 2 } },
      { content: '给ta讲懂，比抄更有用', value: 'C', scores: { wisdom: 2 } },
      { content: '二话不说就给，朋友嘛', value: 'D', scores: { loyalty: 2 } }
    ]},
    { content: '你希望毕业时被同学记住为？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '最勇敢的那一个', value: 'A', scores: { bravery: 2 } },
      { content: '最有出息、最成功的那一个', value: 'B', scores: { ambition: 2 } },
      { content: '最聪明、最有智慧的那一个', value: 'C', scores: { wisdom: 2 } },
      { content: '最仗义、最值得信赖的那一个', value: 'D', scores: { loyalty: 2 } }
    ]}
  ]
}

const TYPES = {
  gryffindor: { label: '🦁 格兰芬多 Gryffindor', desc: '勇气、胆识、骑士精神——这就是你。你敢做别人不敢做的事，见义勇为几乎是本能，认定对的就一往无前。你可能会冲动，但那份热血正是格兰芬多的灵魂。哈利、赫敏、罗恩都在这里等你。' },
  slytherin: { label: '🐍 斯莱特林 Slytherin', desc: '有野心、有手腕、目标感极强——你天生就懂得如何抵达自己想去的地方。你未必冷酷，只是比别人更清醒地知道自己要什么。用好这份雄心，你会走得很远；别让它盖过了你的底线。' },
  ravenclaw: { label: '🦅 拉文克劳 Ravenclaw', desc: '智慧、好奇、理性至上——你相信"任何问题都能靠脑子解决"。你享受求知本身，遇事先想清楚再动手。你是那种朋友有难题第一个来问的人。偶尔也允许自己"不完美地"行动一下。' },
  hufflepuff: { label: '🦡 赫奇帕奇 Hufflepuff', desc: '忠诚、真诚、重情义——你把身边人放在心上，答应的事一定做到。你不争不抢，却是最让人安心的存在。别小看温柔的力量，赫奇帕奇的人往往笑到最后，也活得最踏实。' }
}

const PROTOTYPES: Array<{ key: string; weights: Record<string, number> }> = [
  { key: 'gryffindor', weights: { bravery: 2.5, loyalty: 0.5 } },
  { key: 'slytherin', weights: { ambition: 2.5, wisdom: 0.3 } },
  { key: 'ravenclaw', weights: { wisdom: 2.5 } },
  { key: 'hufflepuff', weights: { loyalty: 2.5 } }
]

const CATCHPHRASES = {
  gryffindor: '对的事，就值得去闯。',
  slytherin: '我要的，总会到手。',
  ravenclaw: '先想明白，再出手。',
  hufflepuff: '答应你的，我一定做到。'
}

const DIMS = {
  bravery: { zh: '勇气', copy: '越高越敢闯，见义勇为几乎是本能。' },
  ambition: { zh: '野心', copy: '越高越有目标感，清楚自己要去哪。' },
  wisdom: { zh: '智慧', copy: '越高越爱先想清楚，用脑子解决问题。' },
  loyalty: { zh: '忠诚', copy: '越高越重情义，把身边人放在心上。' }
}


export const HP_HOUSE_MODULE = {
  quiz: QUIZ,
  mapping: 'profile' as const,
  types: TYPES,
  prototypes: PROTOTYPES,
  catchphrases: CATCHPHRASES,
  dims: DIMS,
  intro: { intro: '分院帽刚碰到你的头，就开始嘀咕了……', quote: '“很难，非常难。不过我知道该把你放在哪里了——”' },
  psychNote:
    '分院测试是虚构 IP 玩法，但四个学院其实对应了几种被反复研究的性格倾向：勇气≈冒险性与外向、野心≈成就动机、' +
    '智慧≈开放性与求知欲、忠诚≈宜人性与合作。用喜欢的 IP 认识自己，也是一种轻松的自我探索。'
}
