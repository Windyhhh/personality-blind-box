/**
 * 自包含测试模块：封神人格测试（fengshen_persona）· 画像匹配型玩法（mapping: 'profile'）
 * 7 道情景题 → 4 维（叛逆/忠勇/谋略/魅力）→ 与封神四位经典角色原型匹配。
 */

const QUIZ = {
  code: 'fengshen_persona',
  title: '封神人格测试',
  subtitle: '封神榜上，你会是哪一位？',
  description:
    '商周风云，神魔并起，封神榜徐徐展开 🪷\n' +
    '7 道情景题，看看你更像哪吒、杨戬、姜子牙还是妲己。本测试纯属趣味。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '揭晓我的封神人格 🪷', optionsRandomize: false, resultType: 'fengshen_persona' },
  dimensions: [
    { code: 'rebel', name: '叛逆', minScore: 0, maxScore: 14, description: '不服管束、敢逆天改命' },
    { code: 'valor', name: '忠勇', minScore: 0, maxScore: 14, description: '忠诚担当、护人于前' },
    { code: 'strategy', name: '谋略', minScore: 0, maxScore: 14, description: '运筹帷幄、深谋远虑' },
    { code: 'charm', name: '魅力', minScore: 0, maxScore: 14, description: '气场迷人、攻心为上' }
  ],
  questions: [
    { content: '面对一个你觉得不公的命令，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '当场就反，凭什么都听他的', value: 'A', scores: { rebel: 2 } },
      { content: '照令执行，守土有责', value: 'B', scores: { valor: 2 } },
      { content: '先不动声色，从长计议', value: 'C', scores: { strategy: 2 } },
      { content: '用魅力周旋，让人自己改主意', value: 'D', scores: { charm: 2 } }
    ]},
    { content: '团队需要一个角色，你更想当？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '打破旧规的少年先锋', value: 'A', scores: { rebel: 2 } },
      { content: '冲锋陷阵的主力战将', value: 'B', scores: { valor: 2 } },
      { content: '运筹帷幄的军师', value: 'C', scores: { strategy: 2 } },
      { content: '气场全开的门面担当', value: 'D', scores: { charm: 2 } }
    ]},
    { content: '遇到强敌，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '偏要硬刚，越强越来劲', value: 'A', scores: { rebel: 2 } },
      { content: '挺身而出，护住身后的人', value: 'B', scores: { valor: 2 } },
      { content: '设局布阵，智取为上', value: 'C', scores: { strategy: 2 } },
      { content: '以柔克刚，攻心为上', value: 'D', scores: { charm: 2 } }
    ]},
    { content: '别人眼中的你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '桀骜不驯的刺头', value: 'A', scores: { rebel: 2 } },
      { content: '忠诚可靠的中流砥柱', value: 'B', scores: { valor: 2 } },
      { content: '深谋远虑的智者', value: 'C', scores: { strategy: 2 } },
      { content: '气场迷人、人见人爱', value: 'D', scores: { charm: 2 } }
    ]},
    { content: '你最看重的是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '自由，不被任何人束缚', value: 'A', scores: { rebel: 2 } },
      { content: '道义与担当', value: 'B', scores: { valor: 2 } },
      { content: '掌控全局的智慧', value: 'C', scores: { strategy: 2 } },
      { content: '被人欣赏与认可', value: 'D', scores: { charm: 2 } }
    ]},
    { content: '面对巨大的诱惑，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '不屑一顾，走我自己的路', value: 'A', scores: { rebel: 2 } },
      { content: '坚守底线，不为所动', value: 'B', scores: { valor: 2 } },
      { content: '权衡利弊，为我所用', value: 'C', scores: { strategy: 2 } },
      { content: '享受被追捧环绕的感觉', value: 'D', scores: { charm: 2 } }
    ]},
    { content: '你希望被后世记住为？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '敢逆天改命的少年英雄', value: 'A', scores: { rebel: 2 } },
      { content: '忠勇无双的战神', value: 'B', scores: { valor: 2 } },
      { content: '大器晚成的旷世谋士', value: 'C', scores: { strategy: 2 } },
      { content: '气场倾城的传奇人物', value: 'D', scores: { charm: 2 } }
    ]}
  ]
}

const TYPES = {
  nezha: { label: '🔥 哪吒型', desc: '你是那个敢对命运说"不"的少年——桀骜、热血、不信邪，认准的事哪怕逆天也要做。你的叛逆不是任性，而是不肯将就的锋芒。记得：剔骨还父的决绝之外，也给在乎你的人留一条退路。' },
  yangjian: { label: '⚔️ 杨戬型', desc: '你是忠勇担当的战神型人格——有本事、守道义，关键时刻永远挡在最前面。你靠谱、能扛、重承诺，是队伍里最让人安心的那座山。你的忠勇很珍贵，也别忘了偶尔卸下铠甲，让人照顾照顾你。' },
  jiangziya: { label: '🪶 姜子牙型', desc: '你是大器晚成的谋略型人格——沉得住气、看得够远，别人急于一时，你谋的是全局。你的智慧与耐心是最大的底牌。愿你在运筹帷幄之余，也相信属于自己的"封神时刻"终会到来。' },
  daji: { label: '🌸 妲己型', desc: '你是气场与魅力拉满的感染力型人格——一颦一笑都自带存在感，走到哪都是焦点。你懂人心、会表达，天生让人移不开眼。你的魅力是软实力，用在善处便无往不利——愿你始终清楚自己真正想要什么。' }
}

const PROTOTYPES: Array<{ key: string; weights: Record<string, number> }> = [
  { key: 'nezha', weights: { rebel: 2.5 } },
  { key: 'yangjian', weights: { valor: 2.5 } },
  { key: 'jiangziya', weights: { strategy: 2.5 } },
  { key: 'daji', weights: { charm: 2.5 } }
]

const CATCHPHRASES = {
  nezha: '我命由我不由天！',
  yangjian: '只要我还站着，就轮不到你放肆。',
  jiangziya: '愿者上钩，我等的是时机。',
  daji: '这世间，没有我笑不化的局。'
}

const DIMS = {
  rebel: { zh: '叛逆', copy: '越高越不服管束，认准的事敢逆天去做。' },
  valor: { zh: '忠勇', copy: '越高越忠诚担当，关键时刻挡在最前面。' },
  strategy: { zh: '谋略', copy: '越高越沉得住气，谋的是全局而非一时。' },
  charm: { zh: '魅力', copy: '越高越自带气场，懂人心、会表达、惹人爱。' }
}

export const FENGSHEN_MODULE = {
  quiz: QUIZ,
  mapping: 'profile' as const,
  types: TYPES,
  prototypes: PROTOTYPES,
  catchphrases: CATCHPHRASES,
  dims: DIMS,
  intro: { intro: '封神榜金光一闪，你的名字赫然在列……', quote: '“这一榜，封的是神，照见的却是人心。你，是哪一个？”' },
  psychNote:
    '封神人格是借神话 IP 的玩法，但四位角色其实对应了几种常见性格倾向：叛逆≈独立与反叛性、忠勇≈责任心与勇气、' +
    '谋略≈远见与策略思维、魅力≈外向与感染力。借熟悉的角色照见自己，是一种轻松的自我探索。'
}
