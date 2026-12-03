/**
 * 自包含测试模块：社恐指数测试（social_phobia）· 趣味类
 * 4 型：社牛之王 / 社交自如 / 轻微社恐 / 资深 i 人（generic 最高分映射）
 * 每题 A/B/C/D → bull/natural/mild/severe，各 +3
 */

const QUIZ = {
  code: 'social_phobia',
  title: '社恐指数测试',
  subtitle: '你是社牛之王，还是资深 i 人？',
  contentVersion: 2,
  description:
    '有人天生社牛，走到哪熟到哪；有人一到社交场合就想原地消失 🫥\n' +
    '8 道题测出你的社恐指数。本测试纯属趣味，仅供娱乐。',
  category: 'personality',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '测我的社恐指数 🫥', optionsRandomize: false, typeMapping: 'generic', resultType: 'social_phobia' },
  dimensions: [
    { code: 'bull', name: '社牛之王', minScore: 0, maxScore: 24, description: '社交如鱼得水，越多人越来劲' },
    { code: 'natural', name: '社交自如', minScore: 0, maxScore: 24, description: '能social能独处，收放自如' },
    { code: 'mild', name: '轻微社恐', minScore: 0, maxScore: 24, description: '能应付但会累，偏爱小圈子' },
    { code: 'severe', name: '资深 i 人', minScore: 0, maxScore: 24, description: '能不社交就不社交，独处回血' }
  ],
  questions: [
    { content: '电梯里遇到不太熟的同事，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '热情打招呼，顺便唠两句', value: 'A', scores: { bull: 3 } },
      { content: '自然点头问好', value: 'B', scores: { natural: 3 } },
      { content: '尴尬微笑，然后盯着楼层数字', value: 'C', scores: { mild: 3 } },
      { content: '假装看手机，祈祷快到', value: 'D', scores: { severe: 3 } }
    ]},
    { content: '要在大群里发条通知，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '直接发，还配个表情包', value: 'A', scores: { bull: 3 } },
      { content: '正常发，没什么负担', value: 'B', scores: { natural: 3 } },
      { content: '打好草稿反复看几遍才发', value: 'C', scores: { mild: 3 } },
      { content: '能私聊绝不群发，能不发就不发', value: 'D', scores: { severe: 3 } }
    ]},
    { content: '聚会上大部分人不认识，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '主动破冰，很快跟大家打成一片', value: 'A', scores: { bull: 3 } },
      { content: '找机会自然融入', value: 'B', scores: { natural: 3 } },
      { content: '找个认识的人待着不动', value: 'C', scores: { mild: 3 } },
      { content: '全程边缘，找借口早退', value: 'D', scores: { severe: 3 } }
    ]},
    { content: '点餐时想加个要求，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '大方开口，沟通无压力', value: 'A', scores: { bull: 3 } },
      { content: '正常说，没啥问题', value: 'B', scores: { natural: 3 } },
      { content: '犹豫半天，小声说', value: 'C', scores: { mild: 3 } },
      { content: '算了，将就一下得了', value: 'D', scores: { severe: 3 } }
    ]},
    { content: '一个陌生号码打来，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '接，聊得还挺顺', value: 'A', scores: { bull: 3 } },
      { content: '接，正常沟通', value: 'B', scores: { natural: 3 } },
      { content: '接前先深呼吸一下', value: 'C', scores: { mild: 3 } },
      { content: '不接，能发消息就发消息', value: 'D', scores: { severe: 3 } }
    ]},
    { content: '周末理想的放松方式？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '呼朋唤友，热闹一整天', value: 'A', scores: { bull: 3 } },
      { content: '看心情，社交独处都行', value: 'B', scores: { natural: 3 } },
      { content: '和一两个好友安静地待着', value: 'C', scores: { mild: 3 } },
      { content: '在家谁也不见，独处最香', value: 'D', scores: { severe: 3 } }
    ]},
    { content: '被 cue 到当众发言，你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '来就来，还能顺便抖个包袱', value: 'A', scores: { bull: 3 } },
      { content: '稍作准备，正常表达', value: 'B', scores: { natural: 3 } },
      { content: '心跳加速，硬着头皮说完', value: 'C', scores: { mild: 3 } },
      { content: '大脑空白，只想遁地', value: 'D', scores: { severe: 3 } }
    ]},
    { content: '选一句最像你的心声？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '「人越多我越兴奋！」', value: 'A', scores: { bull: 3 } },
      { content: '「社交可以，独处也行。」', value: 'B', scores: { natural: 3 } },
      { content: '「可以社交，但请让我回血。」', value: 'C', scores: { mild: 3 } },
      { content: '「世界那么吵，我想静静。」', value: 'D', scores: { severe: 3 } }
    ]}
  ]
}

// __APPEND_SP__

const TYPES = {
  bull: { label: '社牛之王 🐂', desc: '你是行走的社交天花板，陌生场合是你的主场。破冰、暖场、圈粉一条龙，人越多你越来劲，"为 i 做 e"的勇士说的就是你。别人社交靠硬撑，你社交在回血。全场能主动开口的可能就你一个——请继续照亮这些社恐的世界。' },
  natural: { label: '社交自如 🙂', desc: '你是让人羡慕的"社交自由体"，能 e 也能 i。想热闹就热闹，想独处就独处，切换自如、从不勉强。既不怯场也不硬撑，这种松弛感超高级——说明你和自己、和世界都相处得刚刚好。' },
  mild: { label: '轻微社恐 😅', desc: '你能社交，但结束后需要"回血三小时"。偏爱小圈子和熟人，人一多就悄悄进入省电模式。发消息前打好草稿、点单要加要求犹豫半天……这些名场面你都懂。你不是不会社交，只是它太耗电——记得及时充电。' },
  severe: { label: '资深 i 人 🫥', desc: '"能不社交就不社交"是刻进你 DNA 的生存本能。聚会里你负责微笑点头，散场后瘫在床上回血；陌生电话响起，你第一反应是让它响完。全场找不到第二个像你这么惜字如金的——但内向不是 bug，是你自带静音的高级感，安静的人内心往往最辽阔。' }
}

