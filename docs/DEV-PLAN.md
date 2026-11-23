# 开发计划 · 小基宝 BasePal（基底细胞皮肤癌工作台 · M0–M9）

## 认领与选择理由

- **病种定位**：基底细胞皮肤癌（Basal Cell Carcinoma, BCC · NCCN #45），为全球发病率最高的恶性肿瘤，起源于表皮基底层多能干细胞。
- **选择理由**：
  1. BCC 具有独特的局部浸润破坏特性（侵袭周围软组织、软骨乃至骨质），高危解剖部位（H 区：面中部、眼周、鼻周、耳周及口周；M 区：额颊颏颈等）侵犯对美观与功能影响巨大；
  2. 临床核心痛点在于「Mohs 显微外科手术（MMS）全周底缘 100% 显微切缘完整留痕」与「不可切除或转移性晚期病灶口服 Hedgehog 通路抑制剂（维莫德吉/索尼德吉）全周期监测」；
  3. Hedgehog 靶向药（Vismodegib）主要不良反应包括极高发且顽固的肌肉痉挛（发生率高达 70%）、血清肌酸激酶（CPK）升高、转氨酶（ALT）升高、食欲减退与显著体重减轻；
  4. 随访数据围绕 4 组 8 项指标展开（肿瘤最大径 `TUMOR_SIZE_MM`、水平切缘最窄距 `LATERAL_MARGIN_MM`、深切缘最窄距 `DEEP_MARGIN_MM`、肌酸激酶 `CPK_U_L`、谷丙转氨酶 `ALT_U_L`、体重 `WEIGHT_KG`、肌痉挛严重度 `SPASMS_SEVERITY`、每日防晒自评 `SUN_PROTECT_SCORE`），结构化完整；
  5. 第二原发 BCC 长期监测与终身紫外线光防护自查不可或缺。
- **样板与底本**：
  - 视觉与设计系统：小友宝 / 小愈宝 / 小粉宝 家族统一规范，临床鼠尾草绿与陶土暖色；
  - 临床试验快照：523 条真实快照存入 `research/bcc/`；
  - 全链工程与 MinerU 六部件底本：六部件完整闭环、原生 AI 对话面板 9 条契约、私密三出口绝对隔离。

## 里程碑推进表（M0–M9）

| 里程碑 | 目标与交付物 | 验收标准 | 闸口 |
| --- | --- | --- | --- |
| M0 骨架 | 仓工程初始化、`cordis.patch.yml` 补 `config.root: !!js dshHomePath('bcc')` + 基础契约 | 文件齐备、无跨仓残留病种名 | — |
| M1 调研与 SPEC | 10 主题医学约束、用户研究、家族对比与 `DIFF-MATRIX.md` | 重名率实测数、K1–K6 红线落文档 | G1 |
| M2 原型 | `prototypes/v0.1/`（两套合成档案 A/B、4 组 8 项 194px 定高 3D 翻转卡、病情一图秀平滑样条且治疗轨道开关坐标不变、35 号临床试验四段链路、MinerU 原件核对与设置、疾病概要三件套） | 探针全绿、`check-probe-coverage` 23 条叶子路由全覆盖 | G2 |
| M3 数据模型 | `schema/0001_initial.sql` + `0002_app_setting.sql` + `freeze-contract.md`（sha256 账本）+ 判读列 0 断言 | `check-schema-words` 0 命中、迁移单测全过 | G3 |
| M4 生产后端 | `dsh/` 服务层（目录选择与硬拒清单 + 真实 API 读写 SQLite + 临床匹配 + MinerU 六部件）+ `lib/client.js`（原生 AI 面板 12 条契约） | 资料目录闸门通过、多档案创建 `is_demo=0` 闭环 | G4 |
| M5 开发版 | `migrate-public.mjs` 定点移植 + 自动化测试与质量审计 | 22 项门禁全 exit 0、`npm run check` / `npm test` / `npm run audit` 全绿 | V1 |
| M6 装机验证 | D1 六门禁 → D2 独立体检 → D3 验收自修 → D4 `npm pack` + 装入本机 DSH Desktop 核验 | 装机测试通过 | V2/V3 |
| M7/M8 冻结草稿 | `docs/release-draft/` 备妥 Release Notes 与 BACKLOG 状态回填草稿 | 草稿落盘，未经授权不公开发布 | — |
| M9 经验回流 | 本轮实战新发现回流与文档完善 | 自检与单测全绿 | — |
