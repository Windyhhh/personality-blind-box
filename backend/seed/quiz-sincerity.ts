/**
 * 自包含测试模块：真诚度测试（sincerity）· 人格趣味类
 * 4 型：真诚透明 / 善意假面 / 精致利己 / 腹黑戏精（generic 最高分映射）
 * 中性"真诚 ↔ 会来事"框架，不做道德审判。每题 A/B/C/D → pure/kind/ego/scheme，各 +3。
 */

const QUIZ = {
  code: 'sincerity',
  title: '真诚度测试',
  subtitle: '你在别人眼里，有多"真"？',
  contentVersion: 2,
  description:
    '有人真诚到透明，有人善意地戴着面具，也有人段位高到滴水不漏 🎭\n' +
    '8 道题测出你的真诚段位。本测试纯属趣味，仅供娱乐，无关道德评判。',
  category: 'personality',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '测我的真诚段位 🎭', optionsRandomize: false, typeMapping: 'generic', resultType: 'sincerity' },
  dimensions: [
    { code: 'pure', name: '真诚透明', minScore: 0, maxScore: 24, description: '有话直说，喜怒写在脸上' },
    { code: 'kind', name: '善意假面', minScore: 0, maxScore: 24, description: '为不伤人而修饰，出发点是善良' },
    { code: 'ego', name: '精致利己', minScore: 0, maxScore: 24, description: '拎得清分寸，先顾好自己' },
    { code: 'scheme', name: '腹黑戏精', minScore: 0, maxScore: 24, description: '情绪收放自如的高段位社交玩家' }
  ],
  questions: [
    { content: '朋友剪了个你觉得翻车的发型，还来问你意见，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '实话实说，不太适合你', value: 'A', scores: { pure: 3 } },
      { content: '委婉带过，挑个优点夸', value: 'B', scores: { kind: 3 } },
      { content: '看关系，重要的人才说真话', value: 'C', scores: { ego: 3 } },
      { content: '违心猛夸，心里另有评价', value: 'D', scores: { scheme: 3 } }
    ]},
    { content: '你的情绪，别人容易看出来吗？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '全写脸上，藏不住', value: 'A', scores: { pure: 3 } },
      { content: '难过会收一收，不想影响别人', value: 'B', scores: { kind: 3 } },
      { content: '看场合，该藏就藏', value: 'C', scores: { ego: 3 } },
      { content: '完全看不出，我情绪管理满分', value: 'D', scores: { scheme: 3 } }
    ]},
    { content: '面对不喜欢的人，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '写在脸上，懒得装', value: 'A', scores: { pure: 3 } },
      { content: '保持基本礼貌，不为难对方', value: 'B', scores: { kind: 3 } },
      { content: '客气而疏远，划清界限', value: 'C', scores: { ego: 3 } },
      { content: '表面热络，谈笑风生', value: 'D', scores: { scheme: 3 } }
    ]},
    { content: '为了达成目的，你愿意"包装"自己吗？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '不愿意，做自己就好', value: 'A', scores: { pure: 3 } },
      { content: '善意的包装可以，不骗人就行', value: 'B', scores: { kind: 3 } },
      { content: '该包装就包装，成年人的必修课', value: 'C', scores: { ego: 3 } },
      { content: '当然，人设是可以经营的', value: 'D', scores: { scheme: 3 } }
    ]},
    { content: '别人夸了你其实没做到的事，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '立刻澄清，别误会', value: 'A', scores: { pure: 3 } },
      { content: '不好意思地笑笑带过', value: 'B', scores: { kind: 3 } },
      { content: '默认收下，无伤大雅', value: 'C', scores: { ego: 3 } },
      { content: '顺水推舟，人设+1', value: 'D', scores: { scheme: 3 } }
    ]},
    { content: '聚会上有人讲了个冷到结冰的笑话，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '尴尬就尴尬，不硬捧', value: 'A', scores: { pure: 3 } },
      { content: '善意地捧个场，缓解尴尬', value: 'B', scores: { kind: 3 } },
      { content: '看情况，值得就配合', value: 'C', scores: { ego: 3 } },
      { content: '带头大笑，全场气氛我掌控', value: 'D', scores: { scheme: 3 } }
    ]},
    { content: '你朋友圈/社交平台的形象，和真实的你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '一模一样，怎么想怎么发', value: 'A', scores: { pure: 3 } },
      { content: '报喜不报忧，都是真的', value: 'B', scores: { kind: 3 } },
      { content: '精选过，只露想露的', value: 'C', scores: { ego: 3 } },
      { content: '精心经营的人设，反差挺大', value: 'D', scores: { scheme: 3 } }
    ]},
    { content: '选一句最像你的信条？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '「真诚是我的必杀技。」', value: 'A', scores: { pure: 3 } },
      { content: '「善意的谎言也是温柔。」', value: 'B', scores: { kind: 3 } },
      { content: '「先利己，才能更好利他。」', value: 'C', scores: { ego: 3 } },
      { content: '「情绪是工具，不是把柄。」', value: 'D', scores: { scheme: 3 } }
    ]}
  ]
}

