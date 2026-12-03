/**
 * 自包含测试模块：抽象人格测试 SBTI（sbti_abstract）· 画像匹配型玩法（mapping: 'profile'）
 * 8 道接地气情景题 → 6 维人格底色 → 与 9 个抽象人格「原型向量」做加权点积，取最像的一个。
 * 结果走"善意的毒舌"路线，纯属娱乐。
 */

const QUIZ = {
  code: 'sbti_abstract',
  title: '抽象人格测试 SBTI',
  subtitle: '测测你是哪种"抽象人"？吗喽还是死者？',
  description:
    '正经 MBTI 测腻了？来测测你的"抽象人格"🤡\n' +
    '8 道接地气小题，看看你是吗喽、死者、送钱者，还是尤物、伪人、小丑……结果又扎心又好笑。本测试纯属娱乐。',
  category: 'fun',
  questionMode: 1,
  isDyadic: false,
  isFree: true,
  priceFen: 0,
  config: { submitText: '揭晓我的抽象人格 🤡', optionsRandomize: false, resultType: 'sbti_abstract' },
  dimensions: [
    { code: 'bailan', name: '摆烂力', minScore: 0, maxScore: 10, description: '躺平 / 佛系 / 不想卷' },
    { code: 'neihao', name: '内耗值', minScore: 0, maxScore: 11, description: '自我攻击 / 焦虑 / 反刍' },
    { code: 'social', name: '社交电量', minScore: 0, maxScore: 7, description: '主动社交 / 人群中的活跃度' },
    { code: 'please', name: '讨好度', minScore: 0, maxScore: 9, description: '取悦他人 / 不好意思拒绝' },
    { code: 'confidence', name: '自信心', minScore: 0, maxScore: 9, description: '自尊 / 自我肯定' },
    { code: 'abstract', name: '抽象感', minScore: 0, maxScore: 11, description: '整活 / 离谱 / 用玩梗消化情绪' }
  ],
  questions: [
    { content: '最近一周，你睡醒的第一感觉是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '充满活力，新的一天开始啦', value: 'A', scores: { confidence: 1, social: 1 } },
      { content: '不想起床，好累，再睡五分钟', value: 'B', scores: { bailan: 2 } },
      { content: '躺床上刷手机刷到最后一秒', value: 'C', scores: { bailan: 1, abstract: 1 } },
      { content: '睁眼就开始想今天要面对的破事', value: 'D', scores: { neihao: 2 } }
    ]},
    { content: '朋友带了 ta 的朋友一起来玩，你最可能的状态是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '主动找话题，跟谁都能聊两句', value: 'A', scores: { social: 2 } },
      { content: '尬到抠出三室一厅，只想回家', value: 'B', scores: { neihao: 2 } },
      { content: '全程微笑营业，其实根本没在听', value: 'C', scores: { please: 2 } },
      { content: '直接开始整活，讲抽象笑话', value: 'D', scores: { abstract: 2 } }
    ]},
    { content: '你在感情里，是否经常担心被对方抛弃？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '经常，脑子里能演八十集', value: 'A', scores: { neihao: 2 } },
      { content: '偶尔会想一下', value: 'B', scores: { neihao: 1 } },
      { content: '从不，谁离开都行，我一个人也很好', value: 'C', scores: { confidence: 1, bailan: 1 } },
      { content: '我先把自己抛弃，省得别人动手', value: 'D', scores: { abstract: 1, neihao: 1 } }
    ]},
    { content: '周末你更想？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '在家躺一天，谁也别找我', value: 'A', scores: { bailan: 2 } },
      { content: '跟朋友出去玩，人越多越开心', value: 'B', scores: { social: 2 } },
      { content: '看情况，看是谁约我', value: 'C', scores: { please: 1 } },
      { content: '搞点抽象的事情，整个大活', value: 'D', scores: { abstract: 2 } }
    ]},
    { content: '别人夸你"你人真好"，你的内心 OS 是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '是啊，我也觉得我人很好', value: 'A', scores: { confidence: 2 } },
      { content: '完了，我又被发好人卡了', value: 'B', scores: { please: 2 } },
      { content: '你根本不了解我（笑而不语）', value: 'C', scores: { neihao: 1, abstract: 1 } },
      { content: '好的谢谢，然后继续给他帮忙', value: 'D', scores: { please: 2 } }
    ]},
    { content: '面对工作/任务，你的默认姿态是？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '方向盘给我，我来开', value: 'A', scores: { confidence: 2, social: 1 } },
      { content: '都行都可以，你们决定就好', value: 'B', scores: { please: 1, bailan: 1 } },
      { content: '能不干就不干，摸鱼第一', value: 'C', scores: { bailan: 2 } },
      { content: '边干边 emo，干完怀疑人生', value: 'D', scores: { neihao: 2 } }
    ]},
    { content: '你因便秘坐在马桶上长达 30 分钟，此时你最可能？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '刷手机刷到腿麻也不起来', value: 'A', scores: { bailan: 2 } },
      { content: '起来溜达一圈再回来蹲', value: 'B', scores: { confidence: 1 } },
      { content: '算了算了，上班要迟到了', value: 'C', scores: { please: 1, neihao: 1 } },
      { content: '开始思考人生和宇宙的意义', value: 'D', scores: { abstract: 2 } }
    ]},
    { content: '你希望别人怎么记住你？', qtype: 'single_choice', dimensionCode: null, isSensitive: false, options: [
      { content: '一个靠谱、能扛事的人', value: 'A', scores: { confidence: 2 } },
      { content: '一个人很好、有求必应的人', value: 'B', scores: { please: 2 } },
      { content: '一个快乐的气氛组、整活派', value: 'C', scores: { abstract: 2, social: 1 } },
      { content: '最好没人记得我，查无此人', value: 'D', scores: { bailan: 1, neihao: 1 } }
    ]}
  ]
}

