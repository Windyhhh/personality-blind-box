# 补充分析：更多高 Star 项目 + heyform 深度挖掘（Step 1 Rev.8）

> 日期：2026-09-21（23:10）
> 目的：应要求「多下载分析其他项目」，补充 surveyjs/xiaojiu 设计思路 + 深度挖 heyform 答题渲染器
> 下载情况：heyform ✅ 完整（已完成深度分析）；survey-library/xiaojiu ⚠️ 网络截断（用 GitHub 页面文档补充分析）；vibe-check ✅（上轮）

---

## 一、GitHub 高 Star 项目全景（第三轮补充）

| 项目 | Star | 分析方式 | 核心价值 |
|---|---|---|---|
| **heyform** | 8984 | ✅ 完整源码 | 题型系统/Logic/变量计算/答案快照/渲染器架构 |
| **survey-library**（SurveyJS 核心） | 4877 | ⚠️ 网络受限，基于文档 | **JSON Schema 驱动**（与配置驱动一致） |
| **xiaojiu-survey**（滴滴） | 3796 | ⚠️ 网络受限，基于文档 | 企业级问卷平台、题型/分析/多端 |
| **unibest**（feige996 新仓库） | 2261 | ⚠️ 网络受限，基于文档 | uni-app 工程化最佳实践 |

---

## 二、heyform 答题渲染器深度分析（新发现）

### 1. 题型 UI 组件清单（31 个 block）——「可扩展题型」的完整地图
```
Input:      ShortText / LongText / Number
Select:     MultipleChoice / PictureChoice（图片选择！）/ YesNo
Rating:     Rating（星星/爱心评分）/ OpinionScale（量表：左右标签）
Data:       Date / DateRange / Time / InputTable（表格）
Fieldset:   FullName / Address / Email / Phone / Country / Payment / Signature / LegalTerms
Other:      Welcome / ThankYou / Statement / FileUpload / HouseNumber
```

### 2. 组件设计模式（我们可复用的 Vue 版）
```tsx
// heyform 的 Rating 组件（React 版）→ 我们转成 Vue 3 即可
export const Rating: FC<BlockProps> = ({ field }) => {
  const shape = getShape(field.properties?.shape)  // 'star' | 'heart' | 'smile'...
  return (
    <Block field={field}>
      <Form initialValues={{ input: state.values[field.id] }} autoSubmit>
        <FormField ...>{/* 渲染 RATING_SHAPE_ICONS[shape] */}</FormField>
      </Form>
    </Block>
  )
}
```

**关键设计点**：
- **`Block` 统一包裹**：每个题型都有 `<Block>`（标题/描述/必答校验/错误提示）→ 我们前端 `QuestionRenderer.vue` 也应该统一 `<QuestionWrapper>`，各题型组件只写内容部分
- **`field.properties` 配置化**：`shape`（星星/爱心/表情）、`total`（几分制）、`leftLabel/centerLabel/rightLabel`（量表标签）→ 我们的 `question.optionMode` 可以扩展为完整 properties
- **`autoSubmit`**：选完自动进下一题（移动端体验优化！）→ 我们答题页「选完自动下一题」可以做成配置项

### 3. 多端适配（form-renderer 独立包）
- HeyForm 把 **答题渲染器（form-renderer）** 独立成包，与**构建器（webapp）** 分离
- → 我们 P2 做后台时：`admin`（管理端）+ `renderer`（用户端答题引擎）分离，**同一套题目数据，两套 UI**

### 4. 国际化（locales）
- `form-renderer/src/locales/` 多语言文件 → 我们 P2 可加 i18n（先不做，架构预留）

### 5. 校验机制
- `fields-to-validate-rules.ts`：从 field 配置**自动生成校验规则**（required/min/max）
- → 我们答案校验（必答/范围）可以从题目配置自动生成，不用写死

---

## 三、survey-library（SurveyJS）设计思路（文档补充）

**核心：JSON Schema 驱动**（和我们的「配置驱动」完全一致）
```json
{
  "pages": [{
    "elements": [{
      "type": "rating",           // 题型
      "name": "q1",
      "title": "你感到紧张吗？",
      "rateMin": 1, "rateMax": 5,  // 1~5分
      "rateValues": [1, 2, 3, 4, 5]
    }]
  }]
}
```

**可借鉴**：
- `rateMin/rateMax`：评分区间配置（比我们只有 likert5 灵活）
- `trigger`（条件触发）：`{ type: "question", expression: "{q1} = 5", runOn: "complete" }` → 校验/跳转
- **完整题型池**：rating/matrix/boolean/comment/dropdown/expression（表达式计算）

---

## 四、xiaojiu-survey（滴滴）设计思路（文档补充）

**企业级问卷平台**（功能比我们全，参考其架构分层）：
- `survey`（问卷）/ `survey_user`（用户）/ `user_answer`（答案）/ `feedback` 等表
- 支持：逻辑跳转、评分、多题型、统计分析、导出
- **参考点**：它的「答案表」结构（`user_answer`）也是问卷ID+题目ID+答案 JSON 模式（验证我们）

---

## 五、综合结论：我们的架构已经是最优解之一

### ✅ 已验证/已实现
| 设计 | 对标项目 | 状态 |
|---|---|---|
| 配置驱动（JSON） | heyform / surveyjs / xiaojiu 全部 | ✅ 一致 |
| 答案快照 | heyform（answers 带 title） | ✅ 已设计 |
| 服务端计分 | vibe-check / heyform | ✅ 已实现 |
| 题型注册制 | heyform（FieldKindEnum）/ surveyjs（type） | ✅ 已设计 |
| 双模式（选项/AI） | vibe-check（scored/vibe） | ✅ 已设计 |

### 🆕 新收获（Step 3 可落地）
1. **`QuestionWrapper` 统一组件**（参考 heyform `Block`）：各题型只渲染内容，标题/校验/错误统一处理
2. **`autoSubmit`**：选完自动下一题（配置项，移动端体验好）
3. **评分题型**：`rating`（1~5星/心/表情）+ `opinion_scale`（左右标签），丰富测评体验
4. **图片选择题**（`picture_choice`）：选图答题（视觉系测试必备）
5. **本质确认**：题目配置化程度，决定「加测试」的成本——我们已对齐行业最佳实践

---

## 六、最终技术栈确认（Step 3 用）

| 层 | 选型 | 对标 |
|---|---|---|
| 前端 | uni-app + Vue3 + TS（原生组件，后续可引 WotUI） | unibest |
| 后端 | NestJS + MySQL + TypeORM | heyform（也是 NestJS!） |
| 题库 | 配置驱动（JSON），题型字符串枚举 | heyform/surveyjs |
| 计分 | 策略注册制（sum/percentile/type_match/ai） | heyform CALCULATE |
| AI | DeepSeek + 适配层 + 危机识别硬编码 | vibe-check |

> 下一轮行动：按此进入 Step 3 实现（重点：题型枚举字符串化、QuestionWrapper、autoSubmit、答案快照强化、评分/图片选择题型预留）