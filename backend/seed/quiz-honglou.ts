/**
 * 自包含测试模块：红楼梦人格测试（honglou_persona）· 画像匹配型玩法（mapping: 'profile'）
 * 7 道大观园情景题 → 4 维（敏感才情/圆融周全/精明强势/豪爽率真）→ 与四位金钗原型匹配。
 */

const QUIZ = {
  code: 'honglou_persona',
  title: '红楼梦人格测试',
  subtitle: '若入了大观园，你会是哪位？',
  description:
    '一梦入红楼，你成了大观园里的新人 🌸\n' +
    '7 道情景题，看看你更像林黛玉、薛宝钗、王熙凤还是史湘云。本测试纯属趣味。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '揭晓我的红楼身份 🌸', optionsRandomize: false, resultType: 'honglou_persona' },
  dimensions: [
    { code: 'sensitive', name: '敏感才情', minScore: 0, maxScore: 13, description: '细腻 / 才气 / 多愁善感' },
    { code: 'tactful', name: '圆融周全', minScore: 0, maxScore: 14, description: '得体 / 分寸 / 八面玲珑' },
    { code: 'shrewd', name: '精明强势', minScore: 0, maxScore: 14, description: '能干 / 掌控 / 气场强大' },
    { code: 'hearty', name: '豪爽率真', minScore: 0, maxScore: 14, description: '爽朗 / 直率 / 自来熟' }
  ],
  questions: [
    { content: '姐妹们一起赏花作诗，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '触景生情，写出最动人的句子', value: 'A', scores: { sensitive: 2 } },
      { content: '面面俱到，谁的诗都夸上两句', value: 'B', scores: { tactful: 2 } },
      { content: '暗暗盘算怎么拔得头筹', value: 'C', scores: { shrewd: 2 } },
      { content: '大大方方，输赢都爽朗一笑', value: 'D', scores: { hearty: 2 } }
    ]},
    { content: '有人当众为难你，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '心里委屈，回去偷偷落泪', value: 'A', scores: { sensitive: 2 } },
      { content: '得体化解，不伤和气', value: 'B', scores: { tactful: 2 } },
      { content: '不动声色记下，日后加倍奉还', value: 'C', scores: { shrewd: 2 } },
      { content: '当场怼回去，痛快', value: 'D', scores: { hearty: 2 } }
    ]},
    { content: '面对心动之人，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '心思细腻，一点风吹草动都往心里去', value: 'A', scores: { sensitive: 2 } },
      { content: '举止合宜，讲究分寸', value: 'B', scores: { tactful: 2 } },
      { content: '会先权衡这段关系的利弊', value: 'C', scores: { shrewd: 2 } },
      { content: '喜欢就直说，藏也藏不住', value: 'D', scores: { hearty: 2 } }
    ]},
    { content: '让你去打理一件麻烦事，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '太累心，宁愿交给别人', value: 'A', scores: { sensitive: 1, tactful: 1 } },
      { content: '八面玲珑，把各方都安抚妥帖', value: 'B', scores: { tactful: 2 } },
      { content: '雷厉风行，每个细节都把控', value: 'C', scores: { shrewd: 2 } },
      { content: '大手一挥，怎么痛快怎么来', value: 'D', scores: { hearty: 2 } }
    ]},
    { content: '别人眼中的你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '才情出众，但有点多愁善感', value: 'A', scores: { sensitive: 2 } },
      { content: '端庄稳重、滴水不漏', value: 'B', scores: { tactful: 2 } },
      { content: '精明能干、气场强大', value: 'C', scores: { shrewd: 2 } },
      { content: '爽朗大气、自来熟', value: 'D', scores: { hearty: 2 } }
    ]},
    { content: '你最看重的是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '一份懂我的知心', value: 'A', scores: { sensitive: 2 } },
      { content: '周全体面，不落人口实', value: 'B', scores: { tactful: 2 } },
      { content: '掌控局面与自身实力', value: 'C', scores: { shrewd: 2 } },
      { content: '活得痛快、问心无愧', value: 'D', scores: { hearty: 2 } }
    ]},
    { content: '你希望被记住为？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '灵气逼人的才女/才子', value: 'A', scores: { sensitive: 2 } },
      { content: '人人称道的大家闺秀/君子', value: 'B', scores: { tactful: 2 } },
      { content: '精明强干的当家人', value: 'C', scores: { shrewd: 2 } },
      { content: '豪爽仗义的性情中人', value: 'D', scores: { hearty: 2 } }
    ]}
  ]
}

