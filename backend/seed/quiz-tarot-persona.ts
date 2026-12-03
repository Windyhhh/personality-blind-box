/**
 * 自包含测试模块：塔罗人格牌（tarot_persona）· 玄学/占卜品类
 * 定位：心理投射测验（罗夏/主题统觉的娱乐化），非预言，仅供自我探索与娱乐参考。
 * 8 张大阿卡纳原型：愚者/魔术师/女祭司/皇后/恋人/力量/隐者/星星（generic 最高分映射）
 * 模块内含：quiz + types + dims + content + catchphrases + intro
 */

const QUIZ = {
  code: 'tarot_persona',
  title: '塔罗人格牌',
  subtitle: '你的潜意识，对应哪张大阿卡纳？',
  contentVersion: 2,
  description:
    '塔罗牌不是预言，而是一面照见内心的镜子。🔮\n' +
    '这是一套心理投射测验——通过 10 个意象情境，映照出你此刻的潜意识原型。\n' +
    '结果对应一张大阿卡纳人格牌，仅供自我探索与娱乐参考，并非命运预测。',
  category: 'divination',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '翻开我的人格牌 🔮', optionsRandomize: false, typeMapping: 'generic', resultType: 'tarot_persona' },
  dimensions: [
    { code: 'fool', name: '愚者', minScore: 0, maxScore: 30, description: '自由、好奇、赤子之心' },
    { code: 'magician', name: '魔术师', minScore: 0, maxScore: 30, description: '行动、创造、掌控资源' },
    { code: 'priestess', name: '女祭司', minScore: 0, maxScore: 30, description: '直觉、内省、神秘感' },
    { code: 'empress', name: '皇后', minScore: 0, maxScore: 30, description: '丰盛、滋养、感性' },
    { code: 'lovers', name: '恋人', minScore: 0, maxScore: 30, description: '关系、选择、和谐' },
    { code: 'strength', name: '力量', minScore: 0, maxScore: 30, description: '温柔的坚韧、自我掌控' },
    { code: 'hermit', name: '隐者', minScore: 0, maxScore: 30, description: '独处、智慧、向内探寻' },
    { code: 'star', name: '星星', minScore: 0, maxScore: 30, description: '希望、疗愈、灵感' }
  ],
  questions: ([
    { content: '你独自走进一片起着薄雾的森林，最先被什么吸引？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '一条没走过的小径，想看看通向哪里', value: 'A', scores: { fool: 3 } },
      { content: '林中空地上一处可以搭建的营地', value: 'B', scores: { magician: 3 } },
      { content: '幽深处若隐若现的一汪水潭', value: 'C', scores: { priestess: 3 } },
      { content: '开满花与果实、生机勃勃的一角', value: 'D', scores: { empress: 3 } }
    ]},
    { content: '夜里你抬头看天，最想凝视的是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '两颗相互靠近的星', value: 'A', scores: { lovers: 3 } },
      { content: '一轮沉静的满月', value: 'B', scores: { priestess: 3 } },
      { content: '最亮的那颗、指引方向的星', value: 'C', scores: { star: 3 } },
      { content: '独自远行的一颗流星', value: 'D', scores: { hermit: 3 } }
    ]},
    { content: '你面前出现一扇紧闭的古门，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '直接推开，看看里面有什么', value: 'A', scores: { fool: 3 } },
      { content: '先找找钥匙或机关', value: 'B', scores: { magician: 3 } },
      { content: '安静感受门后传来的气息', value: 'C', scores: { priestess: 3 } },
      { content: '温柔敲门，等里面回应', value: 'D', scores: { strength: 3 } }
    ]}
  ]) as any[]
}
QUIZ.questions.push(
  { content: '一份礼物摆在你面前，你希望它是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
    { content: '一张说走就走的车票', value: 'A', scores: { fool: 3 } },
    { content: '一件能滋养身心的好物', value: 'B', scores: { empress: 3 } },
    { content: '一本写满智慧的旧书', value: 'C', scores: { hermit: 3 } },
    { content: '一封来自在意之人的信', value: 'D', scores: { lovers: 3 } }
  ]},
  { content: '遇到困难时，你更相信？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
    { content: '办法总比困难多，先动手', value: 'A', scores: { magician: 3 } },
    { content: '柔能克刚，稳住心态慢慢来', value: 'B', scores: { strength: 3 } },
    { content: '直觉会告诉我答案', value: 'C', scores: { priestess: 3 } },
    { content: '再暗的夜也会有光', value: 'D', scores: { star: 3 } }
  ]},
  { content: '给你一整天完全属于自己的时间，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
    { content: '出门探索一个陌生的地方', value: 'A', scores: { fool: 3 } },
    { content: '在家安静读书、思考人生', value: 'B', scores: { hermit: 3 } },
    { content: '写写画画、做点治愈的小事', value: 'C', scores: { star: 3 } },
    { content: '把家布置得温馨又丰盛', value: 'D', scores: { empress: 3 } }
  ]},
  { content: '朋友遇到低谷，你会怎么陪伴？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
    { content: '陪 TA 想办法、一起行动起来', value: 'A', scores: { magician: 3 } },
    { content: '默默陪着，给 TA 稳稳的力量', value: 'B', scores: { strength: 3 } },
    { content: '拉 TA 一起看看未来的希望', value: 'C', scores: { star: 3 } },
    { content: '认真倾听 TA 的心事', value: 'D', scores: { lovers: 3 } }
  ]},
  { content: '你更向往哪种人生状态？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
    { content: '自由自在、随心而行', value: 'A', scores: { fool: 3 } },
    { content: '亲手创造属于自己的世界', value: 'B', scores: { magician: 3 } },
    { content: '看透世事、通达自在', value: 'C', scores: { hermit: 3 } },
    { content: '被爱环绕、内心丰盈', value: 'D', scores: { empress: 3 } }
  ]},
  { content: '你觉得自己身上最珍贵的是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
    { content: '一颗不设限的好奇心', value: 'A', scores: { fool: 3 } },
    { content: '敏锐的直觉与洞察', value: 'B', scores: { priestess: 3 } },
    { content: '面对一切的柔韧内核', value: 'C', scores: { strength: 3 } },
    { content: '始终相信美好的那份光', value: 'D', scores: { star: 3 } }
  ]},
  { content: '如果人生是一段旅程，你希望它是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
    { content: '一场充满未知的冒险', value: 'A', scores: { fool: 3 } },
    { content: '与对的人同行的旅途', value: 'B', scores: { lovers: 3 } },
    { content: '一次向内探寻的修行', value: 'C', scores: { hermit: 3 } },
    { content: '一路播种、开花结果的过程', value: 'D', scores: { empress: 3 } }
  ]}
)

