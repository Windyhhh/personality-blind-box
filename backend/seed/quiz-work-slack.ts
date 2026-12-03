/**
 * 自包含测试模块：职场摸鱼段位（work_slack）· 职业类
 * 4 型：卷王 / 平衡侠 / 摸鱼达人 / 佛系（generic 最高分映射）
 */

const QUIZ = {
  code: 'work_slack',
  title: '职场摸鱼段位测试',
  subtitle: '在职场，你是卷王还是摸鱼达人？',
  contentVersion: 2,
  description:
    '有人拼命卷，有人优雅摸——工作态度没有标准答案，找到自己的节奏最重要。🐟\n' +
    '10 道职场情境题，测测你的"摸鱼段位"。本测试仅供自我探索与娱乐参考。',
  category: 'career',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '测测我的摸鱼段位 🐟', optionsRandomize: false, typeMapping: 'generic', resultType: 'work_slack' },
  dimensions: [
    { code: 'hardworker', name: '卷王', minScore: 0, maxScore: 30, description: '全力以赴，追求卓越' },
    { code: 'balancer', name: '平衡侠', minScore: 0, maxScore: 30, description: '张弛有度，效率优先' },
    { code: 'slacker', name: '摸鱼达人', minScore: 0, maxScore: 30, description: '高效摸鱼，快乐工作' },
    { code: 'zen', name: '佛系', minScore: 0, maxScore: 30, description: '不争不抢，随遇而安' }
  ],
  questions: [
    { content: '群里突然多出一个"非必要"的活，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '主动接，正好表现一下', value: 'A', scores: { hardworker: 3 } },
      { content: '先评估价值，值得才做', value: 'B', scores: { balancer: 3 } },
      { content: '能推则推，先摸会儿再说', value: 'C', scores: { slacker: 3 } },
      { content: '随缘，派到我头上就做', value: 'D', scores: { zen: 3 } }
    ]},
    { content: '活提前干完了，接下来你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '再找点事优化/学习', value: 'A', scores: { hardworker: 3 } },
      { content: '歇一会儿再开下一件', value: 'B', scores: { balancer: 3 } },
      { content: '假装还在忙，实则已摸', value: 'C', scores: { slacker: 3 } },
      { content: '放空发呆，坐等下班', value: 'D', scores: { zen: 3 } }
    ]},
    { content: '对待加班，你的态度？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '需要就加，把事情做好最重要', value: 'A', scores: { hardworker: 3 } },
      { content: '尽量当天做完，不主动加', value: 'B', scores: { balancer: 3 } },
      { content: '能不加就不加，效率内解决', value: 'C', scores: { slacker: 3 } },
      { content: '到点就走，工作是工作', value: 'D', scores: { zen: 3 } }
    ]},
    { content: '开会时的你，真实状态是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '积极发言、抢着推进', value: 'A', scores: { hardworker: 3 } },
      { content: '该说就说，不废话', value: 'B', scores: { balancer: 3 } },
      { content: '表面认真，实则神游/摸鱼', value: 'C', scores: { slacker: 3 } },
      { content: '安静旁听，不太想掺和', value: 'D', scores: { zen: 3 } }
    ]},
    { content: '对晋升/KPI，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '目标明确，全力冲', value: 'A', scores: { hardworker: 3 } },
      { content: '努力但不焦虑，尽力而为', value: 'B', scores: { balancer: 3 } },
      { content: '够用就行，不想太累', value: 'C', scores: { slacker: 3 } },
      { content: '顺其自然，不强求', value: 'D', scores: { zen: 3 } }
    ]},
    { content: '摸鱼时被领导撞见，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '我基本不摸鱼', value: 'A', scores: { hardworker: 3 } },
      { content: '光明正大——我活都干完了', value: 'B', scores: { balancer: 3 } },
      { content: '秒切窗口，演技在线', value: 'C', scores: { slacker: 3 } },
      { content: '淡定，摸就摸了', value: 'D', scores: { zen: 3 } }
    ]},
    { content: '同事请你帮个忙，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '乐意，多做多得', value: 'A', scores: { hardworker: 3 } },
      { content: '顺手的就帮', value: 'B', scores: { balancer: 3 } },
      { content: '看心情，别耽误我摸鱼', value: 'C', scores: { slacker: 3 } },
      { content: '能帮就帮，不强求回报', value: 'D', scores: { zen: 3 } }
    ]},
    { content: '你理想的工作状态是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '不断挑战、快速成长', value: 'A', scores: { hardworker: 3 } },
      { content: '高效完成、准点下班', value: 'B', scores: { balancer: 3 } },
      { content: '钱多事少、快乐摸鱼', value: 'C', scores: { slacker: 3 } },
      { content: '稳定安逸、内心平和', value: 'D', scores: { zen: 3 } }
    ]},
    { content: '周一早上睁眼的那一刻，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '斗志满满，规划一整周', value: 'A', scores: { hardworker: 3 } },
      { content: '正常进入状态', value: 'B', scores: { balancer: 3 } },
      { content: '先灌杯咖啡缓缓', value: 'C', scores: { slacker: 3 } },
      { content: '又是搬砖的一天，认了', value: 'D', scores: { zen: 3 } }
    ]},
    { content: '哪句职场箴言是你的嘴替？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '「努力到无能为力」', value: 'A', scores: { hardworker: 3 } },
      { content: '「高效工作，好好生活」', value: 'B', scores: { balancer: 3 } },
      { content: '「摸鱼一时爽，一直摸一直爽」', value: 'C', scores: { slacker: 3 } },
      { content: '「不以物喜，不以己悲」', value: 'D', scores: { zen: 3 } }
    ]}
  ]
}