const TYPES = {
  daiyu: { label: '🌙 林黛玉型', desc: '你是灵气与敏感并存的才情派——心思细腻到能听见花开花落，情感丰沛，一草一木都能牵动心绪。你看似柔弱，内里却有不肯将就的孤傲与清醒。你的敏感是天赋也是软肋：别人无心一句你能品出三层。愿你在多情之余，也学会对自己温柔一点。' },
  baochai: { label: '🌸 薛宝钗型', desc: '你是周全稳重的圆融派——懂分寸、识大体，待人接物滴水不漏，走到哪都让人如沐春风。你把情绪藏得很好，理性又体面，是长辈眼里最省心的那一个。你的周全是修养，只是别为了顾全所有人而委屈了真实的自己。' },
  xifeng: { label: '🔥 王熙凤型', desc: '你是精明强干的实力派——头脑清楚、雷厉风行，掌控局面几乎是本能，是那种"没有你还真转不动"的当家人。你气场强、手腕硬，赏罚分明。你的精明是本事，只是记得刚极易折，偶尔也给人和自己留一分余地。' },
  xiangyun: { label: '☀️ 史湘云型', desc: '你是爽朗率真的性情派——大大咧咧、自来熟，喜怒都写在脸上，从不藏着掖着。你活得痛快、心里没那么多弯弯绕，是人群里最治愈的那束光。你的率真是魅力，只是偶尔也留意一下场合，别让直爽误伤了在意你的人。' }
}

const PROTOTYPES: Array<{ key: string; weights: Record<string, number> }> = [
  { key: 'daiyu', weights: { sensitive: 2.5 } },
  { key: 'baochai', weights: { tactful: 2.5 } },
  { key: 'xifeng', weights: { shrewd: 2.5 } },
  { key: 'xiangyun', weights: { hearty: 2.5 } }
]

const CATCHPHRASES = {
  daiyu: '花谢花飞花满天，红消香断有谁怜。',
  baochai: '任是无情也动人。',
  xifeng: '机关算尽太聪明。',
  xiangyun: '英豪阔大宽宏量，从未将儿女私情略萦心上。'
}

const DIMS = {
  sensitive: { zh: '敏感才情', copy: '越高越细腻多情，才气与心绪都格外充沛。' },
  tactful: { zh: '圆融周全', copy: '越高越懂分寸、识大体，待人滴水不漏。' },
  shrewd: { zh: '精明强势', copy: '越高越能干强势，掌控局面几乎是本能。' },
  hearty: { zh: '豪爽率真', copy: '越高越爽朗直率，喜怒都写在脸上。' }
}

export const HONGLOU_MODULE = {
  quiz: QUIZ,
  mapping: 'profile' as const,
  types: TYPES,
  prototypes: PROTOTYPES,
  catchphrases: CATCHPHRASES,
  dims: DIMS,
  intro: { intro: '一僧一道携你入梦，眼前是钟鸣鼎食的大观园……', quote: '“假作真时真亦假——这一园子的人里，你是哪一个？”' },
  psychNote:
    '红楼人格是借经典 IP 的玩法，但四位金钗其实对应了几种常见的性格倾向：敏感才情≈高敏感与情绪丰沛、圆融周全≈高宜人性与自我监控、' +
    '精明强势≈高支配性与成就动机、豪爽率真≈高外向与低掩饰。用喜欢的角色照见自己，也是一种轻松的自我探索。'
}
