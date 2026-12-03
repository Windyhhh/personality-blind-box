# Step 2 完成：项目骨架（前端页面结构 + 后端 API 设计 + 目录结构）

> 状态：✅ 已完成
> 日期：2026-09-21
> 说明：本骨架采用「一切皆配置」设计，可扩展性已内建（见 03-可扩展性设计.md）

---

## 一、项目目录结构

```
psych-test/  （项目根，最终部署到你的服务器）
├── 00-开源项目调研报告.md          # 调研（Step1）
├── 01-技术架构与数据库设计.md       # 架构+数据库（Step1）
├── 01b-深度调研补充-行业标杆与合规.md # 标杆+合规（Step1）
├── 02-测试矩阵设计.md              # 测试矩阵 V1（Step1）
├── 02b-测试矩阵V2-新增好玩测试.md   # 测试矩阵 V2（Step1）
├── 03-可扩展性设计.md              # 可扩展性架构（Step1）
│
├── frontend/                      # 前端（uni-app + Vue3 + TS）
│   ├── package.json
│   ├── vite.config.ts             # 含 /api 代理到 localhost:3000
│   ├── tsconfig.json
│   └── src/
│       ├── main.ts                # 入口（Pinia）
│       ├── App.vue                # 全局样式 + 启动静默登录
│       ├── pages.json             # 页面注册 + tabBar
│       ├── pages/
│       │   ├── home/index.vue     # 首页（分类导航+测试列表）
│       │   ├── quiz/index.vue     # 答题页（进度+单题+提交）
│       │   ├── result/index.vue   # 结果页（块渲染+分享+免责声明）
│       │   ├── profile/index.vue  # 我的（统计+菜单）
│       │   └── login/index.vue    # 登录（微信/游客）
│       ├── api/
│       │   ├── index.ts           # API 封装（quiz/answer/report/relation/user/ai）
│       │   └── types.ts           # 类型定义
│       ├── store/user.ts          # Pinia 用户状态
│       └── utils/request.ts       # 统一请求封装（token/错误处理）
│
├── backend/                       # 后端（NestJS + MySQL + TypeORM）
│   ├── package.json
│   ├── .env.example               # 环境变量示例
│   ├── sql/
│   │   ├── init.sql               # 建库
│   │   └── seed-quiz.sql          # 种子数据（P0 三款测试）
│   └── src/
│       ├── main.ts                # 入口（全局前缀 /api、校验、CORS）
│       ├── app.module.ts          # 模块装配
│       └── modules/
│           ├── auth/              # 登录（JWT + 微信/游客）
│           │   ├── auth.module.ts
│           │   ├── auth.controller.ts
│           │   ├── auth.service.ts
│           │   ├── jwt.strategy.ts
│           │   └── jwt-auth.guard.ts
│           ├── user/user.entity.ts
│           ├── quiz/              # 量表（查询+题目下发）
│           │   ├── quiz.entity.ts
│           │   ├── dimension.entity.ts
│           │   ├── quiz.controller.ts
│           │   └── quiz.module.ts
│           ├── question/          # 题目/选项实体
│           │   ├── question.entity.ts
│           │   ├── option.entity.ts
│           │   └── question.module.ts
│           ├── answer/            # 答题（核心：计分引擎）
│           │   ├── answer-record.entity.ts
│           │   ├── answer.service.ts    # 提交+计分+高危+报告
│           │   ├── answer.controller.ts
│           │   ├── scoring.engine.ts    # ⭐ 可扩展计分引擎（策略注册制）
│           │   └── answer.module.ts
│           ├── report/            # 报告（块渲染引擎）
│           │   ├── report.entity.ts
│           │   ├── report.controller.ts
│           │   ├── report.renderer.ts   # ⭐ ReportBuilder 块生成
│           │   └── report.module.ts
│           ├── payment/           # 支付（P1 骨架）
│           │   ├── order.entity.ts
│           │   ├── payment.controller.ts
│           │   └── payment.module.ts
│           ├── ai/                # AI 适配层（DeepSeek + 危机识别）
│           │   ├── ai.service.ts       # ⭐ AiProvider + 危机硬编码
│           │   └── ai.module.ts
│           ├── relation/          # 双人匹配（P1 骨架）
│           │   ├── relation-match.entity.ts
│           │   ├── relation.controller.ts
│           │   └── relation.module.ts
│           └── admin/             # 后台（P2 骨架）
│               ├── admin.controller.ts
│               └── admin.module.ts
│
└── docs/                          # 运行指南（本文件下节）
```

---

## 二、前端页面结构（5 个页面）

| 页面 | 路由 | 功能 | 状态 |
|---|---|---|---|
| 首页 | /pages/home/index | 分类导航（推荐/人格/关系/职业/能力/趣味）+ 测试卡片列表 + 热度标签 + 双人/付费标签 | ✅ 完成 |
| 答题页 | /pages/quiz/index | 进度条 + 单题一屏 + 单选/多选/文本三种题型 + 上一题/下一题 + 提交 | ✅ 完成 |
| 结果页 | /pages/result/index | **块渲染引擎**（hero大标签/雷达图/柱状图/文本/配对）+ 分享按钮 + 邀请好友 + 免责声明 | ✅ 完成 |
| 我的 | /pages/profile/index | 用户信息卡 + 统计（测试次数/分享/解锁）+ 菜单（历史/隐私/关于） | ✅ 完成 |
| 登录 | /pages/login/index | 微信一键登录（小程序）+ 游客模式（H5）+ 用户协议入口 | ✅ 完成 |