const TYPES = {
  hardworker: { label: '卷王 👑', desc: '你全力以赴、追求卓越，是团队里的发动机。你的拼劲值得敬佩，也记得：休息不是偷懒，可持续的努力才走得远。' },
  balancer: { label: '平衡侠 ⚖️', desc: '你张弛有度、效率优先——把活干漂亮，也守住生活。这是最健康的职场状态，既能交付，也不透支自己。' },
  slacker: { label: '摸鱼达人 🐟', desc: '你深谙"高效摸鱼"之道：该完成的绝不含糊，剩下的时间快乐留给自己。聪明的偷懒也是一种能力，注意别在关键处翻车。' },
  zen: { label: '佛系青年 🧘', desc: '你不争不抢、随遇而安，把内心平和看得比 KPI 更重。这份松弛很珍贵，偶尔也可以为真正在意的事拼一次。' }
}

const DIMS = {
  hardworker: { zh: '卷王', copy: '卷王：全力以赴，追求卓越' },
  balancer: { zh: '平衡侠', copy: '平衡侠：张弛有度，效率优先' },
  slacker: { zh: '摸鱼达人', copy: '摸鱼达人：高效摸鱼，快乐工作' },
  zen: { zh: '佛系', copy: '佛系：不争不抢，随遇而安' }
}

const CATCHPHRASES = {
  hardworker: '别人在摸鱼，我在偷偷变强。',
  balancer: '活我干完了，剩下时间是我的。',
  slacker: '摸鱼一时爽，一直摸一直爽。',
  zen: '宠辱不惊，看庭前 KPI 花开花落。'
}

const CONTENT: Record<string, any> = {
  hardworker: {
    intro: '你是团队的发动机——目标感强、全力以赴，把每件事都想做到最好。', quote: '「努力到无能为力，拼搏到感动自己。」',
    characteristics: ['目标导向', '高投入', '追求卓越'],
    strengths: [ { name: '拼劲十足', desc: '愿意为结果付出额外努力。' }, { name: '成长飞快', desc: '在挑战中快速积累能力。' }, { name: '可靠交付', desc: '交到你手上的事让人放心。' } ],
    weaknesses: [ { name: '容易透支', desc: '不懂停下来，身心易疲惫。' }, { name: '过度苛求', desc: '对自己和他人标准都很高。' } ],
    careers: ['管理', '创业', '投行/咨询', '产品', '研发攻坚'],
    relationship: '你是团队顶梁柱；学会授权与休息，会走得更远。',
    bestMatches: [ { type: 'slacker', name: '摸鱼达人' } ]
  },
  balancer: {
    intro: '你把工作做漂亮，也守住生活——效率优先、张弛有度，是最健康的职场状态。', quote: '「高效工作，好好生活。」',
    characteristics: ['效率优先', '张弛有度', '边界清晰'],
    strengths: [ { name: '高效务实', desc: '专注产出，不做无用功。' }, { name: '情绪稳定', desc: '不被内卷氛围裹挟。' }, { name: '可持续', desc: '长期稳定输出不易崩。' } ],
    weaknesses: [ { name: '偶尔保守', desc: '不爱主动揽超额挑战。' } ],
    careers: ['运营', '项目管理', '设计', '教育', '职能岗'],
    relationship: '你把工作与生活拎得清，是靠谱又不缺席生活的人。',
    bestMatches: [ { type: 'hardworker', name: '卷王' }, { type: 'zen', name: '佛系' } ]
  },
  slacker: {
    intro: '你深谙"高效摸鱼"：正事绝不含糊，省下的时间快乐留给自己。', quote: '「聪明地偷懒，也是一种生产力。」',
    characteristics: ['高效', '会偷闲', '快乐工作'],
    strengths: [ { name: '效率极高', desc: '总能用最短时间搞定必须项。' }, { name: '心态松弛', desc: '不为工作过度焦虑。' }, { name: '会享受', desc: '懂得给自己留快乐空间。' } ],
    weaknesses: [ { name: '进取心弱', desc: '容易满足于"够用就好"。' }, { name: '关键处冒险', desc: '偶尔摸过头影响交付。' } ],
    careers: ['自由职业', '弹性岗', '技术专精', '内容创作'],
    relationship: '你相处轻松有趣；在重要的事上多上点心会更让人安心。',
    bestMatches: [ { type: 'hardworker', name: '卷王' } ]
  },
  zen: {
    intro: '你不争不抢、随遇而安，把内心平和看得比名利更重。', quote: '「不以物喜，不以己悲。」',
    characteristics: ['随遇而安', '内心平和', '不争'],
    strengths: [ { name: '情绪稳定', desc: '很少被得失扰动，心态好。' }, { name: '知足', desc: '容易感到满足与安宁。' }, { name: '好相处', desc: '与世无争，团队关系融洽。' } ],
    weaknesses: [ { name: '动力偏弱', desc: '缺少主动争取的冲劲。' }, { name: '易被忽略', desc: '不争取时容易被edged out。' } ],
    careers: ['稳定职能', '公共服务', '研究', '手作/园艺'],
    relationship: '你让人安心放松；偶尔为在意的事主动一次，会有惊喜。',
    bestMatches: [ { type: 'balancer', name: '平衡侠' } ]
  }
}

const INTRO = {
  quote: '「卷或摸都不是错，找到自己的节奏才最重要。」',
  intro: '职场态度没有标准答案：有人在拼搏中获得意义，有人在松弛中保全自己。认识你的工作风格，是为了更聪明、更可持续地投入。'
}

export const WORK_SLACK_MODULE = {
  quiz: QUIZ,
  mapping: 'generic' as const,
  types: TYPES,
  dims: DIMS,
  content: CONTENT,
  catchphrases: CATCHPHRASES,
  intro: INTRO
}

