/**
 * 题库种子数据：霍兰德职业兴趣测试（30题·活动喜好量表）
 * 玩法：30 条活动短句 × 5 点喜好评分 → 6种职业类型（RIASEC）
 * 题量/形态对标：O*NET Interest Profiler 简版（每型 5 题）
 * 计分策略：sum_dimension（每题 1~5 分计入所属类型，取最高分为结果）
 * 类型映射：通用最高分映射（config.typeMapping = 'generic'）；每型可达 5~25（seed 自动推导）
 */

export const HOLLAND_QUIZ = {
  code: 'holland',
  contentVersion: 2,
  title: '霍兰德职业倾向测试',
  subtitle: '你的「天命职业」是什么？',
  description:
    '霍兰德（Holland）职业兴趣理论是职业辅导领域最经典的模型之一，把兴趣分为 6 种类型：\n' +
    '现实型(R)、研究型(I)、艺术型(A)、社会型(S)、企业型(E)、常规型(C)。\n' +
    '本测评采用「活动喜好评分」形态（对标 O*NET 兴趣量表简版），30 道题、每型 5 题，\n' +
    '比强制选择版更能反映你同时喜欢多个方向的真实情况。仅供自我探索与职业探索参考。',
  category: 'career',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: {
    submitText: '揭晓我的职业密码 🧭',
    optionsRandomize: false,
    typeMapping: 'generic',
    resultType: 'holland',
    likertLabels: ['很不喜欢', '不太喜欢', '一般', '比较喜欢', '非常喜欢']
  },
  dimensions: [
    { code: 'realistic', name: '现实型(R)', minScore: 5, maxScore: 25, description: '动手能力强，喜欢实操' },
    { code: 'investigative', name: '研究型(I)', minScore: 5, maxScore: 25, description: '爱思考，喜欢分析探索' },
    { code: 'artistic', name: '艺术型(A)', minScore: 5, maxScore: 25, description: '有创意，追求表达与美' },
    { code: 'social', name: '社会型(S)', minScore: 5, maxScore: 25, description: '热心助人，善于沟通' },
    { code: 'enterprising', name: '企业型(E)', minScore: 5, maxScore: 25, description: '有领导力，喜欢影响他人' },
    { code: 'conventional', name: '常规型(C)', minScore: 5, maxScore: 25, description: '细致有条理，喜欢结构化' }
  ],
  questions: [
    // ===== 活动喜好量表（每型 5 题，1~5 分）对标 O*NET Interest Profiler 简版 =====
    // R 现实型
    { content: '修理或组装东西（家具、自行车、电子设备）', qtype: 'opinion_scale', dimensionCode: 'realistic', isSensitive: false },
    { content: '在户外动手干活，比如种植、搭建、维修', qtype: 'opinion_scale', dimensionCode: 'realistic', isSensitive: false },
    { content: '操作机器、工具或设备完成具体任务', qtype: 'opinion_scale', dimensionCode: 'realistic', isSensitive: false },
    { content: '做能立刻看到成果的体力/技术活', qtype: 'opinion_scale', dimensionCode: 'realistic', isSensitive: false },
    { content: '学习一门手艺（木工、烘焙、机修等）', qtype: 'opinion_scale', dimensionCode: 'realistic', isSensitive: false },
    // I 研究型
    { content: '钻研一个复杂问题直到弄懂原理', qtype: 'opinion_scale', dimensionCode: 'investigative', isSensitive: false },
    { content: '查资料、做实验来验证一个猜想', qtype: 'opinion_scale', dimensionCode: 'investigative', isSensitive: false },
    { content: '分析数据、找出其中的规律', qtype: 'opinion_scale', dimensionCode: 'investigative', isSensitive: false },
    { content: '阅读科普或专业内容，了解事物如何运作', qtype: 'opinion_scale', dimensionCode: 'investigative', isSensitive: false },
    { content: '独立思考、自己推演出结论', qtype: 'opinion_scale', dimensionCode: 'investigative', isSensitive: false },
    // A 艺术型
    { content: '写作、画画、摄影或做音乐', qtype: 'opinion_scale', dimensionCode: 'artistic', isSensitive: false },
    { content: '设计视觉呈现（海报、排版、空间布置）', qtype: 'opinion_scale', dimensionCode: 'artistic', isSensitive: false },
    { content: '用自己的风格表达想法，不想被模板限制', qtype: 'opinion_scale', dimensionCode: 'artistic', isSensitive: false },
    { content: '欣赏展览、电影、演出并形成自己的看法', qtype: 'opinion_scale', dimensionCode: 'artistic', isSensitive: false },
    { content: '从零开始创作一个属于自己的作品', qtype: 'opinion_scale', dimensionCode: 'artistic', isSensitive: false },
    // S 社会型
    { content: '教别人一项技能，看着对方学会', qtype: 'opinion_scale', dimensionCode: 'social', isSensitive: false },
    { content: '倾听他人的困扰并给予支持', qtype: 'opinion_scale', dimensionCode: 'social', isSensitive: false },
    { content: '参与志愿活动、帮助需要帮助的人', qtype: 'opinion_scale', dimensionCode: 'social', isSensitive: false },
    { content: '在团队里协调关系、照顾大家的状态', qtype: 'opinion_scale', dimensionCode: 'social', isSensitive: false },
    { content: '做以人为核心的工作，而不是以物为核心', qtype: 'opinion_scale', dimensionCode: 'social', isSensitive: false },
    // E 企业型
    { content: '带领团队推动一个项目落地', qtype: 'opinion_scale', dimensionCode: 'enterprising', isSensitive: false },
    { content: '说服别人接受我的方案或观点', qtype: 'opinion_scale', dimensionCode: 'enterprising', isSensitive: false },
    { content: '谈判、争取资源或达成合作', qtype: 'opinion_scale', dimensionCode: 'enterprising', isSensitive: false },
    { content: '承担有挑战和风险、但回报更高的任务', qtype: 'opinion_scale', dimensionCode: 'enterprising', isSensitive: false },
    { content: '自己做主、拍板决定方向', qtype: 'opinion_scale', dimensionCode: 'enterprising', isSensitive: false },
    // C 常规型
    { content: '把资料、文件整理得井井有条', qtype: 'opinion_scale', dimensionCode: 'conventional', isSensitive: false },
    { content: '按明确的流程和标准把事情做准确', qtype: 'opinion_scale', dimensionCode: 'conventional', isSensitive: false },
    { content: '核对数字、检查细节、发现错漏', qtype: 'opinion_scale', dimensionCode: 'conventional', isSensitive: false },
    { content: '维护表格、台账或制度化的记录', qtype: 'opinion_scale', dimensionCode: 'conventional', isSensitive: false },
    { content: '在规则清晰、职责明确的环境里工作', qtype: 'opinion_scale', dimensionCode: 'conventional', isSensitive: false }
  ]
}

