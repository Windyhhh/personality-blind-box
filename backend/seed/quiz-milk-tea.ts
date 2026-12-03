/**
 * 自包含测试模块：奶茶人格测试（milk_tea）· 趣味类
 * 4 型：珍珠奶茶 / 清爽纯茶 / 多料满配 / 无糖去冰（generic 最高分映射）
 */

const QUIZ = {
  code: 'milk_tea',
  title: '奶茶人格测试',
  subtitle: '如果你是一杯奶茶，你是哪一款？',
  contentVersion: 2,
  description:
    '每个人心里都有一杯本命奶茶 🧋 它藏着你的性格底色。\n' +
    '10 道轻松题，看看你是哪一款"人格奶茶"。本测试纯属趣味，仅供娱乐。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '摇出我的本命奶茶 🧋', optionsRandomize: false, typeMapping: 'generic', resultType: 'milk_tea' },
  dimensions: [
    { code: 'pearl', name: '珍珠奶茶', minScore: 0, maxScore: 30, description: '经典百搭，快乐担当' },
    { code: 'puretea', name: '清爽纯茶', minScore: 0, maxScore: 30, description: '清醒简约，回甘悠长' },
    { code: 'loaded', name: '多料满配', minScore: 0, maxScore: 30, description: '热闹丰富，什么都要' },
    { code: 'sugarfree', name: '无糖去冰', minScore: 0, maxScore: 30, description: '自律清醒，理性至上' }
  ],
  questions: [
    { content: '站在奶茶店柜台前，你一般？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '闭眼点珍珠奶茶，永远不翻车', value: 'A', scores: { pearl: 3 } },
      { content: '来杯清清爽爽的纯茶/轻乳茶', value: 'B', scores: { puretea: 3 } },
      { content: '小料加满，多到吸管都堵', value: 'C', scores: { loaded: 3 } },
      { content: '无糖去冰，罪恶感减半', value: 'D', scores: { sugarfree: 3 } }
    ]},
    { content: '周末的你，默认开启哪种模式？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '约上朋友，热热闹闹一整天', value: 'A', scores: { pearl: 3 } },
      { content: '窝进一个安静角落，与世隔绝', value: 'B', scores: { puretea: 3 } },
      { content: '行程排满，这也想去那也想玩', value: 'C', scores: { loaded: 3 } },
      { content: '照常作息，该干嘛干嘛', value: 'D', scores: { sugarfree: 3 } }
    ]},
    { content: '在朋友嘴里，你是那种？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '亲切好相处的行走开心果', value: 'A', scores: { pearl: 3 } },
      { content: '清爽有分寸的小清新', value: 'B', scores: { puretea: 3 } },
      { content: '啥都玩两下的兴趣广人', value: 'C', scores: { loaded: 3 } },
      { content: '自律到可怕的理智派', value: 'D', scores: { sugarfree: 3 } }
    ]},
    { content: '选择困难症发作时，你靠？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '选最经典最稳的，不折腾', value: 'A', scores: { pearl: 3 } },
      { content: '选最简单清爽的，省心', value: 'B', scores: { puretea: 3 } },
      { content: '我全都要，一个都不想放过', value: 'C', scores: { loaded: 3 } },
      { content: '理性分析，选性价比最高的', value: 'D', scores: { sugarfree: 3 } }
    ]},
    { content: '你的人生信条更接近？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '简单快乐就是赚到', value: 'A', scores: { pearl: 3 } },
      { content: '少即是多，清清爽爽', value: 'B', scores: { puretea: 3 } },
      { content: '人生苦短，必须丰富多彩', value: 'C', scores: { loaded: 3 } },
      { content: '自律才能换来真正的自由', value: 'D', scores: { sugarfree: 3 } }
    ]},
    { content: 'emo 上头的时候，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '干一杯甜的，当场满血复活', value: 'A', scores: { pearl: 3 } },
      { content: '一个人静一静就缓过来了', value: 'B', scores: { puretea: 3 } },
      { content: '疯狂找事找人，转移注意力', value: 'C', scores: { loaded: 3 } },
      { content: '冷静复盘，到底卡在哪了', value: 'D', scores: { sugarfree: 3 } }
    ]},
    { content: '出门旅行，你多半是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '打卡经典景点，稳稳的幸福', value: 'A', scores: { pearl: 3 } },
      { content: '专挑小众安静地，放空充电', value: 'B', scores: { puretea: 3 } },
      { content: '行程塞到满，一个都不落下', value: 'C', scores: { loaded: 3 } },
      { content: '攻略做到位，精准又高效', value: 'D', scores: { sugarfree: 3 } }
    ]},
    { content: '你的花钱习惯，大概是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '喜欢就买，取悦自己要紧', value: 'A', scores: { pearl: 3 } },
      { content: '少而精，够用就行', value: 'B', scores: { puretea: 3 } },
      { content: '只要新奇，都想剁手试试', value: 'C', scores: { loaded: 3 } },
      { content: '理性克制，按需下单', value: 'D', scores: { sugarfree: 3 } }
    ]},
    { content: '初次见面，你给人的第一印象？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '温暖亲和，自来熟', value: 'A', scores: { pearl: 3 } },
      { content: '干净清爽，有距离的美', value: 'B', scores: { puretea: 3 } },
      { content: '有趣多变，猜不透', value: 'C', scores: { loaded: 3 } },
      { content: '冷静自持，有点酷', value: 'D', scores: { sugarfree: 3 } }
    ]},
    { content: '挑一句当你的本命 slogan？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '「快乐很简单」', value: 'A', scores: { pearl: 3 } },
      { content: '「淡淡的，刚刚好」', value: 'B', scores: { puretea: 3 } },
      { content: '「我全都要！」', value: 'C', scores: { loaded: 3 } },
      { content: '「自律即自由」', value: 'D', scores: { sugarfree: 3 } }
    ]}
  ]
}

