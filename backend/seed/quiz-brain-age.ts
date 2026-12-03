/**
 * 题库种子数据：大脑年龄测试（10题）
 * 玩法：情境题 → 大脑年龄（总分映射区间）
 * 计分策略：sum_dimension（brain_age 维度求和 → 映射区间）
 * 类型映射：区间映射（类似心理年龄，config.typeMapping = 'brain_age'）
 */

export const BRAIN_AGE_QUIZ = {
  code: 'brain_age',
  title: '大脑年龄测试',
  subtitle: '你的大脑今年几岁？',
  description:
    '你的「大脑年龄」可能和真实年龄大相径庭！\n' +
    '通过 10 道日常情境题，测出你的大脑活跃度与思维年龄——\n' +
    '是永远年轻的「少年脑」，还是深谋远虑的「智者脑」？\n' +
    '本测试为趣味向，仅供娱乐参考。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: {
    submitText: '测测我的大脑年龄 🧠',
    optionsRandomize: false,
    typeMapping: 'brain_age'
  },
  dimensions: [
    { code: 'brain_age', name: '大脑年龄', minScore: 0, maxScore: 40, description: '大脑活跃度' }
  ],
  questions: [
    {
      content: '看到一个不认识的新词，你会？',
      qtype: 'single_choice',
      dimensionCode: 'brain_age',
      isSensitive: false,
      options: [
        { content: '立刻查一下，我要弄明白！', value: 'A', scores: { brain_age: 4 } },
        { content: '猜测意思，上下文推断一下', value: 'B', scores: { brain_age: 3 } },
        { content: '哦，大概知道就行，懒得查', value: 'C', scores: { brain_age: 2 } },
        { content: '与我无关，划过去', value: 'D', scores: { brain_age: 1 } }
      ]
    },
    {
      content: '学习新技能（如做菜/剪辑/编程），你？',
      qtype: 'single_choice',
      dimensionCode: 'brain_age',
      isSensitive: false,
      options: [
        { content: '兴奋！马上找教程开干', value: 'A', scores: { brain_age: 4 } },
        { content: '先了解，再慢慢尝试', value: 'B', scores: { brain_age: 3 } },
        { content: '三分钟热度，坚持不了太久', value: 'C', scores: { brain_age: 2 } },
        { content: '太麻烦了，不愿学新东西', value: 'D', scores: { brain_age: 1 } }
      ]
    },
    {
      content: '你的手机里装了多少个「学习/效率类」App？',
      qtype: 'single_choice',
      dimensionCode: 'brain_age',
      isSensitive: false,
      options: [
        { content: '很多！学习使我快乐', value: 'A', scores: { brain_age: 4 } },
        { content: '有几个，会经常用', value: 'B', scores: { brain_age: 3 } },
        { content: '下载了但没打开过……', value: 'C', scores: { brain_age: 2 } },
        { content: '一个都没有，娱乐App才是王道', value: 'D', scores: { brain_age: 1 } }
      ]
    },
    {
      content: '遇到意见不合的人，你通常？',
      qtype: 'single_choice',
      dimensionCode: 'brain_age',
      isSensitive: false,
      options: [
        { content: '好奇他的想法，想了解不同视角', value: 'A', scores: { brain_age: 4 } },
        { content: '讨论一下，但不想争执', value: 'B', scores: { brain_age: 3 } },
        { content: '心里翻个白眼，懒得理', value: 'C', scores: { brain_age: 2 } },
        { content: '他肯定是错的，不用交流', value: 'D', scores: { brain_age: 1 } }
      ]
    },
    {
      content: '你更喜欢哪种娱乐方式？',
      qtype: 'single_choice',
      dimensionCode: 'brain_age',
      isSensitive: false,
      options: [
        { content: '烧脑游戏/桌游/解谜', value: 'A', scores: { brain_age: 4 } },
        { content: '看有深度的纪录片/科普视频', value: 'B', scores: { brain_age: 3 } },
        { content: '刷短视频，无脑快乐', value: 'C', scores: { brain_age: 2 } },
        { content: '睡觉，什么都不想干', value: 'D', scores: { brain_age: 1 } }
      ]
    },
    {
      content: '你的思维习惯是？',
      qtype: 'single_choice',
      dimensionCode: 'brain_age',
      isSensitive: false,
      options: [
        { content: '天马行空，随时有新鲜点子', value: 'A', scores: { brain_age: 4 } },
        { content: '逻辑清晰，喜欢梳理问题', value: 'B', scores: { brain_age: 3 } },
        { content: '跟着感觉走，想到哪算哪', value: 'C', scores: { brain_age: 2 } },
        { content: '习惯性走神，大脑放空', value: 'D', scores: { brain_age: 1 } }
      ]
    },
    {
      content: '如果让你学一门完全陌生的语言，你？',
      qtype: 'single_choice',
      dimensionCode: 'brain_age',
      isSensitive: false,
      options: [
        { content: '太棒了！新世界的大门打开了', value: 'A', scores: { brain_age: 4 } },
        { content: '可以学，但需要好方法', value: 'B', scores: { brain_age: 3 } },
        { content: '感觉很难，有点抗拒', value: 'C', scores: { brain_age: 2 } },
        { content: '语言？这辈子都不想再学了', value: 'D', scores: { brain_age: 1 } }
      ]
    },
    {
      content: '你每天花多少时间「深度思考」（不看手机）？',
      qtype: 'single_choice',
      dimensionCode: 'brain_age',
      isSensitive: false,
      options: [
        { content: '1小时以上，思考让我上瘾', value: 'A', scores: { brain_age: 4 } },
        { content: '半小时左右，睡前会想想', value: 'B', scores: { brain_age: 3 } },
        { content: '很少，只想放空', value: 'C', scores: { brain_age: 2 } },
        { content: '思考？不存在的', value: 'D', scores: { brain_age: 1 } }
      ]
    },
    {
      content: '看到「AI会取代人类」的讨论，你觉得？',
      qtype: 'single_choice',
      dimensionCode: 'brain_age',
      isSensitive: false,
      options: [
        { content: '有趣！我想了解AI的原理', value: 'A', scores: { brain_age: 4 } },
        { content: '有可能，但人类有独特价值', value: 'B', scores: { brain_age: 3 } },
        { content: '随便，反正与我无关', value: 'C', scores: { brain_age: 2 } },
        { content: 'AI？那是什么，能吃吗', value: 'D', scores: { brain_age: 1 } }
      ]
    },
    {
      content: '最后，你的好奇心指数是？',
      qtype: 'single_choice',
      dimensionCode: 'brain_age',
      isSensitive: false,
      options: [
        { content: '💯 满分！世界太有趣了', value: 'A', scores: { brain_age: 4 } },
        { content: '😊 蛮高的，遇到感兴趣的就冲', value: 'B', scores: { brain_age: 3 } },
        { content: '😐 一般，按部就班就好', value: 'C', scores: { brain_age: 2 } },
        { content: '😴 低，躺平最快乐', value: 'D', scores: { brain_age: 1 } }
      ]
    }
  ]
}

/** 大脑年龄映射表（typeResult 用）：原始分 → 大脑年龄区间 */
export const BRAIN_AGE_MAPPING: Array<{ min: number; max: number; label: string; desc: string }> = [
  { min: 1, max: 16, label: '12岁', desc: '你的大脑像「永动机」！充满好奇、思维活跃、学习力爆棚，简直是行走的「十万个为什么」。继续保持这份对世界的热爱！' },
  { min: 17, max: 24, label: '18岁', desc: '你的大脑正处于「黄金成长期」！反应快、记性好、思维灵活，对新事物充满热情。多尝试、多探索，你的潜力无限！' },
  { min: 25, max: 32, label: '25岁', desc: '你的大脑「成熟又年轻」！既有年轻人的敏捷，又有成年人的理性。你懂得平衡学习与生活，是「聪明且快乐」的典范。' },
  { min: 33, max: 40, label: '35岁', desc: '你的大脑「沉稳睿智」！不再追求无谓的刺激，而是享受深度思考的乐趣。你看问题更透彻，是朋友中的「智者担当」。偶尔试试新鲜事物，让大脑保持活力！' }
]