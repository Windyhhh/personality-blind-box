/**
 * 自包含测试模块：中二病指数测试（chuuni_index）· 指数型玩法（mapping: 'index'）
 * 单指数维度 chuuni，7 道情景题（0~3 分）→ 0–100% 中二指数 → 4 档解读。越高越中二。
 */

const QUIZ = {
  code: 'chuuni_index',
  title: '中二病指数测试',
  subtitle: '测测你体内封印的"黑焰"还剩几成？',
  description:
    '每个人心里都住着一个曾经想拯救世界的自己 🔥\n' +
    '7 道题测出你的中二病指数。本测试纯属趣味，仅供娱乐。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '解封我的中二指数 🔥', optionsRandomize: false, resultType: 'chuuni_index' },
  dimensions: [
    { code: 'chuuni', name: '中二指数', minScore: 0, maxScore: 21, description: '中二之魂的浓度' }
  ],
  questions: [
    { content: '给自己起网名 / ID 时，你倾向？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '真名或简单好记的就行', value: 'A', scores: { chuuni: 0 } },
      { content: '喜欢的东西 + 数字', value: 'B', scores: { chuuni: 1 } },
      { content: '带点意境的英文或古风词', value: 'C', scores: { chuuni: 2 } },
      { content: '「暗夜·炽天使·璃」这种才够味', value: 'D', scores: { chuuni: 3 } }
    ]},
    { content: '独自走夜路时，你会？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '正常走，想着回家干嘛', value: 'A', scores: { chuuni: 0 } },
      { content: '听歌放空', value: 'B', scores: { chuuni: 1 } },
      { content: '幻想自己是电影主角，配上 BGM', value: 'C', scores: { chuuni: 2 } },
      { content: '脑补自己身负封印、随时要觉醒', value: 'D', scores: { chuuni: 3 } }
    ]},
    { content: '看到路边一只普通的猫，你心里？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '好可爱', value: 'A', scores: { chuuni: 0 } },
      { content: '想摸摸它', value: 'B', scores: { chuuni: 1 } },
      { content: '总觉得它眼神里有故事', value: 'C', scores: { chuuni: 2 } },
      { content: '它一定是异世界派来观察我的使者', value: 'D', scores: { chuuni: 3 } }
    ]},
    { content: '你有没有给自己"设定"过？（专属招式/身世/名号）', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '没有，那是什么', value: 'A', scores: { chuuni: 0 } },
      { content: '小时候想过一点', value: 'B', scores: { chuuni: 1 } },
      { content: '现在偶尔还会脑补', value: 'C', scores: { chuuni: 2 } },
      { content: '不仅有，还持续更新中', value: 'D', scores: { chuuni: 3 } }
    ]},
    { content: '发朋友圈 / 动态时，你的文案风格？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '直接说事', value: 'A', scores: { chuuni: 0 } },
      { content: '配点小情绪', value: 'B', scores: { chuuni: 1 } },
      { content: '爱用意味深长的短句', value: 'C', scores: { chuuni: 2 } },
      { content: '「于寂灭中，我听见了自己的心跳」', value: 'D', scores: { chuuni: 3 } }
    ]},
    { content: '遇到烦心事，你的内心独白更像？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '烦死了，赶紧解决', value: 'A', scores: { chuuni: 0 } },
      { content: '唉，有点累', value: 'B', scores: { chuuni: 1 } },
      { content: '这不过是命运的又一次考验', value: 'C', scores: { chuuni: 2 } },
      { content: '哼，这点黑暗，还不足以吞噬我', value: 'D', scores: { chuuni: 3 } }
    ]},
    { content: '如果突然停电，你的第一念头？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '找找是不是跳闸了', value: 'A', scores: { chuuni: 0 } },
      { content: '打开手机手电筒', value: 'B', scores: { chuuni: 1 } },
      { content: '莫名有点小兴奋', value: 'C', scores: { chuuni: 2 } },
      { content: '封印解除的时刻……终于到了', value: 'D', scores: { chuuni: 3 } }
    ]}
  ]
}

const INDEX_BANDS = [
  { min: 0, max: 25, key: 'normal', label: '中二绝缘体', catch: '踏实的成年人一枚。',
    desc: '你几乎没有中二细胞——务实、清醒、脚踏实地，看待世界的方式简单直接。你可能觉得那些"设定""黑焰"很幼稚，但偶尔也可以放飞一下：适度的中二，是给平淡生活加点滤镜的浪漫。' },
  { min: 26, max: 50, key: 'mild', label: '偶尔中二', catch: '正常人，但保留了一点浪漫。',
    desc: '你大体正常，但心底还留着一小撮中二之魂——偶尔脑补一下、玩个梗、给平凡的日子加点戏。这种"清醒的中二"其实很可爱：既能好好生活，又没丢掉想象力和少年气。' },
  { min: 51, max: 75, key: 'senior', label: '资深中二病', catch: '我的左手，隐隐传来一阵悸动。',
    desc: '中二浓度警告 🔥 你体内住着一个戏很足的灵魂：走夜路自带 BGM、看猫觉得它有来历、文案总要意味深长。恭喜，你把生活过成了番剧。这份想象力是宝藏，尽情享受你的"设定"吧——世界需要一点不那么"正常"的人。' },
  { min: 76, max: 100, key: 'final', label: '中二病晚期', catch: '封印于此的黑焰，即将苏醒。',
    desc: '中二封顶 🔥🔥 你就是行走的番剧主角本人——名号、招式、身世设定一应俱全，随时准备觉醒拯救世界。别人可能不懂，但这份浓烈的想象力和自我叙事，恰恰是最珍贵的浪漫。守护好你的黑焰，愿你永远热血、永远少年。' }
]

export const CHUUNI_INDEX_MODULE = {
  quiz: QUIZ,
  mapping: 'index' as const,
  indexName: '中二指数',
  indexBands: INDEX_BANDS
}
