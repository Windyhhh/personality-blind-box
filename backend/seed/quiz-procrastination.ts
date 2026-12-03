/**
 * 自包含测试模块：拖延症拯救测试（procrastination）· 能力类
 * 4 型：行动派 / 纠结型 / 逃避型 / 救火型（generic 最高分映射）
 * 模块内含：quiz + types + dims(中文名/点评) + content(专业报告) + catchphrases + intro
 */

const QUIZ = {
  code: 'procrastination',
  title: '拖延症拯救测试',
  subtitle: '你的拖延，属于哪一种？',
  contentVersion: 2,
  description:
    'deadline 是第一生产力？还是永远差最后一步？⏰\n' +
    '拖延不是懒，而是一种应对方式。10 道情境题，看清你的拖延类型，对症下药。\n' +
    '本测试仅供自我探索与娱乐参考。',
  category: 'ability',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '诊断我的拖延症 ⏰', optionsRandomize: false, typeMapping: 'generic', resultType: 'procrastination' },
  dimensions: [
    { code: 'doer', name: '行动派', minScore: 0, maxScore: 30, description: '想到就做，效率优先' },
    { code: 'tangler', name: '纠结型', minScore: 0, maxScore: 30, description: '追求完美，迟迟不开始' },
    { code: 'escaper', name: '逃避型', minScore: 0, maxScore: 30, description: '用别的事逃避正事' },
    { code: 'firefighter', name: '救火型', minScore: 0, maxScore: 30, description: '不到 deadline 不动手' }
  ],
  questions: [
    { content: '接到一个"一周后交"的任务，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '当天就列计划、先开个头', value: 'A', scores: { doer: 3 } },
      { content: '脑内反复彩排怎么做最好，先不动', value: 'B', scores: { tangler: 3 } },
      { content: '先去干点轻松的别的事', value: 'C', scores: { escaper: 3 } },
      { content: '记下来，快到期那天再说', value: 'D', scores: { firefighter: 3 } }
    ]},
    { content: '面对一个一看就头大的任务，你第一反应？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '拆成小步，先把第一步干了', value: 'A', scores: { doer: 3 } },
      { content: '怕搞砸，想等状态好点再说', value: 'B', scores: { tangler: 3 } },
      { content: '先刷会儿手机压压惊', value: 'C', scores: { escaper: 3 } },
      { content: '先放着，被逼一逼才有灵感', value: 'D', scores: { firefighter: 3 } }
    ]},
    { content: '你的待办清单，现状通常是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '基本都能按时划掉', value: 'A', scores: { doer: 3 } },
      { content: '列得贼细，完成得贼慢', value: 'B', scores: { tangler: 3 } },
      { content: '专挑软柿子先捏', value: 'C', scores: { escaper: 3 } },
      { content: '临期那几项集中大爆发', value: 'D', scores: { firefighter: 3 } }
    ]},
    { content: '写东西写到一半卡壳了，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '换个部分继续往下推', value: 'A', scores: { doer: 3 } },
      { content: '反复改开头，越改越乱', value: 'B', scores: { tangler: 3 } },
      { content: '起身收拾桌子、泡杯咖啡', value: 'C', scores: { escaper: 3 } },
      { content: '先不写，明天灵感自己会来', value: 'D', scores: { firefighter: 3 } }
    ]},
    { content: 'deadline 对你来说，是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '提前搞定，留足余量', value: 'A', scores: { doer: 3 } },
      { content: '总怕不够好，一拖再拖', value: 'B', scores: { tangler: 3 } },
      { content: '一想到就焦虑，更不敢碰', value: 'C', scores: { escaper: 3 } },
      { content: 'deadline 一响，黄金万两', value: 'D', scores: { firefighter: 3 } }
    ]},
    { content: '朋友约你做一件早该做的事，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '正好，一起立刻搞定', value: 'A', scores: { doer: 3 } },
      { content: '我还没准备好呢', value: 'B', scores: { tangler: 3 } },
      { content: '改天吧，今天不想动', value: 'C', scores: { escaper: 3 } },
      { content: '等等，再等等就做', value: 'D', scores: { firefighter: 3 } }
    ]},
    { content: '拖到最后一刻，你通常？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '很少发生，我不爱临时抱佛脚', value: 'A', scores: { doer: 3 } },
      { content: '边做边懊悔为什么不早点', value: 'B', scores: { tangler: 2, escaper: 1 } },
      { content: '干脆破罐破摔', value: 'C', scores: { escaper: 3 } },
      { content: '肾上腺素飙升，效率爆表', value: 'D', scores: { firefighter: 3 } }
    ]},
    { content: '手机就躺在手边，你干活时？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '直接调静音/扔远点', value: 'A', scores: { doer: 3 } },
      { content: '想着"就看一眼"，然后纠结要不要看', value: 'B', scores: { tangler: 2, escaper: 1 } },
      { content: '刷着刷着，一小时就没了', value: 'C', scores: { escaper: 3 } },
      { content: '快到点了自然就放下了', value: 'D', scores: { firefighter: 3 } }
    ]},
    { content: '搞定一件拖了很久的事后，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '很平常，本来就该做', value: 'A', scores: { doer: 3 } },
      { content: '松口气，又开始担心下一件', value: 'B', scores: { tangler: 3 } },
      { content: '如释重负，发誓下次绝不拖', value: 'C', scores: { escaper: 2, firefighter: 1 } },
      { content: '爽！果然压线也能行', value: 'D', scores: { firefighter: 3 } }
    ]},
    { content: '哪句话是你的拖延嘴替？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '「先完成，再完美」', value: 'A', scores: { doer: 3 } },
      { content: '「要做就做到最好，否则不如不做」', value: 'B', scores: { tangler: 3 } },
      { content: '「明天的事明天再说」', value: 'C', scores: { escaper: 3 } },
      { content: '「压力之下必有勇夫」', value: 'D', scores: { firefighter: 3 } }
    ]}
  ]
}

