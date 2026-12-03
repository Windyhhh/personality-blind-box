# 高 Star 开源项目源码分析（Step 1 Rev.7 终版）

> 日期：2026-09-21（22:35）
> 方法：GitHub API 按 star 搜索 → 下载源码 → 逐文件分析
> 已完整分析：**heyform（8984★）**、**vibe-check（已分析）**
> 部分获取：unibest（旧仓库不维护，新仓库 feige996/unibest 2261★）、xiaojiu-survey（滴滴 3796★，下载截断）

---

## 一、GitHub 高 Star 项目全景（已确认的世界观）

| 项目 | Star | 是什么 | 对我们的价值 |
|---|---|---|---|
| **heyform** | 8984 | 开源问卷/表单构建器 | ⭐⭐⭐⭐⭐ 题型系统、Logic 跳转、变量计算、答案快照 |
| **xiaojiu-survey** 滴滴 | 3796 | 企业级问卷+分析平台 | ⭐⭐⭐⭐ 题型/配置驱动/多端（下载截断，部分参考） |
| **unibest**（feige996 新仓库） | 2261 | uni-app 最佳模板 | ⭐⭐⭐ 前端工程化（旧仓库不维护，已确认新仓库） |
| survey-creator | 1279 | JSON 表单构建器 | ⭐⭐⭐ JSON 驱动（与我们的配置驱动一致） |
| **vibe-check** | 60 | 同类心理测试产品 | ⭐⭐⭐⭐ AI 生成测评（已深度分析） |

---

## 二、heyform 源码核心发现（9 大参考点）

### 1. 题型系统（FieldKindEnum）—— 可扩展题型的教科书
```typescript
export enum FieldKindEnum {
  // Input
  SHORT_TEXT = 'short_text', LONG_TEXT = 'long_text', NUMBER = 'number',
  // Select
  YES_NO = 'yes_no', MULTIPLE_CHOICE = 'multiple_choice', PICTURE_CHOICE = 'picture_choice',
  // Rating
  OPINION_SCALE = 'opinion_scale', RATING = 'rating',
  ...
  PAYMENT = 'payment', SIGNATURE = 'signature', LEGAL_TERMS = 'legal_terms'
}
```
**启示**：题型用**字符串枚举**（不是数字）——`qtype: 'multiple_choice'` 比 `qtype: 1` 可读性、可扩展性都好。我们的 `qtype` 目前是数字，**建议改为字符串**（如 `single_choice` / `multi_choice` / `text` / `slider` / `image_choice` / `ai_dialogue`）。

### 2. 答案结构 = 快照 ✅（验证我们的设计）
```typescript
answers.push({
  id: rule.id,        // 题目ID
  title: rule.title,  // ⚠️ 题目内容快照（改题不影响历史）
  kind: rule.kind,    // 题型
  properties: rule.properties,  // 选项/配置快照
  value               // 用户答案
})
```
**启示**：heyform 也存 `title` 快照！我们的 `answers` JSON 快照设计被验证，而且可以更完善：**把题目标题、选项也存进快照**（目前只存 optionIds，建议完善）。

### 3. 逻辑跳转（Logic）—— 动态问卷核心 ⭐
```typescript
export interface Logic {
  fieldId: string        // 触发字段
  payloads: LogicPayload[]  // [{condition, action}]
}
// action: NAVIGATE（跳转）/ CALCULATE（计算）
//   - NAVIGATE: 根据条件跳到指定题目
//   - CALCULATE: 变量加减乘除（动态计分！）
```
**启示（重大）**：这是我们「可扩展」的**最强武器**——支持：
- **条件跳转**：根据答案决定下一题（如「选 A 跳第 8 题」）→ 分支测试、自适应测试
- **变量计算**：动态计算总分（`score = score + 3`）
- **实现建议**：在 `quiz` 表加 `logics` JSON 字段（或独立 `quiz_logic` 表），P2 实现。P0 先不做（线性答题），但架构要预留。

### 4. 变量系统（Variable）—— 动态计分的基石
```typescript
// FormModel.variables?: Variable[]  // 声明变量（如总分、维度分）
// calculateAction(): 根据变量 kind 计算（string/number）
```
**启示**：我们可以在 `quiz` 配置里声明 `variables`（如 `{ id: 'total', kind: 'number' }`），配合 `score` 字段实现灵活计分。

### 5. 题目属性（Property）—— 每类题型的配置
```typescript
interface Property {
  score?: number           // ⚠️ 题目得分（每题的分数）
  allowMultiple?: boolean  // 多选
  choices?: Choice[]       // 选项（含 value）
  randomize?: boolean      // 选项随机（防作弊！）
  leftLabel/centerLabel/rightLabel: string  // 量表左右中标签
  shape?: string           // 评分形状（星星/爱心）
}
```
**启示**：
- **options 支持 `value` + `score`**（`Choice` 结构）→ 我们的 `option.scores` 可以强化为 `{ value, scores }`
- **randomize**：选项随机，防用户记住答案（测评质量提升）
- **leftLabel/rightLabel**：量表题的标签（我们的 `optionMode` 可以加 `likert5` 的左右标签配置）

