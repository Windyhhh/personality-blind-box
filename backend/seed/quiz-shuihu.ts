/**
 * 自包含测试模块：水浒人格测试（shuihu_persona）· 画像匹配型玩法（mapping: 'profile'）
 * 7 道江湖情景题 → 4 维（义气/智谋/鲁莽/隐忍）→ 与四位梁山好汉原型匹配。
 */

const QUIZ = {
  code: 'shuihu_persona',
  title: '水浒人格测试',
  subtitle: '若上了梁山，你会是哪条好汉？',
  description:
    '风雪夜，你被逼上了梁山泊 🏔️\n' +
    '7 道情景题，看看你更像及时雨宋江、智多星吴用、黑旋风李逵还是豹子头林冲。本测试纯属趣味。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '揭晓我的梁山身份 🏔️', optionsRandomize: false, resultType: 'shuihu_persona' },
  dimensions: [
    { code: 'yiqi', name: '义气', minScore: 0, maxScore: 13, description: '仗义 / 聚人心 / 两肋插刀' },
    { code: 'wit', name: '智谋', minScore: 0, maxScore: 13, description: '谋略 / 算得准 / 运筹帷幄' },
    { code: 'reckless', name: '鲁莽', minScore: 0, maxScore: 14, description: '火爆 / 直来直去 / 敢打敢拼' },
    { code: 'endure', name: '隐忍', minScore: 0, maxScore: 14, description: '沉得住气 / 能屈能伸 / 后发制人' }
  ],
  questions: [
    { content: '兄弟惹上了官府，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '二话不说仗义相助，大不了一起扛', value: 'A', scores: { yiqi: 2 } },
      { content: '先想个万全之策，把风险降到最低', value: 'B', scores: { wit: 2 } },
      { content: '抄起家伙就上，谁怕谁', value: 'C', scores: { reckless: 2 } },
      { content: '隐忍不发，暗中周旋等时机', value: 'D', scores: { endure: 2 } }
    ]},
    { content: '在团队里，你通常是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '一呼百应、聚拢人心的那个', value: 'A', scores: { yiqi: 2 } },
      { content: '出谋划策的军师', value: 'B', scores: { wit: 2 } },
      { content: '冲在最前面的先锋', value: 'C', scores: { reckless: 2 } },
      { content: '默默扛事、能屈能伸的那个', value: 'D', scores: { endure: 2 } }
    ]},
    { content: '遇到不公，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '路见不平，拔刀相助', value: 'A', scores: { yiqi: 1, reckless: 1 } },
      { content: '讲究策略，找准要害一击制胜', value: 'B', scores: { wit: 2 } },
      { content: '当场发作，管他后果', value: 'C', scores: { reckless: 2 } },
      { content: '记在心里，君子报仇十年不晚', value: 'D', scores: { endure: 2 } }
    ]},
    { content: '面对"招安"这样的妥协选择，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '看兄弟们怎么想，义字当头', value: 'A', scores: { yiqi: 2 } },
      { content: '权衡利弊，能屈能伸', value: 'B', scores: { wit: 1, endure: 1 } },
      { content: '老子偏不，反了他', value: 'C', scores: { reckless: 2 } },
      { content: '忍一时风平浪静，先保全自身', value: 'D', scores: { endure: 2 } }
    ]},
    { content: '别人眼中的你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '讲义气、够朋友', value: 'A', scores: { yiqi: 2 } },
      { content: '有脑子、算得准', value: 'B', scores: { wit: 2 } },
      { content: '火爆、直来直去', value: 'C', scores: { reckless: 2 } },
      { content: '沉得住气、城府深', value: 'D', scores: { endure: 2 } }
    ]},
    { content: '你最看重的是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '兄弟情义，两肋插刀', value: 'A', scores: { yiqi: 2 } },
      { content: '运筹帷幄、掌控全局', value: 'B', scores: { wit: 2 } },
      { content: '痛快，活得爽最重要', value: 'C', scores: { reckless: 2 } },
      { content: '稳住阵脚，笑到最后', value: 'D', scores: { endure: 2 } }
    ]},
    { content: '你希望在江湖上留下什么名声？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '及时雨般，人人念你的好', value: 'A', scores: { yiqi: 2 } },
      { content: '神机妙算的智囊', value: 'B', scores: { wit: 2 } },
      { content: '天不怕地不怕的猛人', value: 'C', scores: { reckless: 2 } },
      { content: '能忍能爆、不好惹的狠角色', value: 'D', scores: { endure: 2 } }
    ]}
  ]
}

const TYPES = {
  songjiang: { label: '🌧️ 及时雨宋江型', desc: '你是天生的"人心收割机"——仗义疏财、有情有义，走到哪都能聚起一帮愿意跟你走的人。你未必最能打、最聪明，却最懂人情、最得人心，是团队里的主心骨。你的义气是最大的号召力，只是别为了成全所有人而委屈了自己的立场。' },
  wuyong: { label: '🪶 智多星吴用型', desc: '你是运筹帷幄的头号军师——遇事先动脑，凡事想在前头，总能找到最省力的破局点。你冷静、缜密，是那种"关键时刻靠你出主意"的人。你的智谋无双，只是别把什么都算得太清，偶尔留点余地给意外和人情。' },
  likui: { label: '🪓 黑旋风李逵型', desc: '你是最痛快的真性情猛人——爱憎分明、直来直去，看不惯就上、认准了就干，绝不憋着。你可能有点莽、有点冲，但那份不装不作的赤诚，正是最难得的。你的率真是魅力，只是行动前，记得给脑子留半秒钟。' },
  linchong: { label: '❄️ 豹子头林冲型', desc: '你是能忍能爆的深水炸弹——平时隐忍克制、逆来顺受，可一旦被逼到绝境，爆发起来谁也拦不住。你有实力也有耐性，懂得蛰伏等待时机。你的隐忍是铠甲，只是别忍到伤了自己——有些底线，早点亮出来反而更好。' }
}

const PROTOTYPES: Array<{ key: string; weights: Record<string, number> }> = [
  { key: 'songjiang', weights: { yiqi: 2.5 } },
  { key: 'wuyong', weights: { wit: 2.5 } },
  { key: 'likui', weights: { reckless: 2.5 } },
  { key: 'linchong', weights: { endure: 2.5 } }
]

const CATCHPHRASES = {
  songjiang: '哥哥仗义，兄弟们都跟你走。',
  wuyong: '此事，我已有计较。',
  likui: '呔！铁牛来也，管他三七二十一！',
  linchong: '忍无可忍，便无需再忍。'
}

const DIMS = {
  yiqi: { zh: '义气', copy: '越高越仗义重情，走到哪都聚得起人心。' },
  wit: { zh: '智谋', copy: '越高越擅谋略，凡事想在前头、算得准。' },
  reckless: { zh: '鲁莽', copy: '越高越火爆直率，看不惯就上、绝不憋着。' },
  endure: { zh: '隐忍', copy: '越高越沉得住气，能屈能伸、后发制人。' }
}

export const SHUIHU_MODULE = {
  quiz: QUIZ,
  mapping: 'profile' as const,
  types: TYPES,
  prototypes: PROTOTYPES,
  catchphrases: CATCHPHRASES,
  dims: DIMS,
  intro: { intro: '风雪山神庙，一把火烧断了你的退路……', quote: '“逼上梁山这一步，你是被推着走，还是自己选的？”' }
}