// __APPEND_SC__

const TYPES = {
  pure: { label: '真诚透明 💎', desc: '你是行走的测谎仪失灵克星——因为你根本没什么好测的。喜怒全写脸上，有话直说，装都懒得装。有人嫌你太直，但真正的朋友都知道：你这种"所见即所得"的人，如今比钻石还稀有。别为迎合谁磨平棱角，你的真，就是你的贵。' },
  kind: { label: '善意假面 🎀', desc: '你会修饰，但底线是"不伤人"。难过时收一收怕影响别人，冷场时捧个场化解尴尬——你的"面具"其实是温柔做的。你不是虚伪，是把善良用在了分寸上。这种体贴的真诚，最让人如沐春风。' },
  ego: { label: '精致利己 🧊', desc: '你把分寸感玩得炉火纯青：真话留给值得的人，客气留给场面，能量优先留给自己。表面圆融，其实内核清醒——"先利己才能更好利他"是你的处世哲学。成年人的高级清醒，说的就是你。' },
  scheme: { label: '腹黑戏精 🎭', desc: '你是情绪收放自如的高段位社交玩家：表面滴水不漏，内心弹幕飞过。不喜欢的人你也能谈笑风生，人设经营得明明白白。别误会——这不是坏，是极高的情商和掌控力。全场能把气氛拿捏到这个份上的，找不出第二个。' }
}

const DIMS = {
  pure: { zh: '真诚透明', copy: '真诚透明：有话直说，喜怒写在脸上' },
  kind: { zh: '善意假面', copy: '善意假面：为不伤人而修饰，出发点是善良' },
  ego: { zh: '精致利己', copy: '精致利己：拎得清分寸，先顾好自己' },
  scheme: { zh: '腹黑戏精', copy: '腹黑戏精：情绪收放自如的高段位社交玩家' }
}

const CATCHPHRASES = {
  pure: '真诚，是我唯一的必杀技。',
  kind: '善意的修饰，也是一种温柔。',
  ego: '先把自己过好，才有余力对你好。',
  scheme: '情绪是我的工具，不是我的把柄。'
}

