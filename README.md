# 小基宝 BasePal · 基底细胞皮肤癌工作台

基底细胞皮肤癌（BCC · NCCN #45）患者与照护者的本机病程资料工作台：解剖部位高低危分区、Mohs 显微切缘留痕、Hedgehog 通路靶向与免疫治疗毒性监测、防晒行为与第二原发 BCC 长期随访。

## 疾病概要

> 四段固定顺序：定义 → 医学资料规范和指南情况 → 目前治疗全景概要 → 发展趋势。整体属解释层（第 ② 层）：只整理公开指南与登记库信息，不判断你的病情。看板右上角的「?」打开同一份内容的整页版。

### 1 定义

基底细胞癌（Basal Cell Carcinoma，BCC）是起源于皮肤表皮基底层细胞或毛囊外毛根鞘细胞的最常见皮肤恶性肿瘤，占全部皮肤恶性肿瘤的 75%–80% 左右。好发于头面部日光暴露区域，根据 NCCN 规范划分为高危 H 区（鼻、眼周、耳周、唇周等）、中危 M 区与低危 L 区。生物学行为以局部浸润破坏生长为主，远处转移率极低（通常 <0.1%），但切除不彻底易发生多次复发并造成局部深部解剖毁损。组织学常见结节型、浅表型、浸润型、硬化型等亚型。

**来源**：WHO · WHO Classification of Skin Tumours（第 4 版，2018）· 未取得原件，据二次来源；NCCN · NCCN Guidelines: Basal Cell Skin Cancer · V1.2025 · 官方入口页需注册。

### 2 医学资料规范和指南情况

| 机构 | 规范名称 | 版本 / 年份 | 原件与入口 | 本台用途 |
|---|---|---|---|---|
| NCCN | Basal Cell Skin Cancer 临床指南 | V1.2025 | 官方入口（需自行注册） | 高低危解剖分区（H/M/L）、Mohs 适应证、系统治疗分层 |
| NCCN | Guidelines for Patients: Basal Cell Skin Cancer | 2026 年版（V1.2026） | 已取得（患者版 PDF 原件） | 患者沟通语言、随访周期建议与自我检查原则 |
| AJCC | Cancer Staging Manual 第 8 版 | 2017 | 未取得原件，据商业出版目录 | 眼睑及皮肤解剖分期口径 |
| CSCO | CSCO 皮肤癌诊疗指南 | 2024 版 | 官方入口（需注册/购买） | 国内流行病学与多学科随访指导原则 |
| ClinicalTrials.gov | 临床试验登记检索快照 | 2026-11-23 | 已取得（API v2 实采快照 dataset） | 在研管线规模与干预性试验留痕 |

- 未取得原件的，只写存在与大致内容，不引用具体条文。
- 中国适应证唯一依据为 NMPA 批准的药品说明书及国家卫健委规范。

### 3 目前治疗全景概要

按病期与线序分组列出文献与指南记载的手段类别：

- **低危局限期（L 区 / M 区无高危因素）**：扩大切除术（常规 4–6 mm 切缘）、刮除加电干燥（C&E）、外用咪喹莫特/5-FU（浅表型）、冷冻治疗、光动力治疗（PDT）、放射治疗。
- **高危局限期（H 区 / 侵袭亚型 / 复发灶）**：Mohs 显微描记手术（MMS，术中 100% 冰冻病理评估切缘）、扩大切除术联合快速冰冻、术后皮瓣/植皮整形修复、辅助放疗。
- **局部晚期（不可切除 / 侵蚀骨与软骨）**：Hedgehog 信号通路口服抑制剂（维莫德吉 Vismodegib、索尼德吉 Sonidegib）、根治性或姑息性放疗、PD-1 免疫检查点抑制剂（西米普利单抗 Cemiplimab）。
- **转移性 BCC（罕见）**：Hedgehog 通路抑制剂、PD-1 抑制剂、临床试验系统方案。
- **长程随访与防晒**：全身定期皮肤镜检查（警惕第二原发 BCC，风险 30%–50%）、每日广谱防晒霜与物理遮蔽防护。

> 以上是文献与指南里列出的手段，按病期与线序排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。

### 4 发展趋势

只写已发生的事实：

1. **临床在研试验规模实测**：截至 2026-11-23，ClinicalTrials.gov 检索收录基底细胞癌相关试验共 523 项，涵盖新辅助靶向降期、免疫联合及新型外用光敏剂探索。
2. **靶向药物上市进展**：Vismodegib（2012 年 FDA）与 Sonidegib（2015 年 FDA）相继获批用于局部晚期及转移性 BCC；我国说明书与批件状态须以 NMPA 为准。
3. **免疫治疗进入晚期管理**：西米普利单抗（Cemiplimab）在境外说明书中获批用于 Hedgehog 抑制剂进展或不耐受的晚期 BCC。
4. **脉冲给药探索**：多项在研临床试验探索 SMO 抑制剂间歇脉冲用药，旨在降低肌痉挛与脱发蓄积毒性并提高长程服药依从性。