const TYPES = {
  fool: { label: '愚者 · 自由的灵魂 🃏', desc: '你像刚出发的旅人，带着赤子般的好奇与勇气。你不被规则束缚，敢于踏进未知——这份天真是稀有的天赋。记得在自由里，也为自己留一份落地的踏实。' },
  magician: { label: '魔术师 · 创造者 ✨', desc: '你相信「办法总比困难多」，善于调动资源把想法变成现实。行动力与掌控感是你的魔法。留意别把弦绷得太紧，允许一些事顺其自然。' },
  priestess: { label: '女祭司 · 直觉的守护者 🌙', desc: '你敏感而深邃，直觉常常比逻辑更早给出答案。你懂得向内倾听，也带着一层神秘感。信任你的直觉，同时别忘了把内心的洞见分享出来。' },
  empress: { label: '皇后 · 丰盛的滋养者 🌸', desc: '你温暖而丰盈，天生懂得滋养自己与他人，让身边充满生机。感性是你的力量，也记得在给予之外，好好被爱、好好照顾自己。' },
  lovers: { label: '恋人 · 关系的联结者 💞', desc: '你重视联结与和谐，在关系里真诚而投入，也常常面临「选择」的功课。你的温柔让人安心——学会先听清自己的心，选择会更笃定。' },
  strength: { label: '力量 · 温柔的坚韧 🦁', desc: '你的力量不是强硬，而是柔中带刚的内核。面对风浪，你能稳住情绪、以柔克刚。这份从容很珍贵，也允许自己偶尔示弱与休息。' },
  hermit: { label: '隐者 · 内心的探寻者 🏮', desc: '你享受独处，善于向内探寻，在安静中积累智慧。你不随波逐流，自有一盏灯。记得适时走出来，把你的洞见照亮更多人。' },
  star: { label: '星星 · 希望的疗愈者 ⭐', desc: '你自带治愈的光，再暗的时刻也相信明天。你的乐观与灵感能照亮身边人。守护好这份希望，也允许自己在脆弱时被别人的光照到。' }
}

const DIMS = {
  fool: { zh: '愚者', copy: '愚者：自由、好奇、赤子之心' },
  magician: { zh: '魔术师', copy: '魔术师：行动、创造、掌控资源' },
  priestess: { zh: '女祭司', copy: '女祭司：直觉、内省、神秘感' },
  empress: { zh: '皇后', copy: '皇后：丰盛、滋养、感性' },
  lovers: { zh: '恋人', copy: '恋人：关系、选择、和谐' },
  strength: { zh: '力量', copy: '力量：温柔的坚韧、自我掌控' },
  hermit: { zh: '隐者', copy: '隐者：独处、智慧、向内探寻' },
  star: { zh: '星星', copy: '星星：希望、疗愈、灵感' }
}

const CATCHPHRASES = {
  fool: '前方未知？那正是我出发的理由。',
  magician: '想法只要落地，就是我的魔法。',
  priestess: '答案不在外面，在我心里。',
  empress: '把日子过成花开的样子。',
  lovers: '我认真地爱，也认真地选择。',
  strength: '真正的强大，是温柔地坚持。',
  hermit: '独处不是孤独，是与自己相遇。',
  star: '再黑的夜，我也为你留一盏灯。'
}

const INTRO = {
  quote: '「塔罗不预言命运，它照见此刻的你。」',
  intro: '这套牌面对应的不是未来，而是你潜意识此刻的投影。同一个人，在不同阶段抽到的牌可能截然不同——因为它照见的，是流动的你。'
}

export const TAROT_QUIZ = QUIZ
export const TAROT_TYPES = TYPES

export const TAROT_MODULE = {
  quiz: QUIZ,
  mapping: 'generic' as const,
  types: TYPES,
  dims: DIMS,
  catchphrases: CATCHPHRASES,
  intro: INTRO
}

