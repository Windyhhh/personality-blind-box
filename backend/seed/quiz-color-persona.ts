/**
 * 题库种子数据：性格色彩测试（10题）
 * 理论：DISC 行为风格 → 四色映射
 * 4 型：红(表现/I) / 黄(掌控/D) / 蓝(严谨/C) / 绿(稳定/S)（generic 最高分映射）
 */

export const COLOR_QUIZ = {
  code: 'color_persona',
  title: '性格色彩测试',
  subtitle: '你的性格是哪种颜色？',
  contentVersion: 2,
  description:
    '每个人的行为风格都有一种「主色调」。🎨\n' +
    '基于 DISC 行为风格理论，用红/黄/蓝/绿四色描绘你的处事方式与沟通风格。\n' +
    '10 道日常情境题，找到属于你的颜色。本测试仅供自我探索与娱乐参考。',
  category: 'personality',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: {
    submitText: '揭晓我的性格色彩 🎨',
    optionsRandomize: false,
    typeMapping: 'generic',
    resultType: 'color_persona'
  },
  dimensions: [
    { code: 'red', name: '红色', minScore: 0, maxScore: 30, description: '热情表现、社交活力（DISC-I）' },
    { code: 'yellow', name: '黄色', minScore: 0, maxScore: 30, description: '目标掌控、果断驱动（DISC-D）' },
    { code: 'blue', name: '蓝色', minScore: 0, maxScore: 30, description: '严谨分析、追求完美（DISC-C）' },
    { code: 'green', name: '绿色', minScore: 0, maxScore: 30, description: '温和稳定、与人为善（DISC-S）' }
  ],
  questions: [
    {
      content: '开会时，你多半是全场的哪一个？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '点子王，负责抛梗把气氛顶起来', value: 'A', scores: { red: 3 } },
        { content: '拍板侠，一句"就这么定了"收场', value: 'B', scores: { yellow: 3 } },
        { content: '逻辑警察，专抓 PPT 里的漏洞', value: 'C', scores: { blue: 3 } },
        { content: '和事佬，谁都不得罪、全场照顾到', value: 'D', scores: { green: 3 } }
      ]
    },
    {
      content: '做决定时，你脑子里第一个蹦出的是？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '好不好玩、新不新鲜', value: 'A', scores: { red: 3 } },
        { content: '快不快、能不能拿到结果', value: 'B', scores: { yellow: 3 } },
        { content: '数据和逻辑站不站得住脚', value: 'C', scores: { blue: 3 } },
        { content: '大家舒不舒服、会不会伤和气', value: 'D', scores: { green: 3 } }
      ]
    },
    {
      content: '偷看一眼你的桌面/房间，大概是？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '花里胡哨，摆满喜欢的小玩意', value: 'A', scores: { red: 3 } },
        { content: '极简到只剩常用的，主打效率', value: 'B', scores: { yellow: 3 } },
        { content: '分门别类、强迫症级整齐', value: 'C', scores: { blue: 3 } },
        { content: '怎么舒服怎么来，乱中有序', value: 'D', scores: { green: 3 } }
      ]
    },
    {
      content: '在朋友嘴里，你是那种？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '走到哪热闹到哪的开心果', value: 'A', scores: { red: 3 } },
        { content: '有事找准没错的大佬', value: 'B', scores: { yellow: 3 } },
        { content: '又靠谱又严谨的智囊', value: 'C', scores: { blue: 3 } },
        { content: '一靠近就安心的暖心人', value: 'D', scores: { green: 3 } }
      ]
    },
    {
      content: '计划突然被打乱，你的第一反应？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '有点上头：新剧情，刺激！', value: 'A', scores: { red: 3 } },
        { content: '立刻重新拿主意，边打边改', value: 'B', scores: { yellow: 3 } },
        { content: '先别慌，分析清楚再动', value: 'C', scores: { blue: 3 } },
        { content: '稳住情绪，尽量平稳过渡', value: 'D', scores: { green: 3 } }
      ]
    },
    {
      content: '聊天/沟通时，最让你血压飙升的是？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '全程冷场、尬到抠脚', value: 'A', scores: { red: 3 } },
        { content: '绕半天还没个结论', value: 'B', scores: { yellow: 3 } },
        { content: '含糊其辞、逻辑稀碎', value: 'C', scores: { blue: 3 } },
        { content: '上来就杠、伤和气', value: 'D', scores: { green: 3 } }
      ]
    },
    {
      content: '难得的休息日，你更想？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '呼朋唤友，出门嗨到飞起', value: 'A', scores: { red: 3 } },
        { content: '一口气搞定一件惦记很久的大事', value: 'B', scores: { yellow: 3 } },
        { content: '安静钻研点感兴趣的东西', value: 'C', scores: { blue: 3 } },
        { content: '在家躺成一摊，怎么舒服怎么来', value: 'D', scores: { green: 3 } }
      ]
    },
    {
      content: '身边人给你贴的标签，多半是？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '有感染力、爱表达', value: 'A', scores: { red: 3 } },
        { content: '有魄力、目标感拉满', value: 'B', scores: { yellow: 3 } },
        { content: '细心、理性、不塌房', value: 'C', scores: { blue: 3 } },
        { content: '随和、体贴、超好相处', value: 'D', scores: { green: 3 } }
      ]
    },
    {
      content: '接手一个项目，你的开场方式是？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '先把大家的热情点着再说', value: 'A', scores: { red: 3 } },
        { content: '定目标、压 deadline、直接开干', value: 'B', scores: { yellow: 3 } },
        { content: '列计划、抠细节、死守质量', value: 'C', scores: { blue: 3 } },
        { content: '照顾节奏，让团队稳稳推进', value: 'D', scores: { green: 3 } }
      ]
    },
    {
      content: '哪句话最戳中你的 DNA？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '「人生是用来体验的」', value: 'A', scores: { red: 3 } },
        { content: '「要么不做，要做就做到最好」', value: 'B', scores: { yellow: 3 } },
        { content: '「细节决定成败」', value: 'C', scores: { blue: 3 } },
        { content: '「和气生财，稳中求进」', value: 'D', scores: { green: 3 } }
      ]
    }
  ]
}

export const COLOR_TYPES: Record<string, { label: string; desc: string }> = {
  red: {
    label: '红色 · 活力表现者 ❤️',
    desc: '你热情开朗、感染力十足，是天生的气氛担当。你活在当下、乐于表达，能把平凡日子过得有声有色。记得给热情留一点收尾的耐心。'
  },
  yellow: {
    label: '黄色 · 目标掌控者 💛',
    desc: '你果断有魄力，目标感极强，是推动事情落地的引擎。你享受挑战、追求结果，天生的领导气场。别忘了偶尔慢下来，照顾同行人的感受。'
  },
  blue: {
    label: '蓝色 · 严谨分析者 💙',
    desc: '你理性缜密、追求完美，凡事讲逻辑、重细节，是团队最可靠的质量把关人。你的深思熟虑是优势，也记得别让「更好」拖住「已经很好」。'
  },
  green: {
    label: '绿色 · 温和稳定者 💚',
    desc: '你随和包容、与人为善，自带让人安心的气场，是关系里的润滑剂与定心丸。你的稳定很珍贵，也要学会为自己的需求发声。'
  }
}
