/**
 * 自包含量表模块：ISI 失眠严重程度指数（clinical，改编自评版）
 * 7 题，0~4，总分 0~28。仅为筛查工具，非诊断。
 */
const OPTS = [
  { content: '没有', value: '0', scores: { isi: 0 } },
  { content: '轻度', value: '1', scores: { isi: 1 } },
  { content: '中度', value: '2', scores: { isi: 2 } },
  { content: '重度', value: '3', scores: { isi: 3 } },
  { content: '极严重', value: '4', scores: { isi: 4 } }
]
const q = (content: string) => ({ content, qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: OPTS })

const QUIZ = {
  code: 'isi',
  title: 'ISI 失眠自评',
  subtitle: '近两周，你的睡眠困扰有多严重？',
  description:
    'ISI（失眠严重程度指数）是国际通用的睡眠问题自评工具。🌙\n' +
    '请根据【最近两周】的睡眠情况作答。本量表仅供自我了解，不能替代专业诊断。',
  category: 'wellbeing',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '查看我的睡眠评估', optionsRandomize: false, typeMapping: 'clinical', resultType: 'isi' },
  dimensions: [{ code: 'isi', name: '失眠指数', minScore: 0, maxScore: 28, description: 'ISI 总分' }],
  questions: [
    q('入睡困难的严重程度'),
    q('维持睡眠困难（半夜易醒）的严重程度'),
    q('过早醒来且难以再次入睡的严重程度'),
    q('对目前睡眠状况的不满意程度'),
    q('睡眠问题对你白天日常功能（精力/情绪/工作）的干扰程度'),
    q('你的睡眠问题被他人察觉、影响生活质量的程度'),
    q('你对目前睡眠问题的担忧/苦恼程度')
  ]
}

const LEVELS = [
  { min: 0, max: 7, key: 'none', label: '无明显失眠', severity: 'low', desc: '最近两周你的睡眠整体良好，没有明显的失眠困扰。', advice: '保持规律作息与良好的睡前习惯（少屏幕、固定就寝），继续养护你的睡眠。' },
  { min: 8, max: 14, key: 'sub', label: '亚临床失眠', severity: 'mild', desc: '你出现了一些轻度的睡眠问题，尚未到临床程度。', advice: '试试固定作息、睡前放松、白天适度运动、减少咖啡因与午睡；持续两周以上可咨询专业人士。' },
  { min: 15, max: 21, key: 'moderate', label: '中度临床失眠', severity: 'mod', desc: '你的失眠已达到中度临床水平，可能影响到白天状态。', advice: '建议寻求专业帮助，失眠认知行为治疗（CBT-I）对多数人有效，必要时到睡眠/精神科评估。' },
  { min: 22, max: 28, key: 'severe', label: '重度临床失眠', severity: 'high', desc: '你的失眠较为严重，请认真对待。', advice: '强烈建议尽快就医评估。长期失眠常与情绪问题相互影响，专业干预很重要。如有情绪困扰可拨打 12356。' }
]

const INTRO = {
  quote: '「睡个好觉，是身心最基本的修复。」',
  intro: 'ISI（失眠严重程度指数）评估你最近两周入睡、维持睡眠、早醒、满意度、日间影响与困扰程度。它帮助你了解睡眠状况，但不构成诊断——如长期受困扰，请就医。'
}

export const ISI_MODULE = {
  quiz: QUIZ,
  mapping: 'clinical' as const,
  levels: LEVELS,
  dims: { isi: { zh: '失眠指数', copy: '失眠指数：ISI 自评总分' } },
  intro: INTRO,
  psychNote:
    'ISI（失眠严重程度指数，Bastien 等）用 7 题评估失眠的严重程度及其对生活的影响。' +
    '它是自评筛查工具，帮助了解睡眠困扰的程度，不能替代睡眠专科的评估与诊断。'
}
