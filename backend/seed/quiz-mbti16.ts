/**
 * 题库种子数据：16型人格测试（32题标准版）
 * 理论框架：荣格八维（公开），题目全部自创（避开 MBTI 商标）
 * 题量对标：开源 OEJTS 32 题（每个二分维度 8 题）
 * 计分策略：sum_dimension（4 个二值维度：E/I, S/N, T/F, J/P）
 * 每维 8 题，每题 4 选项分级双极（3 分在两极间分配），维度可达 0~24（seed 自动推导）
 */

export const MBTI16_QUIZ = {
  code: 'mbti16',
  contentVersion: 2,
  title: '16型人格测试',
  subtitle: '测出你的隐藏人格类型',
  description:
    '基于荣格八维理论，通过 32 道情境题，帮你找到自己的 16 型人格。\n' +
    '题量对标开源 OEJTS 量表（每个维度 8 题），比精简版判别力更强。\n' +
    '本测试为原创题目，仅供自我探索与娱乐参考。',
  category: 'personality',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: {
    submitText: '查看我的人格 🔮',
    optionsRandomize: false,
    dimensions: ['E', 'I', 'S', 'N', 'T', 'F', 'J', 'P']
  },
  dimensions: [
    { code: 'E', name: '外向', minScore: 0, maxScore: 24, description: '从外部世界获取能量' },
    { code: 'I', name: '内向', minScore: 0, maxScore: 24, description: '从内部世界获取能量' },
    { code: 'S', name: '实感', minScore: 0, maxScore: 24, description: '关注具体事实和当下' },
    { code: 'N', name: '直觉', minScore: 0, maxScore: 24, description: '关注可能性和未来' },
    { code: 'T', name: '思考', minScore: 0, maxScore: 24, description: '基于逻辑做决定' },
    { code: 'F', name: '情感', minScore: 0, maxScore: 24, description: '基于价值观做决定' },
    { code: 'J', name: '判断', minScore: 0, maxScore: 24, description: '喜欢计划和控制' },
    { code: 'P', name: '感知', minScore: 0, maxScore: 24, description: '喜欢灵活和开放' }
  ],
  questions: [
    // ===== E/I 维度（3题）=====
    {
      content: '参加完一场热闹的聚会后，你更倾向于？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '意犹未尽，还想接着玩，甚至约下一场', value: 'A', scores: { E: 3 } },
        { content: '有点累，但很开心，回家路上还在回味', value: 'B', scores: { E: 2, I: 1 } },
        { content: '社交电量耗尽，需要一个人静静充电', value: 'C', scores: { I: 2, E: 1 } },
        { content: '早就想走了，更享受独处或小圈子', value: 'D', scores: { I: 3 } }
      ]
    },
    {
      content: '遇到烦心事时，你通常的做法是？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '立刻找朋友说出来，说着说着就好了', value: 'A', scores: { E: 3 } },
        { content: '发朋友圈或群里吐槽，寻求共鸣', value: 'B', scores: { E: 2, I: 1 } },
        { content: '先自己消化，想清楚再决定要不要说', value: 'C', scores: { I: 2, E: 1 } },
        { content: '自己默默消化，一般不会告诉别人', value: 'D', scores: { I: 3 } }
      ]
    },
    {
      content: '在团队讨论中，你通常是？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '积极发言，想到什么说什么，边想边说', value: 'A', scores: { E: 3 } },
        { content: '先听大家说，有想法了再补充', value: 'B', scores: { E: 1, I: 2 } },
        { content: '心里有很多想法，但更愿意私下交流', value: 'C', scores: { I: 2, E: 1 } },
        { content: '不喜欢抢话，除非被问到才说', value: 'D', scores: { I: 3 } }
      ]
    },
    // ===== S/N 维度（3题）=====
    {
      content: '看一部电影时，你更关注？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '剧情细节、画面、特效等具体元素', value: 'A', scores: { S: 3 } },
        { content: '故事讲得怎么样，逻辑是否严谨', value: 'B', scores: { S: 2, N: 1 } },
        { content: '背后的寓意和隐喻，它想表达什么', value: 'C', scores: { N: 2, S: 1 } },
        { content: '看完后脑补各种可能性，自己续写剧情', value: 'D', scores: { N: 3 } }
      ]
    },
    {
      content: '学新东西时，你更喜欢？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '按部就班，一步一个脚印跟着教程来', value: 'A', scores: { S: 3 } },
        { content: '先理解基本规则，再动手练习', value: 'B', scores: { S: 2, N: 1 } },
        { content: '先了解整体概念和原理，再补细节', value: 'C', scores: { N: 2, S: 1 } },
        { content: '直接上手探索，边做边发现规律', value: 'D', scores: { N: 3 } }
      ]
    },
    {
      content: '别人描述一件事时，你更容易？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '记住他说的具体事实和时间地点', value: 'A', scores: { S: 3 } },
        { content: '记住事情的发展脉络', value: 'B', scores: { S: 2, N: 1 } },
        { content: '联想到类似的事情，举一反三', value: 'C', scores: { N: 2, S: 1 } },
        { content: '脑补他话外之意，想到未来可能', value: 'D', scores: { N: 3 } }
      ]
    },
    // ===== T/F 维度（3题）=====
    {
      content: '朋友向你倾诉分手痛苦，你的第一反应是？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '帮他分析，这段感情哪里出了问题', value: 'A', scores: { T: 3 } },
        { content: '先听他说完，再给建议', value: 'B', scores: { T: 2, F: 1 } },
        { content: '先共情，抱抱他，让他哭出来', value: 'C', scores: { F: 2, T: 1 } },
        { content: '跟着他一起难过，先安抚情绪', value: 'D', scores: { F: 3 } }
      ]
    },
    {
      content: '做重大决定时，你更看重？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '客观事实和利弊分析', value: 'A', scores: { T: 3 } },
        { content: '逻辑推理和长远影响', value: 'B', scores: { T: 2, F: 1 } },
        { content: '对相关人的影响和感受', value: 'C', scores: { F: 2, T: 1 } },
        { content: '自己的内心感受和价值观', value: 'D', scores: { F: 3 } }
      ]
    },
    {
      content: '同事犯了低级错误，你会？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '直接指出，错误就是错误，对事不对人', value: 'A', scores: { T: 3 } },
        { content: '委婉提醒，重点在解决问题', value: 'B', scores: { T: 2, F: 1 } },
        { content: '私下说，怕伤他面子', value: 'C', scores: { F: 2, T: 1 } },
        { content: '可能就不说了，让别人去发现', value: 'D', scores: { F: 3 } }
      ]
    },
    // ===== J/P 维度（3题）=====
    {
      content: '去旅行前，你会？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '制定详细行程表，精确到小时', value: 'A', scores: { J: 3 } },
        { content: '提前订好机票酒店，其他到时再说', value: 'B', scores: { J: 2, P: 1 } },
        { content: '只定大方向，随性走哪算哪', value: 'C', scores: { P: 2, J: 1 } },
        { content: '完全不计划，出发就是计划', value: 'D', scores: { P: 3 } }
      ]
    },
    {
      content: '面对截止日期，你通常是？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '提前完成，不喜欢拖延', value: 'A', scores: { J: 3 } },
        { content: '先列计划，按部就班推进', value: 'B', scores: { J: 2, P: 1 } },
        { content: '先放松，最后时刻集中爆发', value: 'C', scores: { P: 2, J: 1 } },
        { content: '只要不耽误事，随缘完成', value: 'D', scores: { P: 3 } }
      ]
    },
    {
      content: '你的桌面/房间通常是？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '井井有条，每样东西有固定位置', value: 'A', scores: { J: 3 } },
        { content: '乱中有序，我知道东西在哪', value: 'B', scores: { J: 1, P: 2 } },
        { content: '比较随意，常用东西随手放', value: 'C', scores: { P: 2, J: 1 } },
        { content: '只要舒服就好，乱点无所谓', value: 'D', scores: { P: 3 } }
      ]
    },

    // ===== E/I 补充（5题，共 8 题）=====
    { content: '新项目启动会上，你通常？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '第一个发言，边说边把想法理清', value: 'A', scores: { E: 3 } },
      { content: '较早参与讨论，气氛热起来就更投入', value: 'B', scores: { E: 2, I: 1 } },
      { content: '先听大家说，想好了再开口', value: 'C', scores: { I: 2, E: 1 } },
      { content: '会后用文字补充想法，比当场说更自在', value: 'D', scores: { I: 3 } }
    ]},
    { content: '周末的理想安排更接近？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '连着两场聚会，认识新朋友', value: 'A', scores: { E: 3 } },
      { content: '约三五好友吃饭聊天', value: 'B', scores: { E: 2, I: 1 } },
      { content: '和一个人深聊一下午', value: 'C', scores: { I: 2, E: 1 } },
      { content: '独处做自己的事，谁也不打扰', value: 'D', scores: { I: 3 } }
    ]},
    { content: '需要长时间独自工作时，你的感受？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '很闷，得找人说说话才有劲', value: 'A', scores: { E: 3 } },
      { content: '还行，但会频繁找人对齐进度', value: 'B', scores: { E: 2, I: 1 } },
      { content: '挺舒服，效率通常更高', value: 'C', scores: { I: 2, E: 1 } },
      { content: '最理想状态，不被打断最好', value: 'D', scores: { I: 3 } }
    ]},
    { content: '认识新人时，你更像？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '主动介绍自己，很快就熟了', value: 'A', scores: { E: 3 } },
      { content: '有人搭话就能聊开', value: 'B', scores: { E: 2, I: 1 } },
      { content: '慢热，需要几次接触才放开', value: 'C', scores: { I: 2, E: 1 } },
      { content: '倾向观察，很少主动开启对话', value: 'D', scores: { I: 3 } }
    ]},
    { content: '高强度社交一整天后，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '越聊越精神，还想继续', value: 'A', scores: { E: 3 } },
      { content: '有点累但满足，愿意再约', value: 'B', scores: { E: 2, I: 1 } },
      { content: '明显耗电，需要安静一会儿', value: 'C', scores: { I: 2, E: 1 } },
      { content: '彻底没电，需要一整天恢复', value: 'D', scores: { I: 3 } }
    ]},
    // ===== S/N 补充（5题，共 8 题）=====
    { content: '读一份新方案，你最先关注？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '数据、步骤和可执行细节', value: 'A', scores: { S: 3 } },
      { content: '先看细节，再想它意味着什么', value: 'B', scores: { S: 2, N: 1 } },
      { content: '先抓整体思路，细节后面补', value: 'C', scores: { N: 2, S: 1 } },
      { content: '它能通向什么可能性和未来', value: 'D', scores: { N: 3 } }
    ]},
    { content: '学一项新技能，你更习惯？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '照着教程一步步做，先练熟', value: 'A', scores: { S: 3 } },
      { content: '先跟流程，遇到问题再琢磨原理', value: 'B', scores: { S: 2, N: 1 } },
      { content: '先搞懂原理框架，再动手', value: 'C', scores: { N: 2, S: 1 } },
      { content: '自己乱试、跳着学，靠直觉摸规律', value: 'D', scores: { N: 3 } }
    ]},
    { content: '朋友描述一个新点子，你的第一反应？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '具体怎么落地？成本多少？', value: 'A', scores: { S: 3 } },
      { content: '听起来不错，先问几个实际问题', value: 'B', scores: { S: 2, N: 1 } },
      { content: '有意思，顺着往下延伸几种玩法', value: 'C', scores: { N: 2, S: 1 } },
      { content: '脑子立刻冒出一堆联想和变体', value: 'D', scores: { N: 3 } }
    ]},
    { content: '你更信任哪种判断依据？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '亲眼见过、亲手做过的经验', value: 'A', scores: { S: 3 } },
      { content: '经验为主，偶尔参考推测', value: 'B', scores: { S: 2, N: 1 } },
      { content: '推演为主，用经验校准', value: 'C', scores: { N: 2, S: 1 } },
      { content: '对趋势的直觉，哪怕还没证据', value: 'D', scores: { N: 3 } }
    ]},
    { content: '回忆一次旅行，你脑中浮现的多是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '具体的味道、声音、路线细节', value: 'A', scores: { S: 3 } },
      { content: '几个清晰画面加当时的安排', value: 'B', scores: { S: 2, N: 1 } },
      { content: '整体氛围和它给我的感觉', value: 'C', scores: { N: 2, S: 1 } },
      { content: '它让我想到的人生阶段与意义', value: 'D', scores: { N: 3 } }
    ]},
    // ===== T/F 补充（5题，共 8 题）=====
    { content: '同事的方案有明显漏洞，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '直接指出问题，先把事情说清', value: 'A', scores: { T: 3 } },
      { content: '先讲问题，再补一句肯定', value: 'B', scores: { T: 2, F: 1 } },
      { content: '先肯定努力，再委婉提建议', value: 'C', scores: { F: 2, T: 1 } },
      { content: '私下说，尽量不让对方难受', value: 'D', scores: { F: 3 } }
    ]},
    { content: '给人提建议时，你更在意？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '建议是否正确、有用', value: 'A', scores: { T: 3 } },
      { content: '正确为先，也注意表达方式', value: 'B', scores: { T: 2, F: 1 } },
      { content: '对方听得进去比说得对更重要', value: 'C', scores: { F: 2, T: 1 } },
      { content: '对方的感受，哪怕话说得含蓄些', value: 'D', scores: { F: 3 } }
    ]},
    { content: '做取舍时，你的天平更偏向？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '哪个方案收益更高、更合理', value: 'A', scores: { T: 3 } },
      { content: '先算收益，再看会不会伤人', value: 'B', scores: { T: 2, F: 1 } },
      { content: '先看对人的影响，再谈收益', value: 'C', scores: { F: 2, T: 1 } },
      { content: '我在意的人怎么想，最关键', value: 'D', scores: { F: 3 } }
    ]},
    { content: '朋友倾诉时，你更容易？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '帮 TA 分析问题、给解决办法', value: 'A', scores: { T: 3 } },
      { content: '先简单安慰，然后一起想办法', value: 'B', scores: { T: 2, F: 1 } },
      { content: '主要陪着、共情，办法其次', value: 'C', scores: { F: 2, T: 1 } },
      { content: '完全站在 TA 的感受里，不急着分析', value: 'D', scores: { F: 3 } }
    ]},
    { content: '被批评时，你第一时间想的是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '这条批评成立吗？依据是什么', value: 'A', scores: { T: 3 } },
      { content: '先判断对不对，再消化情绪', value: 'B', scores: { T: 2, F: 1 } },
      { content: '先有点难受，再回头看有没有道理', value: 'C', scores: { F: 2, T: 1 } },
      { content: '很在意对方是不是否定了我这个人', value: 'D', scores: { F: 3 } }
    ]},
    // ===== J/P 补充（5题，共 8 题）=====
    { content: '面对一周后交的任务，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '排好每天进度，提前做完', value: 'A', scores: { J: 3 } },
      { content: '大致排个计划，按节奏推进', value: 'B', scores: { J: 2, P: 1 } },
      { content: '心里有数就行，灵活安排', value: 'C', scores: { P: 2, J: 1 } },
      { content: '临近再集中搞定，压力才有效率', value: 'D', scores: { P: 3 } }
    ]},
    { content: '旅行前你通常？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '行程表精确到小时，全部订好', value: 'A', scores: { J: 3 } },
      { content: '主要行程订好，留一点空档', value: 'B', scores: { J: 2, P: 1 } },
      { content: '只定机酒，到了再说', value: 'C', scores: { P: 2, J: 1 } },
      { content: '几乎不计划，随心走最有意思', value: 'D', scores: { P: 3 } }
    ]},
    { content: '计划突然被打乱，你的反应？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '很不舒服，得马上重排出新计划', value: 'A', scores: { J: 3 } },
      { content: '先烦一下，然后调整方案', value: 'B', scores: { J: 2, P: 1 } },
      { content: '还挺习惯，边走边调', value: 'C', scores: { P: 2, J: 1 } },
      { content: '甚至觉得有新鲜感', value: 'D', scores: { P: 3 } }
    ]},
    { content: '你的待办清单状态更接近？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '分类清楚、按期完成并打勾', value: 'A', scores: { J: 3 } },
      { content: '有清单，大部分能按时划掉', value: 'B', scores: { J: 2, P: 1 } },
      { content: '记了不少，完成看心情', value: 'C', scores: { P: 2, J: 1 } },
      { content: '基本不用清单，靠临时记起', value: 'D', scores: { P: 3 } }
    ]},
    { content: '对"把事情定下来"这件事，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '越早定越安心，悬着很难受', value: 'A', scores: { J: 3 } },
      { content: '倾向早定，但可接受微调', value: 'B', scores: { J: 2, P: 1 } },
      { content: '喜欢留余地，晚点定更好', value: 'C', scores: { P: 2, J: 1 } },
      { content: '尽量不定死，保持开放最舒服', value: 'D', scores: { P: 3 } }
    ]}
  ]
}