### 6. 表单设置（FormSettings）—— 多级配置
```typescript
interface FormSettings {
  orientation?: ...  // 左右布局/上下
  submitText?: string  // 提交按钮文案
  quiz?: { passingScore?: number }  // ⚠️ 测验通过分数
  ...
}
```
**启示**：`quiz` 表建议加一个 `settings` JSON（提交文案、通过分、提示语），避免频繁改表。

### 7. 表单模型（FormModel）—— 我们的 quiz 表扩展方向
```typescript
interface FormModel {
  fields: FormField[]       // 题目
  logics: Logic[]           // 逻辑（跳转/计算）
  variables: Variable[]     // 变量（动态计分）
  themeSettings: ThemeSettings  // 主题（字体/颜色/背景）
  integrations: {...}      // 集成（GA/像素）
  ...
}
```
**启示**：我们已经把 `aiConfig`/`compatConfig` 放进 `quiz` 表了——可以统一为 `config`（含 theme/logics/variables），更清晰。

### 8. 多包架构（Monorepo）
```
packages/
├── webapp           # 构建器前端（React）
├── form-renderer    # ⚠️ 答题渲染器（独立包！）
├── embed            # 嵌入
├── server           # NestJS 后端
├── answer-utils     # 答案处理工具（校验/解析/转换）
└── shared-types-enums  # 共享类型（前后端共用）
```
**启示**：**form-renderer 独立成包**——答题渲染器与构建器分离（前端渲染、后端构建）。我们 P2 做后台时也这样拆分：`renderer`（答题引擎）+ `admin`（管理后台）。

### 9. 服务端校验（validate.ts / fields-to-validate-rules.ts）
**启示**：答案校验规则从 field 定义生成（required/min/max），我们也可以做**答案校验器**（如必答、范围）。

---

## 三、vibe-check（已分析，回顾关键点）

- **AI 生成测评**：`prompt` 要求 `DO NOT include any text before or after the JSON. Return ONLY the JSON.`（已抄）
- **Vibe 模式**：选项带 `vibeCategory` + `vibeValue`（无对错）
- **数据模型**：与我们一致（quizzes/questions/options/submissions）

---

## 四、综合应用：架构优化（Step 3 实施）

### 🔧 改动 1：题型改为字符串枚举（更可扩展）
```typescript
// 旧：qtype: 1（单选）
// 新：qtype: 'single_choice' | 'multi_choice' | 'text' | 'slider' | 'image_choice' | 'ai_dialogue'
```
- 前端注册表按字符串分派（`<component :is="componentMap[qtype]">`）

### 🔧 改动 2：答案快照强化（存题目+选项）
```json
// answer_record.answers 更完善：
{
  "q_1": {
    "question": "我很容易感到紧张",
    "options": [{"id": 101, "content": "非常不同意"}],
    "optionIds": [101],
    "score": {"neuroticism": 5}
  }
}
```
- 改题/删题完全不影响历史（heyform 验证）

### 🔧 改动 3：quiz 表加 config JSON（统一配置）
```json
{
  "theme": {"color": "#6C5CE7"},
  "logics": [],           // P2 条件跳转
  "variables": [],        // P2 动态计算
  "submitText": "查看结果",
  "optionsRandomize": true
}
```

### 🔧 改动 4：选项加 value 字段（value + score 分离）
```json
{"id": 1, "content": "非常同意", "value": "5", "scores": {"O": 5}}
```

### 🔧 改动 5：预留 Logic 引擎（P2）
```
quiz.logics = [
  { "fieldId": "q_3", "payloads": [
      {"condition": {"op": "eq", "value": "A"}, "action": {"kind": "navigate", "fieldId": "q_8"}}
  ]}
]
```

---

## 五、结论：架构已经站在巨人肩膀上

| 我们的设计 | 参考来源 | 状态 |
|---|---|---|
| 配置驱动（一个测试=一份配置） | heyform/xiaoju（JSON 驱动） | ✅ 已实现 |
| 答案快照 | heyform（answers 带 title） | ✅ 已设计，🔧 强化 |
| 服务端计分 | vibe-check/heyform | ✅ 已实现 |
| 双模式（选项/AI） | vibe-check（scored/vibe） | ✅ 已设计 |
| 题型注册制 | heyform（FieldKindEnum） | 🔧 改为字符串 |
| 逻辑跳转 | heyform（Logic） | 🔧 预留（P2） |
| 变量计算 | heyform（CALCULATE） | 🔧 预留（P2） |

> **下一轮行动**：把上述 5 个改动落到 Step 3 的代码里（题型枚举、答案快照、config 字段、value 字段、Logic 预留）