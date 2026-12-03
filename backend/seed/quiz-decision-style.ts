/**
 * 题库种子数据：决策风格测试（10题）
 * 理论：决策风格理论（理性/直觉/依赖-协商/果断）本地化四型
 * 4 型：分析型 / 直觉型 / 果断型 / 协商型（generic 最高分映射）
 */

export const DECISION_QUIZ = {
  code: 'decision_style',
  title: '决策风格测试',
  subtitle: '面对选择，你是哪种决策者？',
  contentVersion: 2,
  description:
    '从点外卖到换工作，我们每天都在做决定。你的「决策风格」决定了你如何权衡与取舍。🧭\n' +
    '基于决策风格理论，10 道情境题看清你是分析型、直觉型、果断型还是协商型。\n' +
    '本测试仅供自我探索与娱乐参考。',
  category: 'career',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: {
    submitText: '解锁我的决策风格 🧭',
    optionsRandomize: false,
    typeMapping: 'generic',
    resultType: 'decision_style'
  },
  dimensions: [
    { code: 'analytical', name: '分析型', minScore: 0, maxScore: 30, description: '重数据与逻辑，深思熟虑' },
    { code: 'intuitive', name: '直觉型', minScore: 0, maxScore: 30, description: '相信感觉，快速捕捉方向' },
    { code: 'decisive', name: '果断型', minScore: 0, maxScore: 30, description: '目标清晰，当机立断' },
    { code: 'collaborative', name: '协商型', minScore: 0, maxScore: 30, description: '兼听则明，重视共识' }
  ],
  questions: [
    {
      content: '要做个重要决定，你开局第一步是？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '打开表格列清单，把利弊算到小数点', value: 'A', scores: { analytical: 3 } },
        { content: '闭眼感受下，哪个选项让我心动', value: 'B', scores: { intuitive: 3 } },
        { content: '目标明确，直接选最快到手的', value: 'C', scores: { decisive: 3 } },
        { content: '先@一下信得过的人："你怎么看"', value: 'D', scores: { collaborative: 3 } }
      ]
    },
    {
      content: '点外卖犯选择困难，你最终靠？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '评分、销量、价格三件套对比完再下单', value: 'A', scores: { analytical: 3 } },
        { content: '哪张图最馋我点哪个', value: 'B', scores: { intuitive: 3 } },
        { content: '3 秒锁定，绝不内耗', value: 'C', scores: { decisive: 3 } },
        { content: '群里问一圈"吃啥"，少数服从多数', value: 'D', scores: { collaborative: 3 } }
      ]
    },
    {
      content: '踏进一个完全陌生的领域，你更信？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '一顿调研猛如虎之后的结论', value: 'A', scores: { analytical: 3 } },
        { content: '我的第一直觉，八九不离十', value: 'B', scores: { intuitive: 3 } },
        { content: '先干起来，边走边看边调', value: 'C', scores: { decisive: 3 } },
        { content: '问过来人和朋友的真实反馈', value: 'D', scores: { collaborative: 3 } }
      ]
    },
    {
      content: '决定一拍板，你接下来通常？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '复盘推演一遍，确认没算漏', value: 'A', scores: { analytical: 3 } },
        { content: '凭感觉，做了就不太回头', value: 'B', scores: { intuitive: 3 } },
        { content: '立刻开干，绝不给自己后悔的时间', value: 'C', scores: { decisive: 3 } },
        { content: '再拉大家对齐一下才安心', value: 'D', scores: { collaborative: 3 } }
      ]
    },
    {
      content: '时间紧、信息还不全，你会？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '抓紧补齐关键信息再判断', value: 'A', scores: { analytical: 3 } },
        { content: '信经验和直觉，先定一个', value: 'B', scores: { intuitive: 3 } },
        { content: '果断拍板，先推进再修正', value: 'C', scores: { decisive: 3 } },
        { content: '火速拉人开麦，集思广益', value: 'D', scores: { collaborative: 3 } }
      ]
    },
    {
      content: '别人吐槽你做决定的风格是？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '太严谨，考虑得密不透风', value: 'A', scores: { analytical: 3 } },
        { content: '贼灵，常常一语中的', value: 'B', scores: { intuitive: 3 } },
        { content: '太干脆，从不拖泥带水', value: 'C', scores: { decisive: 3 } },
        { content: '很民主，啥都爱问一圈', value: 'D', scores: { collaborative: 3 } }
      ]
    },
    {
      content: '最让你抓狂的决策处境是？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '数据不足、全靠猜', value: 'A', scores: { analytical: 3 } },
        { content: '被逼着给出"标准答案"', value: 'B', scores: { intuitive: 3 } },
        { content: '迟迟不能动手、原地打转', value: 'C', scores: { decisive: 3 } },
        { content: '要我一个人拍板、没人商量', value: 'D', scores: { collaborative: 3 } }
      ]
    },
    {
      content: '买大件（手机/电脑）前，你会？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '拉张表格对比参数和性价比', value: 'A', scores: { analytical: 3 } },
        { content: '看对眼、上手顺就冲', value: 'B', scores: { intuitive: 3 } },
        { content: '认准就下单，省得夜长梦多', value: 'C', scores: { decisive: 3 } },
        { content: '先问一圈用过的朋友', value: 'D', scores: { collaborative: 3 } }
      ]
    },
    {
      content: '两个方案二选一，你倾向？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '打分表拉满，让数据说话', value: 'A', scores: { analytical: 3 } },
        { content: '哪个更"对味"选哪个', value: 'B', scores: { intuitive: 3 } },
        { content: '我来拍，锅我背', value: 'C', scores: { decisive: 3 } },
        { content: '投票 + 讨论，达成共识', value: 'D', scores: { collaborative: 3 } }
      ]
    },
    {
      content: '哪句决策格言最像你本人？',
      qtype: 'single_choice', dimensionCode: null, isSensitive: false,
      options: [
        { content: '「谋定而后动」', value: 'A', scores: { analytical: 3 } },
        { content: '「相信你的第一感觉」', value: 'B', scores: { intuitive: 3 } },
        { content: '「先开枪，再瞄准」', value: 'C', scores: { decisive: 3 } },
        { content: '「众人拾柴火焰高」', value: 'D', scores: { collaborative: 3 } }
      ]
    }
  ]
}

export const DECISION_TYPES: Record<string, { label: string; desc: string }> = {
  analytical: {
    label: '分析型决策者 📊',
    desc: '你谋定而后动，习惯用数据与逻辑支撑判断，决策稳健、少有大坑。你的严谨值得信赖，也提醒自己：信息永远不会 100% 齐全，别让分析拖住行动。'
  },
  intuitive: {
    label: '直觉型决策者 ✨',
    desc: '你相信感觉，能在信息有限时快速捕捉方向，常常一语中的。你的直觉是长期经验的沉淀，若能在关键决策上补一点验证，会更无往不利。'
  },
  decisive: {
    label: '果断型决策者 ⚡',
    desc: '你目标清晰、当机立断，从不拖泥带水，是推动事情落地的行动派。你的执行力是稀缺品，也记得给「回头修正」留个口子，避免一条道走到黑。'
  },
  collaborative: {
    label: '协商型决策者 🤝',
    desc: '你兼听则明、重视共识，善于整合不同声音，决策更周全、更容易被团队认同。你的包容是团队黏合剂，也要练习在必要时独自拍板、承担选择。'
  }
}
