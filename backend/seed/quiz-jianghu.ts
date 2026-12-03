/**
 * 自包含测试模块：江湖身份测试（jianghu_id）· 组合结局型玩法（mapping: 'combo'）
 * 穿越武侠江湖，8 道情景选择 → 4 常规身份 + 3 隐藏/稀有结局。
 */

const QUIZ = {
  code: 'jianghu_id',
  title: '江湖身份测试',
  subtitle: '一觉醒来穿越江湖，你会是谁？',
  description:
    '你一觉醒来，发现自己身在刀光剑影的江湖 🗡️ 你的每一个选择，都在书写你的身份。\n' +
    '8 道情景题，看看你会成为哪一号人物——还有隐藏结局等你触发。本测试纯属趣味。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '揭晓我的江湖身份 🗡️', optionsRandomize: false, resultType: 'jianghu_id' },
  dimensions: [
    { code: 'xia', name: '侠客', minScore: 0, maxScore: 8, description: '行侠仗义、快意恩仇' },
    { code: 'ming', name: '名门', minScore: 0, maxScore: 8, description: '端方守正、循规蹈矩' },
    { code: 'mo', name: '魔道', minScore: 0, maxScore: 8, description: '不拘正邪、只问输赢' },
    { code: 'yin', name: '隐士', minScore: 0, maxScore: 8, description: '闲云野鹤、与世无争' }
  ],
  questions: [
    { content: '穿越醒来，你做的第一件事是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '拔剑试试，看看自己武功几何', value: 'A', scores: { xia: 1 } },
      { content: '先打听此地门派与规矩', value: 'B', scores: { ming: 1 } },
      { content: '摸清谁最强，好投靠或取而代之', value: 'C', scores: { mo: 1 } },
      { content: '找个清净地方，先躺为敬', value: 'D', scores: { yin: 1 } }
    ]},
    { content: '路见恶霸当街欺人，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '冲上去，路见不平拔刀相助', value: 'A', scores: { xia: 1 } },
      { content: '报官或交由门派处理', value: 'B', scores: { ming: 1 } },
      { content: '袖手看戏，或趁乱谋利', value: 'C', scores: { mo: 1 } },
      { content: '绕道走，多一事不如少一事', value: 'D', scores: { yin: 1 } }
    ]},
    { content: '你得到一本绝世秘籍，会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '苦练成才，用来行侠仗义', value: 'A', scores: { xia: 1 } },
      { content: '上交师门，与同道共享', value: 'B', scores: { ming: 1 } },
      { content: '独吞秘练，练成号令天下', value: 'C', scores: { mo: 1 } },
      { content: '随便翻翻，够用就行', value: 'D', scores: { yin: 1 } }
    ]},
    { content: '仇家寻上门来，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '光明正大，约个时间了断', value: 'A', scores: { xia: 1 } },
      { content: '讲道理，请长辈出面评理', value: 'B', scores: { ming: 1 } },
      { content: '先下手为强，不择手段', value: 'C', scores: { mo: 1 } },
      { content: '惹不起躲得起，先避风头', value: 'D', scores: { yin: 1 } }
    ]},
    { content: '江湖大会上，你最想要？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '侠名远扬，人人敬重', value: 'A', scores: { xia: 1 } },
      { content: '名门正统的认可', value: 'B', scores: { ming: 1 } },
      { content: '权势地位，一统江湖', value: 'C', scores: { mo: 1 } },
      { content: '谁也别认识我最好', value: 'D', scores: { yin: 1 } }
    ]},
    { content: '面对心动之人，你的方式是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '真诚表白，愿为她仗剑天涯', value: 'A', scores: { xia: 1 } },
      { content: '明媒正娶，合乎礼数', value: 'B', scores: { ming: 1 } },
      { content: '用尽手段也要得到', value: 'C', scores: { mo: 1 } },
      { content: '藏在心里，默默守护', value: 'D', scores: { yin: 1 } }
    ]},
    { content: '捡到一笔来路不明的巨款，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '查清来源，物归原主', value: 'A', scores: { xia: 1 } },
      { content: '上交/按江湖规矩处理', value: 'B', scores: { ming: 1 } },
      { content: '收下，钱财不烫手', value: 'C', scores: { mo: 1 } },
      { content: '不碰，免得惹祸上身', value: 'D', scores: { yin: 1 } }
    ]},
    { content: '你希望江湖如何记住你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '一个响当当的大侠', value: 'A', scores: { xia: 1 } },
      { content: '一位德高望重的宗师', value: 'B', scores: { ming: 1 } },
      { content: '一个令人闻风丧胆的枭雄', value: 'C', scores: { mo: 1 } },
      { content: '一个查无此人的传说', value: 'D', scores: { yin: 1 } }
    ]}
  ]
}

