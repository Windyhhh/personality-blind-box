# 心测 · 趣味心理测试平台

> 一个基于 uni-app + NestJS 的开源趣味心理测试平台，支持 50+ 款测试，科学量表与趣味问卷双轨并行，每次测试自动生成专属长图报告与分享海报。

中文文档 ｜ [部署说明](#部署)

---

## 功能特性

- **50+ 款测试**：覆盖人格、职业兴趣、关系、情绪、IP 人格、玄学原型等多品类
- **科学量表**：大五人格（BFI-44 / BFI-120）、依恋风格、PHQ-9、GAD-7、霍兰德职业兴趣等
- **趣味测试**：SBTI 自嘲版 MBTI、封神人格、山海经神兽、奶茶人格、emo 指数等 40+ 款
- **专业报告**：每次作答自动生成成就徽章、属性面板、本命 CP、网友锐评、趣味运势、心理学小课堂、分享金句
- **H5 分享海报**：Canvas 绘制、含成就徽章行与动态分享钩子
- **双人契合度**：通过邀请链接匹配，对比维度差异
- **双端支持**：H5 + 微信小程序（uni-app）
- **科学 / 临床量表保护**：题目好玩化改写仅针对趣味测试，科学与临床量表题目一律不改

## 技术栈

| 层 | 技术 |
|---|---|
| 前端 | uni-app · Vue 3 · TypeScript · UnoCSS |
| 后端 | NestJS · TypeORM · SQLite（可换 MySQL） |
| 构建 | Vite · HBuilderX / uni CLI |
| 测试 | Jest (backend) · vue-tsc + ESLint (frontend) |

## 目录结构

```
psych-test/
├── backend/           # NestJS 后端（API + 报告引擎 + 题库 seed）
│   ├── src/           # 业务代码
│   ├── seed/          # 题库 seed 数据与 registry
│   ├── ops/           # 运维脚本（备份、E2E 验证）
│   └── .env.example   # 环境变量示例
├── frontend/          # uni-app 前端（H5 + 微信小程序）
│   ├── src/           # 页面与组件
│   └── .env.example   # 前端环境变量示例
├── docs/
│   ├── research/      # 技术调研文档
│   └── *.md           # 开发过程文档
├── scripts/
│   └── deploy.sh      # 一键部署脚本（需配置 DEPLOY_HOST）
├── .env.example       # 配置说明（指引）
└── README.md
```

## 快速开始

### 前置要求

- Node.js 22+（见 `.nvmrc`）
- npm 9+

### 后端

```bash
cd backend

# 安装依赖
npm install

# 配置环境变量
cp .env.example .env
# 编辑 .env，至少填写 JWT_SECRET

# 导入题库
npx ts-node seed/import-seed.ts

# 开发模式
npm run start:dev

# 或生产构建
npm run build && npm run start:prod
```

### 前端

```bash
cd frontend

# 安装依赖
npm install

# H5 开发
npm run dev:h5

# 微信小程序开发（需已安装微信开发者工具）
npm run dev:mp-weixin

# 生产构建
npm run build:h5
```

## 环境变量

### 后端（`backend/.env`）

| 变量 | 说明 | 默认值 |
|---|---|---|
| `PORT` | 监听端口 | `3200` |
| `NODE_ENV` | 环境 | `development` |
| `JWT_SECRET` | **必填**，JWT 签名密钥 | — |
| `JWT_EXPIRES_IN` | Token 有效期 | `7d` |
| `WX_APPID` | 微信小程序 AppID | — |
| `WX_SECRET` | 微信小程序 Secret | — |
| `AI_BASE_URL` | AI 接口地址（OpenAI 兼容） | `https://api.deepseek.com/v1` |
| `AI_API_KEY` | AI API 密钥 | — |
| `AI_MODEL` | 使用的模型 | `deepseek-chat` |
| `ALLOWED_ORIGINS` | CORS 白名单（逗号分隔） | `http://localhost:5173,http://localhost:8090` |

### 前端（`frontend/.env`）

| 变量 | 说明 | 默认值 |
|---|---|---|
| `VITE_API_BASE` | API 基础路径 | `/api` |

## 常用脚本

```bash
# 后端
npm run build          # 编译 TypeScript
npm run test           # Jest 单元测试
npm run verify         # vue-tsc + ESLint

# 前端
npm run verify         # vue-tsc + ESLint

# 题库导入（后端目录下执行）
npx ts-node seed/import-seed.ts
```

## 部署

参考 `scripts/deploy.sh`，需要：

1. 一台可 SSH 访问的 Linux 服务器，已安装 Node.js 22+ 与 PM2
2. 配置 SSH 免密登录（或 ssh-agent）
3. 设置 `DEPLOY_HOST` 环境变量

```bash
# 配置部署目标（填你的服务器 user@host 或 ssh alias）
export DEPLOY_HOST=user@your-server.com
export SITE_URL=https://your-domain.com   # 可选，用于提示打印

# 首次部署（安装依赖）
./scripts/deploy.sh --deps

# 后续更新
./scripts/deploy.sh
```

## 免责声明

- 本平台内所有测试**仅供趣味自我探索与娱乐参考**，不构成任何心理健康诊断、医学建议或专业评估。
- 科学量表（PHQ-9、GAD-7 等）的测评结果需由专业人士结合临床判断，请勿自行据此下结论。
- 若您正处于心理困境，欢迎拨打全国心理援助热线 **12356**（24 小时）。

## 许可

[MIT](LICENSE) © psych-test contributors
