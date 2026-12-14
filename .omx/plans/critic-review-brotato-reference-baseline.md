# Critic Review：第一阶段忠实基准复刻

## 结论

**APPROVE**

计划可执行。执行者能从 B0a 的最小证据基线开始，不必等待所有未知数值，也不会把猜测伪装成精确复刻。

## 审查证据

- 第一阶段范围、明确原作版本前置条件和危险 0/20 波闭环清楚：`.omx/plans/prd-brotato-reference-baseline.md:5`。
- 已区分实测优先、本地文件辅助和直接导入三种方案，并说明不采用直接导入的理由：`.omx/plans/prd-brotato-reference-baseline.md:17`。
- 六类证据表包含所需字段、状态与增量完成条件，未知项不会偷偷变成默认值：`.omx/plans/prd-brotato-reference-baseline.md:22`、`:24`。
- 战斗逻辑、表现、流程和局内状态责任分离，固定 tick 可测试：`.omx/plans/architect-review-brotato-reference-baseline.md:7`、`:8`、`:9`。
- B0a→B1→B0b/B2→B3→B4 的切片解决“无限取证”和“全面猜测”两个极端：`.omx/plans/architect-review-brotato-reference-baseline.md:29`、`:31`。
- 三级保真度验收明确区分精确整数、tick 时间轴和录像采样容差：`.omx/plans/prd-brotato-reference-baseline.md:68`、`.omx/plans/architect-review-brotato-reference-baseline.md:19`。
- 研究资产隔离、版本污染、采样误差、状态竞争和回滚均有具体策略：`.omx/plans/prd-brotato-reference-baseline.md:39`、`:45`、`:72`。

## 代表性实施模拟

1. **B0a 取证**：执行者先记录原作版本、角色/武器、移动、索敌、伤害和首波规则；未测项标 `unknown` 并附方法，随后可进入 B1，无阻断。
2. **B1 战斗骨架**：固定 tick 模型、灰盒表现、同构建/seed/输入 replay 均可实现；不依赖原作运行时或提取资产，无阻断。
3. **B2/B4 闭环验收**：20 波时间轴、升级/商店、Boss、每波摘要和差异清单均有明确输出；未知原型行为记录差异而非伪造一致，无阻断。

## 质量评估

- Clarity：通过。阶段边界、证据状态、未知项处理和冻结规则明确。
- Verifiability：通过。每个测试绑定证据 ID，并输出版本、seed、命令、退出码与摘要。
- Completeness：通过。范围、非目标、依赖、风险、数据隔离和回滚齐全。
- Big Picture：通过。先建立可追溯基准再实现，符合“先复刻后优化”的目标。
- Principle/Option Consistency：通过。证据优先原则贯穿数据、实现、测试和版本管理。
- Alternatives Depth：通过。三种复刻路线均有有界取舍。
- Risk/Verification Rigor：通过。主要风险均有测试或流程层面的缓解。
- Deliberate Additions：不适用；未触发 deliberate 模式。

## 非阻断改进

- 测试规格移动行同时出现“精确速度一致”和“录像差异容差”。执行时应按计划的三级保真度规则解释：逻辑 tick 可测项精确断言，录像采样项使用预先记录容差，避免验收时临时放宽。