---

这是接入骨架，尚未实现真实业务。初始化后先将 [项目设计提示词](docs/DESIGN-PROMPT.md) 交给当前Agent；它应展示实际路径并以已有用户/场景/流程素材对齐设计者、研究与取舍原则。癌种项目另有 [完整专用提示词](prompts/NEW-CANCER-WORKBENCH.md)。需求见 [BRIEF](docs/BRIEF.md)，规格见 [SPEC](docs/SPEC.md)，任务见 [TASKS](docs/TASKS.md)；先读 [AGENTS](AGENTS.md)。CLI输出交接与首问，实际对话由Agent接续。

## 开发顺序

先共创SPEC和候选数据关系，再交付HTML交互工作台；由用户确认对应版本/模块后，复核SCHEMA/API并实现生产功能。确认记录见docs/PROTOTYPE-REVIEW.md；模型不依赖前端Tab/流程。模板骨架不是业务已确认。

## 当前能力

- 一个 DSH 工作台注册、认证的健康接口、版本展示与标准/大字切换。
- 已明确选择布局：business-first。business-first 使用 customFrame；模板不创建会话或复制聊天。需要 AI 协助时按官方合同接入原生 conversation 和会话管理。
- 无业务数据库、无演示患者、无真实密钥；所有业务页按确认 spec 逐项实现。

## 开发与本地验收

需要 Node.js 22+、Git、包管理器和可用 DSH Desktop；采用 SQLite 时另核验 node:sqlite 版本条件。宿主 peers 的范围仅是模板基线，请与目标 Desktop 实际依赖核对。

```bash
npm install
npm run check
npm run pack:check
npm pack
```

`npm run check` 只保证"能装"（语法 + 装包合同），第一天就该是绿的。`npm run audit` 管"还是不是家族里的一员"：版本三处一致、`lib/layout.js` 面板参数单一来源、检查链完整、文档与密钥卫生，**只看代码与文件，不看文档自述**。新项目刚生成时 audit 必然有 fail，那是待办清单；交付/发布前必须清零，存在 fail 不得发布（`npm run release:check` 一次跑完两者）。

跑的时间点：**每次改完**跑 `check`；**G2 原型确认后、写业务代码前**先跑一次 `audit`（这时缺的多是 `lib/layout.js`、`VERSION` 这类结构，越早补越便宜）；**交付/装机前**必须跑 `release:check`；**发布或投稿前**把 `npm run audit --json` 的 `xx/xx 通过 · N 失败 · M 待人工` 抄进 `docs/RELEASE.md` 的「家族一致性」一行。`✗` 是结构缺口（补齐，或在 `docs/DEV-REQUIREMENTS-<日期>.md` 写明偏离理由并由用户确认），`!` 是需人工判断的项（逐条给「已人工确认 / 确实没有」）。

`npm install` 可能按 npm 策略解析 peer；勿为消警告重复打包宿主 runtime。客户端本身是单文件；引入 TS/组件库后需添加构建步骤并保留单文件导出。

本地安装入口以当前 Desktop/CLI 帮助为准。安装后按 [docs/06-VALIDATION-AND-RELEASE.md](docs/06-VALIDATION-AND-RELEASE.md) 与官方自测完成真实 UI 验收，并填写 [docs/ACCEPTANCE.md](docs/ACCEPTANCE.md)。静态检查不代表已加载。

Logo 来源与使用限制见 assets/README.md。许可证、作者、仓库/发布策略由本项目维护者确认后填写；模板默认为 private/UNLICENSED。

感谢小x宝社区、DataElement 社区，以及 sam / hhx / 繁华的 ❤️ 贡献。

初始化来源记录见 `.dsh-wb-starter.json`。更新社区脚手架不会覆盖本项目；需要升级时先用相同确认配置在临时目录生成，再审阅差异。CLI 用法见 [docs/CLI-GIT.md](docs/CLI-GIT.md)。

## HTML先行与数据演进

业务开发前先交付HTML交互工作台原型、实际预览并由用户确认版本/hash和范围。数据设计先区分领域事实、流程状态和页面读模型，走查前端/流程变化、兼容与迁移；原型对象不直接作为表。见[规范](docs/14-HTML-AND-DATA-CONTRACT.md)。
