/**
 * 题库种子数据：灵魂动物测试（12题）
 * 玩法：情境题 → 6种动物类型（狼/狐/猫/鹰/海豚/熊）
 * 计分策略：sum_dimension（6 个维度，取最高分为结果）
 * 类型映射：通用最高分映射（config.typeMapping = 'generic'）
 */

export const SOUL_ANIMAL_QUIZ = {
  code: 'soul_animal',
  title: '灵魂动物测试',
  subtitle: '你的灵魂里住着哪只动物？',
  contentVersion: 2,
  description:
    '每个人心里都住着一只「灵魂动物」🐾 它代表着你的性格底色、行为方式与内心渴望。\n' +
    '通过 12 道情境题，找到属于你的那只灵魂动物！\n' +
    '本测试为趣味向，仅供娱乐参考。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: {
    submitText: '召唤我的灵魂动物 🐾',
    optionsRandomize: false,
    typeMapping: 'generic',
    resultType: 'soul_animal'
  },
  dimensions: [
    { code: 'wolf', name: '孤狼', minScore: 0, maxScore: 12, description: '独立、果敢、有领导力' },
    { code: 'fox', name: '灵狐', minScore: 0, maxScore: 12, description: '机智、灵活、社交达人' },
    { code: 'cat', name: '慵猫', minScore: 0, maxScore: 12, description: '独立、优雅、外冷内热' },
    { code: 'eagle', name: '雄鹰', minScore: 0, maxScore: 12, description: '远见、专注、追求卓越' },
    { code: 'dolphin', name: '海豚', minScore: 0, maxScore: 12, description: '温暖、共情、快乐源泉' },
    { code: 'bear', name: '棕熊', minScore: 0, maxScore: 12, description: '沉稳、可靠、安全感' }
  ],
  questions: [
    {
      content: '周五晚上群里喊"出来玩"，你的第一反应？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '秒回"冲！"，就等这一刻了', value: 'A', scores: { dolphin: 3 } },
        { content: '先问去哪、几点、有谁，再决定', value: 'B', scores: { wolf: 2, eagle: 1 } },
        { content: '已读，然后假装没看见', value: 'C', scores: { cat: 3 } },
        { content: '去可以，但别太闹，我要坐着的局', value: 'D', scores: { bear: 3 } }
      ]
    },
    {
      content: '一个项目丢到群里，你多半是？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '第一个站出来："这事我来牵头"', value: 'A', scores: { wolf: 3 } },
        { content: '负责活跃气氛，群聊全靠我续命', value: 'B', scores: { fox: 3 } },
        { content: '默默领一块活，不抢话也不掉链子', value: 'C', scores: { cat: 2, bear: 1 } },
        { content: '哪里缺人我补哪里，稳稳的后盾', value: 'D', scores: { bear: 2, wolf: 1 } }
      ]
    },
    {
      content: '事情突然崩了，你的第一反应？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '别慌，我扛，我来收拾', value: 'A', scores: { wolf: 3 } },
        { content: '此路不通换条路，办法总比困难多', value: 'B', scores: { fox: 3 } },
        { content: '先按住不动，看清状况再出手', value: 'C', scores: { eagle: 2, cat: 1 } },
        { content: '开麦找朋友："救命，在吗"', value: 'D', scores: { dolphin: 3 } }
      ]
    },
    {
      content: '难得的休息日，你的快乐是？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '爬山/徒步，征服一座算一座', value: 'A', scores: { eagle: 2, wolf: 1 } },
        { content: '约局！K歌桌游，人越多越上头', value: 'B', scores: { fox: 3 } },
        { content: '原地长蘑菇，撸猫刷剧两不误', value: 'C', scores: { cat: 3 } },
        { content: '干饭 + 补觉，人间理想', value: 'D', scores: { bear: 3 } }
      ]
    },
    {
      content: '在别人的印象里，你更像？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '高冷但一出手就封神的大佬', value: 'A', scores: { wolf: 2, eagle: 1 } },
        { content: '人见人爱的行走开心果', value: 'B', scores: { dolphin: 2, fox: 1 } },
        { content: '有自己小宇宙的文艺怪才', value: 'C', scores: { cat: 3 } },
        { content: '稳得一批、从不塌房的靠谱人', value: 'D', scores: { bear: 3 } }
      ]
    },
    {
      content: '空降一个新环境（新学校/新公司），你会？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '火速摸清门道，迅速打入内部', value: 'A', scores: { fox: 2, wolf: 1 } },
        { content: '先潜水观察，找准我的生态位', value: 'B', scores: { eagle: 2, cat: 1 } },
        { content: '主动出击交朋友，当天就熟', value: 'C', scores: { dolphin: 3 } },
        { content: '慢热选手，但迟早原地扎根', value: 'D', scores: { bear: 3 } }
      ]
    },
    {
      content: '翻翻你的手机相册，最多的是？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '天空、远方、空无一人的风景', value: 'A', scores: { eagle: 3 } },
        { content: '和朋友的合照、聚会名场面', value: 'B', scores: { dolphin: 3 } },
        { content: '美食、萌宠、和我的神图', value: 'C', scores: { fox: 3 } },
        { content: '存了一堆攻略和"马住"的干货', value: 'D', scores: { wolf: 2, bear: 1 } }
      ]
    },
    {
      content: '有人吐槽你"想太多"，你心里？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '想太多？我只想怎么赢', value: 'A', scores: { wolf: 3 } },
        { content: '嘿，聪明人脑子转得就是快', value: 'B', scores: { fox: 3 } },
        { content: '我这叫观察，和你们不一样', value: 'C', scores: { eagle: 3 } },
        { content: '爱想咋了，思考使我快乐', value: 'D', scores: { bear: 2, cat: 1 } }
      ]
    },
    {
      content: '允许你变成一种动物，你翻牌？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '🐺 狼——自由、能打、还有狼群', value: 'A', scores: { wolf: 3 } },
        { content: '🦊 狐狸——机灵、讨喜、小机灵鬼', value: 'B', scores: { fox: 3 } },
        { content: '🦉 猫头鹰——冷静、睿智、昼伏夜出', value: 'C', scores: { eagle: 2, cat: 1 } },
        { content: '🐬 海豚——快乐、friendly、爱冒险', value: 'D', scores: { dolphin: 3 } }
      ]
    },
    {
      content: '你心里的"理想人生"长啥样？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '一路打怪升级，站上属于我的山顶', value: 'A', scores: { eagle: 2, wolf: 1 } },
        { content: '每天都有新鲜事，身边永远有人', value: 'B', scores: { fox: 2, dolphin: 1 } },
        { content: '有个自己的小角落，安静又自在', value: 'C', scores: { cat: 3 } },
        { content: '岁月静好、吃饱不愁，知足常乐', value: 'D', scores: { bear: 3 } }
      ]
    },
    {
      content: '朋友失恋来找你，你的打开方式是？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '陪他喝一杯，一起骂那个渣', value: 'A', scores: { wolf: 2, dolphin: 1 } },
        { content: '狂讲段子转移注意，拉他出门浪', value: 'B', scores: { fox: 3 } },
        { content: '安静陪着，等他把话说完', value: 'C', scores: { bear: 2, cat: 1 } },
        { content: '理性复盘，帮他看清走出来', value: 'D', scores: { eagle: 3 } }
      ]
    },
    {
      content: '最后，送给自己一句话？',
      qtype: 'single_choice',
      dimensionCode: null,
      isSensitive: false,
      options: [
        { content: '「做最酷的自己，谁爱说啥说啥」', value: 'A', scores: { wolf: 3 } },
        { content: '「开心第一，人生就要热热闹闹」', value: 'B', scores: { fox: 2, dolphin: 1 } },
        { content: '「不慌不忙，按我自己的节奏来」', value: 'C', scores: { cat: 2, bear: 1 } },
        { content: '「温柔待人，也被世界温柔以待」', value: 'D', scores: { dolphin: 2, bear: 1 } }
      ]
    }
  ]
}

