/**
 * 题库种子数据：依恋类型测试（16题·ECR-S 二维结构）
 * 理论：Bowlby/Ainsworth 依恋理论 + Bartholomew 四类模型
 * 结构对标：ECR-S（Experiences in Close Relationships–Short）——只测「焦虑」「回避」两维，
 *          4 种依恋类型由两维的 2×2 象限推出（而非 4 型各自计分取最高）。
 * 计分：每维 8 题、李克特 1~5（含反向题），可达 8~40（seed 自动推导）
 * 映射：mapping='attachment'（象限判定）
 */

export const ATTACHMENT_QUIZ = {
  code: 'attachment_style',
  contentVersion: 2,
  title: '依恋类型测试',
  subtitle: '在亲密关系里，你是哪种依恋模式？',
  description:
    '我们在关系里如何面对亲密、分离与不确定，往往由「依恋模式」决定。🫧\n' +
    '本测评采用依恋研究的标准二维结构（对标 ECR-S）：先测你的「焦虑」与「回避」两个维度，\n' +
    '再由两维象限推出安全 / 焦虑 / 回避 / 恐惧四种依恋类型，共 16 题。\n' +
    '仅供自我探索与关系觉察参考，不构成心理诊断。',
  category: 'relationship',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: {
    submitText: '看看我的依恋模式 🫧',
    optionsRandomize: false,
    typeMapping: 'attachment',
    resultType: 'attachment_style',
    likertLabels: ['很不符合', '比较不符合', '一般', '比较符合', '非常符合']
  },
  dimensions: [
    { code: 'anxiety', name: '焦虑', minScore: 8, maxScore: 40, description: '担心被冷落/抛弃，渴望确认与回应' },
    { code: 'avoidance', name: '回避', minScore: 8, maxScore: 40, description: '回避亲密与依赖，偏好情感距离' }
  ],
  questions: [
    // ===== 焦虑维度（8题）=====
    { content: '我担心对方并不像我在意 TA 那样在意我', qtype: 'opinion_scale', dimensionCode: 'anxiety', isSensitive: false },
    { content: '对方没及时回我，我会忍不住反复查看手机', qtype: 'opinion_scale', dimensionCode: 'anxiety', isSensitive: false },
    { content: '我很怕自己会被重要的人抛下', qtype: 'opinion_scale', dimensionCode: 'anxiety', isSensitive: false },
    { content: '我需要对方经常确认「我们没问题」才安心', qtype: 'opinion_scale', dimensionCode: 'anxiety', isSensitive: false },
    { content: '对方语气稍有变化，我就会开始揣测自己是不是做错了', qtype: 'opinion_scale', dimensionCode: 'anxiety', isSensitive: false },
    { content: '关系里一有不确定，我很难把注意力放回自己的事上', qtype: 'opinion_scale', dimensionCode: 'anxiety', isSensitive: false },
    { content: '即使对方说没事，我仍会反复想是不是哪里不对', qtype: 'opinion_scale', dimensionCode: 'anxiety', isSensitive: false },
    { content: '我通常很确信自己是被爱的，不太需要额外确认', qtype: 'opinion_scale', dimensionCode: 'anxiety', isSensitive: false, reverse: true },
    // ===== 回避维度（8题）=====
    { content: '我不太愿意向别人袒露太深的心事', qtype: 'opinion_scale', dimensionCode: 'avoidance', isSensitive: false },
    { content: '关系变得很亲近时，我会有点想后退', qtype: 'opinion_scale', dimensionCode: 'avoidance', isSensitive: false },
    { content: '我更习惯自己消化情绪，而不是找人说', qtype: 'opinion_scale', dimensionCode: 'avoidance', isSensitive: false },
    { content: '依赖别人让我不太舒服', qtype: 'opinion_scale', dimensionCode: 'avoidance', isSensitive: false },
    { content: '对方想要更多亲密时，我会觉得有压力', qtype: 'opinion_scale', dimensionCode: 'avoidance', isSensitive: false },
    { content: '我倾向在关系里保留一块不让人进入的空间', qtype: 'opinion_scale', dimensionCode: 'avoidance', isSensitive: false },
    { content: '我可以自然地把脆弱的一面给亲近的人看', qtype: 'opinion_scale', dimensionCode: 'avoidance', isSensitive: false, reverse: true },
    { content: '需要时我能坦然向伴侣/好友寻求安慰', qtype: 'opinion_scale', dimensionCode: 'avoidance', isSensitive: false, reverse: true }
  ]
}

/** 维度中文名与口语点评（注册表会合并进运行时字典） */
export const ATTACHMENT_DIMS = {
  anxiety: { zh: '焦虑', copy: '焦虑：担心被冷落，渴望确认与回应' },
  avoidance: { zh: '回避', copy: '回避：回避亲密与依赖，偏好情感距离' }
}

export const ATTACHMENT_TYPES: Record<string, { label: string; desc: string }> = {
  secure: {
    label: '安全型 🫶',
    desc: '你能自在地亲密，也能安然地独处。信任是你关系的底色——既不怕靠近，也不怕分开。你是关系里稳稳的锚。'
  },
  anxious: {
    label: '焦虑型 🌊',
    desc: '你渴望亲密与回应，情感浓烈而真诚，但也容易因对方的一点变化而不安。学会先安抚自己，你的爱会更从容。'
  },
  avoidant: {
    label: '回避型 🧊',
    desc: '你珍视独立与掌控感，习惯自己消化情绪。你的冷静是优点，但偶尔向信任的人敞开一点，关系会更有温度。'
  },
  fearful: {
    label: '恐惧型 🌗',
    desc: '你既渴望亲密又害怕受伤，常在靠近与退缩间拉扯。这份矛盾源于你对关系的认真——慢慢来，安全感可以后天培养。'
  }
}
