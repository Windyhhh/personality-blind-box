/**
 * 自包含量表模块：PSS-10 压力知觉量表（clinical）
 * 10 题，0~4，总分 0~40。含 4 项反向计分（题 4/5/7/8，选项分数已反向）。
 */
const OPTS = [
  { content: '从不', value: '0', scores: { pss: 0 } },
  { content: '几乎从不', value: '1', scores: { pss: 1 } },
  { content: '有时', value: '2', scores: { pss: 2 } },
  { content: '经常', value: '3', scores: { pss: 3 } },
  { content: '总是', value: '4', scores: { pss: 4 } }
]
// 反向计分题：正向表述，分数反过来
const OPTS_R = [
  { content: '从不', value: '0', scores: { pss: 4 } },
  { content: '几乎从不', value: '1', scores: { pss: 3 } },
  { content: '有时', value: '2', scores: { pss: 2 } },
  { content: '经常', value: '3', scores: { pss: 1 } },
  { content: '总是', value: '4', scores: { pss: 0 } }
]
const q = (content: string, rev = false) => ({ content, qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: rev ? OPTS_R : OPTS })

const QUIZ = {
  code: 'pss10',
  title: 'PSS-10 压力知觉测试',
  subtitle: '近一个月，你感到多大压力？',
  description:
    'PSS-10（压力知觉量表）是国际通用的压力自评工具。⛅\n' +
    '请根据【最近一个月】的感受作答。本量表仅供自我了解，不能替代专业诊断。',
  category: 'wellbeing',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '查看我的压力水平', optionsRandomize: false, typeMapping: 'clinical', resultType: 'pss10' },
  dimensions: [{ code: 'pss', name: '压力指数', minScore: 0, maxScore: 40, description: 'PSS-10 总分' }],
  questions: [
    q('因为一些意料之外的事情而感到心烦意乱'),
    q('感到无法控制生活中那些重要的事情'),
    q('感到紧张和压力'),
    q('有信心能够处理好自己的私人问题', true),
    q('感到事情正按照自己的意愿发展', true),
    q('发现自己无法应付所有必须要做的事情'),
    q('能够控制生活中令人恼火的事情', true),
    q('感到自己能够掌控局面', true),
    q('因为一些超出控制范围的事情而感到愤怒'),
    q('感到困难堆积如山，无法克服')
  ]
}

const LEVELS = [
  { min: 0, max: 13, key: 'low', label: '压力较低', severity: 'low', desc: '最近一个月你对压力的知觉处于较低水平，整体应对良好。', advice: '继续保持你的解压方式，规律作息与运动能持续稳住状态。' },
  { min: 14, max: 26, key: 'moderate', label: '中等压力', severity: 'mild', desc: '你感受到中等程度的压力，属于多数人的常态区间。', advice: '给自己安排固定的放松时间，练习正念/深呼吸，学会对超载说不。' },
  { min: 27, max: 40, key: 'high', label: '高压力', severity: 'high', desc: '你目前的压力知觉较高，长期高压可能影响身心健康。', advice: '试着梳理压力来源、适当减负与求助；若伴随失眠/情绪低落，建议寻求专业支持。必要时可拨打 12356。' }
]

const INTRO = {
  quote: '「压力不是敌人，失衡才是。」',
  intro: 'PSS-10 由 Cohen 等人提出，衡量你在最近一个月里，把生活中的事件知觉为"不可预测、不可控、超负荷"的程度。它反映的是主观压力感受，而非客观事件多少。'
}

export const PSS10_MODULE = {
  quiz: QUIZ,
  mapping: 'clinical' as const,
  levels: LEVELS,
  dims: { pss: { zh: '压力指数', copy: '压力指数：PSS-10 自评总分' } },
  intro: INTRO,
  psychNote:
    'PSS-10（知觉压力量表，Cohen 等）测量近一个月你主观感受到的压力水平，共 10 题。' +
    '它反映的是"你如何感知压力"，而非客观事件的多少，可作压力自我监测的参考，不构成诊断。'
}
