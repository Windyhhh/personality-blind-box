/**
 * 自包含测试模块：甄嬛传人格测试（zhenhuan_persona）· 画像匹配型玩法（mapping: 'profile'）
 * 7 道后宫情景题 → 4 维（权谋/锋芒/隐忍/敏感）→ 与四位经典角色原型匹配。
 */

const QUIZ = {
  code: 'zhenhuan_persona',
  title: '甄嬛传人格测试',
  subtitle: '若你入了那座宫，会是谁？',
  description:
    '一朝入宫，深宫似海，步步惊心 🏯\n' +
    '7 道情景题，看看你更像甄嬛、华妃、皇后还是安陵容。本测试纯属趣味。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '揭晓我的后宫人格 🏯', optionsRandomize: false, resultType: 'zhenhuan_persona' },
  dimensions: [
    { code: 'strategy', name: '权谋', minScore: 0, maxScore: 12, description: '布局 / 谋略 / 步步为营' },
    { code: 'edge', name: '锋芒', minScore: 0, maxScore: 14, description: '张扬 / 争强 / 气势不输人' },
    { code: 'endure', name: '隐忍', minScore: 0, maxScore: 14, description: '韬光养晦 / 稳妥 / 全身而退' },
    { code: 'insecure', name: '敏感', minScore: 0, maxScore: 14, description: '细腻 / 缺安全感 / 怕被辜负' }
  ],
  questions: [
    { content: '初入宫廷，你的策略是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '先低调隐忍，看清局势再动', value: 'A', scores: { endure: 2 } },
      { content: '展露锋芒，让人不敢小看我', value: 'B', scores: { edge: 2 } },
      { content: '暗中结盟布局，步步为营', value: 'C', scores: { strategy: 2 } },
      { content: '战战兢兢，生怕行差踏错', value: 'D', scores: { insecure: 2 } }
    ]},
    { content: '有人当众给你难堪，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '不动声色，记在心里日后再算', value: 'A', scores: { strategy: 1, endure: 1 } },
      { content: '当场怼回去，气势不能输', value: 'B', scores: { edge: 2 } },
      { content: '忍下来，多一事不如少一事', value: 'C', scores: { endure: 2 } },
      { content: '又气又怕，回去偷偷掉眼泪', value: 'D', scores: { insecure: 2 } }
    ]},
    { content: '面对比自己得宠的人，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '研究她的软肋，找机会翻盘', value: 'A', scores: { strategy: 2 } },
      { content: '正面较量，我不比她差', value: 'B', scores: { edge: 2 } },
      { content: '韬光养晦，等她自己出错', value: 'C', scores: { endure: 2 } },
      { content: '自惭形秽，觉得处处不如人', value: 'D', scores: { insecure: 2 } }
    ]},
    { content: '你最看重的是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '权力与地位，笑到最后', value: 'A', scores: { strategy: 1, edge: 1 } },
      { content: '争一口气，活得痛快', value: 'B', scores: { edge: 2 } },
      { content: '安稳活着，全身而退', value: 'C', scores: { endure: 2 } },
      { content: '有人真心待我，别被辜负', value: 'D', scores: { insecure: 2 } }
    ]},
    { content: '得到一个扳倒对手的把柄，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '精心策划，一击致命', value: 'A', scores: { strategy: 2 } },
      { content: '直接摊牌，当面拿下', value: 'B', scores: { edge: 2 } },
      { content: '先按兵不动，等最好的时机', value: 'C', scores: { endure: 2 } },
      { content: '犹豫要不要用，怕反噬到自己', value: 'D', scores: { insecure: 2 } }
    ]},
    { content: '别人夸你，你心里想？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '她想从我这儿套什么', value: 'A', scores: { strategy: 2 } },
      { content: '那是自然，我本就出众', value: 'B', scores: { edge: 2 } },
      { content: '客气客气，别当真', value: 'C', scores: { endure: 2 } },
      { content: '她是不是在讽刺我', value: 'D', scores: { insecure: 2 } }
    ]},
    { content: '你希望自己在这后宫的结局是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '执掌大局、无人能撼', value: 'A', scores: { strategy: 2 } },
      { content: '轰轰烈烈、活成传奇', value: 'B', scores: { edge: 2 } },
      { content: '平安终老、善始善终', value: 'C', scores: { endure: 2 } },
      { content: '有一个人始终不离不弃', value: 'D', scores: { insecure: 2 } }
    ]}
  ]
}

const TYPES = {
  zhenhuan: { label: '👑 甄嬛型', desc: '你是那种"被逼出来的强者"——起初也曾天真柔软，却在跌打滚爬中长出了智慧与锋芒。你能忍、能谋、也能狠，关键时刻手腕与气度并存。你不主动害人，但绝不任人拿捏。愿你笑到最后时，还记得当初那个纯粹的自己。' },
  huafei: { label: '🔥 华妃型', desc: '你是气场全开的那一款——张扬、直接、爱憎分明，喜欢就是喜欢，不屑就写在脸上。你活得痛快、有真性情，讨厌拐弯抹角的算计。你的锋芒是魅力也是软肋：太容易被人看穿、被人利用。收一分锋芒，你会更难被击倒。' },
  huanghou: { label: '🎎 皇后型', desc: '你是深水静流的高手——表面端庄稳重、滴水不漏，心里却有一整盘棋。你极擅隐忍与布局，不动声色间就能掌控全局。你的城府是最强的护盾，只是别让"步步为营"耗尽了自己的真心——赢了满盘，也别输了自己。' },
  anlingrong: { label: '🥀 安陵容型', desc: '你心思细腻、敏感又要强——渴望被爱、被认可，却总因缺乏安全感而患得患失。你不是不善良，只是太害怕被辜负、被比下去。请记得：你的价值从不需要靠讨好或比较来证明，先学会对自己好一点。' }
}

const PROTOTYPES: Array<{ key: string; weights: Record<string, number> }> = [
  { key: 'zhenhuan', weights: { strategy: 2, edge: 1.5, endure: 1 } },
  { key: 'huafei', weights: { edge: 2.5, strategy: -0.5 } },
  { key: 'huanghou', weights: { strategy: 2, endure: 2, edge: -1 } },
  { key: 'anlingrong', weights: { insecure: 2.5, endure: 1 } }
]

const CATCHPHRASES = {
  zhenhuan: '这后宫，我未必想赢，但绝不能输。',
  huafei: '贱人就是矫情。',
  huanghou: '臣妾……做不到啊。',
  anlingrong: '我自己的命，我自己都做不了主。'
}

const DIMS = {
  strategy: { zh: '权谋', copy: '越高越擅长布局谋略，凡事想在前头。' },
  edge: { zh: '锋芒', copy: '越高越张扬争强，气势上从不服输。' },
  endure: { zh: '隐忍', copy: '越高越能韬光养晦，稳字当头、全身而退。' },
  insecure: { zh: '敏感', copy: '越高越细腻，也越怕被辜负、被比下去。' }
}

export const ZHENHUAN_MODULE = {
  quiz: QUIZ,
  mapping: 'profile' as const,
  types: TYPES,
  prototypes: PROTOTYPES,
  catchphrases: CATCHPHRASES,
  dims: DIMS,
  intro: { intro: '一顶软轿，抬你入了这座吃人的深宫……', quote: '“在这宫里，想活下去，就得变成自己最初讨厌的样子吗？”' }
}
