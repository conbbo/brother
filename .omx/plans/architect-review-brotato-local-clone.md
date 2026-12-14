# Architect Review：本地复刻《土豆兄弟》

结论：**APPROVE（附执行前必须落地的契约澄清）**。

计划的引擎选择、竖切优先顺序、数据驱动内容和测试门槛合理。无需更换引擎或引入 ECS/联网架构。以下澄清属于 M0 设计契约任务，不要求推翻当前里程碑。

## 1. 目标设计与模块边界

- `GameFlow` 是唯一流程写入者，显式状态为 `MENU / PREPARING / COMBAT / LEVEL_UP / SHOP / PAUSED / RESULTS`。保存 `return_state` 处理暂停；每次转换校验来源并只提交一次副作用。
- `RunState` 持有局内可变数据：HP、经验、等级、货币、库存、波次、难度与 RNG 状态。节点不是事实来源，重开时销毁整棵局场景并新建 `RunState`。
- `CombatSimulation` 拥有固定 tick 内的移动、索敌、武器冷却、命中、伤害、死亡、掉落。场景节点读取结果并呈现，不在动画回调里决定玩法结算。
- `ContentCatalog` 负责 Resource 注册、唯一 ID 和引用校验；Resource 为只读配置。`StatCalculator` 统一修饰器计算；`ShopService` 独立处理经济事务。
- `SaveService` 只管理局外设置/解锁和明确支持的断点版本。首版建议仅做设置与解锁，局中存档延后，避免扩大状态序列化范围。
- `EventBus` 只用于 UI、音效等通知，不能成为关键战斗命令的隐式通道。核心战斗调用保持显式、可同步测试。

## 2. 数据流与状态契约

输入采样 → 固定 tick 模拟 → 领域事件/实体快照 → 场景与 HUD 渲染。掉落、升级、商店和伤害产生的玩法随机使用注入的可序列化 RNG；视觉粒子/音效使用独立随机源。

必须定义实体 ID 分配、同 tick 事件排序、命中去重键、伤害取整、波次计时和边界碰撞的确定顺序。`physics/common/physics_ticks_per_second=60` 只是 Godot 节点物理频率，不能单独证明自定义模拟、浮点运算及跨版本结果确定。首版将确定性承诺限定为**同一 Godot 版本、同一平台/构建、相同 seed 与逐 tick 输入**；跨平台只做兼容性验证，不宣称 bitwise replay。

升级触发采用波末结算队列，不允许 UI 在任意战斗回调中直接切状态。M0 明确第 20 波是“Boss 死亡且时间轴终止”还是“存活到计时结束”的胜利规则，避免战斗和波次服务分别结算。

## 3. 实施切片

1. M0 先交付流程图、伤害/属性公式、事件顺序、资源 schema、replay 摘要和存档范围；以契约测试锁定。
2. M1 用纯 GDScript 战斗模型加薄场景适配实现单武器/单敌人，验证固定 tick 与重开。
3. M2 将波次、升级和商店作为 `GameFlow` 的合法状态接入，不让 UI 自由修改 `RunState`。
4. M3 在稳定命令/事件边界上扩充武器和道具，禁止每个道具侵入核心循环加特殊分支。
5. M4/M5 才增加复杂 AI、表现、压力优化与导出，不提前引入对象池或 ECS。

## 4. 风险、假设与回滚

- **确定性被过度承诺**：限制承诺范围并记录引擎版本；回放摘要不依赖节点遍历顺序或 wall-clock。
- **状态竞争**：单一 `GameFlow` 写入者，转换事务化；为死亡+波末、暂停+升级、连点购买加入测试。
- **共享 Resource 污染**：加载后视为不可变，实例状态存于 `RunState`/实体；以两个实例不同临时属性测试隔离。
- **测试基础设施选择滞后**：M0 选择可 headless 执行且有非零失败退出码的 Godot 测试方案，记录命令，不能到 M5 才补。
- **性能门槛无设备基线**：M0 记录基准硬件、OS、引擎与渲染器；门槛在该环境验收，其他设备仅报告数据。

回滚以里程碑为边界：内容数据可单独禁用/回退；战斗契约变更须保留旧 replay fixture 或明确升级版本；存档写入带 schema，解析失败不覆盖原文件。默认假设桌面键鼠、单人离线、原创/授权素材均保持不变。

## 审查证据

- 范围与引擎：`.omx/plans/prd-brotato-local-clone.md:5`
- 模块与 Resource：`.omx/plans/prd-brotato-local-clone.md:20`
- 状态流：`.omx/plans/prd-brotato-local-clone.md:31`
- 确定性：`.omx/plans/prd-brotato-local-clone.md:69`
- 性能：`.omx/plans/test-spec-brotato-local-clone.md:16`
