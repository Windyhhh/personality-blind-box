/**
 * 题库种子数据：社交能量测试（10题）
 * 玩法：情境题 → 4种社交能量类型（充电宝/夜猫子/独行侠/氛围组）
 * 计分策略：sum_dimension（4 个维度，取最高分为结果）
 * 类型映射：通用最高分映射（config.typeMapping = 'generic'）
 */

export const SOCIAL_ENERGY_QUIZ = {
  code: 'social_energy',
  title: '社交能量测试',
  subtitle: '你的社交电量是满格还是欠费？',
  contentVersion: 2,
  description:
    '社恐、社牛、社交悍匪……你是哪一种？\n' +
    '通过 10 道情境题，测出你的「社交能量类型」和社交电量。\n' +
    '本测试为趣味向，仅供娱乐参考。',
  category: 'ability',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: {
    submitText: '查看我的社交电量 🔋',
    optionsRandomize: false,
    typeMapping: 'generic',
    resultType: 'social_energy'
  },
  dimensions: [
    { code: 'powerbank', name: '充电宝', minScore: 0, maxScore: 20, description: '社交能量满格，越聚越嗨' },
    { code: 'nightowl', name: '夜猫子', minScore: 0, maxScore: 20, description: '小圈子高能，大场面耗电' },
    { code: 'loner', name: '独行侠', minScore: 0, maxScore: 20, description: '独处回血，社交耗电' },
    { code: 'vibe', name: '氛围组', minScore: 0, maxScore: 20, description: '人形气氛机，聚会有我' }
  ],
  questions: [
    {
      content: '周五晚上，你更想？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '约朋友开趴！人多才热闹', value: 'A', scores: { powerbank: 4 } },
        { content: '和三五好友小聚，聊聊近况', value: 'B', scores: { nightowl: 4 } },
        { content: '一个人在家，安静回血', value: 'C', scores: { loner: 4 } },
        { content: '哪里有局我就去哪，带气氛！', value: 'D', scores: { vibe: 4 } }
      ]
    },
    {
      content: '被拉去一个全是生面孔的局，你？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '主动搭话，很快认识一桌人', value: 'A', scores: { powerbank: 4 } },
        { content: '先观察，遇到聊得来的再说', value: 'B', scores: { nightowl: 2, loner: 2 } },
        { content: '如坐针毡，想快点回家', value: 'C', scores: { loner: 4 } },
        { content: '全场最嗨，我就是主角！', value: 'D', scores: { vibe: 4 } }
      ]
    },
    {
      content: '连轴社交一整天后，你的电量？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '满血复活！还能再战', value: 'A', scores: { powerbank: 4 } },
        { content: '有点累，但收获满满', value: 'B', scores: { nightowl: 3, powerbank: 1 } },
        { content: '电量归零，需要独处一整天', value: 'C', scores: { loner: 4 } },
        { content: '依然亢奋，恨不得通宵', value: 'D', scores: { vibe: 4 } }
      ]
    },
    {
      content: '你喜欢的社交形式是？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '大型活动、团建、音乐节', value: 'A', scores: { powerbank: 4 } },
        { content: '咖啡厅一对一深聊', value: 'B', scores: { nightowl: 4 } },
        { content: '线上聊天，不用见面最好', value: 'C', scores: { loner: 3, nightowl: 1 } },
        { content: '朋友聚会、剧本杀、狼人杀', value: 'D', scores: { vibe: 4 } }
      ]
    },
    {
      content: '你的微信消息状态？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '秒回！回复慢一点都难受', value: 'A', scores: { powerbank: 4 } },
        { content: '看情况，重要的人会秒回', value: 'B', scores: { nightowl: 3, loner: 1 } },
        { content: '经常「已读不回」，需要时间想', value: 'C', scores: { loner: 4 } },
        { content: '群聊王者，随时接梗', value: 'D', scores: { vibe: 4 } }
      ]
    },
    {
      content: '突然被 cue 去主持一场活动，你？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '求之不得！我最擅长控场', value: 'A', scores: { powerbank: 4 } },
        { content: '可以，但需要提前准备', value: 'B', scores: { nightowl: 2, vibe: 2 } },
        { content: '拒绝，别让我当众说话', value: 'C', scores: { loner: 4 } },
        { content: '没问题！我是气氛组的！', value: 'D', scores: { vibe: 4 } }
      ]
    },
    {
      content: '你理想的朋友圈是？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '越大越好，朋友遍天下', value: 'A', scores: { powerbank: 4 } },
        { content: '两三个挚友足矣', value: 'B', scores: { nightowl: 4 } },
        { content: '一两个知己，甚至没有也行', value: 'C', scores: { loner: 4 } },
        { content: '开心就好，人多人少无所谓', value: 'D', scores: { vibe: 3, powerbank: 1 } }
      ]
    },
    {
      content: '你的「电量」什么时候最低？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '一个人待着的时候（没人陪我玩）', value: 'A', scores: { powerbank: 4 } },
        { content: '连续应酬、被迫社交的时候', value: 'B', scores: { nightowl: 2, loner: 2 } },
        { content: '人太多的场合，直接关机', value: 'C', scores: { loner: 4 } },
        { content: '冷场的时候（没有我救场）', value: 'D', scores: { vibe: 4 } }
      ]
    },
    {
      content: '身边人给你的社交评价是？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '「社交悍匪！没有他/她不敢聊的」', value: 'A', scores: { powerbank: 4 } },
        { content: '「慢热，但熟了超有意思」', value: 'B', scores: { nightowl: 4 } },
        { content: '「高冷，但很酷」', value: 'C', scores: { loner: 4 } },
        { content: '「有他/她就有笑声」', value: 'D', scores: { vibe: 4 } }
      ]
    },
    {
      content: '如果社交能量可以充值，你会？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '充到爆！我要24小时都在线', value: 'A', scores: { powerbank: 4 } },
        { content: '充一点，够用就好', value: 'B', scores: { nightowl: 3, loner: 1 } },
        { content: '不充，独处就是我的充电', value: 'C', scores: { loner: 4 } },
        { content: '随时满格，我是永动机！', value: 'D', scores: { vibe: 4 } }
      ]
    }
  ]
}

/** 社交能量类型映射表（typeResult 用） */
export const SOCIAL_ENERGY_TYPES: Record<string, { label: string; desc: string }> = {
  powerbank: {
    label: '充电宝型 🔋',
    desc: '你是天生的「社交永动机」！人越多你越兴奋，话题不断、能量满格。你就像一块巨型充电宝，走到哪亮到哪。不过记得，偶尔也给自己留点独处的空间哦。'
  },
  nightowl: {
    label: '夜猫子型 🦉',
    desc: '你是个「选择性社牛」！大场面让你感到疲惫，但和懂你的人在一起，你能聊到天亮。你的社交电量只留给值得的人，这种「深度社交」让你更自在。'
  },
  loner: {
    label: '独行侠型 🧘',
    desc: '你是「独处回血」的典型代表！社交让你消耗，独处让你满血。你不需要外界的喧嚣来证明自己，你的世界足够丰富。记住，适度社交对健康也有好处哦。'
  },
  vibe: {
    label: '氛围组型 🎉',
    desc: '你是行走的「气氛制造机」！有你的地方就有笑声，你天生懂得如何让场子热起来。你是朋友聚会必不可少的「灵魂人物」，请继续保持你的感染力！'
  }
}