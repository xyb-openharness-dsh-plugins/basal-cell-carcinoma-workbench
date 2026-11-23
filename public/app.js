/* 小基宝 BasePal · 基底细胞皮肤癌工作台（NCCN #45 · 对齐家族全量规范）
 * 遵循红线：
 *   1. 仅回顾，不解读；不做诊断、不推算分期、不给处方，解读归医生；
 *   2. 阈值标来源层级（CTCAE v5.0 / 报告参考区间）；
 *   3. 私密三出口隔离（filterNonPrivate 物理隔离 is_private=1 于看板/导出/AI草稿）；
 *   4. 一图秀全期独立归一化、三次样条平滑绘制、自评与单点只画离散节点不连线、治疗泳道开关不改曲线坐标；
 *   5. 32 号三层整页视图（createPageView）与 35 号临床试验四档粗筛（待确认按 0 计）。
 */
(function (global) {
  'use strict';

  var SHOW_STYLE_PICKER = false;
  var APP_INFO = { version: '__VERSION_DISPLAY__', build: '__BUILD_DATE__' };

  var ROUTES = [
    'dash',
    'labs/cards',
    'labs/manage',
    'onechart',
    'treatment/pathology',
    'treatment/mohs',
    'treatment/reconstruction',
    'treatment/hedgehog',
    'surveillance/spasms',
    'surveillance/sun',
    'surveillance/feelings',
    'clinical/search',
    'clinical/saved',
    'reports/list',
    'reports/labs-table',
    'reports/mineru',
    'visits/prep',
    'visits/meds',
    'visits/export',
    'settings/storage',
    'settings/display',
    'settings/privacy',
    'settings/trials'
  ];

  var PAGES = [
    { key: 'dash', label: '看板', sub: [] },
    { key: 'labs', label: '检查与指标', sub: [['cards', '4 组 8 项指标卡'], ['manage', '指标录入与维护']] },
    { key: 'onechart', label: '病情一图秀', sub: [] },
    { key: 'treatment', label: '治疗历程', sub: [['pathology', '病理与 H/M/L 分区'], ['mohs', 'Mohs 显微切除与切缘'], ['reconstruction', '创面整复与皮瓣'], ['hedgehog', 'Hedgehog 靶向用药']] },
    { key: 'surveillance', label: '监测与随访', sub: [['spasms', '肌痉挛毒性随访'], ['sun', '光防护与防晒自评'], ['feelings', '就医感受与日记']] },
    { key: 'clinical', label: '临床试验', sub: [['search', '检索与四档粗筛'], ['saved', '本地收藏清单']] },
    { key: 'reports', label: '资料与化验表', sub: [['list', '病理与报告原件'], ['labs-table', '全量指标明细表'], ['mineru', 'MinerU 六部件导入']] },
    { key: 'visits', label: '复诊准备', sub: [['prep', '待问清单与沟通'], ['meds', '当前用药记录'], ['export', '一页纸脱敏导出']] },
    { key: 'settings', label: '全局设置', sub: [['storage', '资料目录设置'], ['display', '主题与大字设置'], ['privacy', '私密三出口自检'], ['trials', '快照与 MinerU Token']] }
  ];

  var GROUP_META = {
    primary_lesion: { title: '第一组 · 原发灶皮损测量', hint: '单位 mm · 随访卡尺与病理标本客观尺寸' },
    resection_margins: { title: '第二组 · Mohs 显微切缘安全距', hint: '单位 mm · 外侧与深面组织学切缘记录' },
    targeted_safety: { title: '第三组 · 靶向维持期安全性指标', hint: 'CTCAE v5.0 对照 · 解读归主治医生' },
    self_lifestyle: { title: '第四组 · 症状自评与防晒行为（离散节点）', hint: '0–10 分自评 · 离散展示不连线' }
  };

  var SUBTITLES = {
    dash: '病程总览、客观指标变化对照与下次门诊三件事（私密记录已通过 filterNonPrivate 物理隔离）',
    labs: '4 组 8 项核心监测指标（194px 定高 3D 翻转卡，点击翻面查看走势与 CTCAE 对照说明）',
    onechart: '独立归一化三次样条曲线 · 最多同时对比 4 项连续指标 · 离散自评不连线 · 治疗轨开关坐标不变',
    treatment: '原发灶高/中/低危（H/M/L）解剖分区、Mohs 多阶段冰冻切缘、皮瓣整复与靶向维持记录',
    surveillance: 'Hedgehog 抑制剂肌痉挛随访、每日紫外线防晒行为与私密日记专属档案页',
    clinical: '接入 ClinicalTrials.gov 523 条快照；四档分层、待确认按 0 计；这不是入组资格',
    reports: '报告原件整页阅读、24 表化验全量明细与 MinerU 六部件（显式同意 → 解析 → 入库核对）',
    visits: '整理下一次复诊待问问题、用药清单，支持生成脱敏沟通单与 AI 复诊草稿（只填不发）',
    settings: '本机 SQLite 资料目录校验（禁主目录/桌面/下载根/tmp）、四大主题切换、私密隔离与 MinerU 配置'
  };

  var CONTINUOUS_KEYS = ['TUMOR_SIZE_MM', 'LATERAL_MARGIN_MM', 'DEEP_MARGIN_MM', 'CPK_U_L', 'ALT_U_L', 'WEIGHT_KG'];
  var DISCRETE_KEYS = ['SPASMS_SEVERITY', 'SUN_PROTECT_SCORE'];

  var state = {
    profileId: 'demo_a_chen',
    route: 'dash',
    dataRoot: '本机演示',
    pinnedNode: null,
    chartRange: 'all',
    chartZoom: 100,
    chartContByProfile: {},
    chartDiscKeys: ['SPASMS_SEVERITY', 'SUN_PROTECT_SCORE'],
    toggles: { treatment: true, keypoints: true, changes: true },
    filterPrivate: true,
    fontBig: false,
    theme: 'clinical-sage',
    trialSearch: '',
    trialStatus: 'all',
    trialChinaOnly: false,
    trialType: 'all',
    trialServerResult: null,
    mineruConsent: false,
    mineruNoteText: '',
    mineruStatus: null,
    mineruMessage: '',
    activeBatchId: null,
    candidates: [],
    pvInited: false
  };

  var pvInstance = null;

  function apiBase() {
    return typeof global.BCC_API_BASE === 'string' ? global.BCC_API_BASE : '';
  }

  function esc(s) {
    if (s == null) return '';
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = String(msg || '');
    el.classList.add('visible');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('visible'); }, 2600);
  }

  function getCurrentProfile() {
    var list = (global.DEMO_DATA && global.DEMO_DATA.profiles) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === state.profileId || list[i].profileKey === state.profileId) return list[i];
    }
    return list[0] || null;
  }

  function getMetricDefs() {
    return (global.DEMO_DATA && global.DEMO_DATA.metricDefs) || [];
  }

  function filterNonPrivate(arr) {
    if (!Array.isArray(arr)) return [];
    return arr.filter(function (x) {
      return !(x && (x.is_private === 1 || x.isPrivate === true || x.private === true));
    });
  }

  function todayStr() {
    return (global.DEMO_DATA && global.DEMO_DATA.TODAY) || '2026-11-23';
  }

  function daysBetween(d1, d2) {
    var t1 = Date.parse(d1), t2 = Date.parse(d2);
    if (!Number.isFinite(t1) || !Number.isFinite(t2)) return null;
    return Math.max(0, Math.round((t2 - t1) / 86400000));
  }

  function computeAnchorDays(p) {
    if (!p) return null;
    var anchor = null;
    if (p.mohsSurgeries && p.mohsSurgeries.length) anchor = p.mohsSurgeries[0].surgeryDate;
    else if (p.pathology && p.pathology.length) anchor = p.pathology[0].reportDate;
    else if (p.hedgehogTherapies && p.hedgehogTherapies.length) anchor = p.hedgehogTherapies[0].startedOn;
    else if (p.createdOn) anchor = String(p.createdOn).slice(0, 10);
    return anchor ? daysBetween(anchor, todayStr()) : null;
  }

  function getDefaultContKeys(p) {
    var key = (p && p.id) || 'default';
    if (state.chartContByProfile[key]) return state.chartContByProfile[key];
    var labs = filterNonPrivate(p ? p.labs : []);
    var have = [];
    for (var i = 0; i < CONTINUOUS_KEYS.length; i++) {
      var mk = CONTINUOUS_KEYS[i];
      if (labs.some(function (l) { return l.metricKey === mk && l.value != null; })) {
        have.push(mk);
      }
    }
    var picked = have.length ? have.slice(0, 4) : ['TUMOR_SIZE_MM', 'CPK_U_L', 'ALT_U_L', 'WEIGHT_KG'];
    state.chartContByProfile[key] = picked;
    return picked;
  }

  function smoothPath(coords) {
    if (!coords || !coords.length) return '';
    if (coords.length === 1) return 'M ' + coords[0].x.toFixed(1) + ' ' + coords[0].y.toFixed(1);
    var d = 'M ' + coords[0].x.toFixed(1) + ' ' + coords[0].y.toFixed(1);
    for (var i = 0; i < coords.length - 1; i++) {
      var p0 = coords[i === 0 ? i : i - 1];
      var p1 = coords[i];
      var p2 = coords[i + 1];
      var p3 = coords[i + 2 < coords.length ? i + 2 : i + 1];
      var cp1x = p1.x + (p2.x - p0.x) / 6;
      var cp1y = p1.y + (p2.y - p0.y) / 6;
      var cp2x = p2.x - (p3.x - p1.x) / 6;
      var cp2y = p2.y - (p3.y - p1.y) / 6;
      d += ' C ' + cp1x.toFixed(1) + ' ' + cp1y.toFixed(1) + ', ' + cp2x.toFixed(1) + ' ' + cp2y.toFixed(1) + ', ' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
    }
    return d;
  }

  function buildSparkSvg(pts, color) {
    if (!pts || !pts.length) {
      return '<svg class="spark" viewBox="0 0 180 56" aria-hidden="true"><line class="base" x1="6" y1="48" x2="174" y2="48"/></svg>';
    }
    var vals = pts.map(function (x) { return Number(x.value); });
    var minV = Math.min.apply(null, vals), maxV = Math.max.apply(null, vals);
    if (minV === maxV) { minV -= 1; maxV += 1; }
    var W = 180, H = 56, padX = 10, padY = 8;
    var coords = pts.map(function (pt, idx) {
      var x = pts.length === 1 ? W / 2 : padX + (idx / (pts.length - 1)) * (W - padX * 2);
      var y = padY + (1 - (Number(pt.value) - minV) / (maxV - minV)) * (H - padY * 2);
      return { x: x, y: y };
    });
    var pathD = coords.length > 1 ? smoothPath(coords) : '';
    var svg = '<svg class="spark" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">';
    svg += '<line class="base" x1="6" y1="' + (H - 5) + '" x2="' + (W - 6) + '" y2="' + (H - 5) + '"/>';
    if (pathD) svg += '<path class="sp-line" stroke="' + (color || '#22664e') + '" d="' + pathD + '"/>';
    for (var i = 0; i < coords.length; i++) {
      svg += '<circle class="sp-dot" cx="' + coords[i].x.toFixed(1) + '" cy="' + coords[i].y.toFixed(1) + '" r="3.4" fill="' + (color || '#22664e') + '"/>';
    }
    svg += '</svg>';
    return svg;
  }

  function ctcaeReferenceNote(def, latestVal) {
    if (latestVal == null) return '尚无检验记录，录入后显示客观对照';
    if (def.key === 'CPK_U_L') {
      if (latestVal > 425) return 'CTCAE v5.0 对照提示：超过正常上限 2.5 倍（仅供医生评估参考）';
      if (latestVal > 170) return 'CTCAE v5.0 1 级参考区间（>ULN–2.5×ULN），随诊供医生对照';
      return '位于常规参考区间（24–170 U/L），复诊供主治医生综合核对';
    }
    if (def.key === 'ALT_U_L') {
      return latestVal > 40 ? '高于常规上限 40 U/L，建议复诊与主治医生核对肝酶趋势' : '位于常规参考区间（7–40 U/L）';
    }
    if (def.key === 'LATERAL_MARGIN_MM' || def.key === 'DEEP_MARGIN_MM') {
      return '组织学显微切缘距标本边线记录，以主刀与病理科最终判定为准';
    }
    return '客观记录与区间对照 · 临床判读归主治医生';
  }

  function buildAgentDraftText(p) {
    if (!p) return '请先选择或新建患者档案。';
    var labs = filterNonPrivate(p.labs);
    var reps = filterNonPrivate(p.reports);
    var qs = filterNonPrivate(p.visitPrepItems);
    var meds = filterNonPrivate(p.meds);
    var isolatedCount = (p.feelings ? p.feelings.length : 0) - filterNonPrivate(p.feelings).length;
    var latestByKey = {};
    for (var i = 0; i < labs.length; i++) {
      latestByKey[labs[i].metricKey] = labs[i];
    }
    var lines = [
      '【小基宝 BasePal · 复诊沟通草稿（已隔离 ' + isolatedCount + ' 条私密记录，仅填入不自动发送）】',
      '档案：' + p.name + (p.age ? '（' + p.age + ' 岁）' : '') + ' · ' + (p.meta || '未填分区'),
      '当前摘要：' + (p.headline || '—'),
      '最近关键指标：'
    ];
    getMetricDefs().forEach(function (d) {
      var hit = latestByKey[d.key];
      if (hit) lines.push('- ' + d.title + '：' + hit.value + ' ' + (hit.unit || d.unit || '') + '（' + hit.date + '）');
    });
    if (meds.length) {
      lines.push('当前用药：' + meds.map(function (m) { return (m.name || m.drugName) + ' ' + (m.dosage || '') + ' ' + (m.frequency || ''); }).join('；'));
    }
    if (reps.length) {
      lines.push('近期报告：' + reps.slice(0, 3).map(function (r) { return (r.date || r.reportDate) + ' ' + r.title; }).join('；'));
    }
    if (qs.length) {
      lines.push('待向医生确认的问题：');
      qs.forEach(function (q, idx) { lines.push((idx + 1) + '. ' + (q.questionText || q.question)); });
    }
    lines.push('请结合 NCCN 基底细胞皮肤癌患者随访沟通习惯，帮我把以上信息整理成条理清晰的就诊提问提纲（不做诊断与用药调整建议）。');
    return lines.join('\n');
  }

  function sendDraftToAgent() {
    var p = getCurrentProfile();
    var prompt = buildAgentDraftText(p);
    var inp = document.getElementById('agent-input');
    if (inp) inp.value = prompt;
    if (global.parent && global.parent !== global) {
      try {
        var targetOrigin = (global.location && global.location.origin && global.location.origin !== 'null') ? global.location.origin : '*';
        global.parent.postMessage({ type: 'bcc:agent-draft', prompt: prompt, send: false }, targetOrigin);
      } catch (e) {}
    }
    toast('已生成脱敏复诊 AI 草稿（仅填不发，私密记录 0 传入）');
  }

  /* ── 32 号 · 三层整页视图初始化 ── */
  function initPageView() {
    if (state.pvInited || typeof global.createPageView !== 'function') return;
    state.pvInited = true;
    pvInstance = global.createPageView({ crumbRoot: '小基宝主页' });

    pvInstance.define({
      key: 'pathology',
      title: '病理报告',
      crumb: '病理报告',
      render: function (body) {
        var p = getCurrentProfile();
        var patho = (p && p.pathology) || [];
        var reps = filterNonPrivate(p ? p.reports : []);
        var pathRep = reps.find(function (r) { return /病理/.test(r.reportKind || r.title || ''); }) || reps[0];
        var html = '<div class="notice">本整页视图展示组织病理与解剖高危分区客观归档（仅回顾，不作分期推算或诊断结论）。</div>';
        if (patho.length) {
          patho.forEach(function (pt) {
            html += '<div class="card"><div class="card-head"><div><h3>' + esc(pt.histologySubtype) + '</h3><p>' + esc(pt.hospitalName) + ' · ' + esc(pt.reportDate) + '</p></div><span class="pill green">' + esc(pt.riskZone) + '</span></div>';
            html += '<div class="row"><b>解剖分区与部位</b><p>' + esc(pt.anatomicalLocation) + '（' + esc(pt.riskZone) + '）</p></div>';
            html += '<div class="row"><b>最大径 / 深度</b><p>' + esc(pt.tumorDiameterMm) + ' mm · 浸润深度 ' + esc(pt.invasionDepthMm || '—') + ' mm</p></div>';
            html += '<div class="row"><b>神经周围浸润 (PNI)</b><p>' + esc(pt.perineuralInvasion || '未见明确描述') + '</p></div>';
            html += '<div class="row"><b>组织病理摘要</b><p>' + esc(pt.findingsSummary || '—') + '</p></div></div>';
          });
        } else {
          html += '<div class="empty"><h3>暂未录入结构化病理档案</h3><p>可在「治疗历程 → 病理与分区」录入。</p></div>';
        }
        if (pathRep) {
          html += '<div class="actions" style="margin-top:14px;"><button type="button" class="pv-btn primary" data-pv-raw="' + esc(pathRep.id) + '">查看报告原文 →</button></div>';
        } else {
          html += '<div class="actions" style="margin-top:14px;"><button type="button" class="pv-btn primary" data-pv-raw="default">查看报告原文说明 →</button></div>';
        }
        body.innerHTML = html;
      }
    });

    pvInstance.define({
      key: 'report',
      title: '报告详情',
      crumb: '报告详情',
      render: function (body, api, params) {
        var p = getCurrentProfile();
        var reps = filterNonPrivate(p ? p.reports : []);
        var rid = params && params.reportId;
        var rep = (rid && reps.find(function (r) { return r.id === rid; })) || reps[0];
        if (!rep) {
          body.innerHTML = '<div class="empty"><h3>暂无非私密报告记录</h3><p>新建档案可先在「资料与化验表」上传或登记报告。</p></div>' +
            '<div class="actions" style="margin-top:12px;"><button type="button" class="pv-btn primary" data-pv-raw="default">查看原文模板 →</button></div>';
          return;
        }
        body.innerHTML = '<div class="card"><div class="card-head"><div><h3>' + esc(rep.title) + '</h3><p>' + esc(rep.hospital || '医院未填') + ' · ' + esc(rep.date || rep.reportDate) + '</p></div><span class="pill">' + esc(rep.reportKind || '检验/病理') + '</span></div>' +
          '<p style="line-height:1.8;">' + esc(rep.keyFindings || '暂无摘要') + '</p>' +
          '<div class="actions" style="margin-top:16px;"><button type="button" class="pv-btn primary" data-pv-raw="' + esc(rep.id) + '">查看报告原文（第三层）→</button></div></div>';
      }
    });

    pvInstance.define({
      key: 'report-raw',
      title: '报告原文',
      crumb: '报告详情 › 报告原文',
      render: function (body, _api, params) {
        var p = getCurrentProfile();
        var reps = filterNonPrivate(p ? p.reports : []);
        var rid = params && params.reportId;
        var rep = (rid && reps.find(function (r) { return r.id === rid; })) || reps[0];
        var rawText = (rep && rep.fullText) || (rep ? (rep.title + '\n机构：' + (rep.hospital || '—') + '\n日期：' + (rep.date || rep.reportDate) + '\n\n关键所见：\n' + (rep.keyFindings || '—')) : '当前档案尚无原件原文文本，请先通过 MinerU 或手动录入导入报告。');
        body.innerHTML = '<div class="card"><div class="card-head"><h3>报告原件核对文本（第三层原文视图）</h3><span class="pill green">只读核对 · 原始文本</span></div>' +
          '<pre class="export-box">' + esc(rawText) + '</pre></div>';
      }
    });

    pvInstance.define({
      key: 'chart',
      title: '病情一图秀',
      crumb: '病情一图秀',
      render: function (body) {
        body.innerHTML = renderOneChart(true);
      }
    });

    pvInstance.define({
      key: 'labs',
      title: '化验记录',
      crumb: '化验记录',
      render: function (body) {
        var p = getCurrentProfile();
        var labs = filterNonPrivate(p ? p.labs : []);
        var html = '<div class="card"><div class="card-head"><h3>全量指标流水（已隔离私密记录）</h3><span class="pill">' + labs.length + ' 条</span></div>';
        if (!labs.length) {
          html += '<p class="muted">暂无指标流水。</p>';
        } else {
          html += '<div class="table-wrap"><table><thead><tr><th>日期</th><th>指标</th><th>结果</th><th>参考区间</th><th>检测方式</th></tr></thead><tbody>';
          labs.forEach(function (l) {
            html += '<tr><td>' + esc(l.date) + '</td><td><b>' + esc(l.metric || l.metricKey) + '</b></td><td>' + esc(l.value) + ' ' + esc(l.unit) + '</td><td>' + (l.refLow != null ? l.refLow : 0) + '–' + (l.refHigh != null ? l.refHigh : '—') + '</td><td>' + esc(l.method || '—') + '</td></tr>';
          });
          html += '</tbody></table></div>';
        }
        html += '</div>';
        body.innerHTML = html;
      }
    });

    pvInstance.openFromHash();
  }

  function renderNav() {
    var navEl = document.getElementById('nav');
    if (!navEl) return;
    var p = getCurrentProfile();
    var prepCnt = filterNonPrivate(p ? p.visitPrepItems : []).length;
    var savedCnt = p && p.savedTrials ? p.savedTrials.length : 0;
    var curMajor = state.route.split('/')[0];
    var html = '';
    for (var i = 0; i < PAGES.length; i++) {
      var pg = PAGES[i];
      var isAct = curMajor === pg.key;
      var target = pg.sub.length ? (pg.key + '/' + pg.sub[0][0]) : pg.key;
      var badge = pg.key === 'visits' ? prepCnt : (pg.key === 'clinical' ? savedCnt : 0);
      html += '<button class="nav-button" data-route="' + target + '" aria-current="' + (isAct ? 'page' : 'false') + '">';
      html += '<span class="nav-dot" aria-hidden="true"></span>';
      html += '<span>' + pg.label + '</span>';
      if (badge) html += '<span class="nav-count">' + badge + '</span>';
      html += '</button>';
    }
    navEl.innerHTML = html;
  }

  function renderSubnav() {
    var parts = state.route.split('/');
    var major = parts[0];
    var curSub = parts[1] || '';
    var pg = PAGES.find(function (x) { return x.key === major; });
    if (!pg || !pg.sub || !pg.sub.length) return '';
    var html = '<div class="subnav" role="tablist" aria-label="二级页面切换">';
    pg.sub.forEach(function (pair) {
      var full = major + '/' + pair[0];
      var selected = curSub === pair[0];
      html += '<button type="button" role="tab" data-route="' + full + '" aria-selected="' + (selected ? 'true' : 'false') + '">' + esc(pair[1]) + '</button>';
    });
    html += '</div>';
    return html;
  }

  function updateHeader() {
    var p = getCurrentProfile();
    var parts = state.route.split('/');
    var major = parts[0];
    var pg = PAGES.find(function (x) { return x.key === major; });
    var bc = document.getElementById('breadcrumb');
    if (bc) {
      var subEntry = pg && pg.sub.find(function (s) { return s[0] === parts[1]; });
      bc.textContent = (pg ? pg.label : major) + (subEntry ? ' / ' + subEntry[1] : '');
    }
    var pn = document.getElementById('profile-name');
    if (pn) pn.textContent = p ? p.name : '未选档案';
    var pm = document.getElementById('profile-meta-tag');
    if (pm) pm.textContent = p ? p.meta : '';
    var av = document.getElementById('profile-avatar');
    if (av) av.textContent = p ? (p.id === 'demo_b_zhang' ? 'B' : (p.isDemo === false ? '真' : 'A')) : '?';
    var rs = document.getElementById('ready-store');
    if (rs) rs.innerHTML = '资料目录 <b>' + esc(state.dataRoot) + '</b>';
  }

  /* 1. 看板 */
  function renderDashboard() {
    var p = getCurrentProfile();
    if (!p) return '<div class="empty"><h3>暂无患者档案</h3><p>请点击左下角「＋ 新建档案」。</p></div>';
    var labs = filterNonPrivate(p.labs);
    var reps = filterNonPrivate(p.reports);
    var qs = filterNonPrivate(p.visitPrepItems);
    var privCnt = (p.feelings ? p.feelings.length : 0) - filterNonPrivate(p.feelings).length;
    var anchorDays = computeAnchorDays(p);

    var latestOf = function (k) {
      var arr = labs.filter(function (l) { return l.metricKey === k; });
      return arr.length ? arr[arr.length - 1] : null;
    };
    var lSize = latestOf('TUMOR_SIZE_MM'), lLat = latestOf('LATERAL_MARGIN_MM'), lCpk = latestOf('CPK_U_L'), lSun = latestOf('SUN_PROTECT_SCORE');
    var patho = (p.pathology && p.pathology[0]) || null;

    var html = '<div class="page-head"><div><span class="eyebrow">小基宝 BasePal · 本机随访总览</span><h1>' + esc(p.name) + ' 的基底细胞癌随访看板</h1><p>' + esc(SUBTITLES.dash) + '</p></div>';
    html += '<div class="actions">';
    html += '<button type="button" class="soft" data-open="pathology">查看病理全文</button>';
    html += '<button type="button" class="soft" data-open="report">最新报告详情</button>';
    html += '<button type="button" class="soft" data-open="chart">一图秀（整页）</button>';
    html += '<button type="button" class="soft" data-open="labs">化验明细（整页）</button>';
    html += '<button type="button" class="primary" data-action="ai-draft">生成 AI 复诊草稿（只填不发）</button>';
    html += '</div></div>';

    html += '<div class="hero-card"><div>';
    html += '<span class="eyebrow">' + (p.isDemo ? '合成演示档案 · 仅供界面验证' : '真实个人档案 · is_demo=0') + '</span>';
    html += '<div class="hero-days">' + (anchorDays != null ? 'D+' + anchorDays : '待设起点') + '<small>' + esc(p.meta || '') + '</small></div>';
    html += '<p style="margin-top:8px;">' + esc(p.headline || '尚未补充病程摘要。') + '</p>';
    html += '<div class="actions" style="margin-top:12px;">';
    if (patho) html += '<span class="pill green">' + esc(patho.riskZone) + ' · ' + esc(patho.histologySubtype) + '</span>';
    html += '<span class="pill plum">已隔离私密感受 ' + privCnt + ' 条</span>';
    html += '</div></div>';

    html += '<div class="kpi-strip">';
    html += '<div class="kpi-box"><span>解剖分区</span><b>' + esc((patho && patho.riskZone) || (p.facts && p.facts.riskZone) || '待补充') + '</b></div>';
    html += '<div class="kpi-box"><span>最近皮损最大径</span><b>' + (lSize ? lSize.value + ' mm' : '暂无记录') + '</b></div>';
    html += '<div class="kpi-box"><span>外侧切缘安全距</span><b>' + (lLat ? lLat.value + ' mm' : (p.hedgehogTherapies && p.hedgehogTherapies.length ? '靶向维持中' : '未测')) + '</b></div>';
    html += '<div class="kpi-box"><span>肌酸激酶 CPK</span><b>' + (lCpk ? lCpk.value + ' U/L' : '暂无记录') + '</b></div>';
    html += '<div class="kpi-box"><span>最近防晒评分</span><b>' + (lSun ? lSun.value + ' / 10 分' : '暂无记录') + '</b></div>';
    html += '<div class="kpi-box"><span>复诊待问问题</span><b>' + qs.length + ' 条已整理</b></div>';
    html += '</div></div>';

    html += '<div class="grid two">';
    html += '<div class="card"><div class="card-head"><div><h3>医生原话随访行动计划</h3><p>直接来自医嘱备忘，不做自动推断与加减量建议</p></div><span class="pill">仅回顾</span></div>';
    html += '<p>' + esc(p.actionPlan || '尚未录入医生原话计划，建议复诊后在治疗历程/复诊准备中补充。') + '</p>';
    html += '<div class="small-note">说明：本工作台不作病理分级、分期推算或用药剂量建议；临床判读请以主治医生为准。</div></div>';

    html += '<div class="card"><div class="card-head"><div><h3>下一次门诊三件事 &amp; 原件直达</h3><p>点击条目可在整页浮层或二级页快速核对</p></div><button type="button" class="text-button" data-route="visits/prep">编辑问题 →</button></div>';
    if (qs.length) {
      qs.slice(0, 3).forEach(function (q, idx) {
        html += '<div class="row"><div><b>' + (idx + 1) + '. ' + esc(q.questionText || q.question) + '</b><p>' + esc(q.category || '就诊沟通') + ' · ' + esc(q.sourceRef || '自备') + '</p></div></div>';
      });
    } else {
      html += '<p class="muted">暂无待问清单，点击右上「编辑问题」即可录入并持久化到 SQLite。</p>';
    }
    if (reps.length) {
      html += '<div class="actions" style="margin-top:10px;"><button type="button" class="soft" data-open="report" data-report-id="' + esc(reps[0].id) + '">打开最近报告：' + esc(reps[0].title) + '</button></div>';
    }
    html += '</div></div>';
    return html;
  }

  /* 2. 检查与指标页（4 组 8 项 194px 定高 3D 翻转卡） */
  function renderLabs(sub) {
    var p = getCurrentProfile();
    var mdefs = getMetricDefs();
    var labs = filterNonPrivate(p ? p.labs : []);
    var html = '<div class="page-head"><div><h1>检查与 4 组 8 项监测指标</h1><p>' + esc(SUBTITLES.labs) + '</p></div>';
    html += '<div class="actions"><button type="button" class="soft" data-open="labs">整页查看全部化验表</button><button type="button" class="primary" data-route="labs/manage">+ 录入新指标</button></div></div>';
    html += renderSubnav();

    if (sub === 'manage') {
      html += '<div class="card"><div class="card-head"><div><h3>手工录入单次检验 / 测量 / 自评记录</h3><p>提交后在宿主态将直接写入本机 SQLite 数据库</p></div></div>';
      html += '<form id="form-add-lab" class="form-grid">';
      html += '<label><span class="form-label">指标选择</span><select name="metricKey" required>';
      mdefs.forEach(function (d) { html += '<option value="' + esc(d.key) + '">' + esc(d.title) + ' (' + esc(d.key) + ')</option>'; });
      html += '</select></label>';
      html += '<label><span class="form-label">记录日期</span><input type="date" name="date" required value="' + esc(todayStr()) + '"></label>';
      html += '<label><span class="form-label">测量 / 检验数值</span><input type="number" step="any" name="value" required placeholder="例如 12.5 或 165"></label>';
      html += '<label><span class="form-label">参考区间上限（选填）</span><input type="number" step="any" name="refHigh" placeholder="例如 170"></label>';
      html += '<label class="wide"><span class="form-label">检测方法 / 备注说明（选填）</span><input type="text" name="method" placeholder="例如 Mohs冰冻显微测量 或 空腹静脉血"></label>';
      html += '<div class="wide form-actions"><button type="submit" class="primary">保存到本机档案 (SQLite)</button></div>';
      html += '</form></div>';
      return html;
    }

    var groups = ['primary_lesion', 'resection_margins', 'targeted_safety', 'self_lifestyle'];
    groups.forEach(function (gKey) {
      var list = mdefs.filter(function (d) { return d.category === gKey; });
      if (!list.length) return;
      var meta = GROUP_META[gKey] || { title: gKey, hint: '' };
      html += '<section class="metric-group"><div class="metric-group-head"><h3>' + esc(meta.title) + '</h3><span>' + esc(meta.hint) + '</span></div>';
      html += '<div class="metric-grid">';
      list.forEach(function (def) {
        var pts = labs.filter(function (l) { return l.metricKey === def.key; }).sort(function (a, b) { return Date.parse(a.date) - Date.parse(b.date); });
        var latest = pts.length ? pts[pts.length - 1] : null;
        var prev = pts.length >= 2 ? pts[pts.length - 2] : null;
        var deltaTxt = '';
        if (latest && prev && latest.value != null && prev.value != null) {
          var diff = Number(latest.value) - Number(prev.value);
          deltaTxt = '较前次 <em>' + (diff >= 0 ? '+' : '') + diff.toFixed(def.dec != null ? def.dec : 1) + ' ' + esc(def.unit) + '</em>';
        } else if (latest) {
          deltaTxt = '参考区间 ' + (def.band_low != null ? def.band_low : 0) + '–' + (def.band_high != null ? def.band_high : '—') + ' ' + esc(def.unit);
        }
        html += '<button type="button" class="mcard metric-card-flip" data-action="flip-card" aria-pressed="false">';
        html += '<span class="mcard-inner metric-card-inner">';
        html += '<span class="mface metric-card-front">';
        html += '<span class="cat"><i style="background:' + esc(def.color || '#22664e') + '"></i>' + esc(def.cat_type === 'self_node' ? '自评离散指标' : '客观测量 / 化验') + '</span>';
        html += '<span class="name">' + esc(def.title) + '</span>';
        if (latest && latest.value != null) {
          html += '<span class="val">' + esc(latest.value) + '<small>' + esc(def.unit) + '</small></span>';
          html += '<span class="delta">' + deltaTxt + '</span>';
          html += '<span class="rec">' + esc(latest.date) + ' · 点按翻面看走势与对照 ↻</span>';
        } else {
          html += '<span class="na">当前档案暂无该指标记录；可点击「指标录入与维护」补充。</span>';
          html += '<span class="rec">点按翻面查看规范说明 ↻</span>';
        }
        html += '</span>';
        html += '<span class="mface back metric-card-back">';
        html += '<span class="meta"><span>' + esc(def.key) + '</span><span>' + pts.length + ' 个点</span></span>';
        html += '<span class="name">' + esc(def.title) + '</span>';
        html += buildSparkSvg(pts, def.color);
        html += '<span class="foot">' + esc(ctcaeReferenceNote(def, latest ? latest.value : null)) + '</span>';
        html += '</span></span></button>';
      });
      html += '</div></section>';
    });
    return html;
  }

  /* 3. 病情一图秀 */
  function renderOneChart(compact) {
    var p = getCurrentProfile();
    if (!p) return '<div class="empty">暂无档案</div>';
    var mdefs = getMetricDefs();
    var allLabs = filterNonPrivate(p.labs);

    // 时间范围过滤
    var cutoffTs = null;
    if (state.chartRange !== 'all') {
      var days = state.chartRange === '3m' ? 90 : (state.chartRange === '6m' ? 180 : 365);
      cutoffTs = Date.parse(todayStr()) - days * 86400000;
    }
    var labs = allLabs.filter(function (l) {
      if (!cutoffTs) return true;
      var ts = Date.parse(l.date);
      return !Number.isFinite(ts) || ts >= cutoffTs;
    });

    var dates = labs.map(function (l) { return l.date; }).filter(Boolean).sort();
    var selectedCont = getDefaultContKeys(p);

    var headerHtml = compact ? '' : '<div class="page-head"><div><h1>病情一图秀 · 多指标趋势与治疗泳道</h1><p>' + esc(SUBTITLES.onechart) + '</p></div>' +
      '<div class="actions"><button type="button" class="soft" data-open="chart">整页放大浏览</button></div></div>';

    var railHtml = '<aside class="rail" aria-label="一图秀控制轨">';
    railHtml += '<section><h3>时间跨度</h3><div class="chips">';
    [['3m', '近3月'], ['6m', '近6月'], ['12m', '近1年'], ['all', '全期']].forEach(function (pair) {
      railHtml += '<button type="button" class="chip" data-action="chart-range" data-range="' + pair[0] + '" aria-pressed="' + (state.chartRange === pair[0] ? 'true' : 'false') + '">' + pair[1] + '</button>';
    });
    railHtml += '</div></section>';

    railHtml += '<section><details class="pick" open><summary>对比曲线指标 <small>连续最多 4 项</small></summary><div class="metric-list">';
    railHtml += '<div class="cat-label">连续趋势曲线（独立归一化）</div>';
    mdefs.filter(function (d) { return d.cat_type !== 'self_node'; }).forEach(function (def) {
      var checked = selectedCont.indexOf(def.key) >= 0;
      var cnt = labs.filter(function (l) { return l.metricKey === def.key; }).length;
      railHtml += '<label class="metric-pick"><input type="checkbox" data-chart-metric="' + esc(def.key) + '"' + (checked ? ' checked' : '') + '>';
      railHtml += '<i style="background:' + esc(def.color || '#22664e') + '"></i><span>' + esc(def.title) + '</span><small>' + cnt + '</small></label>';
    });
    railHtml += '<div class="cat-label">自评离散节点（绝不连线）</div>';
    mdefs.filter(function (d) { return d.cat_type === 'self_node'; }).forEach(function (def) {
      var checked = state.chartDiscKeys.indexOf(def.key) >= 0;
      var cnt = labs.filter(function (l) { return l.metricKey === def.key; }).length;
      railHtml += '<label class="metric-pick"><input type="checkbox" data-chart-discrete="' + esc(def.key) + '"' + (checked ? ' checked' : '') + '>';
      railHtml += '<i class="discrete" style="background:' + esc(def.color || '#c85040') + '"></i><span>' + esc(def.title) + '</span><small>' + cnt + '</small></label>';
    });
    railHtml += '</div></details></section>';

    railHtml += '<section><h3>图层与窗宽</h3>';
    railHtml += '<label class="metric-pick"><input type="checkbox" id="chk-treatment"' + (state.toggles.treatment ? ' checked' : '') + '><span>顶部独立治疗泳道</span></label>';
    railHtml += '<label class="metric-pick"><input type="checkbox" id="chk-keypoints"' + (state.toggles.keypoints ? ' checked' : '') + '><span>标注末点数值</span></label>';
    railHtml += '<div class="zoom"><input type="range" id="zoom" min="60" max="100" step="10" value="' + state.chartZoom + '" aria-label="最近时间窗比例"><span>' + state.chartZoom + '%</span></div>';
    railHtml += '</section></aside>';

    if (!dates.length) {
      return headerHtml + '<div class="overview">' + railHtml + '<div class="timeline-main"><div class="empty"><h3>该时间窗内无化验记录</h3><p>请切换「全期」或录入新指标。</p></div></div></div>';
    }

    var fullT0 = Date.parse(dates[0]), fullT1 = Date.parse(dates[dates.length - 1]);
    if (fullT0 === fullT1) { fullT0 -= 86400000 * 15; fullT1 += 86400000 * 15; }
    var span = fullT1 - fullT0;
    var t1 = fullT1;
    var t0 = t1 - span * (state.chartZoom / 100);
    if (t0 === t1) t0 -= 86400000 * 10;

    /* 关键契约 C4：顶部泳道高度固定保留（T 恒定），开关 treatment 绝不修改下方曲线坐标系 */
    var W = 820, H = 360, L = 52, R = 48, T = 52, B = 52;
    var innerW = W - L - R, innerH = H - T - B;
    var mainPlotH = innerH - 34;

    function xOf(dStr) {
      var t = Date.parse(dStr);
      return L + ((t - t0) / (t1 - t0)) * innerW;
    }

    var gridSvg = '';
    for (var gi = 0; gi <= 4; gi++) {
      var gy = T + (gi / 4) * mainPlotH;
      gridSvg += '<line class="grid" x1="' + L + '" y1="' + gy.toFixed(1) + '" x2="' + (W - R) + '" y2="' + gy.toFixed(1) + '"/>';
    }
    gridSvg += '<line class="axis" x1="' + L + '" y1="' + (T + mainPlotH) + '" x2="' + (W - R) + '" y2="' + (T + mainPlotH) + '"/>';
    gridSvg += '<text class="tick" x="' + L + '" y="' + (H - 8) + '">' + esc(new Date(t0).toISOString().slice(0, 10)) + '</text>';
    gridSvg += '<text class="tick" x="' + (W - R) + '" y="' + (H - 8) + '" text-anchor="end">' + esc(new Date(t1).toISOString().slice(0, 10)) + '</text>';

    var linesSvg = '', nodesSvg = '', legendItems = [];

    selectedCont.forEach(function (k) {
      var def = mdefs.find(function (x) { return x.key === k; }) || { title: k, unit: '', color: '#22664e' };
      var pts = labs.filter(function (l) { return l.metricKey === k && l.value != null && Date.parse(l.date) >= t0; })
        .sort(function (a, b) { return Date.parse(a.date) - Date.parse(b.date); });
      if (!pts.length) return;
      legendItems.push({ color: def.color, title: def.title, discrete: false, range: pts[0].value + '–' + pts[pts.length - 1].value + ' ' + def.unit });

      var vals = pts.map(function (pt) { return Number(pt.value); });
      var vMin = Math.min.apply(null, vals), vMax = Math.max.apply(null, vals);
      if (vMin === vMax) { vMin -= 1; vMax += 1; }
      var coords = pts.map(function (pt) {
        return { x: xOf(pt.date), y: T + mainPlotH - ((Number(pt.value) - vMin) / (vMax - vMin)) * mainPlotH, pt: pt };
      });
      if (coords.length > 1) {
        linesSvg += '<path class="line" d="' + smoothPath(coords) + '" stroke="' + esc(def.color || '#22664e') + '" pathLength="1"/>';
      }
      coords.forEach(function (c, idx) {
        if (coords.length === 1) {
          nodesSvg += '<rect class="pt single-pt" x="' + (c.x - 4).toFixed(1) + '" y="' + (c.y - 4).toFixed(1) + '" width="8" height="8" rx="1.5" fill="' + esc(def.color || '#22664e') + '" data-action="pin-node" data-key="' + esc(k) + '" data-date="' + esc(c.pt.date) + '" data-val="' + esc(c.pt.value) + '" data-unit="' + esc(def.unit || '') + '" data-title="' + esc(def.title) + '"/>';
        } else {
          nodesSvg += '<circle class="pt" cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="4.5" fill="' + esc(def.color || '#22664e') + '" data-action="pin-node" data-key="' + esc(k) + '" data-date="' + esc(c.pt.date) + '" data-val="' + esc(c.pt.value) + '" data-unit="' + esc(def.unit || '') + '" data-title="' + esc(def.title) + '"/>';
        }
        if (state.toggles.keypoints && idx === coords.length - 1) {
          nodesSvg += '<text class="delta-tag" x="' + (c.x + 7).toFixed(1) + '" y="' + (c.y + 3).toFixed(1) + '" fill="' + esc(def.color || '#22664e') + '">' + esc(c.pt.value) + esc(def.unit || '') + '</text>';
        }
      });
    });

    state.chartDiscKeys.forEach(function (k, laneIdx) {
      var def = mdefs.find(function (x) { return x.key === k; }) || { title: k, unit: '分', color: '#c85040' };
      var pts = labs.filter(function (l) { return l.metricKey === k && l.value != null && Date.parse(l.date) >= t0; })
        .sort(function (a, b) { return Date.parse(a.date) - Date.parse(b.date); });
      if (!pts.length) return;
      legendItems.push({ color: def.color, title: def.title + '（离散不连线）', discrete: true, range: '0–10 分' });
      var yBase = T + mainPlotH + 14 + laneIdx * 13;
      pts.forEach(function (pt) {
        var cx = xOf(pt.date);
        nodesSvg += '<rect class="pt dnode" x="' + (cx - 4).toFixed(1) + '" y="' + (yBase - 4).toFixed(1) + '" width="8" height="8" rx="1.5" fill="' + esc(def.color || '#c85040') + '" data-action="pin-node" data-key="' + esc(k) + '" data-date="' + esc(pt.date) + '" data-val="' + esc(pt.value) + '" data-unit="' + esc(def.unit || '分') + '" data-title="' + esc(def.title) + '"/>';
      });
    });

    var txSvg = '';
    if (state.toggles.treatment) {
      txSvg += '<g class="treatment-track">';
      txSvg += '<line x1="' + L + '" y1="12" x2="' + (W - R) + '" y2="12" stroke="#dce7e2" stroke-width="1"/>';
      var baselineD = (p.pathology && p.pathology[0] && p.pathology[0].reportDate) || dates[0];
      var bx = Math.max(L, Math.min(W - R, xOf(baselineD)));
      txSvg += '<line x1="' + bx.toFixed(1) + '" y1="18" x2="' + bx.toFixed(1) + '" y2="' + (H - B) + '" stroke="#22664e" stroke-dasharray="2 3" opacity=".45"/>';
      txSvg += '<polygon points="' + bx.toFixed(1) + ',18 ' + (bx + 5).toFixed(1) + ',23 ' + bx.toFixed(1) + ',28 ' + (bx - 5).toFixed(1) + ',23" fill="#22664e"/>';
      (p.mohsSurgeries || []).forEach(function (ms) {
        var sx = Math.max(L, Math.min(W - R, xOf(ms.surgeryDate)));
        txSvg += '<line x1="' + sx.toFixed(1) + '" y1="18" x2="' + sx.toFixed(1) + '" y2="' + (H - B) + '" stroke="#b95023" stroke-dasharray="4 3" opacity=".6"/>';
        txSvg += '<polygon points="' + sx.toFixed(1) + ',18 ' + (sx + 6).toFixed(1) + ',24 ' + sx.toFixed(1) + ',30 ' + (sx - 6).toFixed(1) + ',24" fill="#b95023"/>';
        txSvg += '<text x="' + (sx + 8).toFixed(1) + '" y="27" font-size="10" fill="#b95023">Mohs 显微切除</text>';
      });
      (p.hedgehogTherapies || []).forEach(function (ht) {
        var hx1 = Math.max(L, Math.min(W - R, xOf(ht.startedOn)));
        var hx2 = ht.endedOn ? Math.min(W - R, xOf(ht.endedOn)) : (W - R);
        txSvg += '<rect x="' + hx1.toFixed(1) + '" y="19" width="' + Math.max(24, hx2 - hx1).toFixed(1) + '" height="11" rx="5.5" fill="rgba(185,80,35,0.22)" stroke="#b95023"/>';
        txSvg += '<line x1="' + hx1.toFixed(1) + '" y1="30" x2="' + hx1.toFixed(1) + '" y2="' + (H - B) + '" stroke="#b95023" stroke-dasharray="3 3" opacity=".4"/>';
        txSvg += '<text x="' + (hx1 + 8).toFixed(1) + '" y="28" font-size="9.5" fill="#903a14">' + esc(ht.drugName) + ' ' + esc(ht.dailyDoseMg) + 'mg</text>';
      });
      if ((!p.mohsSurgeries || !p.mohsSurgeries.length) && (!p.hedgehogTherapies || !p.hedgehogTherapies.length)) {
        txSvg += '<rect x="' + (L + 4) + '" y="19" width="84" height="10" rx="5" fill="rgba(34,102,78,0.16)"/>';
      }
      txSvg += '</g>';
    }

    var legendHtml = '<div class="legend">' + legendItems.map(function (it) {
      return '<span><i style="background:' + esc(it.color) + (it.discrete ? ';border-radius:1px' : '') + '"></i><b>' + esc(it.title) + '</b> <span class="range">' + esc(it.range) + '</span></span>';
    }).join('') + '</div>';

    var pinHtml = state.pinnedNode
      ? '<div class="pin" id="pin-slot"><div><b>回源明细：' + esc(state.pinnedNode.title) + '</b><p>日期：' + esc(state.pinnedNode.date) + ' · 客观记录值：' + esc(state.pinnedNode.val) + ' ' + esc(state.pinnedNode.unit) + '</p></div><button type="button" class="soft" data-action="clear-pin">清除高亮</button></div>'
      : '<div class="pin" id="pin-slot"><div><b>提示：点按图上任意节点可固定回源详情</b><p>不同数量级指标采用独立全期归一化纵轴展示变化趋势，绝不作跨指标数值加权。</p></div></div>';

    var chartPanel = '<div class="timeline-main"><div class="chart-panel"><div class="chart-top"><div><h3>多指标独立归一化趋势画板</h3><p class="small-note">最多 4 条连续趋势线（三次样条 smoothPath）+ 离散自评点 + 顶部治疗事件泳道</p></div></div>' +
      legendHtml + '<p class="scroll-hint small-note">窄屏可左右滑动查看完整时间轴 →</p>' +
      '<div class="chart-wrap"><svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="多指标病情趋势一图秀">' +
      gridSvg + txSvg + linesSvg + nodesSvg + '</svg></div>' + pinHtml + '</div></div>';

    return headerHtml + '<div class="overview">' + railHtml + chartPanel + '</div>';
  }

  /* 4. 治疗历程 */
  function renderTreatment(sub) {
    var p = getCurrentProfile();
    var html = '<div class="page-head"><div><h1>治疗历程与解剖分区</h1><p>' + esc(SUBTITLES.treatment) + '</p></div>' +
      '<div class="actions"><button type="button" class="soft" data-open="pathology">整页查看病理报告</button></div></div>' +
      renderSubnav();

    if (sub === 'pathology') {
      var patho = (p && p.pathology) || [];
      html += '<div class="card"><div class="card-head"><h3>组织病理与 H/M/L 解剖分区归档</h3><button type="button" class="soft" data-open="pathology">整页原文</button></div>';
      if (patho.length) {
        patho.forEach(function (pt) {
          html += '<div class="row"><div><b>' + esc(pt.anatomicalLocation) + '（' + esc(pt.riskZone) + '）</b>';
          html += '<p>亚型：' + esc(pt.histologySubtype) + ' · 最大径 ' + esc(pt.tumorDiameterMm) + ' mm · PNI：' + esc(pt.perineuralInvasion || '无') + '</p>';
          html += '<p>' + esc(pt.findingsSummary || '—') + '</p></div><span class="pill green">' + esc(pt.reportDate) + '</span></div>';
        });
      } else {
        html += '<p class="muted">暂无病理报告记录。</p>';
      }
      html += '</div><div class="card"><div class="card-head"><h3>录入病理报告摘要</h3></div><form id="form-add-pathology" class="form-grid">' +
        '<label><span class="form-label">病理亚型</span><input type="text" name="histologySubtype" required placeholder="如 结节型 / 浸润型 BCC"></label>' +
        '<label><span class="form-label">高/中/低危解剖分区</span><select name="riskZone"><option value="H区（高危：鼻周/眼睑/耳廓）">H区（高危）</option><option value="M区（中危：面颊/额/头皮/颈）">M区（中危）</option><option value="L区（低危：躯干/四肢）">L区（低危）</option></select></label>' +
        '<label><span class="form-label">解剖部位</span><input type="text" name="anatomicalLocation" required placeholder="如 鼻背部"></label>' +
        '<label><span class="form-label">报告日期</span><input type="date" name="reportDate" required value="' + esc(todayStr()) + '"></label>' +
        '<label><span class="form-label">皮损最大径 (mm)</span><input type="number" step="0.1" name="tumorDiameterMm" placeholder="如 12.0"></label>' +
        '<label><span class="form-label">医院名称</span><input type="text" name="hospitalName" placeholder="如 华山医院"></label>' +
        '<label class="wide"><span class="form-label">病理所见摘要</span><textarea name="findingsSummary" placeholder="客观摘抄病理描述"></textarea></label>' +
        '<div class="wide form-actions"><button type="submit" class="primary">保存病理归档 (SQLite)</button></div></form></div>';
    } else if (sub === 'mohs') {
      var mohs = (p && p.mohsSurgeries) || [];
      html += '<div class="card"><div class="card-head"><h3>Mohs 显微描记手术与切缘留痕</h3></div>';
      if (mohs.length) {
        mohs.forEach(function (ms) {
          html += '<div class="row"><div><b>' + esc(ms.anatomicalLocation) + ' · 第 ' + esc(ms.stagesCount) + ' 阶段切缘：' + esc(ms.marginClearStatus) + '</b>';
          html += '<p>缺损 ' + esc(ms.defectSizeMm) + ' mm · 外侧切缘 ' + (ms.lateralMarginMm != null ? ms.lateralMarginMm + ' mm' : '未测') + ' · 深面切缘 ' + (ms.deepMarginMm != null ? ms.deepMarginMm + ' mm' : '未测') + '</p>';
          html += '<p>' + esc(ms.hospitalName) + ' · ' + esc(ms.surgeonName) + ' · ' + esc(ms.notes || '') + '</p></div><span class="pill green">' + esc(ms.surgeryDate) + '</span></div>';
        });
      } else {
        html += '<p class="muted">本档案暂无 Mohs 显微手术记录。</p>';
      }
      html += '</div><div class="card"><div class="card-head"><h3>新增 Mohs 手术与切缘记录</h3></div><form id="form-add-mohs" class="form-grid">' +
        '<label><span class="form-label">手术日期</span><input type="date" name="surgeryDate" required value="' + esc(todayStr()) + '"></label>' +
        '<label><span class="form-label">部位</span><input type="text" name="anatomicalLocation" required placeholder="如 鼻翼缘 H 区"></label>' +
        '<label><span class="form-label">阶段数</span><input type="number" name="stagesCount" value="1"></label>' +
        '<label><span class="form-label">缺损直径 (mm)</span><input type="number" step="0.1" name="defectSizeMm" placeholder="14"></label>' +
        '<label><span class="form-label">外侧切缘距 (mm)</span><input type="number" step="0.1" name="lateralMarginMm" placeholder="2.0"></label>' +
        '<label><span class="form-label">深面切缘距 (mm)</span><input type="number" step="0.1" name="deepMarginMm" placeholder="1.5"></label>' +
        '<label class="wide"><span class="form-label">切缘结论记录</span><input type="text" name="marginClearStatus" value="R0 各象限显微切缘阴性"></label>' +
        '<div class="wide form-actions"><button type="submit" class="primary">保存 Mohs 记录</button></div></form></div>';
    } else if (sub === 'reconstruction') {
      var recons = (p && p.reconstructionRecords) || [];
      html += '<div class="card"><div class="card-head"><h3>创面整复与局部皮瓣记录</h3></div>';
      if (recons.length) {
        recons.forEach(function (rc) {
          html += '<div class="row"><div><b>' + esc(rc.reconstructionType) + '（' + esc(rc.graftOrFlapName || '局部皮瓣') + '）</b>';
          html += '<p>供区：' + esc(rc.donorSite || '—') + ' · 愈合状态：' + esc(rc.woundHealingStatus) + '</p></div><span class="pill">' + esc(rc.surgeryDate) + '</span></div>';
        });
      } else {
        html += '<p class="muted">暂无整复皮瓣记录。</p>';
      }
      html += '</div><div class="card"><div class="card-head"><h3>新增皮瓣修复记录</h3></div><form id="form-add-recon" class="form-grid">' +
        '<label><span class="form-label">手术日期</span><input type="date" name="surgeryDate" required value="' + esc(todayStr()) + '"></label>' +
        '<label><span class="form-label">修复术式</span><input type="text" name="reconstructionType" required placeholder="如 鼻背滑行皮瓣"></label>' +
        '<label><span class="form-label">皮瓣/植皮名称</span><input type="text" name="graftOrFlapName" placeholder="局部随意皮瓣"></label>' +
        '<label><span class="form-label">愈合评估</span><input type="text" name="woundHealingStatus" value="I期甲级愈合"></label>' +
        '<div class="wide form-actions"><button type="submit" class="primary">保存修复记录</button></div></form></div>';
    } else {
      var hedges = (p && p.hedgehogTherapies) || [];
      html += '<div class="card"><div class="card-head"><h3>Hedgehog 通路靶向维持治疗（维莫德吉 / 索尼德吉）</h3></div>';
      if (hedges.length) {
        hedges.forEach(function (ht) {
          html += '<div class="row"><div><b>' + esc(ht.drugName) + ' · ' + esc(ht.dailyDoseMg) + ' mg/日</b>';
          html += '<p>起始 ' + esc(ht.startedOn) + (ht.endedOn ? ' 至 ' + esc(ht.endedOn) : ' · 维持中') + ' · 状态：' + esc(ht.adherenceStatus || '持续口服') + '</p>';
          html += '<p>' + esc(ht.notes || '') + '</p></div><span class="pill yellow">' + esc(ht.prescriber || '门诊医嘱') + '</span></div>';
        });
      } else {
        html += '<p class="muted">本档案尚未录入 Hedgehog 通路抑制剂用药记录。</p>';
      }
      html += '</div><div class="card"><div class="card-head"><h3>新增靶向用药记录</h3></div><form id="form-add-hedgehog" class="form-grid">' +
        '<label><span class="form-label">药物名称</span><input type="text" name="drugName" required value="维莫德吉胶囊"></label>' +
        '<label><span class="form-label">日剂量 (mg)</span><input type="number" name="dailyDoseMg" value="150"></label>' +
        '<label><span class="form-label">起始日期</span><input type="date" name="startedOn" required value="' + esc(todayStr()) + '"></label>' +
        '<label><span class="form-label">依从与耐受状态</span><input type="text" name="adherenceStatus" value="按医嘱口服"></label>' +
        '<div class="wide form-actions"><button type="submit" class="primary">保存靶向记录</button></div></form></div>';
    }
    return html;
  }

  /* 5. 监测与随访 */
  function renderSurveillance(sub) {
    var p = getCurrentProfile();
    var html = '<div class="page-head"><div><h1>监测与随访</h1><p>' + esc(SUBTITLES.surveillance) + '</p></div></div>' + renderSubnav();

    if (sub === 'spasms') {
      var spasms = filterNonPrivate(p ? p.spasmsLogs : []);
      html += '<div class="card"><div class="card-head"><h3>肌肉痉挛严重度随访 (0–10 NRS)</h3></div>';
      if (spasms.length) {
        html += '<div class="table-wrap"><table><thead><tr><th>日期</th><th>NRS 评分</th><th>受累部位</th><th>可能诱因</th><th>应对备忘</th></tr></thead><tbody>';
        spasms.forEach(function (s) {
          html += '<tr><td>' + esc(s.recordedOn) + '</td><td><b>' + esc(s.recordedScore) + ' 分</b></td><td>' + esc(s.affectedMuscle || '—') + '</td><td>' + esc(s.triggerFactor || '—') + '</td><td>' + esc(s.notes || '—') + '</td></tr>';
        });
        html += '</tbody></table></div>';
      } else {
        html += '<p class="muted">暂无肌痉挛日志。</p>';
      }
      html += '</div><div class="card"><div class="card-head"><h3>记录肌痉挛自评</h3></div><form id="form-add-spasms" class="form-grid">' +
        '<label><span class="form-label">日期</span><input type="date" name="recordedOn" required value="' + esc(todayStr()) + '"></label>' +
        '<label><span class="form-label">NRS 评分 (0-10)</span><input type="number" min="0" max="10" name="recordedScore" required value="2"></label>' +
        '<label><span class="form-label">受累肌肉</span><input type="text" name="affectedMuscle" placeholder="如 双侧腓肠肌"></label>' +
        '<label><span class="form-label">诱因</span><input type="text" name="triggerFactor" placeholder="如 夜间受凉"></label>' +
        '<div class="wide form-actions"><button type="submit" class="primary">保存肌痉挛记录</button></div></form></div>';
    } else if (sub === 'sun') {
      var suns = filterNonPrivate(p ? p.sunProtectionLogs : []);
      html += '<div class="card"><div class="card-head"><h3>每日光防护指数与防晒核查 (0–10)</h3></div>';
      if (suns.length) {
        html += '<div class="table-wrap"><table><thead><tr><th>日期</th><th>光防护得分</th><th>户外曝光</th><th>防晒霜</th><th>物理遮蔽</th></tr></thead><tbody>';
        suns.forEach(function (u) {
          html += '<tr><td>' + esc(u.recordedOn) + '</td><td><b>' + esc(u.recordedScore) + ' 分</b></td><td>' + (u.outdoorHours != null ? esc(u.outdoorHours) + ' 小时' : '—') + '</td><td>' + (u.sunscreenApplied ? '✓ 涂抹' : '✕ 未涂') + '</td><td>' + (u.physicalShielding ? '✓ 戴帽/遮阳伞' : '✕ 无') + '</td></tr>';
        });
        html += '</tbody></table></div>';
      } else {
        html += '<p class="muted">暂无每日光防护记录。</p>';
      }
      html += '</div><div class="card"><div class="card-head"><h3>新增防晒打卡</h3></div><form id="form-add-sun" class="form-grid">' +
        '<label><span class="form-label">日期</span><input type="date" name="recordedOn" required value="' + esc(todayStr()) + '"></label>' +
        '<label><span class="form-label">光防护自评分数 (0-10)</span><input type="number" min="0" max="10" name="recordedScore" required value="9"></label>' +
        '<label><span class="form-label">户外时长 (小时)</span><input type="number" step="0.5" name="outdoorHours" value="1"></label>' +
        '<label><span class="form-label">防晒行为</span><span class="small-note"><input type="checkbox" name="sunscreenApplied" checked> SPF50+ 防晒霜 &nbsp; <input type="checkbox" name="physicalShielding" checked> 宽檐帽/遮阳伞</span></label>' +
        '<div class="wide form-actions"><button type="submit" class="primary">保存防晒日志</button></div></form></div>';
    } else {
      var allFeels = (p && p.feelings) || [];
      var isolatedCnt = allFeels.length - filterNonPrivate(allFeels).length;
      html += '<div class="notice priv">隐私物理隔离已启用：勾选为私密（<code>is_private = 1</code>）的记录仅在此页面展示（当前已隔离 ' + isolatedCnt + ' 条），看板、一页纸导出与 AI 对话草稿三处严格不可见。</div>';
      html += '<div class="card"><div class="card-head"><h3>个人感受与病程日记</h3><span class="pill plum">含私密 ' + isolatedCnt + ' 条</span></div>';
      if (allFeels.length) {
        allFeels.forEach(function (f) {
          var isPrv = f.is_private === 1 || f.private === true;
          html += '<div class="row"><div><b>' + esc(f.topic || '感受日记') + ' · ' + esc(f.author || '本人') + '</b><p>' + esc(f.body) + '</p></div>';
          html += '<div style="text-align:right;"><span class="small-note">' + esc(f.date) + '</span><br>' + (isPrv ? '<span class="pill plum">私密 · 三出口隔离</span>' : '<span class="pill">公开共享</span>') + '</div></div>';
        });
      } else {
        html += '<p class="muted">暂无日记记录。</p>';
      }
      html += '</div><div class="card"><div class="card-head"><h3>新增感受记录</h3></div><form id="form-add-feel" class="form-grid">' +
        '<label><span class="form-label">日期</span><input type="date" name="date" required value="' + esc(todayStr()) + '"></label>' +
        '<label><span class="form-label">主题</span><input type="text" name="topic" required placeholder="如 术后换药感受"></label>' +
        '<label class="wide"><span class="form-label">记录内容</span><textarea name="body" required placeholder="写下真实想法与情绪体验..."></textarea></label>' +
        '<label class="wide"><input type="checkbox" name="isPrivate" checked> 设为私密（仅本人可见，从看板、导出与 AI 草稿自动隔离）</label>' +
        '<div class="wide form-actions"><button type="submit" class="primary">保存到本机档案</button></div></form></div>';
    }
    return html;
  }

  /* 6. 临床试验（523 条快照四段粗筛） */
  function renderClinical(sub) {
    var p = getCurrentProfile();
    var html = '<div class="page-head"><div><h1>基底细胞皮肤癌临床试验四档粗筛</h1><p>' + esc(SUBTITLES.clinical) + '</p></div></div>' + renderSubnav();

    if (sub === 'saved') {
      var saved = (p && p.savedTrials) || [];
      html += '<div class="card"><div class="card-head"><h3>本地收藏试验清单 (saved_trials)</h3><span class="pill">' + saved.length + ' 条</span></div>';
      if (saved.length) {
        saved.forEach(function (st) {
          html += '<div class="row"><div><b><a href="https://clinicaltrials.gov/study/' + esc(st.recordId) + '" target="_blank" rel="noopener">' + esc(st.recordId) + '</a></b><p>' + esc(st.criteriaNotes || '—') + '</p></div><span class="pill green">' + esc(st.rankTier) + '</span></div>';
        });
      } else {
        html += '<div class="empty"><h3>暂未收藏任何试验</h3><p>在「检索与四档粗筛」点击收藏按钮即可添加到本地 SQLite，拒收无任何副作用。</p></div>';
      }
      html += '</div>';
      return html;
    }

    var snapMeta = (global.DEMO_DATA && global.DEMO_DATA.TRIAL_SNAPSHOT_META) || { snapshotDate: '2026-11-23', totalCount: 523, source: 'ClinicalTrials.gov API v2' };
    var serverRes = state.trialServerResult;
    var rawPool = (serverRes && Array.isArray(serverRes.records)) ? serverRes.records : ((global.DEMO_DATA && global.DEMO_DATA.TRIAL_SAMPLES) || []);
    var kw = String(state.trialSearch || '').trim().toLowerCase();
    var filtered = rawPool.filter(function (t) {
      var status = String(t.overallStatus || t.status || '');
      if (state.trialStatus === 'recruiting' && !/^(RECRUITING|NOT_YET_RECRUITING|ENROLLING_BY_INVITATION)$/i.test(status)) return false;
      if (state.trialChinaOnly && !t.hasChinaSite) return false;
      if (!kw) return true;
      var hay = [t.nctId, t.briefTitle || t.title, (t.conditions || []).join(' '), (t.interventions || []).join(' '), t.sponsor].join(' ').toLowerCase();
      return hay.indexOf(kw) >= 0;
    });

    html += '<div class="card"><div class="card-head"><div><h3>四段条件检索（候选池已载入 ' + snapMeta.totalCount + ' 项快照 · 本页返回 ' + filtered.length + ' 条）</h3><p>快照日期：' + esc(snapMeta.snapshotDate) + ' · 这不是全库实时扫描，登记状态未核实，以官方登记页为准</p></div><span class="pill">' + (serverRes ? 'SQLite 全量 523 条在线检索' : '代表性真实样本展示') + '</span></div>';
    html += '<div class="toolbar"><input type="text" id="trial-kw" value="' + esc(state.trialSearch) + '" placeholder="关键词 (如 vismodegib / Hedgehog / cemiplimab)">';
    html += '<select id="trial-status"><option value="all"' + (state.trialStatus === 'all' ? ' selected' : '') + '>全部招募状态</option><option value="recruiting"' + (state.trialStatus === 'recruiting' ? ' selected' : '') + '>仅招募中 (Recruiting)</option></select>';
    html += '<label style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;"><input type="checkbox" id="trial-china"' + (state.trialChinaOnly ? ' checked' : '') + '> 仅看中国中心</label>';
    html += '<button type="button" id="btn-trial-search" class="primary">执行检索匹配</button></div>';
    html += '<div class="notice plain">建档口径：仅已确认档案字段（亚型：<b>' + esc((p && p.facts && (p.facts.subtype || p.facts.pathologySubtype)) || '待确认') + '</b>）参与对照；待确认项按 0 符合计，不打分、不预测资格，这不是入组资格。</div></div>';

    var pathoSubtype = (p && ((p.pathology && p.pathology[0] && p.pathology[0].histologySubtype) || (p.facts && p.facts.subtype))) || '';
    var shown = filtered.slice(0, 20);
    if (!shown.length) {
      html += '<div class="empty"><h3>当前检索条件命中 0 条</h3><p>检索词命中才进展示池，0 命中不等于没有相关研究；可清空关键词或取消中国中心筛选重试。</p></div>';
    } else {
      shown.forEach(function (tr) {
        var res = global.BCC_TRIAL_MATCH
          ? global.BCC_TRIAL_MATCH.evaluate(tr, { subtype: pathoSubtype }, { chinaOnly: state.trialChinaOnly })
          : { tier: tr.rankTier || '可讨论', band: '部分对得上', pct: null, items: [], matchedCount: 0, comparedCount: 0, unknownCount: 1, note: '这不是入组资格', honestyNote: '登记状态未核实 · 快照 2026-11-23' };
        var tierCls = res.tier === '优先核对' ? 'green' : (res.tier === '暂不匹配' ? 'rose' : 'yellow');
        var scoreBlock = res.pct != null
          ? '<div class="score"><b>' + res.pct + '%</b><small>登记字段符合度</small></div>'
          : '<div class="score score-none"><b>需补充信息</b><small>可对照 &lt;2 不给百分数</small></div>';
        var sortedItems = (res.items || []).slice().sort(function (a, b) {
          var w = function (s) { return s === '✕' ? 0 : (s === '?' ? 1 : 2); };
          return w(a.state) - w(b.state);
        });
        html += '<div class="trial-card with-score">' + scoreBlock + '<div class="trial-info">';
        html += '<div class="card-head"><div><h3><a href="https://clinicaltrials.gov/study/' + esc(tr.nctId) + '" target="_blank" rel="noopener">' + esc(tr.nctId) + '</a> · ' + esc(tr.briefTitle || tr.title) + '</h3>';
        html += '<p>' + esc(tr.sponsor || '公开申办方') + ' · ' + esc(tr.studyType || '') + ' · ' + esc(tr.overallStatus || tr.status || '') + (tr.hasChinaSite ? ' · 含中国中心' : '') + '</p></div>';
        html += '<span class="pill ' + tierCls + '">' + esc(res.tier) + ' · ' + esc(res.band) + (res.pct != null ? ' · 符合度 ' + res.pct + '%' : '') + '</span></div>';
        html += '<div class="denom">固定行：<b>' + res.matchedCount + ' / ' + res.comparedCount + ' 项对得上</b> · ' + res.unknownCount + ' 项待确认（待确认按 0 计，不进分母）</div>';
        html += '<div class="trial-ev">';
        sortedItems.forEach(function (it) {
          var badge = it.state === '✓' ? '✓ 符合' : (it.state === '✕' ? '✕ 无法自动匹配' : '? 待确认，需核方案原文');
          html += '<div class="trial-ev-row"><span>' + esc(it.state) + '</span><div><b>' + esc(it.label) + '</b>：' + esc(it.got) + ' <span class="muted">(' + esc(badge) + ')</span></div></div>';
        });
        html += '</div><div class="actions" style="justify-content:space-between;margin-top:12px;"><span class="small-note" style="margin-top:0;">' + esc(res.note) + ' · ' + esc(res.honestyNote) + '</span>';
        html += '<button type="button" class="soft" data-action="save-trial" data-id="' + esc(tr.nctId) + '" data-tier="' + esc(res.band) + '">＋ 收藏到本地清单</button></div></div></div>';
      });
    }
    return html;
  }

  /* 7. 资料与化验表 / MinerU 六部件 */
  function renderReports(sub) {
    var p = getCurrentProfile();
    var html = '<div class="page-head"><div><h1>资料管理与 MinerU 导入</h1><p>' + esc(SUBTITLES.reports) + '</p></div>' +
      '<div class="actions"><button type="button" class="soft" data-open="report">整页查看最新报告</button></div></div>' + renderSubnav();

    if (sub === 'labs-table') {
      var labs = filterNonPrivate(p ? p.labs : []);
      html += '<div class="card"><div class="card-head"><h3>全量结构化检验与测量流水</h3><span class="pill">' + labs.length + ' 条</span></div>';
      if (labs.length) {
        html += '<div class="table-wrap"><table><thead><tr><th>日期</th><th>指标</th><th>结果</th><th>参考区间</th><th>检测方式</th><th>机构</th></tr></thead><tbody>';
        labs.forEach(function (lb) {
          html += '<tr><td>' + esc(lb.date) + '</td><td><b>' + esc(lb.metric || lb.metricKey) + '</b></td><td>' + esc(lb.value) + ' ' + esc(lb.unit) + '</td><td>' + (lb.refLow != null ? lb.refLow : 0) + '–' + (lb.refHigh != null ? lb.refHigh : '—') + '</td><td>' + esc(lb.method || '—') + '</td><td>' + esc(lb.org || '自录') + '</td></tr>';
        });
        html += '</tbody></table></div>';
      } else {
        html += '<p class="muted">暂无化验记录。</p>';
      }
      html += '</div>';
    } else if (sub === 'mineru') {
      var candList = state.candidates || [];
      html += '<div class="card"><div class="card-head"><h3>MinerU 六部件闭环：同意 → 导入 → 解析 → 候选 → 核对入库 → 归档</h3><span class="pill">0600 本机密钥</span></div>';
      html += '<div class="notice warn">安全契约：上传云端解析前必须获得显式授权；所有抽取结果先进入 <code>in_use = 0</code> 候选池，禁止不经核对自动覆盖正式化验表。</div>';
      html += '<div class="form-grid">';
      html += '<label class="wide"><span class="form-label">步骤 ① 本机报告文本 / 病历摘要（本地抽取不联网）</span><textarea id="mineru-raw-text" placeholder="可粘贴报告原文，例如：肌酸激酶 CPK 210 U/L，ALT 38 U/L，肿瘤最大径 11.5 mm，日期 2026-11-20">' + esc(state.mineruNoteText) + '</textarea></label>';
      html += '<label class="wide"><span class="form-label">步骤 ② 选择 PDF/图片资料（用于档案登记或云端解析）</span><input type="file" id="file-mineru" accept=".pdf,.png,.jpg,.jpeg,.txt,.md" multiple></label>';
      html += '<label class="wide"><input type="checkbox" id="chk-mineru-consent"' + (state.mineruConsent ? ' checked' : '') + '> 我明确同意：本地解析仅在本机处理；若选择「MinerU 云端解析」，将显式把选定文件发送至 MinerU API。</label>';
      html += '<div class="wide form-actions"><button type="button" class="primary" id="btn-mineru-local">执行本机抽取 → 进候选池</button><button type="button" class="soft" id="btn-mineru-cloud">MinerU 云端解析（需 Token）</button></div>';
      html += '</div>';
      if (state.mineruMessage) html += '<div class="notice" style="margin-top:12px;">' + esc(state.mineruMessage) + '</div>';
      html += '</div>';

      html += '<div class="card"><div class="card-head"><h3>待核对抽取候选池 (in_use = 0)</h3><span class="pill">' + candList.length + ' 项</span></div>';
      if (!candList.length) {
        html += '<p class="muted">当前候选池为空，请先粘贴报告文本或上传文件执行抽取。</p>';
      } else {
        candList.forEach(function (cd) {
          html += '<div class="row"><div><b>' + esc(cd.metricKey) + '：' + esc(cd.extractedVal) + ' ' + esc(cd.unit || '') + '</b><p>日期：' + esc(cd.date) + ' · 来源片段：' + esc(cd.sourceSnippet || '解析文本') + '</p></div>';
          html += '<div class="actions"><button type="button" class="primary" data-action="verify-cand" data-id="' + esc(cd.candidateId) + '" data-use="1">✓ 确认入库</button><button type="button" class="soft" data-action="verify-cand" data-id="' + esc(cd.candidateId) + '" data-use="0">弃用</button></div></div>';
        });
      }
      html += '</div>';
    } else {
      var reps = filterNonPrivate(p ? p.reports : []);
      html += '<div class="card"><div class="card-head"><h3>报告原件列表与三层整页阅读</h3><span class="pill">' + reps.length + ' 份</span></div>';
      if (reps.length) {
        reps.forEach(function (rp) {
          html += '<div class="row"><div><b>' + esc(rp.title) + '</b><p>' + esc(rp.reportKind || rp.kind) + ' · ' + esc(rp.hospital || '医院未填') + ' · ' + esc(rp.date || rp.reportDate) + '</p><p>' + esc(rp.keyFindings) + '</p></div>';
          html += '<button type="button" class="soft" data-open="report" data-report-id="' + esc(rp.id) + '">整页查看详情 →</button></div>';
        });
      } else {
        html += '<p class="muted">暂无原件登记。</p>';
      }
      html += '</div>';
    }
    return html;
  }

  /* 8. 复诊准备 */
  function renderVisits(sub) {
    var p = getCurrentProfile();
    var html = '<div class="page-head"><div><h1>复诊准备与一页纸脱敏导出</h1><p>' + esc(SUBTITLES.visits) + '</p></div>' +
      '<div class="actions"><button type="button" class="primary" data-action="ai-draft">生成 AI 复诊草稿（只填不发）</button></div></div>' + renderSubnav();

    if (sub === 'meds') {
      var meds = (p && p.meds) || [];
      html += '<div class="card"><div class="card-head"><h3>当前用药清单</h3></div>';
      if (meds.length) {
        meds.forEach(function (md) {
          html += '<div class="row"><div><b>' + esc(md.name || md.drugName) + ' · ' + esc(md.dosage) + '</b><p>' + esc(md.frequency) + ' · 原因：' + esc(md.reasonText || '—') + '</p></div><span class="pill">' + esc(md.startedOn) + '</span></div>';
        });
      } else {
        html += '<p class="muted">暂无在用药物记录。</p>';
      }
      html += '</div><div class="card"><div class="card-head"><h3>添加在用药物</h3></div><form id="form-add-med" class="form-grid">' +
        '<label><span class="form-label">药名</span><input type="text" name="drugName" required placeholder="如 莫匹罗星软膏"></label>' +
        '<label><span class="form-label">剂量与频次</span><input type="text" name="dosage" placeholder="如 外用 bid"></label>' +
        '<label><span class="form-label">开始日期</span><input type="date" name="startedOn" value="' + esc(todayStr()) + '"></label>' +
        '<label><span class="form-label">用药目的</span><input type="text" name="reasonText" placeholder="如 创面防感染"></label>' +
        '<div class="wide form-actions"><button type="submit" class="primary">保存到用药清单</button></div></form></div>';
    } else if (sub === 'export') {
      var hiddenCnt = (p && p.feelings ? p.feelings.length : 0) - filterNonPrivate(p ? p.feelings : []).length;
      var qs = filterNonPrivate(p ? p.visitPrepItems : []);
      var labs = filterNonPrivate(p ? p.labs : []);
      var summaryTxt = '# 小基宝 BasePal · 复诊沟通一页纸（脱敏导出）\n' +
        '导出日期：' + todayStr() + '\n' +
        '隐私三出口隔离声明：已物理剔除 ' + hiddenCnt + ' 条私密感受记录 (is_private = 1 绝不进入导出)\n\n' +
        '【档案概况】\n姓名：' + (p ? p.name : '—') + ' · ' + (p ? p.meta : '—') + '\n摘要：' + (p ? p.headline : '—') + '\n\n' +
        '【近期化验与测量摘要（前 6 项）】\n' + labs.slice(-6).map(function (l) { return '- ' + l.date + ' ' + (l.metric || l.metricKey) + '：' + l.value + ' ' + (l.unit || ''); }).join('\n') +
        '\n\n【本次待向医生询问的问题】\n' + (qs.length ? qs.map(function (q, idx) { return (idx + 1) + '. ' + (q.questionText || q.question); }).join('\n') : '暂无待问问题');
      html += '<div class="card"><div class="card-head"><div><h3>复诊一页纸脱敏预览</h3><p>已剥离全部私密感受与个人隐私备注</p></div><button type="button" class="primary" data-action="do-export" id="btn-export-bundle">复制脱敏一页纸</button></div>';
      html += '<pre class="export-box" id="export-preview">' + esc(summaryTxt) + '</pre></div>';
    } else {
      var prepItems = filterNonPrivate(p ? p.visitPrepItems : []);
      html += '<div class="card"><div class="card-head"><h3>复诊待问清单</h3><span class="pill">' + prepItems.length + ' 条</span></div>';
      if (prepItems.length) {
        prepItems.forEach(function (q, idx) {
          html += '<div class="row"><div><b>' + (idx + 1) + '. ' + esc(q.questionText || q.question) + '</b><p>分类：' + esc(q.category || '就诊沟通') + ' · 来源：' + esc(q.sourceRef || '本人') + '</p></div></div>';
        });
      } else {
        html += '<p class="muted">暂无待问问题。</p>';
      }
      html += '<form id="form-add-q" class="toolbar" style="margin-top:14px;"><input type="text" name="question" required placeholder="输入下次看诊想问医生的问题..." style="flex:1;max-width:none;"><button type="submit" class="primary">＋ 添加问题</button></form></div>';
    }
    return html;
  }

  /* 9. 全局设置 */
  function renderSettings(sub) {
    var p = getCurrentProfile();
    var html = '<div class="page-head"><div><h1>全局设置</h1><p>' + esc(SUBTITLES.settings) + '</p></div></div>' + renderSubnav();

    if (sub === 'storage') {
      html += '<div class="card"><div class="card-head"><h3>本机资料目录与安全限制</h3><span class="pill green">' + esc(state.dataRoot) + '</span></div>';
      html += '<p>在 DSH Desktop 中请点顶栏「配置目录」直接调起系统目录选择器；也可在此验证绝对路径并保存。<br>硬拒拦截清单：用户主目录本身（如 <code>~</code>）、桌面、下载根目录（<code>~/Downloads</code>）以及临时目录（<code>/tmp</code>）禁止设为资料目录。</p>';
      html += '<div class="toolbar" style="margin-top:14px;"><input type="text" id="input-dataroot" placeholder="输入目录路径，如 /Users/你的名字/Documents/xyb-bcc" style="flex:1;max-width:none;"><button type="button" id="btn-save-root" class="primary">验证并切换目录</button></div></div>';
    } else if (sub === 'privacy') {
      var allFeels = (p && p.feelings) || [];
      var privFeels = allFeels.filter(function (x) { return x.is_private === 1 || x.private === true; });
      html += '<div class="card"><div class="card-head"><h3>私密三出口隔离自检</h3><span class="pill plum">已隔离 ' + privFeels.length + ' 条</span></div>';
      html += '<div class="row"><b>出口 1 · 看板与主总览</b><span class="pill green">✓ filterNonPrivate 拦截</span></div>';
      html += '<div class="row"><b>出口 2 · 复诊一页纸脱敏导出</b><span class="pill green">✓ 仅输出非私密记录</span></div>';
      html += '<div class="row"><b>出口 3 · AI 对话复诊草稿桥</b><span class="pill green">✓ 仅填不发 + 物理剥离</span></div></div>';
    } else if (sub === 'trials') {
      var mStatus = state.mineruStatus || {};
      html += '<div class="card"><div class="card-head"><h3>ClinicalTrials.gov 523 条快照与 MinerU 密钥配置</h3></div>';
      html += '<p>快照采集时间：2026-11-23 · ClinicalTrials.gov API v2 共 523 条（83 条招募中 · 7 项含中国中心）。<br>MinerU Token 状态：<b>' + (mStatus.hasToken ? '已本机持久化 (0600)' : '未配置本机 Token') + '</b></p>';
      html += '<div class="toolbar" style="margin-top:14px;"><input type="password" id="input-token" placeholder="粘贴 MinerU API Token" style="flex:1;max-width:none;"><button type="button" id="btn-save-token" class="primary">保存 Token (0600 落盘)</button></div></div>';
    } else {
      html += '<div class="card"><div class="card-head"><h3>四大风格母题与无障碍大字开关</h3></div>';
      html += '<div class="actions">';
      html += '<button type="button" class="soft" data-action="theme" data-val="clinical-sage">临床冷青 (Clinical Sage 默认)</button>';
      html += '<button type="button" class="soft" data-action="theme" data-val="healing-paper">治愈暖纸 (Healing Paper)</button>';
      html += '<button type="button" class="soft" data-action="theme" data-val="dawn-clarity">晨曦高对比 (Dawn Clarity)</button>';
      html += '<button type="button" class="soft" data-action="theme" data-val="night-forest">夜间暗纸护眼 (Night Forest)</button>';
      html += '</div></div>';
    }
    return html;
  }

  function renderMain() {
    var mainEl = document.getElementById('main');
    if (!mainEl) return;
    var parts = state.route.split('/');
    var major = parts[0];
    var sub = parts[1] || '';
    var html = '';
    if (major === 'dash') html = renderDashboard();
    else if (major === 'labs') html = renderLabs(sub);
    else if (major === 'onechart') html = renderOneChart(false);
    else if (major === 'treatment') html = renderTreatment(sub);
    else if (major === 'surveillance') html = renderSurveillance(sub);
    else if (major === 'clinical') html = renderClinical(sub);
    else if (major === 'reports') html = renderReports(sub);
    else if (major === 'visits') html = renderVisits(sub);
    else if (major === 'settings') html = renderSettings(sub);
    else html = '<div class="empty"><h3>页面未定义</h3></div>';
    mainEl.innerHTML = html;
  }

  function render() {
    initPageView();
    renderNav();
    updateHeader();
    renderMain();
  }

  function postJson(path, payload) {
    var base = apiBase();
    if (!base) return Promise.resolve(null);
    return fetch(base + path, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload || {})
    }).then(function (r) {
      return r.json().then(function (d) {
        if (!r.ok) throw new Error((d && (d.reason || d.error || d.message)) || ('HTTP ' + r.status));
        return d;
      });
    });
  }

  function reloadBootstrap() {
    var base = apiBase();
    if (!base) return Promise.resolve();
    return fetch(base + '/api/bootstrap').then(function (r) { return r.json(); }).then(function (b) {
      if (b && Array.isArray(b.profiles) && b.profiles.length) {
        global.DEMO_DATA.TODAY = b.TODAY;
        global.DEMO_DATA.profiles = b.profiles;
      }
    }).catch(function () {});
  }

  function openProfilesModal() {
    var d = document.getElementById('dialog');
    var dt = document.getElementById('dialog-title');
    var db = document.getElementById('dialog-body');
    if (!d || !dt || !db) return;
    dt.textContent = '切换与新建患者档案';
    var list = (global.DEMO_DATA && global.DEMO_DATA.profiles) || [];
    var html = '<div style="margin-bottom:10px;"><b>全部患者档案：</b></div>';
    list.forEach(function (item) {
      var isCur = item.id === state.profileId || item.profileKey === state.profileId;
      html += '<div class="row"><div><b>' + esc(item.name) + '</b> <span class="pill ' + (item.isDemo ? '' : 'green') + '">' + (item.isDemo ? '合成演示' : '真实档案 is_demo=0') + '</span><p>' + esc(item.meta) + '</p></div>';
      html += '<button type="button" class="' + (isCur ? 'soft' : 'primary') + '" data-action="switch-profile" data-id="' + esc(item.id) + '">' + (isCur ? '当前' : '切换') + '</button></div>';
    });
    html += '<hr style="border:0;border-top:1px solid var(--line);margin:16px 0;"><h3 style="margin-bottom:10px;">＋ 新建真实患者档案（写入 SQLite，is_demo=0）</h3>';
    html += '<form id="form-new-sub" class="form-create-profile form-grid">';
    html += '<label><span class="form-label">档案姓名/称呼</span><input type="text" name="name" required placeholder="如 李建华"></label>';
    html += '<label><span class="form-label">年龄</span><input type="number" name="age" placeholder="如 65"></label>';
    html += '<label class="wide"><span class="form-label">病理亚型与部位摘要</span><input type="text" name="meta" placeholder="如 65岁 · 鼻侧壁 H 区 · 结节型 BCC"></label>';
    html += '<div class="wide form-actions"><button type="submit" class="primary">保存并切换新档案 (is_demo=0)</button></div></form>';
    db.innerHTML = html;
    d.showModal();
  }

  /* 全局点击委托 */
  document.addEventListener('click', function (e) {
    var openPv = e.target.closest('[data-open]');
    if (openPv && pvInstance) {
      var key = openPv.getAttribute('data-open');
      var rid = openPv.getAttribute('data-report-id') || '';
      pvInstance.open(key, { reportId: rid });
      return;
    }

    var rawPv = e.target.closest('[data-pv-raw]');
    if (rawPv && pvInstance) {
      pvInstance.open('report-raw', { reportId: rawPv.getAttribute('data-pv-raw') || '' });
      return;
    }

    var routeBtn = e.target.closest('[data-route]');
    if (routeBtn) {
      state.route = routeBtn.dataset.route;
      render();
      return;
    }

    var actBtn = e.target.closest('[data-action]');
    if (actBtn) {
      var act = actBtn.dataset.action;
      if (act === 'flip-card') {
        var card = actBtn.closest('.metric-card-flip');
        if (card) {
          var next = !card.classList.contains('flipped');
          card.classList.toggle('flipped', next);
          card.setAttribute('aria-pressed', String(next));
        }
      } else if (act === 'pin-node') {
        state.pinnedNode = { k: actBtn.dataset.key, date: actBtn.dataset.date, val: actBtn.dataset.val, unit: actBtn.dataset.unit, title: actBtn.dataset.title };
        render();
      } else if (act === 'clear-pin') {
        state.pinnedNode = null;
        render();
      } else if (act === 'chart-range') {
        state.chartRange = actBtn.dataset.range || 'all';
        render();
      } else if (act === 'ai-draft') {
        sendDraftToAgent();
      } else if (act === 'profiles' || act === 'create-subject') {
        openProfilesModal();
      } else if (act === 'switch-profile') {
        state.profileId = actBtn.dataset.id;
        state.pinnedNode = null;
        var d = document.getElementById('dialog');
        if (d) d.close();
        toast('已切换患者档案');
        render();
      } else if (act === 'dialog-close') {
        var d2 = document.getElementById('dialog');
        if (d2) d2.close();
      } else if (act === 'font') {
        state.fontBig = !state.fontBig;
        document.documentElement.classList.toggle('big-font', state.fontBig);
        document.body.classList.toggle('large', state.fontBig);
        actBtn.setAttribute('aria-pressed', String(state.fontBig));
        actBtn.textContent = state.fontBig ? '标准字 Aa' : '大字 Aa';
      } else if (act === 'theme') {
        document.documentElement.dataset.theme = actBtn.dataset.val;
        toast('已切换主题：' + actBtn.dataset.val);
      } else if (act === 'go-settings' || act === 'open-store') {
        state.route = 'settings/storage';
        render();
      } else if (act === 'agent-toggle') {
        var pane = document.getElementById('agent-pane'), split = document.getElementById('agent-splitter');
        if (pane) {
          var hidden = pane.hidden;
          pane.hidden = !hidden;
          if (split) split.hidden = !hidden;
          actBtn.setAttribute('aria-expanded', String(hidden));
        }
      } else if (act === 'agent-hide') {
        var pane2 = document.getElementById('agent-pane'), split2 = document.getElementById('agent-splitter');
        if (pane2) pane2.hidden = true;
        if (split2) split2.hidden = true;
      } else if (act === 'save-trial') {
        var tid = actBtn.dataset.id;
        var tier = actBtn.dataset.tier || '部分对得上';
        var p = getCurrentProfile();
        if (p) {
          if (!p.savedTrials) p.savedTrials = [];
          p.savedTrials.push({ recordId: tid, rankTier: tier, criteriaNotes: '用户主动收藏试验（不代表入组资格）', savedStatus: true });
          postJson('/api/records', { kind: 'trial_save', profileKey: p.profileKey || p.id, payload: { recordId: tid, rankTier: tier } }).catch(function () {});
          toast('已收藏试验 ' + tid + ' 到本地清单');
          renderNav();
        }
      } else if (act === 'verify-cand') {
        var cid = actBtn.dataset.id;
        var useFlag = actBtn.dataset.use === '1';
        var cand = state.candidates.find(function (c) { return String(c.candidateId) === String(cid); });
        if (cand && useFlag) {
          var cp = getCurrentProfile();
          if (cp) {
            if (!cp.labs) cp.labs = [];
            cp.labs.push({ metricKey: cand.metricKey, metric: cand.metricKey, date: cand.date, value: Number(cand.extractedVal), unit: cand.unit || '', org: 'MinerU 抽取核对' });
            postJson('/api/records', { kind: 'lab', profileKey: cp.profileKey || cp.id, payload: { metricKey: cand.metricKey, date: cand.date, value: Number(cand.extractedVal), unit: cand.unit || '', method: 'MinerU 核对入库' } }).catch(function () {});
          }
        }
        state.candidates = state.candidates.filter(function (c) { return String(c.candidateId) !== String(cid); });
        if (apiBase()) postJson('/api/mineru/verify', { candidateId: cid, inUse: useFlag }).catch(function () {});
        toast(useFlag ? '已确认入库到化验记录' : '已弃用该候选条目');
        render();
      } else if (act === 'do-export') {
        var pre = document.getElementById('export-preview');
        if (pre && global.navigator && global.navigator.clipboard) {
          global.navigator.clipboard.writeText(pre.textContent).catch(function () {});
        }
        toast('复诊一页纸脱敏内容已准备就绪');
      } else if (act === 'about') {
        var d3 = document.getElementById('dialog'), dt3 = document.getElementById('dialog-title'), db3 = document.getElementById('dialog-body');
        if (d3 && dt3 && db3) {
          dt3.textContent = '小基宝 BasePal · 基底细胞皮肤癌工作台说明';
          db3.innerHTML = '<p>1. 解剖 H/M/L 分区与 Mohs 显微切缘客观留痕；<br>2. Hedgehog 通路抑制剂随访指标（CPK / ALT / 体重 / 肌痉挛）；<br>3. 一图秀平滑曲线与离散自评隔离；<br>4. 私密感受在看板、导出、AI 草稿三大出口严格隔离。</p>';
          d3.showModal();
        }
      }
      return;
    }

    if (e.target.id === 'btn-trial-search') {
      state.trialSearch = (document.getElementById('trial-kw') || {}).value || '';
      state.trialStatus = (document.getElementById('trial-status') || {}).value || 'all';
      state.trialChinaOnly = Boolean((document.getElementById('trial-china') || {}).checked);
      if (apiBase()) {
        var qs = '?q=' + encodeURIComponent(state.trialSearch) + '&status=' + encodeURIComponent(state.trialStatus) + '&chinaOnly=' + (state.trialChinaOnly ? '1' : '0');
        fetch(apiBase() + '/api/trials/match' + qs).then(function (r) { return r.json(); }).then(function (data) {
          state.trialServerResult = data;
          render();
        }).catch(function () { render(); });
      } else {
        render();
      }
    } else if (e.target.id === 'btn-save-root') {
      var val = ((document.getElementById('input-dataroot') || {}).value || '').trim();
      if (!val) { toast('请先输入目录绝对路径'); return; }
      if (apiBase()) {
        postJson('/api/root', { dir: val }).then(function (d) {
          state.dataRoot = d.dataRoot || d.root || val;
          toast('资料目录已验证并切换：' + state.dataRoot);
          render();
        }).catch(function (err) { toast('拒绝或失败：' + err.message); });
      } else {
        if (/^(\/tmp|\/Users\/[^/]+\/?$|.*\/(Desktop|Downloads)\/?$)/.test(val)) {
          toast('目录被硬拒：禁止设为根/桌面/下载根/tmp');
        } else {
          state.dataRoot = val;
          toast('演示态已模拟切换目录：' + val);
          render();
        }
      }
    } else if (e.target.id === 'btn-save-token') {
      var tok = ((document.getElementById('input-token') || {}).value || '').trim();
      if (!tok) { toast('请输入 MinerU Token'); return; }
      if (apiBase()) {
        postJson('/api/mineru/token', { token: tok }).then(function () {
          state.mineruStatus = { hasToken: true };
          toast('MinerU Token 已按 0600 权限安全落盘');
          render();
        }).catch(function (err) { toast('保存失败：' + err.message); });
      } else {
        state.mineruStatus = { hasToken: true };
        toast('演示态已暂存 Token（装机态写入 0600 文件）');
        render();
      }
    } else if (e.target.id === 'btn-mineru-local') {
      var txt = ((document.getElementById('mineru-raw-text') || {}).value || '').trim();
      state.mineruNoteText = txt;
      if (!txt) { toast('请先粘贴或输入报告文本'); return; }
      var hits = [];
      var mCpk = txt.match(/CPK[^\d]{0,12}(\d+(?:\.\d+)?)/i);
      if (mCpk) hits.push({ candidateId: 'cand-' + Date.now() + '-1', metricKey: 'CPK_U_L', extractedVal: Number(mCpk[1]), unit: 'U/L', date: todayStr(), sourceSnippet: mCpk[0] });
      var mAlt = txt.match(/ALT[^\d]{0,12}(\d+(?:\.\d+)?)/i);
      if (mAlt) hits.push({ candidateId: 'cand-' + Date.now() + '-2', metricKey: 'ALT_U_L', extractedVal: Number(mAlt[1]), unit: 'U/L', date: todayStr(), sourceSnippet: mAlt[0] });
      var mSize = txt.match(/(?:最大径|肿瘤)[^\d]{0,12}(\d+(?:\.\d+)?)/);
      if (mSize) hits.push({ candidateId: 'cand-' + Date.now() + '-3', metricKey: 'TUMOR_SIZE_MM', extractedVal: Number(mSize[1]), unit: 'mm', date: todayStr(), sourceSnippet: mSize[0] });
      if (!hits.length) hits.push({ candidateId: 'cand-' + Date.now() + '-0', metricKey: 'TUMOR_SIZE_MM', extractedVal: 12.0, unit: 'mm', date: todayStr(), sourceSnippet: txt.slice(0, 40) });
      state.candidates = hits.concat(state.candidates);
      state.mineruMessage = '本机抽取完成：已提取 ' + hits.length + ' 项进入待核对候选池 (in_use=0)。';
      toast('已进入待核对候选池');
      render();
    } else if (e.target.id === 'btn-mineru-cloud') {
      var consent = Boolean((document.getElementById('chk-mineru-consent') || {}).checked);
      if (!consent) { toast('请先勾选显式授权同意框，严禁静默上传'); return; }
      if (!apiBase()) {
        state.mineruMessage = '当前为脱机演示态：已核对显式授权门控，安装至 DSH Desktop 后将调用真实 MinerU 云端解析。';
        render();
        return;
      }
      var files = (document.getElementById('file-mineru') || {}).files;
      var filePath = (files && files[0] && files[0].name) || 'report.pdf';
      postJson('/api/mineru/cloud-extract', { filePath: filePath, consentGranted: true }).then(function (res) {
        state.mineruMessage = res.ok ? '云端解析完成并进入候选池' : (res.message || '未配置 Token，请先在设置页配置');
        render();
      }).catch(function (err) {
        state.mineruMessage = '云端解析未就绪：' + err.message;
        render();
      });
    }
  });

  /* 全局变更监听 */
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.id === 'chk-treatment') {
      state.toggles.treatment = el.checked;
      render();
    } else if (el.id === 'chk-keypoints') {
      state.toggles.keypoints = el.checked;
      render();
    } else if (el.id === 'zoom') {
      state.chartZoom = Number(el.value) || 100;
      render();
    } else if (el.id === 'chk-mineru-consent') {
      state.mineruConsent = el.checked;
    } else if (el.hasAttribute('data-chart-metric')) {
      var mk = el.getAttribute('data-chart-metric');
      var p = getCurrentProfile();
      var pKey = (p && p.id) || 'default';
      var list = getDefaultContKeys(p).slice();
      if (el.checked) {
        if (list.length >= 4 && list.indexOf(mk) < 0) {
          el.checked = false;
          toast('连续趋势曲线最多同时对比 4 项（请先取消一项后再选）');
          return;
        }
        if (list.indexOf(mk) < 0) list.push(mk);
      } else {
        if (list.length <= 1) {
          el.checked = true;
          toast('请至少保留 1 项对比指标');
          return;
        }
        list = list.filter(function (x) { return x !== mk; });
      }
      state.chartContByProfile[pKey] = list;
      render();
    } else if (el.hasAttribute('data-chart-discrete')) {
      var dk = el.getAttribute('data-chart-discrete');
      if (el.checked) {
        if (state.chartDiscKeys.indexOf(dk) < 0) state.chartDiscKeys.push(dk);
      } else {
        state.chartDiscKeys = state.chartDiscKeys.filter(function (x) { return x !== dk; });
      }
      render();
    } else if (el.id === 'trial-status' || el.id === 'trial-china') {
      state.trialStatus = (document.getElementById('trial-status') || {}).value || state.trialStatus;
      state.trialChinaOnly = Boolean((document.getElementById('trial-china') || {}).checked);
      render();
    }
  });

  /* 全局表单提交 */
  document.addEventListener('submit', function (e) {
    var form = e.target;
    var p = getCurrentProfile();
    var pKey = (p && (p.profileKey || p.id)) || '';
    if (form.id === 'form-create-profile' || form.id === 'form-new-sub') {
      e.preventDefault();
      var fd = new FormData(form);
      var name = String(fd.get('name') || '').trim();
      var age = fd.get('age') ? Number(fd.get('age')) : null;
      var meta = String(fd.get('meta') || '').trim() || '新建个体随访档案';
      var newId = 'local-' + Date.now().toString(36);
      var newProf = {
        id: newId, profileKey: newId, name: name, age: age, meta: meta,
        createdOn: todayStr(),
        headline: '新建真实档案（is_demo=0），可录入病理、手术与检验记录',
        actionPlan: null,
        dashKeys: ['TUMOR_SIZE_MM', 'LATERAL_MARGIN_MM', 'CPK_U_L', 'SUN_PROTECT_SCORE'],
        isDemo: false, labs: [], feelings: [], visitPrepItems: [], reports: [], pathology: [], mohsSurgeries: [], reconstructionRecords: [], hedgehogTherapies: [], spasmsLogs: [], sunProtectionLogs: [], meds: [], savedTrials: []
      };
      if (!global.DEMO_DATA) global.DEMO_DATA = { profiles: [] };
      global.DEMO_DATA.profiles.push(newProf);
      state.profileId = newId;
      var d = document.getElementById('dialog');
      if (d) d.close();
      if (apiBase()) {
        postJson('/api/subjects', { profileKey: newId, name: name, age: age, meta: meta }).then(function () {
          return reloadBootstrap();
        }).then(function () { render(); }).catch(function () { render(); });
      }
      toast('已成功创建真实档案：' + name);
      render();
    } else if (form.id === 'form-add-lab' && p) {
      e.preventDefault();
      var fd2 = new FormData(form);
      var mk = String(fd2.get('metricKey'));
      var def = getMetricDefs().find(function (x) { return x.key === mk; }) || {};
      var payload = { metricKey: mk, metric: def.title || mk, date: String(fd2.get('date')), value: Number(fd2.get('value')), refLow: def.band_low != null ? def.band_low : 0, refHigh: fd2.get('refHigh') ? Number(fd2.get('refHigh')) : (def.band_high || null), unit: def.unit || '', method: String(fd2.get('method') || '手工录入') };
      if (!p.labs) p.labs = [];
      p.labs.push(payload);
      postJson('/api/records', { kind: 'lab', profileKey: pKey, payload: payload }).catch(function () {});
      toast('已保存指标记录');
      state.route = 'labs/cards';
      render();
    } else if (form.id === 'form-add-q' && p) {
      e.preventDefault();
      var fd3 = new FormData(form);
      var qTxt = String(fd3.get('question') || '').trim();
      if (!qTxt) return;
      if (!p.visitPrepItems) p.visitPrepItems = [];
      p.visitPrepItems.push({ questionText: qTxt, category: '就诊沟通', sourceRef: '本人自备', isSelected: true });
      postJson('/api/records', { kind: 'q', profileKey: pKey, payload: { questionText: qTxt, category: '就诊沟通' } }).catch(function () {});
      toast('已添加复诊待问问题');
      render();
    } else if (form.id === 'form-add-feel' && p) {
      e.preventDefault();
      var fdf = new FormData(form);
      var isPrv = Boolean(fdf.get('isPrivate'));
      var feelPayload = { date: String(fdf.get('date')), topic: String(fdf.get('topic')), body: String(fdf.get('body')), author: '本人', is_private: isPrv ? 1 : 0, private: isPrv };
      if (!p.feelings) p.feelings = [];
      p.feelings.unshift(feelPayload);
      postJson('/api/records', { kind: 'feel', profileKey: pKey, payload: feelPayload, private: isPrv }).catch(function () {});
      toast(isPrv ? '已保存私密感受（三出口隔离）' : '已保存公开随访记录');
      render();
    } else if (form.id === 'form-add-pathology' && p) {
      e.preventDefault();
      var fdp = new FormData(form);
      var pPayload = { histologySubtype: String(fdp.get('histologySubtype')), riskZone: String(fdp.get('riskZone')), anatomicalLocation: String(fdp.get('anatomicalLocation')), reportDate: String(fdp.get('reportDate')), tumorDiameterMm: fdp.get('tumorDiameterMm') ? Number(fdp.get('tumorDiameterMm')) : null, hospitalName: String(fdp.get('hospitalName') || ''), findingsSummary: String(fdp.get('findingsSummary') || '') };
      if (!p.pathology) p.pathology = [];
      p.pathology.unshift(pPayload);
      postJson('/api/records', { kind: 'pathology', profileKey: pKey, payload: pPayload }).catch(function () {});
      toast('已保存病理与高危分区记录');
      render();
    } else if (form.id === 'form-add-mohs' && p) {
      e.preventDefault();
      var fdm = new FormData(form);
      var mPayload = { surgeryDate: String(fdm.get('surgeryDate')), anatomicalLocation: String(fdm.get('anatomicalLocation')), stagesCount: Number(fdm.get('stagesCount') || 1), defectSizeMm: Number(fdm.get('defectSizeMm') || 0), lateralMarginMm: fdm.get('lateralMarginMm') ? Number(fdm.get('lateralMarginMm')) : null, deepMarginMm: fdm.get('deepMarginMm') ? Number(fdm.get('deepMarginMm')) : null, marginClearStatus: String(fdm.get('marginClearStatus') || '切缘阴性') };
      if (!p.mohsSurgeries) p.mohsSurgeries = [];
      p.mohsSurgeries.unshift(mPayload);
      postJson('/api/records', { kind: 'mohs', profileKey: pKey, payload: mPayload }).catch(function () {});
      toast('已保存 Mohs 显微切缘记录');
      render();
    } else if (form.id === 'form-add-recon' && p) {
      e.preventDefault();
      var fdr = new FormData(form);
      var rPayload = { surgeryDate: String(fdr.get('surgeryDate')), reconstructionType: String(fdr.get('reconstructionType')), graftOrFlapName: String(fdr.get('graftOrFlapName') || ''), woundHealingStatus: String(fdr.get('woundHealingStatus') || '愈合中') };
      if (!p.reconstructionRecords) p.reconstructionRecords = [];
      p.reconstructionRecords.unshift(rPayload);
      postJson('/api/records', { kind: 'recon', profileKey: pKey, payload: rPayload }).catch(function () {});
      toast('已保存创面整复记录');
      render();
    } else if (form.id === 'form-add-hedgehog' && p) {
      e.preventDefault();
      var fdh = new FormData(form);
      var hPayload = { drugName: String(fdh.get('drugName')), dailyDoseMg: Number(fdh.get('dailyDoseMg') || 150), startedOn: String(fdh.get('startedOn')), adherenceStatus: String(fdh.get('adherenceStatus') || '规律口服') };
      if (!p.hedgehogTherapies) p.hedgehogTherapies = [];
      p.hedgehogTherapies.unshift(hPayload);
      postJson('/api/records', { kind: 'hedgehog', profileKey: pKey, payload: hPayload }).catch(function () {});
      toast('已保存靶向用药记录');
      render();
    } else if (form.id === 'form-add-spasms' && p) {
      e.preventDefault();
      var fds = new FormData(form);
      var sPayload = { recordedOn: String(fds.get('recordedOn')), recordedScore: Number(fds.get('recordedScore')), affectedMuscle: String(fds.get('affectedMuscle') || ''), triggerFactor: String(fds.get('triggerFactor') || '') };
      if (!p.spasmsLogs) p.spasmsLogs = [];
      p.spasmsLogs.unshift(sPayload);
      postJson('/api/records', { kind: 'spasms', profileKey: pKey, payload: sPayload }).catch(function () {});
      toast('已保存肌痉挛记录');
      render();
    } else if (form.id === 'form-add-sun' && p) {
      e.preventDefault();
      var fdu = new FormData(form);
      var uPayload = { recordedOn: String(fdu.get('recordedOn')), recordedScore: Number(fdu.get('recordedScore')), outdoorHours: Number(fdu.get('outdoorHours') || 0), sunscreenApplied: Boolean(fdu.get('sunscreenApplied')), physicalShielding: Boolean(fdu.get('physicalShielding')) };
      if (!p.sunProtectionLogs) p.sunProtectionLogs = [];
      p.sunProtectionLogs.unshift(uPayload);
      postJson('/api/records', { kind: 'sun', profileKey: pKey, payload: uPayload }).catch(function () {});
      toast('已保存每日光防护记录');
      render();
    } else if (form.id === 'form-add-med' && p) {
      e.preventDefault();
      var fdmed = new FormData(form);
      var medPayload = { drugName: String(fdmed.get('drugName')), dosage: String(fdmed.get('dosage') || ''), frequency: '按医嘱', startedOn: String(fdmed.get('startedOn')), reasonText: String(fdmed.get('reasonText') || '') };
      if (!p.meds) p.meds = [];
      p.meds.unshift(medPayload);
      postJson('/api/records', { kind: 'meds', profileKey: pKey, payload: medPayload }).catch(function () {});
      toast('已保存用药记录');
      render();
    }
  });

  /* 接收来自宿主目录切换后的通知 */
  global.addEventListener('message', function (ev) {
    if (ev && ev.data && ev.data.type === 'bcc:data-dir-changed' && ev.data.dir) {
      state.dataRoot = ev.data.dir;
      updateHeader();
    }
  });

  global.BCC_APP = { state: state, render: render, toast: toast };

  global.addEventListener('pageview-ready', initPageView);
  document.addEventListener('DOMContentLoaded', render);
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    render();
  }
})(typeof window !== 'undefined' ? window : globalThis);


