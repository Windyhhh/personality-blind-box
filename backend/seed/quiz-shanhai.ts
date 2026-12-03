/**
 * 自包含测试模块：山海经神兽测试（shanhai_beast）· 画像匹配型玩法（mapping: 'profile'）
 * 7 道情景题 → 4 维（高洁/仁厚/欲望/博学）→ 与四种山海经神兽原型匹配。
 */

const QUIZ = {
  code: 'shanhai_beast',
  title: '山海经神兽测试',
  subtitle: '你的本命神兽，是哪一只？',
  description:
    '翻开《山海经》，上古神兽纷纷现身 🐉\n' +
    '7 道情景题，看看你的本命是凤凰、麒麟、饕餮还是白泽。本测试纯属趣味。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '召唤我的本命神兽 🐉', optionsRandomize: false, resultType: 'shanhai_beast' },
  dimensions: [
    { code: 'noble', name: '高洁', minScore: 0, maxScore: 14, description: '清高自持、浴火不改其志' },
    { code: 'benevolent', name: '仁厚', minScore: 0, maxScore: 14, description: '温厚祥和、与人为善' },
    { code: 'desire', name: '欲望', minScore: 0, maxScore: 14, description: '热爱生活、坦荡不压抑' },
    { code: 'erudite', name: '博学', minScore: 0, maxScore: 14, description: '通晓万物、求知若渴' }
  ],
  questions: [
    { content: '你最向往的活法是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '浴火重生，活得高洁通透', value: 'A', scores: { noble: 2 } },
      { content: '与世温柔相待，多积善缘', value: 'B', scores: { benevolent: 2 } },
      { content: '尽情享受，绝不辜负每一刻', value: 'C', scores: { desire: 2 } },
      { content: '通晓万物，博览天下', value: 'D', scores: { erudite: 2 } }
    ]},
    { content: '面对一桌珍馐美味，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '浅尝辄止，重在意境', value: 'A', scores: { noble: 2 } },
      { content: '招呼大家一起吃才更香', value: 'B', scores: { benevolent: 2 } },
      { content: '大快朵颐，坦坦荡荡', value: 'C', scores: { desire: 2 } },
      { content: '研究每道菜的来历与做法', value: 'D', scores: { erudite: 2 } }
    ]},
    { content: '别人眼中的你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '清冷高洁，不染尘埃', value: 'A', scores: { noble: 2 } },
      { content: '温厚祥和，让人安心', value: 'B', scores: { benevolent: 2 } },
      { content: '热爱生活、活得尽兴', value: 'C', scores: { desire: 2 } },
      { content: '博学多识的"活字典"', value: 'D', scores: { erudite: 2 } }
    ]},
    { content: '遇到难题，你更靠？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '坚守本心，静待破局', value: 'A', scores: { noble: 2 } },
      { content: '和气化解，与人为善', value: 'B', scores: { benevolent: 2 } },
      { content: '先把自己照顾好，再有力气扛', value: 'C', scores: { desire: 2 } },
      { content: '查遍典籍，找到答案', value: 'D', scores: { erudite: 2 } }
    ]},
    { content: '你最看不惯的是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '同流合污、自甘堕落', value: 'A', scores: { noble: 2 } },
      { content: '冷漠无情、损人利己', value: 'B', scores: { benevolent: 2 } },
      { content: '压抑克制、总委屈自己', value: 'C', scores: { desire: 2 } },
      { content: '无知自大、不懂装懂', value: 'D', scores: { erudite: 2 } }
    ]},
    { content: '给你一种神力，你要？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '涅槃不灭的高洁之身', value: 'A', scores: { noble: 2 } },
      { content: '带来祥瑞、庇佑众生', value: 'B', scores: { benevolent: 2 } },
      { content: '吞吃万物、永不满足的胃口', value: 'C', scores: { desire: 2 } },
      { content: '通晓世间一切知识', value: 'D', scores: { erudite: 2 } }
    ]},
    { content: '你希望成为传说中的？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '浴火的凤凰', value: 'A', scores: { noble: 2 } },
      { content: '祥瑞的麒麟', value: 'B', scores: { benevolent: 2 } },
      { content: '贪吃的饕餮', value: 'C', scores: { desire: 2 } },
      { content: '博识的白泽', value: 'D', scores: { erudite: 2 } }
    ]}
  ]
}

const TYPES = {
  fenghuang: { label: '🔥 凤凰', desc: '你如浴火的凤凰——清高自持、追求通透，宁可孤独也不肯将就。你对自己有近乎洁癖的要求，跌落后总能一次次涅槃重生。你的高洁是风骨，也记得：偶尔沾一点人间烟火，不会弄脏你的光。' },
  qilin: { label: '🦌 麒麟', desc: '你如祥瑞的麒麟——温厚、仁善、与世无争，走到哪都带着让人安心的气场。你不争不抢，却总被人惦记与信赖。你的善良是天赋，也别忘了：对别人仁厚之外，也要对自己同样温柔。' },
  taotie: { label: '🍖 饕餮', desc: '你如坦荡的饕餮——热爱生活、不压抑欲望，对好吃好玩好看的一切来者不拒。你活得尽兴、情绪通透，是最有"人味儿"的存在。你的坦荡很可爱，只要懂得适度，欲望就是你热爱世界的方式。' },
  baize: { label: '📜 白泽', desc: '你如通晓万物的白泽——好奇、博学、求知若渴，脑子里装着一座图书馆。你享受"把事情弄懂"的快感，是朋友圈的百科全书。你的博学令人敬佩，也记得把知识用来温暖人，而不只是看透人。' }
}

const PROTOTYPES: Array<{ key: string; weights: Record<string, number> }> = [
  { key: 'fenghuang', weights: { noble: 2.5 } },
  { key: 'qilin', weights: { benevolent: 2.5 } },
  { key: 'taotie', weights: { desire: 2.5 } },
  { key: 'baize', weights: { erudite: 2.5 } }
]

const CATCHPHRASES = {
  fenghuang: '烈火焚身，亦不改其志。',
  qilin: '所过之处，皆是祥瑞。',
  taotie: '这世上的美味，我一样都不想错过。',
  baize: '天下之事，就没有我不知道的。'
}

const DIMS = {
  noble: { zh: '高洁', copy: '越高越清高自持，宁可孤独也不将就。' },
  benevolent: { zh: '仁厚', copy: '越高越温厚善良，自带让人安心的气场。' },
  desire: { zh: '欲望', copy: '越高越热爱生活、坦荡不压抑。' },
  erudite: { zh: '博学', copy: '越高越好奇求知，脑子里装着一座图书馆。' }
}

export const SHANHAI_MODULE = {
  quiz: QUIZ,
  mapping: 'profile' as const,
  types: TYPES,
  prototypes: PROTOTYPES,
  catchphrases: CATCHPHRASES,
  dims: DIMS,
  intro: { intro: '一卷泛黄的《山海经》在你面前自行翻开……', quote: '“上古神兽择主而现——与你心性相合的，是哪一只？”' },
  psychNote:
    '山海经神兽是借上古神话的玩法，四只神兽各自对应一种性格底色：高洁≈自我要求与理想主义、仁厚≈宜人性与利他、' +
    '欲望≈对生活的热情与不压抑、博学≈开放性与求知欲。用神兽照见自己，图个乐也图个暖。'
}