/** 霍兰德六型映射表（typeResult 用） */
export const HOLLAND_TYPES: Record<string, { label: string; desc: string }> = {
  realistic: {
    label: '现实型 · 操作者 🛠️',
    desc: '你务实、动手能力强，喜欢与实物打交道。你适合工程师、建筑师、机械师、运动员等职业。你的座右铭是「做出来才是真的」，脚踏实地就是你最大的优势。'
  },
  investigative: {
    label: '研究型 · 探索者 🔬',
    desc: '你热爱思考，喜欢分析问题、寻找规律。你适合科研、医疗、编程、数据分析等职业。你的好奇心是你的超能力，享受「原来如此」的顿悟时刻吧。'
  },
  artistic: {
    label: '艺术型 · 创作者 🎨',
    desc: '你极具创造力和审美力，讨厌被规则束缚。你适合设计、写作、音乐、影视等创意领域。世界因你的想象力而不同，请继续表达你的独特。'
  },
  social: {
    label: '社会型 · 温暖者 💝',
    desc: '你热心、共情力强，乐于助人。你适合教育、咨询、医疗、社工等职业。你治愈别人的同时，也别忘了给自己充电，你的善意值得被温柔以待。'
  },
  enterprising: {
    label: '企业型 · 领导者 🚀',
    desc: '你有魄力、有野心，天生喜欢影响和领导他人。你适合创业、销售、管理、法律等职业。你的能量能感染团队，但也要倾听不同的声音。'
  },
  conventional: {
    label: '常规型 · 秩序者 📋',
    desc: '你细致、有耐心，做事有条理，重视规则和效率。你适合会计、审计、行政、数据分析等职业。没有你的「秩序」，世界会乱套，你很重要。'
  }
}