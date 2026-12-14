# Critic Review：本地复刻《土豆兄弟》

## 结论

**APPROVE**

计划足以让执行者在不猜测核心契约的情况下开始 M0，并按里程碑继续实施。未发现阻断性缺口。

## 审查证据

- 范围、平台、技术栈和非目标明确：`.omx/plans/prd-brotato-local-clone.md:5`、`:7`。
- 引擎选择给出 Godot、Unity、Web 三方案及与空仓库/2D 规模相关的取舍：`.omx/plans/prd-brotato-local-clone.md:15`。
- 流程、局内状态、战斗、内容、经济、存档职责边界明确：`.omx/plans/prd-brotato-local-clone.md:22`、`:23`、`:31`。
- 确定性承诺限定同引擎版本、平台/构建、seed 和逐 tick 输入，避免无法验证的跨平台 bitwise 承诺：`.omx/plans/prd-brotato-local-clone.md:69`。
- 胜负冲突已定义：Boss 死亡为胜利，玩家同 tick 死亡优先失败：`.omx/plans/prd-brotato-local-clone.md:29`。
- M0 先锁定公式、事件顺序、schema、测试运行器与性能环境，避免把关键决策拖到后期：`.omx/plans/prd-brotato-local-clone.md:36`。
- 每个里程碑有可观察验收，并映射到移动、战斗、RNG、波次、成长、商店、内容、重开/存档、表现与性能测试：`.omx/plans/test-spec-brotato-local-clone.md:5`。
- 风险含范围膨胀、状态污染、资源污染、性能和素材许可，均有具体缓解：`.omx/plans/prd-brotato-local-clone.md:75`。

## 代表性实施模拟

1. **M1 战斗竖切**：执行者可先实现固定 tick 移动、近战武器、追击敌人和死亡重开；契约与验收不依赖尚未存在的商店/道具，路径无阻断。
2. **M2 成长接入**：`GameFlow` 独占合法状态转换，`RunState` 独占局内可变数据；UI 不能直接改状态，跨级、重复触发与重开测试可编码，路径无阻断。
3. **M5 性能验收**：M0 记录基准硬件与渲染器，压力场景固定为 100 敌人+300 投射物并采集 p50/p95/p99；执行者无需猜测验收环境，路径无阻断。

## 质量评估

- Clarity：通过。模块边界、状态契约、公式锁定时点和验收条件均有明确落点。
- Verifiability：通过。自动测试、固定 seed 摘要、smoke、性能采样和导出启动均可执行。
- Completeness：通过。范围、非目标、假设、风险、回滚和分阶段顺序齐全；美术和最终内容规模被合理留到后续迭代。
- Big Picture：通过。先可玩竖切再扩内容，避免空仓库过早搭重架构。
- Principle/Option Consistency：通过。数据驱动、逻辑表现分离、确定性与竖切原则贯穿选择与步骤。
- Alternatives Depth：通过。三方案均有针对本项目的有界取舍，不是仪式性列表。
- Risk/Verification Rigor：通过。关键风险有可操作缓解，验证与阶段门槛对应。
- Deliberate Additions：不适用。请求未显式要求 `--deliberate`，且未触发强制高风险模式。

## 非阻断建议

- M0 的基准硬件结果应写入仓库文档，M5 直接引用同一基线。
- 美术方向与最终内容规模可在 M3 结束前确认，不影响当前执行。