**页面间流转**：
```
首页 → 答题页 → 结果页 → 分享/邀请
       ↑         ↑
登录页 ← 我的页 ←┘
```

---

## 三、后端 API 设计（RESTful，前缀 /api）

### 认证
| 方法 | 路径 | 说明 | 鉴权 |
|---|---|---|---|
| POST | /auth/login | 登录（小程序传 code，H5 游客） | 否 |
| GET | /auth/me | 当前用户 | 是 |

### 测试
| 方法 | 路径 | 说明 | 鉴权 |
|---|---|---|---|
| GET | /quiz/list | 测试列表（category/hot 筛选） | 否 |
| GET | /quiz/:id | 测试详情 | 否 |
| GET | /quiz/:id/questions | 题目（含选项，**不暴露计分**） | 否 |

### 答题（核心）
| 方法 | 路径 | 说明 | 鉴权 |
|---|---|---|---|
| POST | /answer/start | 创建答题会话 | 是 |
| POST | /answer/submit | 提交答案 → 计分 → 高危检测 → 生成免费报告 | 是 |
| GET | /answer/history | 我的历史 | 是 |
| GET | /answer/:id | 记录详情 | 是 |

### 报告
| 方法 | 路径 | 说明 | 鉴权 |
|---|---|---|---|
| GET | /report/:recordId | 获取报告（免费层；付费未解锁只返回免费） | 是 |

### 支付（P1）
| 方法 | 路径 | 说明 | 鉴权 |
|---|---|---|---|
| POST | /payment/create | 创建订单（P0 模拟） | 是 |
| GET | /payment/query/:orderNo | 查询支付结果 | 是 |

### 双人匹配（P1）
| 方法 | 路径 | 说明 | 鉴权 |
|---|---|---|---|
| POST | /relation/invite | 发起匹配（生成邀请 token） | 是 |
| POST | /relation/match | 通过 token 匹配（P0 模拟） | 是 |
| GET | /relation/:id | 查询匹配结果 | 是 |

### 后台（P2）
| 方法 | 路径 | 说明 | 鉴权 |
|---|---|---|---|
| GET | /admin/health | 健康检查 | - |

---

## 四、关键设计（体现可扩展性）

### 1. 计分引擎（scoring.engine.ts）—— 策略注册制
```typescript
// 一个测试 = 一个策略
sum_dimension  // 维度求和（大五/16型/九型/霍兰德）
percentile     // 百分位（大五标准化）
type_match     // 类型匹配（动物/色彩/心理年龄）
likert_total   // 李克特总分
ai_assisted    // AI 辅助（P1）
// 新增 = 实现 Strategy 接口注册，不改核心
```

### 2. 报告渲染引擎（report.renderer.ts）—— 模板块驱动
```typescript
// 结果页 = 有序的块
{ type: 'hero', label: '🦊 狐狸型', subtitle: '机智灵活' }
{ type: 'radar', dimensions: [...], values: {...} }
{ type: 'text', content: '先共情再分析…' }
// 新增样式 = 加 block 类型，前端通用渲染器渲染
```

### 3. AI 适配层（ai.service.ts）—— 可换模型 + 危机硬编码
```typescript
// 换模型只改 .env（AI_BASE_URL / AI_MODEL / AI_API_KEY）
// ⚠️ 危机识别不经过模型：检测到自杀/自残关键词 → 固定输出热线话术（12356）
```

### 4. 答案快照（answer-record.entity.ts）
```typescript
answers: JSON  // 存题目快照，改题/删题不影响历史记录（内容可扩展的根基）
```

---

## 五、运行指南（在你本机执行）

### 前置要求
- Node.js ≥ 18（建议 20）
- MySQL 8.0
- （可选）npm 可用的环境

### 1. 启动后端
```bash
cd backend
npm install
# 配置 .env（复制 .env.example 并填写 DB 密码）
cp .env.example .env
# 建库
mysql -u root -p < sql/init.sql
# 启动（开发模式，TypeORM 自动建表）
npm run start:dev
# API 地址：http://localhost:3000/api
```

### 2. 启动前端（H5 模式，浏览器测试）
```bash
cd frontend
npm install
npm run dev:h5
# 浏览器打开 http://localhost:5173
```

### 3. 转小程序（验证后）
```bash
cd frontend
npm run build:mp-weixin
# 用微信开发者工具导入 dist/build/mp-weixin
```

---

## 六、P0 里程碑清单（Step 3 待实现）

- [ ] **题库灌入**：把 P0 三款测试的完整题目（16型 12题 / 大五 50题 / 心理年龄 12题）写成种子数据
- [ ] **计分策略落地**：为 16型（sum_dimension 4 维）、心理年龄（type_match）实现映射
- [ ] **归一化**：大五 percentile 需要的常模配置
- [ ] **联调**：前端答题 → 提交 → 报告渲染全链路
- [ ] **分享**：结果页生成分享图（P0 先做分享链接）

---

## 七、待确认（进入 Step 3 前）

1. **题库用哪款先行？** 建议 P0 按「16型（12题精简版）」先跑通全流程（题量小、改动快、传播强），大五作为专业补充
2. **本机环境**：你本地有 Node.js / MySQL 吗？如果环境受限，我可以先把题库完整内容写出来，你拿到后一次导入
3. 确认后进入 **Step 3：实现 P0 核心流程**（可在本骨架基础上继续补全）