const CONTENT: Record<string, any> = {
  pure: {
    intro: '你脸上藏不住事，心里也不留弯弯绕。开心就笑、不爽就皱眉，评价一件事从不违心。有人觉得你太直，但你的真诚恰恰是最难得的安全感——和你相处，不用猜。', quote: '「我这人，装不来。」',
    characteristics: ['直率坦荡', '表里如一', '不擅伪装'],
    strengths: [ { name: '真实可信', desc: '你说的话别人敢信。' }, { name: '光明磊落', desc: '不玩心机，活得轻松。' }, { name: '情绪透明', desc: '和你相处不用猜。' } ],
    weaknesses: [ { name: '偶尔太直', desc: '话没过脑子容易得罪人。' }, { name: '藏不住事', desc: '情绪写脸上，容易被看穿。' } ],
    relationship: '你的真诚是稀缺品；给直率裹一层温柔，杀伤力会小很多。',
    bestMatches: [ { type: 'scheme', name: '腹黑戏精' } ]
  },
  kind: {
    intro: '你懂得看场合说话，但每一次修饰的出发点都是"别让人难堪"。难过自己扛，冷场帮着救——你的面具是善良做的。你不是不真诚，是把真诚用在了照顾别人的感受上。', quote: '「有些话绕个弯说，是怕你受伤。」',
    characteristics: ['体贴周到', '善意修饰', '高情商'],
    strengths: [ { name: '照顾情绪', desc: '总能让场面舒服。' }, { name: '温柔得体', desc: '真话也说得让人接受。' }, { name: '善良底色', desc: '修饰从不为伤害。' } ],
    weaknesses: [ { name: '略微压抑', desc: '为别人着想，委屈了自己。' }, { name: '不够直接', desc: '有时该说的没说透。' } ],
    relationship: '你是让人舒服的存在；偶尔也把真实的需求直接讲出来。',
    bestMatches: [ { type: 'ego', name: '精致利己' } ]
  },
  ego: {
    intro: '你活得清醒又拎得清：真心话留给在乎的人，客套留给场面，精力优先留给自己。你不冷漠，只是明白"先照顾好自己，才有余力对别人好"。这份边界感，是成年人的高级清醒。', quote: '「先利己，才能更好地利他。」',
    characteristics: ['清醒理性', '边界清晰', '分寸感强'],
    strengths: [ { name: '拎得清', desc: '知道把能量花在哪。' }, { name: '自我稳定', desc: '不被人情绑架。' }, { name: '进退得当', desc: '该亲近亲近，该疏远疏远。' } ],
    weaknesses: [ { name: '略显疏离', desc: '分得太清，让人觉得有距离。' }, { name: '不易交心', desc: '真心话给得很谨慎。' } ],
    relationship: '你清醒又独立；对信任的人多敞开一点，会收获更深的联结。',
    bestMatches: [ { type: 'kind', name: '善意假面' } ]
  },
  scheme: {
    intro: '你是社交场上的隐形导演：表面波澜不惊，内心早已演完三幕剧。不喜欢的人你照样能谈笑风生，气氛你说了算，人设你拿捏得死死的。这不是坏心眼，是顶级的情商与掌控力——只是偶尔，也允许别人看看真实的你。', quote: '「我的情绪，我自己导演。」',
    characteristics: ['情绪掌控', '八面玲珑', '洞察人心'],
    strengths: [ { name: '高情商', desc: '场面掌控游刃有余。' }, { name: '稳定不露怯', desc: '再乱也面不改色。' }, { name: '洞察力强', desc: '一眼看穿场上的人。' } ],
    weaknesses: [ { name: '过度设防', desc: '藏太深，别人难走进你心里。' }, { name: '易被误解', desc: '滴水不漏反被当成城府。' } ],
    relationship: '你游刃有余，但真正的亲密需要卸下面具——在对的人面前，试着不设防。',
    bestMatches: [ { type: 'pure', name: '真诚透明' } ]
  }
}

const INTRO = {
  quote: '「你有多真，别人未必看得见；但你自己心里，一清二楚。」',
  intro: '这是一份纯趣味的"真诚度"测试——照见你在人前的真实与修饰。真诚或圆融都没有对错，都是与世界相处的方式，图个乐 🎭。'
}

export const SINCERITY_MODULE = {
  quiz: QUIZ,
  mapping: 'generic' as const,
  types: TYPES,
  dims: DIMS,
  content: CONTENT,
  catchphrases: CATCHPHRASES,
  intro: INTRO
}