const TYPES = {
  malo: { label: '🐒 吗喽 MALO', desc: '打工人新图腾。你嘴上天天喊着"不想干了""润了润了"，身体却很诚实地准时出现在工位。你拒绝内卷，但也没底气真躺平，于是卡在"摆但没完全摆"的微妙状态里。累是真的累，乐也是真的乐——吗喽的智慧，就是在夹缝里给自己找乐子。' },
  dead: { label: '💀 死者 DEAD', desc: '肉体在工位，灵魂已安息。你上班没精神、下班没力气，情绪处于"已读不回"状态。别人问你今天怎么样，你只想回一个"活着"。其实你不是懒，是被生活抽干了电量。给自己充个电吧，死者也有诈尸的权利。' },
  atmer: { label: '💰 送钱者 ATM-er', desc: '人形 ATM，职场老黄牛。你对别人大方到离谱，对自己却抠抠搜搜；同事的忙有求必应，自己的事往后稀稀。你总怕拒绝别人会不高兴，结果把自己活成了工具人。记住：你不是提款机，你的好也需要有人存进来。' },
  sexy: { label: '😍 尤物 SEXY', desc: '天生的尤物，走到哪都自带聚光灯。你自信、有魅力，气场稳得一批，人群里第一眼就能被记住。你享受被关注，也扛得住被关注。唯一的风险是——太耀眼了，容易让身边的普通人产生一点点酸味（羡慕的那种）。' },
  fake: { label: '🤖 伪人 FAKE', desc: '表面上跟谁都聊得来，其实根本不想社交。你的"营业式微笑"已经练到肌肉记忆，饭局上能全程点头附和，回家立刻黑屏关机。你不是虚伪，只是把社交当成了体力活。偶尔也允许自己在人前"下线"一下吧。' },
  joker: { label: '🃏 小丑 JOKE-R', desc: '每天负责逗大家开心，其实自己一点都不开心。你是群里的气氛组、朋友圈的段子手，用整活和玩梗消化自己的情绪。大家都觉得你没心没肺，只有你知道妆卸下来是什么样。累了就别演了，你也值得被逗笑。' },
  imsb: { label: '😭 自我攻击者 IMSB', desc: '内耗界的卷王。一件小事你能反刍三天，冲动做完立刻疯狂后悔，还没发生的事已经在脑内彩排了最坏结局。你对全世界都温柔，唯独对自己下狠手。放过自己吧——你没有你想象的那么差，真的。' },
  boss: { label: '👑 领导者 BOSS', desc: '方向盘给我，我来开。你天生有主意、有担当，遇事第一反应是"我来搞定"而不是"怎么办"。你不太在意别人怎么看，更在意事情有没有做成。魄力是你的天赋，只是记得偶尔也听听副驾驶的意见。' },
  ojbk: { label: '😐 无所谓人 OJBK', desc: '都行，都可以，你们决定就好。你心态平得像一潭湖水，不争不抢不内耗，喜怒基本不形于色。别人为鸡毛蒜皮上头时，你已经"OK 的啦"翻篇了。这份钝感力是稀缺天赋——只是别把"无所谓"用成了逃避哦。' }
}

