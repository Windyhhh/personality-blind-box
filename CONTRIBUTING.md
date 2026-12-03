# 贡献指南

感谢你对 心测 的关注！欢迎通过以下方式参与贡献。

## 提交 Issue

- **Bug 报告**：请描述复现步骤、期望行为与实际行为，附上环境信息（Node 版本、浏览器）。
- **功能建议**：请说明使用场景与预期效果。
- **新题库**：如想贡献新测试，请提供题目设计、计分逻辑与结果解读。

## 提交 PR

1. Fork 本仓库，基于 `main` 创建功能分支：
   ```bash
   git checkout -b feat/my-feature
   ```
2. 编写代码，确保通过现有测试：
   ```bash
   cd backend && npm run verify && npm run test
   cd frontend && npm run verify
   ```
3. 提交前请确认：
   - `.env` 等密钥文件**未被纳入提交**
   - 科学量表题目**未被修改**（趣味测试除外）
   - 新 seed 文件已在 `backend/seed/registry.ts` 注册
4. 发起 Pull Request，描述变更内容与测试方式。

## 代码规范

- TypeScript 严格模式，遵循项目 ESLint 规则（`npm run lint`）
- 缩进 2 空格，换行 LF（见 `.editorconfig`）
- 后端新功能需有对应单元测试

## 免责声明补充

贡献的测试内容须符合以下要求：
- 趣味测试需明确标注「纯属趣味，仅供娱乐参考」
- 情绪 / 心理向测试需保持善意、不污名化、不渲染焦虑
- 临床量表类内容须有专业文献依据，不可凭空编造评分标准
