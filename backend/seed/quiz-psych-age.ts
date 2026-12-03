/**
 * 题库种子数据：心理年龄测试（12题）
 * 玩法：情境题 → 映射到「心理年龄区间」+ 心智特征
 * 计分策略：type_match（psych_age 维度求和 → 映射年龄区间）
 */

export const PSYCH_AGE_QUIZ = {
  code: 'psych_age',
  title: '心理年龄测试',
  subtitle: '你的心理年龄几岁？30秒揭晓',
  description:
    '通过 12 道情境题，测出你的「心理年龄」——它可能和真实年龄大不相同哦！\n' +
    '本测试为趣味向，仅供娱乐参考。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: {
    submitText: '揭晓我的心理年龄 🎂',
    optionsRandomize: false,
    typeMapping: 'psych_age'
  },
  dimensions: [
    { code: 'psych_age', name: '心理年龄', minScore: 0, maxScore: 48, description: '心智成熟度' }
  ],
  questions: [
    {
      content: '周末的早上，你更可能？',
      qtype: 'single_choice',
      dimensionCode: 'psych_age',
      isSensitive: false,
      options: [
        { content: '睡到自然醒，最好下午再说', value: 'A', scores: { psych_age: 1 } },
        { content: '起床先刷手机，然后决定做什么', value: 'B', scores: { psych_age: 2 } },
        { content: '按计划起床，吃个早餐，安排一天', value: 'C', scores: { psych_age: 3 } },
        { content: '早起运动/学习，周末也不能浪费', value: 'D', scores: { psych_age: 4 } }
      ]
    },
    {
      content: '遇到突发状况（如改期、行程被打乱），你的反应？',
      qtype: 'single_choice',
      dimensionCode: 'psych_age',
      isSensitive: false,
      options: [
        { content: '无所谓啊，随遇而安挺好的', value: 'A', scores: { psych_age: 1 } },
        { content: '有点烦，但很快就忘了', value: 'B', scores: { psych_age: 2 } },
        { content: '会有点不爽，但能迅速调整计划', value: 'C', scores: { psych_age: 3 } },
        { content: '非常不爽，我讨厌计划被打乱', value: 'D', scores: { psych_age: 4 } }
      ]
    },
    {
      content: '别人向你吐槽工作压力，你会？',
      qtype: 'single_choice',
      dimensionCode: 'psych_age',
      isSensitive: false,
      options: [
        { content: '「我也是！」然后一起摆烂', value: 'A', scores: { psych_age: 1 } },
        { content: '安慰他，明天会更好的', value: 'B', scores: { psych_age: 2 } },
        { content: '帮他分析问题在哪，给建议', value: 'C', scores: { psych_age: 3 } },
        { content: '「这都是人生必经之路」，冷静点评', value: 'D', scores: { psych_age: 4 } }
      ]
    },
    {
      content: '看到喜欢的明星塌房，你？',
      qtype: 'single_choice',
      dimensionCode: 'psych_age',
      isSensitive: false,
      options: [
        { content: '天塌了！我的青春结束了', value: 'A', scores: { psych_age: 1 } },
        { content: '啊？有点震惊，但也没啥', value: 'B', scores: { psych_age: 2 } },
        { content: '正常，人设而已，早该想到', value: 'C', scores: { psych_age: 3 } },
        { content: '明星而已，关我什么事', value: 'D', scores: { psych_age: 4 } }
      ]
    },
    {
      content: '你的财务状况？',
      qtype: 'single_choice',
      dimensionCode: 'psych_age',
      isSensitive: false,
      options: [
        { content: '月光！花呗信用卡轮着来', value: 'A', scores: { psych_age: 1 } },
        { content: '没什么计划，但也不怎么缺钱', value: 'B', scores: { psych_age: 2 } },
        { content: '有储蓄意识，会强制存钱', value: 'C', scores: { psych_age: 3 } },
        { content: '有理财规划，甚至买了保险', value: 'D', scores: { psych_age: 4 } }
      ]
    },
    {
      content: '和父母/长辈发生观念冲突时，你？',
      qtype: 'single_choice',
      dimensionCode: 'psych_age',
      isSensitive: false,
      options: [
        { content: '直接吵起来，谁怕谁', value: 'A', scores: { psych_age: 1 } },
        { content: '生闷气，冷战几天', value: 'B', scores: { psych_age: 2 } },
        { content: '试着解释，说不通就算了', value: 'C', scores: { psych_age: 3 } },
        { content: '理解他们，坚持自己，求同存异', value: 'D', scores: { psych_age: 4 } }
      ]
    },
    {
      content: '你的朋友圈画风？',
      qtype: 'single_choice',
      dimensionCode: 'psych_age',
      isSensitive: false,
      options: [
        { content: '全是自拍、梗图和搞笑视频', value: 'A', scores: { psych_age: 1 } },
        { content: '吃喝玩乐，记录生活', value: 'B', scores: { psych_age: 2 } },
        { content: '工作、学习、感悟，偶尔发', value: 'C', scores: { psych_age: 3 } },
        { content: '基本不发了，或者只发专业内容', value: 'D', scores: { psych_age: 4 } }
      ]
    },
    {
      content: '面对「三十而立」的说法，你？',
      qtype: 'single_choice',
      dimensionCode: 'psych_age',
      isSensitive: false,
      options: [
        { content: '什么？我永远18！', value: 'A', scores: { psych_age: 1 } },
        { content: '有道理，但不想被定义', value: 'B', scores: { psych_age: 2 } },
        { content: '三十岁是个节点，该规划了', value: 'C', scores: { psych_age: 3 } },
        { content: '每个年龄都有价值，我自在本心', value: 'D', scores: { psych_age: 4 } }
      ]
    },
    {
      content: '你的人生观更接近？',
      qtype: 'single_choice',
      dimensionCode: 'psych_age',
      isSensitive: false,
      options: [
        { content: '及时行乐，开心最重要', value: 'A', scores: { psych_age: 1 } },
        { content: '顺其自然，水到渠成', value: 'B', scores: { psych_age: 2 } },
        { content: '未雨绸缪，要有安全感', value: 'C', scores: { psych_age: 3 } },
        { content: '追求意义，生有涯而知无涯', value: 'D', scores: { psych_age: 4 } }
      ]
    },
    {
      content: '被催婚/催生时，你？',
      qtype: 'single_choice',
      dimensionCode: 'psych_age',
      isSensitive: false,
      options: [
        { content: '关我什么事，先把今天的饭吃了', value: 'A', scores: { psych_age: 1 } },
        { content: '烦死了，转移话题', value: 'B', scores: { psych_age: 2 } },
        { content: '会认真想想，但有自己的节奏', value: 'C', scores: { psych_age: 3 } },
        { content: '每个人有每个人的时区，急什么', value: 'D', scores: { psych_age: 4 } }
      ]
    },
    {
      content: '你的运动习惯？',
      qtype: 'single_choice',
      dimensionCode: 'psych_age',
      isSensitive: false,
      options: [
        { content: '运动？那是什么？', value: 'A', scores: { psych_age: 1 } },
        { content: '偶尔动动，看心情', value: 'B', scores: { psych_age: 2 } },
        { content: '规律运动，为了健康', value: 'C', scores: { psych_age: 3 } },
        { content: '健身是生活一部分，自律即自由', value: 'D', scores: { psych_age: 4 } }
      ]
    },
    {
      content: '深夜 11 点，你通常在？',
      qtype: 'single_choice',
      dimensionCode: 'psych_age',
      isSensitive: false,
      options: [
        { content: '夜生活刚开始！', value: 'A', scores: { psych_age: 1 } },
        { content: '刷手机，不知不觉就 12 点了', value: 'B', scores: { psych_age: 2 } },
        { content: '准备睡了，明天还要上班', value: 'C', scores: { psych_age: 3 } },
        { content: '早已进入梦乡（早睡早起）', value: 'D', scores: { psych_age: 4 } }
      ]
    }
  ]
}

/** 心理年龄映射：psych_age 原始分（12~48）→ 心理年龄区间 */
export const PSYCH_AGE_MAPPING: Array<{ min: number; max: number; label: string; desc: string }> = [
  { min: 12, max: 20, label: '16岁', desc: '你是个永远的少年/少女！对世界充满好奇，敢爱敢恨，活力四射。心理年龄远小于实际年龄的「大孩子」' },
  { min: 21, max: 28, label: '22岁', desc: '你正处于青春与成熟的交界。有热情也有迷茫，在探索中慢慢成长，是「青春进行时」' },
  { min: 29, max: 36, label: '30岁', desc: '你已进入「轻熟」阶段。开始有规划、有担当，懂得取舍，是心智成熟的「都市新青年」' },
  { min: 37, max: 44, label: '38岁', desc: '你的心智相当成熟。情绪稳定、目标明确，活得通透，是朋友中的「可靠担当」' },
  { min: 45, max: 48, label: '45岁+', desc: '你有着超越年龄的沉稳与智慧。看透世事、内心平和，是「智者型」人格——但别忘了偶尔做回小孩哦' }
]