const TYPES = {
  pearl: { label: '珍珠奶茶 🧋', desc: '经典百搭、人人喜爱——你是朋友圈里的快乐担当。亲和、随和、自带治愈力，简单的幸福最动人。偶尔也允许自己不做那个"永远靠谱"的人。' },
  puretea: { label: '清爽纯茶 🍵', desc: '清醒简约、回甘悠长——你崇尚"少即是多"，安静里藏着高级感。不爱喧闹，独处让你自在。你的分寸感很迷人，也别把人拒得太远。' },
  loaded: { label: '多料满配 🫧', desc: '珍珠椰果布丁全都要——你热爱丰富多彩的人生，好奇心旺盛、兴趣广泛。热闹是你的能量场，记得偶尔做减法，给自己留白。' },
  sugarfree: { label: '无糖去冰 🧊', desc: '自律清醒、理性至上——你把生活打理得井井有条，克制中透着掌控感。你的自律令人敬佩，也别忘了留一点"加糖"的快乐给自己。' }
}

const DIMS = {
  pearl: { zh: '珍珠奶茶', copy: '珍珠奶茶：经典百搭，快乐担当' },
  puretea: { zh: '清爽纯茶', copy: '清爽纯茶：清醒简约，回甘悠长' },
  loaded: { zh: '多料满配', copy: '多料满配：热闹丰富，什么都要' },
  sugarfree: { zh: '无糖去冰', copy: '无糖去冰：自律清醒，理性至上' }
}

const CATCHPHRASES = {
  pearl: '快乐很简单，一杯奶茶就够。',
  puretea: '淡淡的，刚刚好。',
  loaded: '珍珠椰果布丁——我全都要！',
  sugarfree: '自律，才是我的快乐源泉。'
}

