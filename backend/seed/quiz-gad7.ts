/**
 * 自包含量表模块：GAD-7 广泛性焦虑自评（clinical）
 * 7 题，0~3，总分 0~21。仅为筛查工具，非诊断。
 */
const OPTS = [
  { content: '完全不会', value: '0', scores: { gad7: 0 } },
  { content: '好几天', value: '1', scores: { gad7: 1 } },
  { content: '一半以上天数', value: '2', scores: { gad7: 2 } },
  { content: '几乎每天', value: '3', scores: { gad7: 3 } }
]
const q = (content: string) => ({ content, qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: OPTS })

const QUIZ = {
  code: 'gad7',
  title: 'GAD-7 焦虑自评',
  subtitle: '近两周，你有多常感到焦虑？',
  description:
    'GAD-7 是国际通用的焦虑症状自评筛查工具。🌿\n' +
    '请根据【最近两周】的实际感受作答。本量表仅供自我了解与筛查，不能替代专业诊断。',
  category: 'wellbeing',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '查看我的评估结果', optionsRandomize: false, typeMapping: 'clinical', resultType: 'gad7' },
  dimensions: [{ code: 'gad7', name: '焦虑指数', minScore: 0, maxScore: 21, description: 'GAD-7 总分' }],
  questions: [
    q('感到紧张、焦虑或急躁'),
    q('无法停止或控制担忧'),
    q('对各种各样的事情担忧过多'),
    q('很难放松下来'),
    q('坐立不安，难以安静地坐着'),
    q('变得容易烦恼或易怒'),
    q('感到害怕，好像有可怕的事情会发生')
  ]
}

const LEVELS = [
  { min: 0, max: 4, key: 'minimal', label: '焦虑水平正常', severity: 'low', desc: '最近两周你几乎没有明显的焦虑困扰。', advice: '保持你的节奏，适度运动与放松练习能帮你维持稳定。' },
  { min: 5, max: 9, key: 'mild', label: '轻度焦虑', severity: 'mild', desc: '你有一些轻度焦虑信号，属于常见的压力反应。', advice: '试试深呼吸、正念或规律作息。若持续或加重，建议找人聊聊。' },
  { min: 10, max: 14, key: 'moderate', label: '中度焦虑', severity: 'mod', desc: '你的焦虑达到中度水平，可能影响到日常。', advice: '建议寻求心理咨询或到精神科/心理科评估，专业方法能有效缓解焦虑。' },
  { min: 15, max: 21, key: 'severe', label: '重度焦虑', severity: 'high', desc: '你的焦虑症状较重，请认真对待。', advice: '强烈建议尽快就医。焦虑是可以被有效帮助的，你不必独自承受。如需倾诉可拨打 12356。' }
]

const INTRO = {
  quote: '「担忧被看见，才有机会被安放。」',
  intro: 'GAD-7 是全球广泛使用的广泛性焦虑自评工具，共 7 个条目，对应最近两周的状态。它帮助你觉察焦虑水平，但不构成诊断——专业评估请以医生面诊为准。'
}

export const GAD7_MODULE = {
  quiz: QUIZ,
  mapping: 'clinical' as const,
  levels: LEVELS,
  dims: { gad7: { zh: '焦虑指数', copy: '焦虑指数：GAD-7 自评总分' } },
  intro: INTRO,
  psychNote:
    'GAD-7（广泛性焦虑量表，Spitzer 等）是常用的焦虑自评筛查工具，7 个条目评估近两周的焦虑症状。' +
    '它用于筛查与严重度评估，不等于诊断；若困扰持续或加重，请寻求专业帮助。'
}