const PROTOTYPES: Array<{ key: string; weights: Record<string, number> }> = [
  { key: 'malo', weights: { bailan: 2, confidence: -1, neihao: 0.5 } },
  { key: 'dead', weights: { bailan: 2, neihao: 1.5, social: -1.5 } },
  { key: 'atmer', weights: { please: 2.5, confidence: -1 } },
  { key: 'sexy', weights: { confidence: 2.5, social: 1.5 } },
  { key: 'fake', weights: { social: 1, please: 1.5, neihao: 1 } },
  { key: 'joker', weights: { abstract: 2.5, social: 1, neihao: 1 } },
  { key: 'imsb', weights: { neihao: 2.5, confidence: -1.5 } },
  { key: 'boss', weights: { confidence: 2, social: 1, please: -1.5 } },
  { key: 'ojbk', weights: { neihao: -1.5, please: -1.5, bailan: 1, confidence: 0.5 } }
]

const CATCHPHRASES = {
  malo: '不想上班，但还是来了。',
  dead: '别问，问就是"活着"。',
  atmer: '我的好，是自带余额的。',
  sexy: '低调是我唯一做不到的事。',
  fake: '营业结束，请勿打扰。',
  joker: '逗笑了所有人，除了自己。',
  imsb: '还没发生，我已经后悔了。',
  boss: '方向盘给我，坐稳了。',
  ojbk: '都行，你们决定就好。'
}

const DIMS = {
  bailan: { zh: '摆烂力', copy: '越高越佛系，主打一个"关我什么事"。' },
  neihao: { zh: '内耗值', copy: '越高越爱在脑内开小剧场，反复咀嚼同一件事。' },
  social: { zh: '社交电量', copy: '越高越能在人群里发光发热，续航持久。' },
  please: { zh: '讨好度', copy: '越高越不好意思拒绝，习惯把别人放前面。' },
  confidence: { zh: '自信心', copy: '越高越稳，不太需要外界盖章认证。' },
  abstract: { zh: '抽象感', copy: '越高越会用整活和玩梗把情绪消化掉。' }
}


export const SBTI_MODULE = {
  quiz: QUIZ,
  mapping: 'profile' as const,
  types: TYPES,
  prototypes: PROTOTYPES,
  catchphrases: CATCHPHRASES,
  dims: DIMS,
  intro: { intro: '正经标签测腻了，来点抽象的。', quote: '不装了，我摊牌了，我就是个抽象人。' },
  psychNote:
    'SBTI 是恶搞版人格标签，但它底层的 6 个维度（摆烂 / 内耗 / 社交 / 讨好 / 自信 / 抽象）都有心理学的影子——' +
    '分别呼应了动机与倦怠、情绪调节与反刍、外向性、顺从/取悦倾向、自尊等被研究过的概念。我们只是把它们揉成了接地气的"抽象人格"，图个乐。'
}
