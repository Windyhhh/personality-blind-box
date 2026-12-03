/**
 * 自包含测试模块：恐龙人格测试（dino_persona）· 画像匹配型玩法（mapping: 'profile'）
 * 7 道情景题 → 4 维（攻击性/防御性/自由/群居）→ 与四种恐龙原型匹配。
 */

const QUIZ = {
  code: 'dino_persona',
  title: '恐龙人格测试',
  subtitle: '如果你是一只恐龙，会是哪一种？',
  description:
    '侏罗纪的风吹了过来，你变成了一只恐龙 🦕\n' +
    '7 道情景题，看看你是霸王龙、三角龙、翼龙还是迅猛龙。本测试纯属趣味。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '揭晓我的恐龙人格 🦖', optionsRandomize: false, resultType: 'dino_persona' },
  dimensions: [
    { code: 'attack', name: '攻击性', minScore: 0, maxScore: 14, description: '进取 / 威慑 / 先下手为强' },
    { code: 'defense', name: '防御性', minScore: 0, maxScore: 14, description: '稳固 / 扛事 / 守住地盘' },
    { code: 'freedom', name: '自由', minScore: 0, maxScore: 14, description: '洒脱 / 我行我素 / 天高任飞' },
    { code: 'social', name: '群居', minScore: 0, maxScore: 14, description: '合群 / 团队 / 机敏灵活' }
  ],
  questions: [
    { content: '团队起了冲突，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '正面硬刚，气势先压过去', value: 'A', scores: { attack: 2 } },
      { content: '稳住阵脚，以不变应万变', value: 'B', scores: { defense: 2 } },
      { content: '我不掺和，走自己的路', value: 'C', scores: { freedom: 2 } },
      { content: '拉着大家一起商量对策', value: 'D', scores: { social: 2 } }
    ]},
    { content: '面对一个机会/猎物，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '果断出击，先下手为强', value: 'A', scores: { attack: 2 } },
      { content: '观察等待，稳中求胜', value: 'B', scores: { defense: 2 } },
      { content: '看心情，不强求', value: 'C', scores: { freedom: 2 } },
      { content: '呼朋唤友，团队作战', value: 'D', scores: { social: 2 } }
    ]},
    { content: '你最看重的是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '实力与威慑，让人不敢惹', value: 'A', scores: { attack: 2 } },
      { content: '安全与稳固，守住我的地盘', value: 'B', scores: { defense: 2 } },
      { content: '自由与辽阔，天高任我飞', value: 'C', scores: { freedom: 2 } },
      { content: '伙伴与归属，一起才有意思', value: 'D', scores: { social: 2 } }
    ]},
    { content: '遇到强敌，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '迎上去，谁怕谁', value: 'A', scores: { attack: 2 } },
      { content: '竖起盾甲，硬扛到底', value: 'B', scores: { defense: 2 } },
      { content: '高飞远遁，惹不起躲得起', value: 'C', scores: { freedom: 2 } },
      { content: '集结同伴，群起而攻', value: 'D', scores: { social: 2 } }
    ]},
    { content: '别人眼中的你是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '有点凶，气场很强', value: 'A', scores: { attack: 2 } },
      { content: '靠谱，扛得住事', value: 'B', scores: { defense: 2 } },
      { content: '洒脱，我行我素', value: 'C', scores: { freedom: 2 } },
      { content: '合群，鬼点子还多', value: 'D', scores: { social: 2 } }
    ]},
    { content: '你理想的生活是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '站在食物链顶端，说一不二', value: 'A', scores: { attack: 2 } },
      { content: '一方安稳领地，岁月静好', value: 'B', scores: { defense: 2 } },
      { content: '想去哪去哪，无拘无束', value: 'C', scores: { freedom: 2 } },
      { content: '一群靠谱伙伴，热热闹闹', value: 'D', scores: { social: 2 } }
    ]},
    { content: '压力大时，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '找个出口，爆发出来', value: 'A', scores: { attack: 2 } },
      { content: '缩进壳里，慢慢消化', value: 'B', scores: { defense: 2 } },
      { content: '出去放风，换个环境', value: 'C', scores: { freedom: 2 } },
      { content: '找伙伴倾诉，抱团取暖', value: 'D', scores: { social: 2 } }
    ]}
  ]
}

const TYPES = {
  trex: { label: '🦖 霸王龙型', desc: '你是天生的顶级掠食者——气场强、行动快、认准目标绝不犹豫。你享受掌控局面的感觉，遇事第一反应是"上"，而不是"等"。你的攻击性是最锋利的武器，只是别让它伤到无辜。站在顶端很爽，但记得偶尔回头看看还有没有人跟得上。' },
  triceratops: { label: '🦕 三角龙型', desc: '你是最靠谱的那面盾——沉稳、耐扛、守得住。你不主动惹事，可一旦被冒犯，那三只角可不是摆设。你重视安全感与地盘，是团队里"泰山崩于前而色不变"的定海神针。你的稳，就是别人的底气。' },
  pterosaur: { label: '🦅 翼龙型', desc: '你是天空的自由派——不喜束缚、向往辽阔，讨厌被规矩和人情绑住。你洒脱、通透，能在高处看清很多别人看不到的东西。你的自由是天赋，只是别飞得太远，记得偶尔落地，人间也有值得停留的风景。' },
  velociraptor: { label: '🦖 迅猛龙型', desc: '你是最会打配合的机敏猎手——聪明、灵活、擅长团队作战。你一个人也能打，但和伙伴在一起时战斗力翻倍。你脑子转得快、点子多，是那种"有你在就安心"的队友。你的社交天赋，就是你最强的猎杀本能。' }
}

const PROTOTYPES: Array<{ key: string; weights: Record<string, number> }> = [
  { key: 'trex', weights: { attack: 2.5 } },
  { key: 'triceratops', weights: { defense: 2.5 } },
  { key: 'pterosaur', weights: { freedom: 2.5 } },
  { key: 'velociraptor', weights: { social: 2.5 } }
]

const CATCHPHRASES = {
  trex: '这片领地，我说了算。',
  triceratops: '想过我这关？先撞碎我的角再说。',
  pterosaur: '风往哪吹，我就往哪飞。',
  velociraptor: '一个不够，那就叫上兄弟。'
}

const DIMS = {
  attack: { zh: '攻击性', copy: '越高越进取，认准目标先下手为强。' },
  defense: { zh: '防御性', copy: '越高越稳固耐扛，守得住自己的地盘。' },
  freedom: { zh: '自由', copy: '越高越洒脱，讨厌被规矩和人情绑住。' },
  social: { zh: '群居', copy: '越高越合群机敏，和伙伴在一起战力翻倍。' }
}

export const DINO_MODULE = {
  quiz: QUIZ,
  mapping: 'profile' as const,
  types: TYPES,
  prototypes: PROTOTYPES,
  catchphrases: CATCHPHRASES,
  dims: DIMS,
  intro: { intro: '一阵天旋地转，你睁眼时已身处白垩纪……', quote: '“轰隆隆——你踏出的第一步，惊起了一群飞鸟。”' }
}