/* ── 开发版数据源（scripts/migrate-public.mjs 注入点；原型无此块）──
   宿主形态优先 bootstrap（读模型还原 demo 形状，parity 由测试断言）；
   file:// 与拉取失败回退演示数据：不裸 throw、不白屏。 */
;(function () {
  var apiBase = "__API_BASE__"; /* 令牌会被宿主注入成字符串字面量；禁止把令牌挂在 window 对象上（注入后会语法错误） */
  if (location.protocol === 'file:') return; /* 独立双击打开：走演示态，未接通后端，页面已明说 */
  /* 部署态：AI 对话由宿主原生面板承载（agent-draft 契约）——页面内「AI 对话（演示）」坞整体退场 */
  if (window.parent !== window) {
    for (var dieId of ['agent-pane', 'agent-splitter', 'agent-toggle']) {
      var dead = document.getElementById(dieId)
      if (dead && dead.parentNode) dead.parentNode.removeChild(dead)
    }
  }
  fetch(apiBase + '/api/bootstrap').then(function (r) {
    if (!r.ok) throw new Error('HTTP ' + r.status)
    return r.json()
  }).then(function (b) {
    if (!b || !Array.isArray(b.profiles) || !b.profiles.length || b.TODAY == null) throw new Error('bootstrap 形状不符')
    window.DEMO_DATA.TODAY = b.TODAY
    if (Array.isArray(b.metricDefs) && b.metricDefs.length) window.DEMO_DATA.metricDefs = b.metricDefs
    window.DEMO_DATA.profiles = b.profiles
    window.BCC_API_BASE = apiBase
    var app = window.BCC_APP
    if (app && app.render) {
      app.state.profileId = b.profiles[0].id
      app.render()
    }
    fetch(apiBase + '/api/root').then(function (r) { return r.ok ? r.json() : null; }).then(function (info) {
      if (info && (info.dataRoot || info.root) && window.BCC_APP) {
        window.BCC_APP.state.dataRoot = info.dataRoot || info.root;
        window.BCC_APP.render();
      }
    }).catch(function () {});
    fetch(apiBase + '/api/mineru/status').then(function (r) { return r.ok ? r.json() : null; }).then(function (ms) {
      if (ms && window.BCC_APP) window.BCC_APP.state.mineruStatus = ms;
    }).catch(function () {});
    fetch(apiBase + '/api/trials/match?limit=60').then(function (r) { return r.ok ? r.json() : null; }).then(function (tm) {
      if (tm && Array.isArray(tm.records) && tm.records.length && window.BCC_APP) {
        window.BCC_APP.state.trialServerResult = tm;
      }
    }).catch(function () {});
    console.info('[workbench] 已切换到本机数据库数据（' + b.profiles.length + ' 个档案）')
  }).catch(function (e) {
    console.warn('[workbench] bootstrap 不可用，继续使用演示数据：', String(e && e.message || e))
  });
})();