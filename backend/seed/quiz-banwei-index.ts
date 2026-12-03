/**
 * 自包含测试模块：班味浓度测试（banwei_index）· 指数型玩法（mapping: 'index'）
 * 单指数维度 banwei，7 道职场情景题 → 0–100% 班味浓度 → 4 档调侃解读。
 */

const QUIZ = {
  code: 'banwei_index',
  title: '班味浓度测试',
  subtitle: '测测你身上的"班味"有多冲？',
  description:
    '上了几天班，整个人就有了一种叫"班味"的气质 🫠\n' +
    '7 道题测出你的班味浓度。本测试纯属趣味，仅供娱乐。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '测我的班味浓度 🫠', optionsRandomize: false, resultType: 'banwei_index' },
  dimensions: [
    { code: 'banwei', name: '班味浓度', minScore: 0, maxScore: 21, description: '身上的职场疲惫气质浓度' }
  ],
  questions: [
    { content: '早上闹钟响起，你的第一反应是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '弹起来，元气满满迎接新的一天', value: 'A', scores: { banwei: 0 } },
      { content: '再睡五分钟…就五分钟', value: 'B', scores: { banwei: 1 } },
      { content: '闭着眼质问人生的意义', value: 'C', scores: { banwei: 2 } },
      { content: '已经在心里辞职了三次', value: 'D', scores: { banwei: 3 } }
    ]},
    { content: '通勤路上的你，通常在？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '听歌看风景，规划美好的一天', value: 'A', scores: { banwei: 0 } },
      { content: '刷手机放空', value: 'B', scores: { banwei: 1 } },
      { content: '补昨晚没睡够的觉', value: 'C', scores: { banwei: 2 } },
      { content: '眼神空洞，灵魂已离体', value: 'D', scores: { banwei: 3 } }
    ]},
    { content: '收到一条"在吗"，你的内心 OS？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '在呀，什么事？', value: 'A', scores: { banwei: 0 } },
      { content: '又怎么了…', value: 'B', scores: { banwei: 1 } },
      { content: '血压瞬间升高', value: 'C', scores: { banwei: 2 } },
      { content: '已读，装死', value: 'D', scores: { banwei: 3 } }
    ]},
    { content: '午休时间的你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '出去晒晒太阳、散散步', value: 'A', scores: { banwei: 0 } },
      { content: '好好吃饭，刷会儿剧', value: 'B', scores: { banwei: 1 } },
      { content: '趴在桌上回血', value: 'C', scores: { banwei: 2 } },
      { content: '一睁眼就是下午的酷刑', value: 'D', scores: { banwei: 3 } }
    ]},
    { content: '面对一个新任务，你的第一感受？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '有点期待，正好练练手', value: 'A', scores: { banwei: 0 } },
      { content: '行吧，安排上', value: 'B', scores: { banwei: 1 } },
      { content: '怎么又来…', value: 'C', scores: { banwei: 2 } },
      { content: '露出"关我什么事"的眼神', value: 'D', scores: { banwei: 3 } }
    ]},
    { content: '周五下班的那一刻，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '和平时没什么两样', value: 'A', scores: { banwei: 0 } },
      { content: '脚步都轻快了几分', value: 'B', scores: { banwei: 1 } },
      { content: '第一个冲出公司', value: 'C', scores: { banwei: 2 } },
      { content: '已在工位原地蒸发', value: 'D', scores: { banwei: 3 } }
    ]},
    { content: '别人问"最近怎么样"，你会说？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '挺好的呀，很充实', value: 'A', scores: { banwei: 0 } },
      { content: '还行，就那样', value: 'B', scores: { banwei: 1 } },
      { content: '累，勿 cue', value: 'C', scores: { banwei: 2 } },
      { content: '"在了，但没完全在"', value: 'D', scores: { banwei: 3 } }
    ]}
  ]
}

const INDEX_BANDS = [
  { min: 0, max: 30, key: 'fresh', label: '清新脱俗', catch: '班味？那是什么，不存在的。',
    desc: '恭喜你，几乎闻不到一丝班味！你还保有对生活的热情和好奇，眼里有光、走路带风。可能你刚入职、可能你天生钝感、也可能你早已找到工作与生活的平衡。无论如何，请务必守住这份鲜活——它比任何 KPI 都珍贵。' },
  { min: 31, max: 60, key: 'mild', label: '略有班味', catch: '周一限定疲惫，周末即可清洗。',
    desc: '你沾上了一点班味，但还没入体。工作日会有点蔫，一到周末就能满血复活。你处在健康的"打工人平衡态"：认真上班，也认真生活。保持住，别让加班把你的周末也偷走。' },
  { min: 61, max: 85, key: 'heavy', label: '班味浓郁', catch: '久坐成疾，工位已是我的形状。',
    desc: '班味浓度警告 🟠 你已经和工位融为一体，"累"是口头禅，"在吗"是应激源。你把大部分能量交给了工作，留给自己的所剩无几。是时候安排一次真正的休息了——请个假、出去走走，你值得喘口气。' },
  { min: 86, max: 100, key: 'max', label: '班味冲天', catch: '我的梦想，是提前退休。',
    desc: '班味封顶 🔴 灵魂已经离体，只剩身体在工位上履行义务。你太累了，累到连表情都懒得管理。这份测试想温柔地提醒你：你不是一台机器，好好吃饭、好好睡觉、给自己放个假。真的撑不住时，别硬扛，找人聊聊。' }
]

export const BANWEI_INDEX_MODULE = {
  quiz: QUIZ,
  mapping: 'index' as const,
  indexName: '班味浓度',
  indexBands: INDEX_BANDS
}
