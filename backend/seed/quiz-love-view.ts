/**
 * 题库种子数据：恋爱观测试（10题）
 * 玩法：情境题 → 5种恋爱类型（浪漫/理性/独立/依恋/自由）
 * 计分策略：sum_dimension（5 个维度，取最高分为结果）
 * 类型映射：通用最高分映射（config.typeMapping = 'generic'）
 */

export const LOVE_VIEW_QUIZ = {
  code: 'love_view',
  title: '恋爱观测试',
  subtitle: '你在爱情里是什么类型？',
  contentVersion: 2,
  description:
    '爱情里没有对错，只有「合不合适」。\n' +
    '通过 10 道情境题，找到你的恋爱人格——你是浪漫派、理性派，还是自由派？\n' +
    '本测试为趣味向，仅供娱乐参考。',
  category: 'relationship',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: {
    submitText: '揭晓我的恋爱人格 💘',
    optionsRandomize: false,
    typeMapping: 'generic',
    resultType: 'love_view'
  },
  dimensions: [
    { code: 'romantic', name: '浪漫派', minScore: 0, maxScore: 20, description: '相信爱情，追求仪式感' },
    { code: 'rational', name: '理性派', minScore: 0, maxScore: 20, description: '爱情也要讲逻辑和匹配' },
    { code: 'independent', name: '独立派', minScore: 0, maxScore: 20, description: '爱情是锦上添花，不是全部' },
    { code: 'attached', name: '依恋派', minScore: 0, maxScore: 20, description: '渴望亲密，爱得深沉' },
    { code: 'free', name: '自由派', minScore: 0, maxScore: 20, description: '爱情不能束缚我的灵魂' }
  ],
  questions: [
    {
      content: '你心里的理想恋爱，是哪一种？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '每天都有惊喜，甜到齁', value: 'A', scores: { romantic: 4 } },
        { content: '三观契合，价值观一致最重要', value: 'B', scores: { rational: 4 } },
        { content: '各自忙碌，但永远有彼此', value: 'C', scores: { independent: 4 } },
        { content: '形影不离，黏在一起才安心', value: 'D', scores: { attached: 4 } },
        { content: '像朋友一样自由，又比朋友亲密', value: 'E', scores: { free: 4 } }
      ]
    },
    {
      content: '收到一束花，你的第一反应？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '哇！好浪漫！拍照发朋友圈', value: 'A', scores: { romantic: 4 } },
        { content: '谢谢～不过下次可以送点实用的', value: 'B', scores: { rational: 4 } },
        { content: '开心，但也没那么必要', value: 'C', scores: { independent: 3, free: 1 } },
        { content: '开心到飞起，因为是他送的', value: 'D', scores: { attached: 4 } },
        { content: '花店挺会做生意（笑）', value: 'E', scores: { free: 4 } }
      ]
    },
    {
      content: '和对象吵架了，你的处理方式是？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '先冷战，等他来哄我', value: 'A', scores: { romantic: 2, attached: 2 } },
        { content: '冷静下来，讲道理沟通', value: 'B', scores: { rational: 4 } },
        { content: '自己待一会儿，想通了再说', value: 'C', scores: { independent: 4 } },
        { content: '必须说清楚，不然我会很难受', value: 'D', scores: { attached: 4 } },
        { content: '懒得吵，随他去吧', value: 'E', scores: { free: 4 } }
      ]
    },
    {
      content: '你觉得爱情中最重要的东西是？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '心动和浪漫的感觉', value: 'A', scores: { romantic: 4 } },
        { content: '沟通和解决问题的能力', value: 'B', scores: { rational: 4 } },
        { content: '彼此的独立空间和尊重', value: 'C', scores: { independent: 4 } },
        { content: '安全感，被坚定选择的感觉', value: 'D', scores: { attached: 4 } },
        { content: '自由和快乐', value: 'E', scores: { free: 4 } }
      ]
    },
    {
      content: '你的手机里，有对象的照片或聊天置顶吗？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '有！相册里全是他/她的照片', value: 'A', scores: { romantic: 3, attached: 1 } },
        { content: '有聊天记录，但没刻意置顶', value: 'B', scores: { rational: 2, romantic: 2 } },
        { content: '没有，那是他的事', value: 'C', scores: { independent: 3, free: 1 } },
        { content: '置顶了，还要设特别关注！', value: 'D', scores: { attached: 4 } },
        { content: '手机是用来打电话的，不是用来秀恩爱的', value: 'E', scores: { free: 3, rational: 1 } }
      ]
    },
    {
      content: '如果对象想去外地发展，你会？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '「你去哪我去哪」！爱情无敌', value: 'A', scores: { romantic: 2, attached: 2 } },
        { content: '认真评估异地可行性，再决定', value: 'B', scores: { rational: 4 } },
        { content: '支持他去，我有自己的生活', value: 'C', scores: { independent: 4 } },
        { content: '会很难过，但会试着接受', value: 'D', scores: { attached: 4 } },
        { content: '真巧，我也想换个城市！', value: 'E', scores: { free: 4 } }
      ]
    },
    {
      content: '哪种约会方式最戳你？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '精心策划的浪漫晚餐', value: 'A', scores: { romantic: 4 } },
        { content: '一起看展，讨论有意思的话题', value: 'B', scores: { rational: 2, romantic: 2 } },
        { content: '各干各的，偶尔抬头相视一笑', value: 'C', scores: { independent: 4 } },
        { content: '宅在家，一起看电影吃零食', value: 'D', scores: { attached: 3, romantic: 1 } },
        { content: '说走就走的旅行！', value: 'E', scores: { free: 4 } }
      ]
    },
    {
      content: '你觉得「恋爱脑」是？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '爱情本来就要奋不顾身啊', value: 'A', scores: { romantic: 3, attached: 1 } },
        { content: '不理性，容易吃亏', value: 'B', scores: { rational: 4 } },
        { content: '挺可爱的，但我不行', value: 'C', scores: { independent: 4 } },
        { content: '有点羡慕，我也想被爱冲昏头', value: 'D', scores: { attached: 4 } },
        { content: '哈哈哈，我是「自由脑」', value: 'E', scores: { free: 4 } }
      ]
    },
    {
      content: '深夜emo时，你希望？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '有人写小作文安慰我', value: 'A', scores: { romantic: 3, attached: 1 } },
        { content: '理性分析，我到底在emo什么', value: 'B', scores: { rational: 3, independent: 1 } },
        { content: '自己消化，明天又是新的一天', value: 'C', scores: { independent: 4 } },
        { content: '对象能秒回消息就好了', value: 'D', scores: { attached: 4 } },
        { content: '没什么，睡一觉就好', value: 'E', scores: { free: 4 } }
      ]
    },
    {
      content: '一句话，爱情对你来说是？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '生命中最美的诗', value: 'A', scores: { romantic: 4 } },
        { content: '需要经营的长期项目', value: 'B', scores: { rational: 4 } },
        { content: '人生的一部分，但不是全部', value: 'C', scores: { independent: 4 } },
        { content: '我的避风港', value: 'D', scores: { attached: 4 } },
        { content: '一场有趣的冒险', value: 'E', scores: { free: 4 } }
      ]
    }
  ]
}