const TYPES = {
  doer: { label: '行动派 🚀', desc: '你想到就做、效率优先，拖延对你几乎不构成困扰。你的执行力是稀缺天赋——留意别把节奏逼得太紧，也给"想清楚再做"留点空间。' },
  tangler: { label: '纠结型 🌀', desc: '你不是懒，而是太想做好——完美主义让你迟迟不敢开始。记住"先完成再完美"，先交出 60 分的草稿，往往比等 100 分的灵感更快抵达终点。' },
  escaper: { label: '逃避型 🙈', desc: '任务带来的焦虑让你本能地用别的事逃避。你需要的不是自责，而是把大任务拆到"小到不焦虑"的第一步——只做 5 分钟，往往就能启动。' },
  firefighter: { label: '救火型 🔥', desc: '不到 deadline 不动手，压线爆发是你的常态。短期有效，长期耗心力。试着给任务设一个"假 deadline"，把肾上腺素提前一点点释放。' }
}

const DIMS = {
  doer: { zh: '行动派', copy: '行动派：想到就做，效率优先' },
  tangler: { zh: '纠结型', copy: '纠结型：追求完美，迟迟不开始' },
  escaper: { zh: '逃避型', copy: '逃避型：用别的事逃避正事' },
  firefighter: { zh: '救火型', copy: '救火型：不到 deadline 不动手' }
}

const CATCHPHRASES = {
  doer: '别等灵感，先干起来再说。',
  tangler: '不是懒，是想做到最好才迟迟不敢开始。',
  escaper: '我不是拖延，我只是在做心理建设。',
  firefighter: 'deadline 一响，黄金万两。'
}