const CONTENT: Record<string, any> = {
  pearl: {
    intro: '你像一杯经典珍珠奶茶——百搭、治愈、人人喜爱，是朋友圈里的快乐担当。', quote: '「快乐很简单，简单很快乐。」',
    characteristics: ['亲和随和', '治愈系', '好相处'],
    strengths: [ { name: '亲和力强', desc: '走到哪都容易被喜欢。' }, { name: '情绪温暖', desc: '自带治愈，能带动气氛。' }, { name: '包容随和', desc: '不挑不作，好相处。' } ],
    weaknesses: [ { name: '过度迁就', desc: '太想让大家开心，容易委屈自己。' }, { name: '缺点主见', desc: '选择困难，随大流。' } ],
    relationship: '你是让人安心的存在；也要记得表达自己的真实需求。',
    bestMatches: [ { type: 'sugarfree', name: '无糖去冰' } ]
  },
  puretea: {
    intro: '你像一杯清爽纯茶——简约、通透、回甘悠长，安静里自带高级感。', quote: '「少即是多，淡即是雅。」',
    characteristics: ['简约通透', '安静', '有分寸'],
    strengths: [ { name: '清醒克制', desc: '不被喧嚣裹挟，活得通透。' }, { name: '品味在线', desc: '崇尚精而不多的美学。' }, { name: '独立自处', desc: '独处也自在充实。' } ],
    weaknesses: [ { name: '略显疏离', desc: '分寸感太强，让人不易靠近。' }, { name: '不爱麻烦', desc: '有时因怕打扰而错过联结。' } ],
    relationship: '你清爽舒服；主动敞开一点，会遇见更多懂你的人。',
    bestMatches: [ { type: 'loaded', name: '多料满配' } ]
  },
  loaded: {
    intro: '你像一杯多料满配——珍珠椰果布丁全都要，热爱丰富多彩的人生。', quote: '「人生嘛，就要热热闹闹。」',
    characteristics: ['好奇心旺', '兴趣广泛', '热闹'],
    strengths: [ { name: '活力四射', desc: '对世界永远好奇，精力充沛。' }, { name: '兴趣广博', desc: '什么都想试，见识多。' }, { name: '社交达人', desc: '热闹场合如鱼得水。' } ],
    weaknesses: [ { name: '容易贪多', desc: '什么都要，反而难聚焦。' }, { name: '缺乏留白', desc: '排太满，少了休息。' } ],
    relationship: '你有趣多彩，是气氛发动机；偶尔做减法，关系会更深。',
    bestMatches: [ { type: 'puretea', name: '清爽纯茶' } ]
  },
  sugarfree: {
    intro: '你像一杯无糖去冰——自律、清醒、掌控感十足，把生活过得井井有条。', quote: '「自律，才是最高级的自由。」',
    characteristics: ['自律', '理性', '有掌控感'],
    strengths: [ { name: '高度自律', desc: '目标清晰，执行到位。' }, { name: '理性克制', desc: '少冲动，决策靠谱。' }, { name: '条理分明', desc: '把生活安排得清清爽爽。' } ],
    weaknesses: [ { name: '偏于严苛', desc: '对自己要求高，容易紧绷。' }, { name: '缺点松弛', desc: '别忘了给自己"加点糖"。' } ],
    relationship: '你靠谱有掌控感；适度放松与示弱，会让人更想亲近你。',
    bestMatches: [ { type: 'pearl', name: '珍珠奶茶' } ]
  }
}

const INTRO = {
  quote: '「你是哪款奶茶，就藏着你是哪种人。」',
  intro: '这是一杯纯趣味的"人格奶茶"——用你熟悉的奶茶偏好，映射你的性格底色。别太认真，图个开心就好 🧋。'
}

export const MILK_TEA_MODULE = {
  quiz: QUIZ,
  mapping: 'generic' as const,
  types: TYPES,
  dims: DIMS,
  content: CONTENT,
  catchphrases: CATCHPHRASES,
  intro: INTRO
}