/** 16型人格的维度描述（用于结果报告） */
export const MBTI16_TYPES: Record<string, { label: string; desc: string }> = {
  INTJ: { label: '建筑师型', desc: '运筹帷幄，追求知识与独立' },
  INTP: { label: '逻辑学家型', desc: '思想深邃，热爱创新' },
  ENTJ: { label: '指挥官型', desc: '天生的领导者，果断有力' },
  ENTP: { label: '辩论家型', desc: '机智灵活，热爱挑战' },
  INFJ: { label: '提倡者型', desc: '理想主义，心怀天下' },
  INFP: { label: '调停者型', desc: '理想主义，富有同理心' },
  ENFJ: { label: '主人公型', desc: '天生的领导者，鼓舞人心' },
  ENFP: { label: '竞选者型', desc: '热情洋溢，充满想象力' },
  ISTJ: { label: '物流师型', desc: '务实可靠，尽职尽责' },
  ISFJ: { label: '守卫者型', desc: '温柔忠诚，无私奉献' },
  ESTJ: { label: '总经理型', desc: '高效务实，组织力强' },
  ESFJ: { label: '执政官型', desc: '热心肠，乐于助人' },
  ISTP: { label: '鉴赏家型', desc: '冷静理性，动手能力极强' },
  ISFP: { label: '探险家型', desc: '随性自由，感受当下' },
  ESTP: { label: '企业家型', desc: '行动派，敢想敢做' },
  ESFP: { label: '表演者型', desc: '活力四射，享受生活' }
}