const CONTENT: Record<string, any> = {
  doer: {
    intro: '你是天生的行动派——想到就做，把"开始"变成本能。比起完美的计划，你更相信推进中的调整。', quote: '「先完成，再完美。」',
    characteristics: ['执行力强', '效率优先', '少内耗'],
    strengths: [ { name: '雷厉风行', desc: '任务到手就启动，很少空耗在犹豫上。' }, { name: '拆解落地', desc: '善于把大事拆成能立刻做的小步。' }, { name: '心态稳', desc: '不被焦虑绑架，做了再说。' } ],
    weaknesses: [ { name: '偶尔求快', desc: '追求推进有时牺牲了细节打磨。' }, { name: '容易硬撑', desc: '节奏太满，记得留白休息。' } ],
    relationship: '你务实可靠，答应的事会做到；也记得对慢热的人多点耐心。',
    bestMatches: [ { type: 'tangler', name: '纠结型' } ]
  },
  tangler: {
    intro: '你不是不想做，而是太想做好——完美主义把"开始"抬高成了门槛。', quote: '「差的不是能力，是允许自己先做得不够好。」',
    characteristics: ['追求完美', '高标准', '易内耗'],
    strengths: [ { name: '品质意识', desc: '对结果有高要求，做出来往往很扎实。' }, { name: '深思熟虑', desc: '开始前已想清很多细节。' }, { name: '责任心强', desc: '在意做不好带来的影响。' } ],
    weaknesses: [ { name: '启动困难', desc: '怕不够好而迟迟不敢下手。' }, { name: '过度打磨', desc: '在细节里打转，错过时机。' }, { name: '自我苛责', desc: '容易因"没做到最好"而内耗。' } ],
    relationship: '你认真上心，也会因太在意而紧绷；练习接受"够好"，关系与自己都更轻松。',
    bestMatches: [ { type: 'doer', name: '行动派' } ]
  },
  escaper: {
    intro: '面对压力，你会本能地转身去做更轻松的事——逃避是情绪的自我保护，而非懒惰。', quote: '「只做 5 分钟，往往就能启动。」',
    characteristics: ['回避焦虑', '易分心', '重情绪'],
    strengths: [ { name: '善待自己', desc: '懂得给情绪缓冲，不硬扛。' }, { name: '灵感型', desc: '放松时反而容易冒出好点子。' }, { name: '共情力', desc: '对情绪敏感，善解人意。' } ],
    weaknesses: [ { name: '启动拖延', desc: '用杂事逃避正事，越拖越焦虑。' }, { name: '易分心', desc: '容易被即时快乐带走注意力。' }, { name: '事后自责', desc: '拖完常陷入懊悔循环。' } ],
    relationship: '你温和体贴，但压力大时会"人间蒸发"；提前和对方说一声，比默默逃避更好。',
    bestMatches: [ { type: 'doer', name: '行动派' } ]
  },
  firefighter: {
    intro: '你在压力下爆发，不到 deadline 不进入状态——短期高效，却也长期透支。', quote: '「deadline 一响，黄金万两。」',
    characteristics: ['压力驱动', '爆发力强', '临场稳'],
    strengths: [ { name: '抗压爆发', desc: '关键时刻顶得住、出得来。' }, { name: '临场应变', desc: '越紧张越清醒，能快速交付。' }, { name: '效率集中', desc: '短时间高浓度产出。' } ],
    weaknesses: [ { name: '习惯压线', desc: '把余量都拖没了，风险高。' }, { name: '质量波动', desc: '仓促之下细节易失守。' }, { name: '长期耗神', desc: '总踩点让身心疲惫。' } ],
    relationship: '你关键时刻靠得住，但爱让人替你捏把汗；给重要的事设个"假期限"会更安心。',
    bestMatches: [ { type: 'doer', name: '行动派' } ]
  }
}

const INTRO = {
  quote: '「拖延不是懒惰，而是我们与焦虑相处的方式。」',
  intro: '拖延的背后，往往藏着完美主义、畏难或情绪回避。认清自己的拖延类型，不是为了自责，而是为了找到最适合你的"启动开关"。'
}

export const PROCRASTINATION_MODULE = {
  quiz: QUIZ,
  mapping: 'generic' as const,
  types: TYPES,
  dims: DIMS,
  content: CONTENT,
  catchphrases: CATCHPHRASES,
  intro: INTRO
}

