/**
 * 题库种子数据：大五人格测试（IPIP-50 精简版）
 * 来源：IPIP（International Personality Item Pool）公共领域，可自由商用
 * 参考：Goldberg (1992) Big-Five factor markers 50 题版
 * 计分策略：percentile（OCEAN 五维，含反向计分）
 * 说明：标准答案选项为「非常不同意~非常同意」5 级李克特
 *  正向题：选 5 得 5 分；反向题（R 标记）：选 5 得 1 分
 *  每题得分范围 1~5，每维 10 题，维度原始分 10~50
 */

export const BIG5_QUIZ = {
  code: 'big5',
  contentVersion: 2,
  title: '大五人格测试',
  subtitle: '科学的大五人格模型（IPIP）',
  description:
    '大五人格（OCEAN）是心理学界公认最可靠的人格模型之一。\n' +
    '本测试基于 IPIP 公共领域量表（Goldberg, 1992），共 50 题，约 8 分钟。\n' +
    '测试结果仅供自我探索与娱乐参考，不构成心理诊断。',
  category: 'personality',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: {
    submitText: '查看我的五维画像 🧠',
    optionsRandomize: false,
    series: { key: 'big5', tier: 'quick', order: 1 },
    estimatedMinutes: 8,
    dimensions: ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism'],
    likertLabels: ['非常不同意', '比较不同意', '一般', '比较同意', '非常同意']
  },
  dimensions: [
    { code: 'openness', name: '开放性', minScore: 10, maxScore: 50, description: '想象、审美、求新、创造' },
    { code: 'conscientiousness', name: '尽责性', minScore: 10, maxScore: 50, description: '条理、自律、成就、尽职' },
    { code: 'extraversion', name: '外向性', minScore: 10, maxScore: 50, description: '热情、社交、果断、乐观' },
    { code: 'agreeableness', name: '宜人性', minScore: 10, maxScore: 50, description: '信任、利他、直率、谦虚' },
    { code: 'neuroticism', name: '神经质', minScore: 10, maxScore: 50, description: '情绪波动、易焦虑、压力敏感（得分越低代表情绪越稳定）' }
  ],
  questions: [
    // ===== 开放性 Openness（10题，R=反向计分）=====
    { content: '我有丰富的想象力。', qtype: 'opinion_scale', dimensionCode: 'openness', isSensitive: false, options: null, reverse: false },
    { content: '我对抽象的概念很感兴趣。', qtype: 'opinion_scale', dimensionCode: 'openness', isSensitive: false, options: null, reverse: false },
    { content: '我喜欢探索不同的观点和想法。', qtype: 'opinion_scale', dimensionCode: 'openness', isSensitive: false, options: null, reverse: false },
    { content: '我容易沉浸在对美的欣赏中。', qtype: 'opinion_scale', dimensionCode: 'openness', isSensitive: false, options: null, reverse: false },
    { content: '我常常思考事物的深层含义。', qtype: 'opinion_scale', dimensionCode: 'openness', isSensitive: false, options: null, reverse: false },
    { content: '我不太关心艺术和美感。', qtype: 'opinion_scale', dimensionCode: 'openness', isSensitive: false, options: null, reverse: true },
    { content: '我对哲学或抽象问题感到困惑。', qtype: 'opinion_scale', dimensionCode: 'openness', isSensitive: false, options: null, reverse: true },
    { content: '我更喜欢熟悉的事物，而不是新奇的。', qtype: 'opinion_scale', dimensionCode: 'openness', isSensitive: false, options: null, reverse: true },
    { content: '我的兴趣比较狭窄。', qtype: 'opinion_scale', dimensionCode: 'openness', isSensitive: false, options: null, reverse: true },
    { content: '我很少做白日梦。', qtype: 'opinion_scale', dimensionCode: 'openness', isSensitive: false, options: null, reverse: true },

    // ===== 尽责性 Conscientiousness（10题）=====
    { content: '我总是为完成任务做好充分准备。', qtype: 'opinion_scale', dimensionCode: 'conscientiousness', isSensitive: false, options: null, reverse: false },
    { content: '我注重细节。', qtype: 'opinion_scale', dimensionCode: 'conscientiousness', isSensitive: false, options: null, reverse: false },
    { content: '我会把东西收拾得井井有条。', qtype: 'opinion_scale', dimensionCode: 'conscientiousness', isSensitive: false, options: null, reverse: false },
    { content: '我做事有条理、有规划。', qtype: 'opinion_scale', dimensionCode: 'conscientiousness', isSensitive: false, options: null, reverse: false },
    { content: '我一旦开始一项任务就会坚持到底。', qtype: 'opinion_scale', dimensionCode: 'conscientiousness', isSensitive: false, options: null, reverse: false },
    { content: '我经常拖延该做的事。', qtype: 'opinion_scale', dimensionCode: 'conscientiousness', isSensitive: false, options: null, reverse: true },
    { content: '我往往做事很草率。', qtype: 'opinion_scale', dimensionCode: 'conscientiousness', isSensitive: false, options: null, reverse: true },
    { content: '我经常丢三落四。', qtype: 'opinion_scale', dimensionCode: 'conscientiousness', isSensitive: false, options: null, reverse: true },
    { content: '我不太喜欢按计划行事。', qtype: 'opinion_scale', dimensionCode: 'conscientiousness', isSensitive: false, options: null, reverse: true },
    { content: '我很容易被其他事情分心。', qtype: 'opinion_scale', dimensionCode: 'conscientiousness', isSensitive: false, options: null, reverse: true },

    // ===== 外向性 Extraversion（10题）=====
    { content: '我很容易交到新朋友。', qtype: 'opinion_scale', dimensionCode: 'extraversion', isSensitive: false, options: null, reverse: false },
    { content: '我在人群中感到充满活力。', qtype: 'opinion_scale', dimensionCode: 'extraversion', isSensitive: false, options: null, reverse: false },
    { content: '我喜欢成为关注的焦点。', qtype: 'opinion_scale', dimensionCode: 'extraversion', isSensitive: false, options: null, reverse: false },
    { content: '我说话直接、表达生动。', qtype: 'opinion_scale', dimensionCode: 'extraversion', isSensitive: false, options: null, reverse: false },
    { content: '我常常主动开启谈话。', qtype: 'opinion_scale', dimensionCode: 'extraversion', isSensitive: false, options: null, reverse: false },
    { content: '我在社交场合感到不自在。', qtype: 'opinion_scale', dimensionCode: 'extraversion', isSensitive: false, options: null, reverse: true },
    { content: '我更喜欢独处而不是聚会。', qtype: 'opinion_scale', dimensionCode: 'extraversion', isSensitive: false, options: null, reverse: true },
    { content: '我说话不多。', qtype: 'opinion_scale', dimensionCode: 'extraversion', isSensitive: false, options: null, reverse: true },
    { content: '我不喜欢引起别人的注意。', qtype: 'opinion_scale', dimensionCode: 'extraversion', isSensitive: false, options: null, reverse: true },
    { content: '在人群中我往往很安静。', qtype: 'opinion_scale', dimensionCode: 'extraversion', isSensitive: false, options: null, reverse: true },

    // ===== 宜人性 Agreeableness（10题）=====
    { content: '我关心他人的感受。', qtype: 'opinion_scale', dimensionCode: 'agreeableness', isSensitive: false, options: null, reverse: false },
    { content: '我乐于帮助别人。', qtype: 'opinion_scale', dimensionCode: 'agreeableness', isSensitive: false, options: null, reverse: false },
    { content: '我容易信任别人。', qtype: 'opinion_scale', dimensionCode: 'agreeableness', isSensitive: false, options: null, reverse: false },
    { content: '我尽量理解别人的观点。', qtype: 'opinion_scale', dimensionCode: 'agreeableness', isSensitive: false, options: null, reverse: false },
    { content: '我对别人很温和、有耐心。', qtype: 'opinion_scale', dimensionCode: 'agreeableness', isSensitive: false, options: null, reverse: false },
    { content: '我有时对别人很冷淡。', qtype: 'opinion_scale', dimensionCode: 'agreeableness', isSensitive: false, options: null, reverse: true },
    { content: '我容易怀疑别人的意图。', qtype: 'opinion_scale', dimensionCode: 'agreeableness', isSensitive: false, options: null, reverse: true },
    { content: '我说话有时很伤人。', qtype: 'opinion_scale', dimensionCode: 'agreeableness', isSensitive: false, options: null, reverse: true },
    { content: '我不太关心别人的问题。', qtype: 'opinion_scale', dimensionCode: 'agreeableness', isSensitive: false, options: null, reverse: true },
    { content: '我更在意自己的利益。', qtype: 'opinion_scale', dimensionCode: 'agreeableness', isSensitive: false, options: null, reverse: true },

    // ===== 神经质 Neuroticism（10题，得分越高情绪波动越大；R=反向计分即情绪稳定表述）=====
    { content: '我经常感到紧张和焦虑。', qtype: 'opinion_scale', dimensionCode: 'neuroticism', isSensitive: false, options: null, reverse: false },
    { content: '我容易感到情绪波动。', qtype: 'opinion_scale', dimensionCode: 'neuroticism', isSensitive: false, options: null, reverse: false },
    { content: '我常常担心一些事情。', qtype: 'opinion_scale', dimensionCode: 'neuroticism', isSensitive: false, options: null, reverse: false },
    { content: '我容易感到沮丧。', qtype: 'opinion_scale', dimensionCode: 'neuroticism', isSensitive: false, options: null, reverse: false },
    { content: '我容易因为小事而烦躁。', qtype: 'opinion_scale', dimensionCode: 'neuroticism', isSensitive: false, options: null, reverse: false },
    { content: '我通常很放松，不容易紧张。', qtype: 'opinion_scale', dimensionCode: 'neuroticism', isSensitive: false, options: null, reverse: true },
    { content: '我很少感到焦虑。', qtype: 'opinion_scale', dimensionCode: 'neuroticism', isSensitive: false, options: null, reverse: true },
    { content: '我情绪稳定，不容易波动。', qtype: 'opinion_scale', dimensionCode: 'neuroticism', isSensitive: false, options: null, reverse: true },
    { content: '我面对压力时很冷静。', qtype: 'opinion_scale', dimensionCode: 'neuroticism', isSensitive: false, options: null, reverse: true },
    { content: '我很少感到不安。', qtype: 'opinion_scale', dimensionCode: 'neuroticism', isSensitive: false, options: null, reverse: true }
  ]
}

/** 生成标准 Likert5 选项（非常不同意~非常同意，1~5分） */
export function buildLikert5Options(reverse: boolean) {
  const labels = ['非常不同意', '比较不同意', '一般', '比较同意', '非常同意']
  return labels.map((label, i) => {
    // 正向：选 idx 0 得 1 分 … idx 4 得 5 分；反向：选 idx 0 得 5 分（即 5 - i）
    const score = reverse ? 5 - (i + 1) + 1 : i + 1
    return { content: label, value: String(i + 1), scores: {}, _score: score }
  })
}