const TYPES = {
  xia: { label: '快意恩仇の游侠 🗡️', desc: '你是江湖里最纯粹的那把剑——路见不平必出手，认定的事九头牛都拉不回。你重情重义、敢爱敢恨，是话本里主角的模板。缺点嘛，就是有时太冲动，先出手后动脑。但江湖若少了你这样的人，可就没那么热血了。' },
  ming: { label: '端方守正の名门弟子 ⚖️', desc: '你是名门正派的好苗子——讲规矩、重礼数、凡事求个正当。你靠谱、正直、让人放心，是门派长辈眼里的接班人。偶尔略显古板，被"魔道"笑作书呆子，但正是有你这种人，江湖才有秩序可言。' },
  mo: { label: '亦正亦邪の魔道客 🔥', desc: '你不信什么正邪，只信输赢与实力。手段灵活、目标清晰，为达目的敢走别人不敢走的路。你魅力十足也危险十足，是江湖里最难被定义的存在。记得：能力越大，越要留一分底线给自己。' },
  yin: { label: '闲云野鹤の隐世人 🍃', desc: '你把江湖看得很淡——名利纷争与你无关，一壶清茶、一卷闲书足矣。你通透、自在、与世无争，是众人求而不得的松弛感本尊。江湖险恶，能全身而退还活得潇洒的，往往就是你这种高人。' }
}

const COMBO_HIDDEN = [
  { key: 'tyrant', label: '魔功盖世の一代枭雄 👑', rarity: 6, catch: '顺我者昌，逆我者亡。',
    desc: '⚠️ 隐藏结局！你把"魔道"走到了极致——权谋、武功、野心样样拉满，是江湖闻之色变的枭雄级人物。你站在食物链顶端，一念之间搅动风云。这条路孤独而危险，愿你在巅峰仍记得当初为何出发。',
    rule: { type: 'minCount' as const, tag: 'mo', count: 6 } },
  { key: 'monk', label: '深藏不露の扫地神僧 🧹', rarity: 9, catch: '扫地都能扫出一身内力。',
    desc: '⚠️ 隐藏结局！你把"隐世"修成了传说——看似平平无奇的扫地僧，一出手却震惊全场。你早已看破名利，武功与心境都到了返璞归真的境界。真正的高手，从不需要证明自己。',
    rule: { type: 'minCount' as const, tag: 'yin', count: 6 } },
  { key: 'omniscient', label: '八面玲珑の江湖百晓生 🎭', rarity: 12, catch: '江湖事，就没我不知道的。',
    desc: '⚠️ 隐藏结局！你四门皆沾、谁也不得罪——侠气有一点、规矩守一点、手段留一点、逍遥也要一点。你是江湖里消息最灵通、人脉最广的百晓生，走到哪都能吃得开。八面玲珑是本事，只是别忘了自己真正想要什么。',
    rule: { type: 'spread' as const, min: 4, ceil: 3 } }
]

export const JIANGHU_MODULE = {
  quiz: QUIZ,
  mapping: 'combo' as const,
  types: TYPES,
  comboHidden: COMBO_HIDDEN
}
