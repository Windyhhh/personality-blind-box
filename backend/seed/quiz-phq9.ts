/**
 * 自包含量表模块：PHQ-9 抑郁症筛查自评（clinical）
 * 9 题，0~3，总分 0~27，按标准 cutoff 分级。仅为筛查工具，非诊断。
 */
const OPTS = [
  { content: '完全不会', value: '0', scores: { phq9: 0 } },
  { content: '好几天', value: '1', scores: { phq9: 1 } },
  { content: '一半以上天数', value: '2', scores: { phq9: 2 } },
  { content: '几乎每天', value: '3', scores: { phq9: 3 } }
]
const q = (content: string) => ({ content, qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: OPTS })

const QUIZ = {
  code: 'phq9',
  title: 'PHQ-9 抑郁自评',
  subtitle: '近两周，你的情绪状态如何？',
  description:
    'PHQ-9 是国际通用的抑郁症状自评筛查工具。💙\n' +
    '请根据【最近两周】的实际感受作答。本量表仅供自我了解与筛查，不能替代专业诊断。',
  category: 'wellbeing',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '查看我的评估结果', optionsRandomize: false, typeMapping: 'clinical', resultType: 'phq9' },
  dimensions: [{ code: 'phq9', name: '抑郁指数', minScore: 0, maxScore: 27, description: 'PHQ-9 总分' }],
  questions: [
    q('做事时提不起劲或没有兴趣'),
    q('感到心情低落、沮丧或绝望'),
    q('入睡困难、睡不安稳，或睡眠过多'),
    q('感觉疲倦或没有活力'),
    q('食欲不振，或吃得太多'),
    q('觉得自己很糟，或觉得自己失败，或让自己和家人失望'),
    q('做事时难以专注，例如看报纸或看电视时'),
    q('动作或说话缓慢到别人已经察觉？或正好相反——烦躁、坐立不安、动来动去'),
    q('有不如死掉或用某种方式伤害自己的念头')
  ]
}

const LEVELS = [
  { min: 0, max: 4, key: 'minimal', label: '情绪状态良好', severity: 'low', desc: '最近两周你几乎没有明显的抑郁困扰，情绪状态处于正常范围。', advice: '继续保持规律作息、运动与社交联结，为情绪健康打好底子。' },
  { min: 5, max: 9, key: 'mild', label: '轻度抑郁倾向', severity: 'mild', desc: '你出现了一些轻度的抑郁信号，多数人会在压力期短暂经历。', advice: '留意休息与情绪出口（运动/倾诉/记录）。若持续两周以上，建议找人聊聊或咨询专业人士。' },
  { min: 10, max: 14, key: 'moderate', label: '中度抑郁倾向', severity: 'mod', desc: '你的抑郁症状达到中度水平，可能已影响到日常状态。', advice: '建议尽快寻求心理咨询或到精神科/心理科评估，专业支持能帮你更快好转。' },
  { min: 15, max: 19, key: 'modsevere', label: '中重度抑郁倾向', severity: 'high', desc: '你的症状较为明显，请认真对待。', advice: '强烈建议尽快就医（精神科/心理科）。你不需要独自硬扛，专业帮助是有效的。' },
  { min: 20, max: 27, key: 'severe', label: '重度抑郁倾向', severity: 'high', desc: '你的抑郁症状较重，请务必重视。', advice: '请尽快就医。如出现伤害自己的念头，请立即拨打 12356 或前往就近医院急诊，你的安全最重要。' }
]

const INTRO = {
  quote: '「看见情绪，是照顾自己的第一步。」',
  intro: 'PHQ-9（患者健康问卷）是全球广泛使用的抑郁自评筛查工具，共 9 个条目，对应最近两周的状态。它帮助你了解当下情绪，但结果不是诊断——真正的评估需要专业医生面诊。'
}

export const PHQ9_MODULE = {
  quiz: QUIZ,
  mapping: 'clinical' as const,
  levels: LEVELS,
  dims: { phq9: { zh: '抑郁指数', copy: '抑郁指数：PHQ-9 自评总分' } },
  intro: INTRO,
  psychNote:
    'PHQ-9（患者健康问卷抑郁量表，Kroenke 等）是国际通用的抑郁自评筛查工具，9 个条目对应抑郁的核心症状。' +
    '它用于筛查与随访、评估严重程度，不能替代临床诊断；分数偏高只提示需要进一步的专业评估，请以精神科/心理科医生的面诊为准。'
}