/** 灵魂动物类型映射表（typeResult 用） */
export const SOUL_ANIMAL_TYPES: Record<string, { label: string; desc: string }> = {
  wolf: {
    label: '孤狼 🐺',
    desc: '你独立果敢，天生自带领导气场。不随波逐流，认定的事就全力以赴。朋友们依赖你的决断力，但你也要记得偶尔示弱，让信任的人靠近。'
  },
  fox: {
    label: '灵狐 🦊',
    desc: '你机智灵活，是人群中的「社交万金油」。你懂得察言观色，做事有策略，总能在复杂局面中找到最优解。保持这份聪慧，也要记得真心比套路更动人。'
  },
  cat: {
    label: '慵猫 🐱',
    desc: '你独立优雅，骨子里透着「猫系」的疏离与温柔。你有自己的小世界，享受独处，也懂得分寸感。你的魅力在于「不讨好」，保持这份松弛，自会吸引懂你的人。'
  },
  eagle: {
    label: '雄鹰 🦅',
    desc: '你目光长远，是标准的「高瞻远瞩型」。你专注、自律，对目标有极强的执行力，常常能看见别人看不到的风景。记得偶尔低头看看脚下的路，平衡好理想与现实。'
  },
  dolphin: {
    label: '海豚 🐬',
    desc: '你温暖治愈，像海豚一样自带快乐磁场。你共情力强，善解人意，是朋友们的「情绪充电站」。你值得被同样温柔以待，别总是把快乐给别人而委屈了自己。'
  },
  bear: {
    label: '棕熊 🐻',
    desc: '你沉稳可靠，是朋友眼中的「定海神针」。你给人满满的安全感，靠谱、踏实、重感情。别总做老好人，你的需求也很重要，学会为自己发声。'
  }
}