/** 恋爱观类型映射表（typeResult 用） */
export const LOVE_VIEW_TYPES: Record<string, { label: string; desc: string }> = {
  romantic: {
    label: '浪漫派 💐',
    desc: '你是天生的「爱情小说主角」。你相信仪式感，追求心动的感觉，愿意为爱付出一切。但请记得，爱情是双向的奔赴，也要看看对方是否值得你的浪漫。'
  },
  rational: {
    label: '理性派 🧠',
    desc: '你是感情里的「清醒玩家」。你相信三观契合胜过一时心动，善于经营长期关系。偶尔放纵一下感性也没关系，爱情不是做数学题。'
  },
  independent: {
    label: '独立派 🌟',
    desc: '你相信「先成为更好的自己，再遇见更好的人」。你有自己的世界，爱情是锦上添花。保持这份独立，但别让「不需要任何人」成为你的铠甲。'
  },
  attached: {
    label: '依恋派 🫶',
    desc: '你爱得深沉，渴望被坚定选择。你重视安全感，愿意为感情付出所有。记得爱人先爱己，你的价值不需要通过别人的爱来证明。'
  },
  free: {
    label: '自由派 🕊️',
    desc: '你是感情里的「风一样的人」。你讨厌被束缚，享受爱情带来的快乐，但不愿为爱放弃自由。好的爱情不是牢笼，而是两个自由灵魂的相遇。'
  }
}