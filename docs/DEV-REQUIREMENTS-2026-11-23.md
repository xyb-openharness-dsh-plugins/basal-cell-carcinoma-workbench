# 开发需求与默认值 · 小基宝 BasePal（基底细胞皮肤癌工作台）

> 无人值守开发窗口（2026-11-23）：不提问、不停等；以下默认值汇总进报告待追认。

## 一、范围

- 服务主体：已确诊基底细胞皮肤癌（BCC · NCCN #45）的患者本人与照护者/家属代记。
- 病程覆盖：解剖部位高低危分区（H/M/L区）与病理分型—Mohs 显微外科手术（MMS 100%显微切缘留痕与创面整复）—Hedgehog 通路抑制剂（维莫德吉靶向治疗及肌痉挛/CPK/肝毒性/体重监测）—防晒行为与第二原发 BCC 长期随访；不含自动诊断或未证实推断。
- 一期场景：S1–S8 基础与专属场景。

## 二、四条不可让步（本仓落点）

1. **配置目录真入口**：顶栏「配置目录」优先调用 `bridge.uiWorkspace.pickDirectory()`，拿不到才降级 `showDirectoryPicker`；主目录本身 / 桌面 / 下载根目录 / tmp 在客户端与服务端双重硬拒；落点 `cordis.patch.yml` 的 `config.root: !!js dshHomePath('bcc')` + `dsh/index.js` 真读 `config.root`，选完回显并持久化至 `app_setting`。
2. **临床试验四段齐全**：按 35 号实现建档（仅已确认字段）→ 检索（关键词/病理/状态/阶段/地区，按条件排、不掺分）→ 匹配（`pct = 符合 ÷ 已对照`、待确认按 0 计、四档分层、可对照 <2 不给百分数、证据链三态）→ 呈现/收藏（`saved_trial`，拒收零副作用）；卡头写清候选池口径与快照日期（523 条快照），`trialMatch` 返回全表计数 `total` 与 `honestyNote`。
3. **demo 之外可新建患者并写进 sqlite**：顶栏/侧栏档案级「新建档案」→ `POST /api/bcc/subjects`（及 `/subjects` 别名兼容）→ `INSERT INTO subjects(..., is_demo=0)`；新建后立即切换、整页联动；多档案可列可切，会话与草稿按档案隔离；各类记录与私密切换均走 API 落库，刷新仍在。
4. **模块完整性（MinerU 六部件零占位）**：接通路由、services（`dsh/index.js` 与独立形态同源）、UI（设置 MinerU tab 真表单 + 报告归档「导入解析」子页四步指南与候选核对表）、测试（`test/mineru.test.mjs` 四组 E2E）；全站零「表单为占位 / 未接入 MinerU」桩文案。

## 三、验收门禁

- 六件门禁（随 `npm run check`）：`check-data-dir` / `check-trial-chain` / `check-patient-create` / `check-trial-snapshot` / `check-trial-matching` / `check-placeholder-free`；每件 `--self-test` 必须能红。
- 面板契约：`node scripts/check-agent-pane-contract.mjs .`（含 `--self-test`）。
- 探针：`probe-basal-cell-carcinoma-m2.mjs` · `probe-disease-primer.mjs` · `probe-page-view.mjs`，且 `--self-test` 能红。
- 家族一致性：`npm run audit`（`check-conformance.mjs`）0 失败。

## 四、隐私三出口

私密行（`is_private=1` 或 `private: true`）在读模型与前端过滤函数层统一排除：看板摘要预览 / 导出 / AI 上下文三出口共用同一过滤函数；页面内显式标注「N 条中私密 M 条未计入」；更正保留历史版本标记。

## 五、可回退默认值

| # | 默认值项 | 取值 | 说明 |
| --- | --- | --- | --- |
| D-1 | 品牌名 | 小基宝 BasePal（基底细胞皮肤癌工作台） | 十处版本/品牌位同步 |
| D-2 | 病种选择 | 基底细胞皮肤癌（BCC · NCCN #45） | 见 `docs/DEV-PLAN.md` |
| D-3 | 服务主体 | 已确诊 BCC 的成人患者本人 + 照护者代记 | 见需求分析 |
| D-4 | 视觉风格 | 临床鼠尾草与陶土暖纸 + 3D 翻转卡规范 | 原型与开发版均已对齐 |
| D-5 | MinerU 接入 | 六部件全链接通：密钥落 `~/.bcc-workbench/mineru-token`（0600） | 本机抽取必过 E2E，掩码回显 `0600****` |
| D-6 | 冻结基准日 | `2026-11-23` | 宿主态由 `/api/bootstrap` 注入 |
| D-7 | 医学阈值与适应证 | 切缘距离（毫米）、CPK、ALT 参考范围一律照录原件 | 只做信息整理，不作诊断与推荐 |
| D-8 | 对外发布冻结 | Release Notes 与 BACKLOG 存 `docs/release-draft/` | 不执行公开发布 |
