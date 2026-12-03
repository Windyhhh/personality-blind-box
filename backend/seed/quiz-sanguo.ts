/**
 * 自包含测试模块：三国人格测试（sanguo_persona）· 画像匹配型玩法（mapping: 'profile'）
 * 7 道乱世情景题 → 4 维（枭雄/仁德/智谋/守成）→ 与四位三国人物原型匹配。
 */

const QUIZ = {
  code: 'sanguo_persona',
  title: '三国人格测试',
  subtitle: '生逢乱世，你更像三国里的谁？',
  description:
    '东汉末年，天下大乱，群雄并起 ⚔️\n' +
    '7 道情景题，看看你更像曹操、刘备、诸葛亮还是孙权。本测试纯属趣味。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '揭晓我的三国人格 ⚔️', optionsRandomize: false, resultType: 'sanguo_persona' },
  dimensions: [
    { code: 'ambition', name: '枭雄', minScore: 0, maxScore: 13, description: '雄心 / 果决 / 逐鹿天下' },
    { code: 'virtue', name: '仁德', minScore: 0, maxScore: 14, description: '仁厚 / 得人心 / 以德服人' },
    { code: 'wit', name: '智谋', minScore: 0, maxScore: 14, description: '谋略 / 算无遗策 / 运筹帷幄' },
    { code: 'steady', name: '守成', minScore: 0, maxScore: 14, description: '沉稳 / 老练 / 稳中图强' }
  ],
  questions: [
    { content: '身逢乱世，你的第一目标是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '逐鹿天下，成就霸业', value: 'A', scores: { ambition: 2 } },
      { content: '施行仁政，收拢人心', value: 'B', scores: { virtue: 2 } },
      { content: '运筹帷幄，决胜千里', value: 'C', scores: { wit: 2 } },
      { content: '守住基业，稳中图强', value: 'D', scores: { steady: 2 } }
    ]},
    { content: '招揽人才，你靠？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '唯才是举，不拘一格', value: 'A', scores: { ambition: 2 } },
      { content: '以诚相待，三顾茅庐', value: 'B', scores: { virtue: 2 } },
      { content: '以谋略与见识折服对方', value: 'C', scores: { wit: 2 } },
      { content: '论资排辈，稳妥用人', value: 'D', scores: { steady: 2 } }
    ]},
    { content: '面对背叛，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '宁我负人，绝不手软', value: 'A', scores: { ambition: 2 } },
      { content: '以德报怨，感化对方', value: 'B', scores: { virtue: 2 } },
      { content: '将计就计，反将一军', value: 'C', scores: { wit: 2 } },
      { content: '隐忍不发，静观其变', value: 'D', scores: { steady: 2 } }
    ]},
    { content: '打仗时你更信？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '兵贵神速，出奇制胜', value: 'A', scores: { ambition: 1, wit: 1 } },
      { content: '得道多助，师出有名', value: 'B', scores: { virtue: 2 } },
      { content: '妙计连环，不战而屈人之兵', value: 'C', scores: { wit: 2 } },
      { content: '稳扎稳打，步步为营', value: 'D', scores: { steady: 2 } }
    ]},
    { content: '别人如何评价你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '枭雄之姿，能力超群', value: 'A', scores: { ambition: 2 } },
      { content: '仁厚待人，很得人心', value: 'B', scores: { virtue: 2 } },
      { content: '神机妙算，算无遗策', value: 'C', scores: { wit: 2 } },
      { content: '沉稳老练，靠得住', value: 'D', scores: { steady: 2 } }
    ]},
    { content: '面对一个诱惑巨大的机会，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '果断拿下，机不可失', value: 'A', scores: { ambition: 2 } },
      { content: '先看是否合乎道义', value: 'B', scores: { virtue: 2 } },
      { content: '权衡利弊，谋定而后动', value: 'C', scores: { wit: 2 } },
      { content: '稳妥为上，不冒无谓的险', value: 'D', scores: { steady: 2 } }
    ]},
    { content: '你希望被后世如何记住？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '一代枭雄，功盖当世', value: 'A', scores: { ambition: 2 } },
      { content: '仁德之君，万民爱戴', value: 'B', scores: { virtue: 2 } },
      { content: '千古智者，神机妙算', value: 'C', scores: { wit: 2 } },
      { content: '守成明主，基业长青', value: 'D', scores: { steady: 2 } }
    ]}
  ]
}

const TYPES = {
  caocao: { label: '⚔️ 曹操型', desc: '你是"宁教我负天下人"的乱世枭雄——雄才大略、果决狠辣，为达目标敢走别人不敢走的路。你唯才是举、不拘小节，是天生的开创者。你的野心是最强的引擎，只是记得：能力越大，越要给自己留一分底线与温度。' },
  liubei: { label: '🕊️ 刘备型', desc: '你是以仁德立身的人心收割机——真诚、宽厚、重情义，靠一颗真心聚拢了一群愿意为你卖命的人。你未必最强，却最得人心。你的仁厚是最大的软实力，只是别一味隐忍，该亮剑时也要亮剑。' },
  zhugeliang: { label: '🪶 诸葛亮型', desc: '你是运筹帷幄的顶级智囊——料事如神、算无遗策，凡事想在前头、谋定后动。你追求尽善尽美，是团队里"有你在就安心"的定海神针。你的智谋无双，只是别把所有担子都往自己身上扛，鞠躬尽瘁也要顾惜自己。' },
  sunquan: { label: '🛡️ 孙权型', desc: '你是稳字当头的守成之主——沉着、老练、审时度势，既有守住基业的定力，也有伺机进取的野心。你不冒进也不保守，最懂"稳中求胜"。你的成熟是最大的优势，只是偶尔也可以再大胆一点，机会往往留给敢下注的人。' }
}

const PROTOTYPES: Array<{ key: string; weights: Record<string, number> }> = [
  { key: 'caocao', weights: { ambition: 2.5 } },
  { key: 'liubei', weights: { virtue: 2.5 } },
  { key: 'zhugeliang', weights: { wit: 2.5 } },
  { key: 'sunquan', weights: { steady: 2.5, ambition: 0.5 } }
]

const CATCHPHRASES = {
  caocao: '宁教我负天下人，休教天下人负我。',
  liubei: '勿以恶小而为之，勿以善小而不为。',
  zhugeliang: '谋事在人，成事在天。',
  sunquan: '生子当如孙仲谋。'
}

const DIMS = {
  ambition: { zh: '枭雄', copy: '越高越有雄心与果决，敢为常人所不敢。' },
  virtue: { zh: '仁德', copy: '越高越仁厚重情，靠真心聚拢人心。' },
  wit: { zh: '智谋', copy: '越高越擅谋略，凡事想在前头、谋定后动。' },
  steady: { zh: '守成', copy: '越高越沉稳老练，最懂稳中求胜。' }
}

export const SANGUO_MODULE = {
  quiz: QUIZ,
  mapping: 'profile' as const,
  types: TYPES,
  prototypes: PROTOTYPES,
  catchphrases: CATCHPHRASES,
  dims: DIMS,
  intro: { intro: '烽烟四起，你立于乱世的十字路口……', quote: '“天下大势，分久必合，合久必分。而你，将走哪条路？”' }
}