const DIMS = {
  bull: { zh: '社牛之王', copy: '社牛之王：社交如鱼得水，越多人越来劲' },
  natural: { zh: '社交自如', copy: '社交自如：能social能独处，收放自如' },
  mild: { zh: '轻微社恐', copy: '轻微社恐：能应付但会累，偏爱小圈子' },
  severe: { zh: '资深 i 人', copy: '资深 i 人：能不社交就不社交，独处回血' }
}

const CATCHPHRASES = {
  bull: '人越多，我越兴奋！',
  natural: '社交自由，收放自如。',
  mild: '可以社交，但请让我回血。',
  severe: '世界那么吵，我想静静。'
}

const CONTENT: Record<string, any> = {
  bull: {
    intro: '你是天生的破冰能手，一桌陌生人五分钟就被你盘熟。别人怕冷场，你怕不够热闹。你自带话题和气场，走到哪都是社交发动机。唯一要注意的：说得太满时，给对方也留一点开口的空隙。', quote: '「人越多，我越兴奋！」',
    characteristics: ['自来熟', '会暖场', '能量足'],
    strengths: [ { name: '破冰能手', desc: '再冷的场也能被你带热。' }, { name: '感染力强', desc: '你的情绪很有带动性。' }, { name: '人脉广', desc: '走到哪都不缺朋友。' } ],
    weaknesses: [ { name: '容易过度', desc: '热情用力过猛会累人也累己。' }, { name: '不擅独处', desc: '安静下来容易空落。' } ],
    relationship: '你是关系里的开心果；也留意给对方表达的空隙，别一个人说太满。',
    bestMatches: [ { type: 'severe', name: '资深 i 人' } ]
  },
  natural: {
    intro: '你是难得的"社交自由体"：热闹的场能玩得开，独处的夜也待得住。不怯场、不硬撑，看心情自由切换。这种不端着的松弛，其实比社牛更让人舒服。偶尔亮明你的真实偏好，会让关系更有质感。', quote: '「社交自由，收放自如。」',
    characteristics: ['松弛', '有分寸', '自洽'],
    strengths: [ { name: '收放自如', desc: '社交与独处都游刃有余。' }, { name: '情绪稳定', desc: '不怯场也不硬撑。' }, { name: '让人舒服', desc: '相处没有压迫感。' } ],
    weaknesses: [ { name: '略显随和', desc: '有时太好说话，藏了自己需求。' }, { name: '存在感浮动', desc: '看心情，偶尔像"隐身"。' } ],
    relationship: '你是让人放松的伙伴；表达真实偏好，会让关系更有质感。',
    bestMatches: [ { type: 'mild', name: '轻微社恐' } ]
  },
  mild: {
    intro: '你能社交，但每次结束都像跑完马拉松，只想回家躺平回血。发消息前反复措辞、点单加要求要犹豫半天——这些小紧张你都熟。你不是不擅长，是它太费电。重质不重量的你，其实是深度关系的高手。', quote: '「可以社交，但请让我回血。」',
    characteristics: ['慢热', '偏爱熟人', '需要回血'],
    strengths: [ { name: '深度联结', desc: '重质不重量的关系高手。' }, { name: '细腻体贴', desc: '很懂照顾熟人的感受。' }, { name: '真诚可靠', desc: '朋友不多但都走心。' } ],
    weaknesses: [ { name: '社交耗电', desc: '大场合容易紧绷疲惫。' }, { name: '不爱主动', desc: '好机会常因怕生错过。' } ],
    relationship: '你在小圈子里闪闪发光；给自己留足回血时间，社交会更轻松。',
    bestMatches: [ { type: 'natural', name: '社交自如' } ]
  },
  severe: {
    intro: '电梯里遇到半熟的人，你会假装看手机祈祷快到；被 cue 到发言，大脑瞬间空白只想遁地。独处才是你的回血站，热闹是纯消耗。但请别焦虑——你的安静里藏着别人没有的专注和洞察，内向从来不是缺点。', quote: '「世界那么吵，我想静静。」',
    characteristics: ['高度内向', '独处回血', '内心丰富'],
    strengths: [ { name: '专注自洽', desc: '一个人也能过得充实。' }, { name: '思考深入', desc: '安静让你更有洞察。' }, { name: '真实不装', desc: '不为合群勉强自己。' } ],
    weaknesses: [ { name: '容易封闭', desc: '太舒适，错过一些联结。' }, { name: '被动错过', desc: '怕社交而拒绝机会。' } ],
    relationship: '你的独处很珍贵；愿意时露出一点点自己，会有人惊喜地走近你。',
    bestMatches: [ { type: 'bull', name: '社牛之王' } ]
  }
}

const INTRO = {
  quote: '「你面对人群的姿态，藏着你是怎样的人。」',
  intro: '这是一份纯趣味的"社恐指数"测试——用几道日常情境，测出你的社交电量。别当真，图个乐 🫥。内向外向没有优劣，自在最重要。'
}

export const SOCIAL_PHOBIA_MODULE = {
  quiz: QUIZ,
  mapping: 'generic' as const,
  types: TYPES,
  dims: DIMS,
  content: CONTENT,
  catchphrases: CATCHPHRASES,
  intro: INTRO
}
