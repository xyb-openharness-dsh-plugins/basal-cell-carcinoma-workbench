# 变更记录

只增不删；每条写清"改了什么 + 为什么 + 用户可见结果"。版本号与 VERSION、package.json 三处必须一致。

## 0.1.2 — 2026-11-23

- fix(client): 修复 `host?.desktopWorkbenches` 直接挂载服务方法导致的「AI 对话」按钮永久禁用与右侧空白占位常驻问题；
- feat(ui): 全量升级家族标准界面（`.subnav` 暴露全部 23 条叶子路由、32 号三层整页视图 `createPageView` 13/13 通过、194px 3D 指标卡背面 SVG 趋势、一图秀 `.rail` 4 项上限回弹、523 条临床快照过滤、MinerU 六部件、AI 复诊草稿桥 `bcc:agent-draft` 及 SQLite 写库闭环）。

## 0.1.1 — 2026-11-23

- fix(dsh): 补齐 webServer.register UI 前缀路由 (`/bcc`) 与 uiReady 导出，修复 DSH Desktop 业务区白屏/空页面问题；
- fix(api): 增强 /api/data-root 与 /api/root 兼容端点及 /api/health 路由容错。

## 0.1.0 — 2026-11-23

- 由社区脚手架 dsh-wb-cli@1.10.0-rc.64 (8ba3063+dirty) 初始化，仅有注册骨架与健康接口，无业务功能。
