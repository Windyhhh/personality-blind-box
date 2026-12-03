/**
 * 测试专业元信息（集中登记，供 import-seed 合并进 quiz.config）
 * - credibility: 'science'(科学量表) | 'fun'(趣味娱乐)
 * - about: { instrument, basis, gains[], audience, validity? }
 * 新增测试在此加一条即可（详情页通用渲染，缺失走兜底）。
 */
export interface QuizAbout {
  instrument?: string
  basis?: string
  gains?: string[]
  audience?: string
  validity?: string
}
export interface QuizMeta {
  credibility: 'science' | 'fun'
  about: QuizAbout
}

export const QUIZ_META: Record<string, QuizMeta> = {
  mbti16: {
    credibility: 'science',
    about: {
      instrument: 'MBTI 型格框架（受 Jung 心理类型与 Myers–Briggs 启发；题量对标开源 OEJTS 32 题）',
      basis: '从外向/内向、实感/直觉、思考/情感、判断/感知四个维度刻画你的心智偏好，组合成 16 型人格。每个维度 8 道题，采用四级双极选项。',
      gains: ['你的四字母类型与整体画像', '认知功能栈（心智齿轮）', '优势与成长边界', '适配方向与关系相处'],
      audience: '想系统认识自己的心智偏好、适合各年龄段。',
      validity: '本测评为 MBTI 框架的教育娱乐实现，非官方 MBTI® 认证工具；题量参照开源 OEJTS 规模（每维 8 题）以提升判别力；结果会随状态与阶段自然波动。'
    }
  },
  big5: {
    credibility: 'science',
    about: {
      instrument: 'Big Five 大五人格（IPIP 题库，学术标准模型）',
      basis: '用开放性、尽责性、外向性、宜人性、神经质五个彼此独立的维度描述人格，是心理学界公认最可靠的框架。',
      gains: ['五维得分与画像', '优势与成长边界', '工作/人际/情绪场景解读', '倾向解读与建议'],
      audience: '想要科学、稳定人格画像的用户。',
      validity: '大五在学术研究与职业测评中被广泛验证；本结果为原始得分而非人群百分位。神经质得分越低通常意味着情绪越稳定，其余四维无高低优劣之分。'
    }
  },
  big5_120: {
    credibility: 'science',
    about: {
      instrument: 'IPIP-NEO-120（大五人格完整版，John A. Johnson 公版量表）',
      basis:
        '在开放性、尽责性、外向性、宜人性、神经质五大维度下，各展开 6 个细分面（facet），共 30 面 120 题；结合你的性别与年龄段查常模，给出人群百分位与 T 分。',
      gains: ['五维 + 30 细分面得分', '按性别/年龄的人群百分位与 T 分', '每个维度的高/中/低画像', '细分面级别的优势与短板'],
      audience: '愿意花 20~25 分钟、想要更细致人格剖面的用户。',
      validity:
        '常模建立在 IPIP-NEO-120 英文作答样本上，中文题目为本项目翻译，跨语言等值性未经正式验证；百分位为近似参照，表示在参照样本中的相对位置，非能力高低或诊断结论。'
    }
  },
  holland: {
    credibility: 'science',
    about: {
      instrument: 'Holland 职业兴趣（RIASEC 六型模型；形态对标 O*NET 兴趣量表简版）',
      basis: '基于 Holland 职业兴趣理论，用 30 条活动喜好评分（每型 5 题）刻画你在现实/研究/艺术/社会/企业/常规六型上的倾向。',
      gains: ['你的兴趣代码与主导类型', '六型兴趣画像与区分度', '匹配的职业方向'],
      audience: '面临专业/职业选择、想了解兴趣倾向的人。',
      validity: 'RIASEC 是职业辅导领域被广泛使用的经典模型；本测评采用活动喜好评分形态（参照 O*NET 兴趣量表简版结构），结果供职业探索参考，非职业能力评估。'
    }
  }
  ,
  // __APPEND_META__
  phq9: {
    credibility: 'science',
    about: {
      instrument: 'PHQ-9 抑郁症筛查量表',
      basis: '国际通用的抑郁自评筛查工具，依据近两周的状态对九项核心症状评分。',
      gains: ['抑郁倾向的严重度分级', '得分与解读', '针对性的调节建议与求助资源'],
      audience: '想了解近期情绪状态的成年人。',
      validity: '评估窗口为「过去两周」。本量表为自评筛查工具，不能替代专业诊断；分数偏高请以精神科/心理科医生面诊为准。'
    }
  },
  gad7: {
    credibility: 'science',
    about: {
      instrument: 'GAD-7 广泛性焦虑筛查量表',
      basis: '国际通用的焦虑自评筛查工具，依据近两周状态对七项焦虑症状评分。',
      gains: ['焦虑倾向的严重度分级', '得分与解读', '缓解焦虑的建议与资源'],
      audience: '想了解近期焦虑水平的成年人。',
      validity: '评估窗口为「过去两周」。为自评筛查工具，不替代专业诊断。'
    }
  },
  pss10: {
    credibility: 'science',
    about: {
      instrument: 'PSS-10 知觉压力量表',
      basis: '衡量近一个月你对生活中压力的主观知觉程度，是压力研究的经典量表。',
      gains: ['你的压力知觉水平', '得分与解读', '压力管理建议'],
      audience: '想评估近期压力负荷的人。',
      validity: '评估窗口为「过去一个月」。为自评参考工具，非诊断。'
    }
  },
  isi: {
    credibility: 'science',
    about: {
      instrument: 'ISI 失眠严重程度指数',
      basis: '评估近两周入睡、维持睡眠与睡眠满意度等，量化失眠的严重程度。',
      gains: ['失眠严重度分级', '得分与解读', '改善睡眠的建议'],
      audience: '有睡眠困扰、想量化评估的人。',
      validity: '评估窗口为「过去两周」。为自评筛查工具，非诊断。'
    }
  },
  attachment_style: {
    credibility: 'science',
    about: {
      instrument: '成人依恋类型（依恋理论 + Bartholomew 四类模型；结构对标 ECR-S 焦虑×回避二维）',
      basis: '先用 16 道题（每维 8 题，含反向题）测量你的「焦虑」与「回避」两个维度，再由两维的 2×2 象限推出安全 / 焦虑 / 回避 / 恐惧四种依恋类型。',
      gains: ['你的依恋类型与象限定位', '焦虑/回避两维画像', '关系中的表现与需要', '相处与成长建议'],
      audience: '想理解自己亲密关系模式的人。',
      validity: '依恋理论是关系心理学的重要框架，焦虑/回避二维是其主流测量结构（ECR 系列）。本测评为教育用途实现，结果供自我探索参考，非心理诊断。'
    }
  },
  color_persona: {
    credibility: 'science',
    about: {
      instrument: '性格色彩（DISC 行为风格）',
      basis: '基于 DISC 行为风格理论，用红/黄/蓝/绿四色描绘你的处事与沟通风格。',
      gains: ['你的主导色与人格罗盘', '沟通与协作风格', '关键词画像'],
      audience: '想了解自己行为/沟通风格的人。',
      validity: 'DISC 是组织与沟通训练中常用的行为风格模型；结果供自我探索参考。'
    }
  },
  decision_style: {
    credibility: 'science',
    about: {
      instrument: '决策风格测评',
      basis: '从分析/直觉/果断/协商等取向刻画你在做决定时的偏好。',
      gains: ['你的决策风格', '各维度画像', '扬长补短建议'],
      audience: '想优化决策方式的人。',
      validity: '结果供自我认知与团队协作参考。'
    }
  },
  social_energy: {
    credibility: 'fun',
    about: {
      instrument: '社交能量测试（趣味）',
      basis: '用轻松的情境题看你的社交充电方式。',
      gains: ['你的社交能量类型', '关键词画像'],
      audience: '想轻松了解社交偏好的人。'
    }
  },
  soul_animal: {
    credibility: 'fun',
    about: {
      instrument: '灵魂动物（投射趣味测验）',
      basis: '用意象投射的方式映照你此刻的性格气质。',
      gains: ['你的灵魂动物人设', '性格关键词'],
      audience: '想轻松好玩认识自己的人。'
    }
  },
  love_view: {
    credibility: 'fun',
    about: {
      instrument: '恋爱观测试（趣味）',
      basis: '通过情境选择看你的恋爱倾向与偏好。',
      gains: ['你的恋爱观画像', '关系关键词'],
      audience: '想了解自己恋爱倾向的人。'
    }
  },
  psych_age: {
    credibility: 'fun',
    about: {
      instrument: '心理年龄测试（趣味）',
      basis: '用日常情境估算你此刻的心理年龄。',
      gains: ['你的心理年龄', '状态解读'],
      audience: '想看看自己"心里几岁"的人。'
    }
  },
  brain_age: {
    credibility: 'fun',
    about: {
      instrument: '大脑年龄测试（趣味）',
      basis: '通过反应与偏好题估算你的"大脑年龄"。',
      gains: ['你的大脑年龄', '状态解读'],
      audience: '想轻松测测思维活力的人。'
    }
  },
  milk_tea: {
    credibility: 'fun',
    about: {
      instrument: '奶茶人格（趣味）',
      basis: '用奶茶偏好投射你的性格标签。',
      gains: ['你的奶茶人格', '性格关键词'],
      audience: '想要好玩可分享结果的人。'
    }
  },
  love_brain: {
    credibility: 'fun',
    about: {
      instrument: '恋爱脑测试（趣味）',
      basis: '看你在感情里是理性还是"上头"。',
      gains: ['你的恋爱脑指数', '倾向解读'],
      audience: '想自嘲/自查恋爱状态的人。'
    }
  },
  work_slack: {
    credibility: 'fun',
    about: {
      instrument: '摸鱼指数（趣味）',
      basis: '用职场情境看你的工作/摸鱼风格。',
      gains: ['你的摸鱼指数', '职场风格关键词'],
      audience: '想轻松解压的打工人。'
    }
  },
  procrastination: {
    credibility: 'fun',
    about: {
      instrument: '拖延类型测试（趣味）',
      basis: '看清你的拖延属于哪一种，好对症下药。',
      gains: ['你的拖延类型', '启动小建议'],
      audience: '总在 deadline 前挣扎的人。'
    }
  },
  tarot_persona: {
    credibility: 'fun',
    about: {
      instrument: '塔罗人格牌（心理投射）',
      basis: '以塔罗意象做心理投射，照见你此刻的潜意识原型；非预言。',
      gains: ['你的大阿卡纳人格牌', '当下心境解读'],
      audience: '喜欢玄学氛围、想自我觉察的人。'
    }
  },
  inner_archetype: {
    credibility: 'fun',
    about: {
      instrument: '内在原型（荣格 12 原型 · 心理投射）',
      basis: '基于荣格 12 原型做投射测验，照见你主导的内在原型；非命运预测。',
      gains: ['你的主导与次要原型', '混合人设解读'],
      audience: '对深层自我与原型感兴趣的人。'
    }
  }
}

