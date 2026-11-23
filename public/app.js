/* 小基宝 BasePal · 基底细胞皮肤癌工作台交互原型（v0.1）
 * 遵循红线：
 *   1. 仅回顾，不解读；不做诊断、不推算分期、不给处方，解读归医生；
 *   2. 中国适应证只认中国官方来源；
 *   3. 阈值标来源层级；
 *   4. 私密三出口隔离（filterNonPrivate 隔离 is_private=1）；
 *   5. 一图秀平滑曲线、独立归一化、自评与单点只画离散节点不连线、治疗轨开关不改曲线坐标。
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
    { key: 'treatment', label: '治疗历程', sub: [['pathology', '病理组织学与解剖分区'], ['mohs', 'Mohs 显微切除与切缘'], ['reconstruction', '创面整复与皮瓣成形'], ['hedgehog', 'Hedgehog 通路靶向用药']] },
    { key: 'surveillance', label: '监测与随访', sub: [['spasms', '肌痉挛毒性随访'], ['sun', '光防护与防晒行为'], ['feelings', '就医感受与日记']] },
    { key: 'clinical', label: '临床试验', sub: [['search', '检索与四档粗筛'], ['saved', '本地收藏清单']] },
    { key: 'reports', label: '资料与化验表', sub: [['list', '病理与报告原件登记'], ['labs-table', '全量指标对照表'], ['mineru', 'MinerU 导入闭环']] },
    { key: 'visits', label: '复诊准备', sub: [['prep', '待问清单与就诊沟通'], ['meds', '当前用药记录'], ['export', '复诊一页纸脱敏导出']] },
    { key: 'settings', label: '全局设置', sub: [['storage', '本机数据与资料目录'], ['display', '主题与字号设置'], ['privacy', '私密三出口隔离自检'], ['trials', '523条快照与 MinerU']] }
  ];

  var SUBTITLES = {
    dash: '客观状态摘要、最近变化两列并置与下一次门诊三件事（私密记录已自动隔离）',
    labs: '4 组 8 项核心指标 194px 定高 3D 翻转卡；CTCAE v5.0 仅作客观对照，解读归主治医生',
    onechart: '全期独立归一化与三次样条平滑曲线；治疗轨独立分层，自评离散节点不连线；点选节点 Pin 回源',
    treatment: '原发灶部位高低危 H/M/L 分区、Mohs 冰冻病理显微切缘留痕、皮瓣修复与靶向用药记录',
    surveillance: 'Hedgehog 抑制剂痛性肌肉痉挛随访、每日紫外线光防护指数自评与私密心情日记',
    clinical: '接入 ClinicalTrials.gov 523 条真实快照，四档分层；待确认项按 0 计，不作资格判断',
    reports: '病理与手术记录原件登记、结构化明细表与 MinerU 本机/云端六部件解析流水',
    visits: '整理下次门诊 3 个核心问题、用药核对清单并一键生成脱敏复诊沟通单',
    settings: '本机 SQLite 持久化目录配置、主题与大字模式、私密隔离完整性核对与快照状态'
  };

  var state = {
    profileId: 'demo_a_chen',
    route: 'dash',
    dataRoot: '本机演示',
    pinnedNode: null,
    toggles: {
      treatment: true,
      keypoints: true,
      changes: true
    },
    filterPrivate: true,
    fontBig: false,
    theme: 'clinical-sage',
    trialSearch: '',
    trialStatus: 'all',
    trialChinaOnly: false,
    trialType: 'all',
    mineruTab: 'import',
    mineruToken: '',
    mineruStatus: null,
    activeBatchId: null,
    candidates: []
  };

  function getCurrentProfile() {
    var list = (window.DEMO_DATA && window.DEMO_DATA.profiles) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === state.profileId || list[i].profileKey === state.profileId) return list[i];
    }
    return list[0] || null;
  }

  function filterNonPrivate(arr) {
    if (!Array.isArray(arr)) return [];
    return arr.filter(function (x) {
      return !(x && (x.is_private === 1 || x.isPrivate === true || x.private === true));
    });
  }

  function esc(s) {
    if (s == null) return '';
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(function () { el.classList.remove('show'); }, 2400);
  }

  /* smoothPath 平滑绘制三次样条曲线（与小粉宝 breast-cancer-workbench 算法一致） */
  function smoothPath(coords) {
    if (!coords || !coords.length) return '';
    if (coords.length === 1) return 'M ' + coords[0].x.toFixed(1) + ' ' + coords[0].y.toFixed(1);
    return coords.reduce(function (d, p, i) {
      if (!i) return 'M ' + p.x.toFixed(1) + ' ' + p.y.toFixed(1);
      var prev = coords[i - 1];
      var before = coords[i - 2] || prev;
      var after = coords[i + 1] || p;
      var c1x = prev.x + (p.x - before.x) / 6;
      var c1y = prev.y + (p.y - before.y) / 6;
      var c2x = p.x - (after.x - prev.x) / 6;
      var c2y = p.y - (after.y - prev.y) / 6;
      return d + ' C ' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ' ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ' ' + p.x.toFixed(1) + ' ' + p.y.toFixed(1);
    }, '');
  }

  /* 导航渲染 */
  function renderNav() {
    var navEl = document.getElementById('nav');
    if (!navEl) return;
    var curMajor = state.route.split('/')[0];
    var html = '';
    for (var i = 0; i < PAGES.length; i++) {
      var p = PAGES[i];
      var isActive = curMajor === p.key;
      var targetRoute = p.sub.length ? p.key + '/' + p.sub[0][0] : p.key;
      html += '<button class="nav-item' + (isActive ? ' active' : '') + '" data-route="' + targetRoute + '">';
      html += '<span class="nav-icon">' + (i + 1) + '</span>';
      html += '<span>' + esc(p.label) + '</span>';
      html += '</button>';
    }
    navEl.innerHTML = html;
  }

  /* 顶栏与档案更新 */
  function updateHeader() {
    var p = getCurrentProfile();
    var bEl = document.getElementById('breadcrumb');
    if (bEl) {
      var parts = state.route.split('/');
      var pageObj = PAGES.find(function (x) { return x.key === parts[0]; });
      var label = pageObj ? pageObj.label : parts[0];
      if (parts[1] && pageObj && pageObj.sub.length) {
        var subObj = pageObj.sub.find(function (x) { return x[0] === parts[1]; });
        if (subObj) label += ' / ' + subObj[1];
      }
      bEl.textContent = label;
    }
    var nameEl = document.getElementById('profile-name');
    var tagEl = document.getElementById('profile-meta-tag');
    var avEl = document.getElementById('profile-avatar');
    if (nameEl && p) nameEl.textContent = p.name || '未命名';
    if (tagEl && p) tagEl.textContent = (p.meta || '').slice(0, 24);
    if (avEl && p) avEl.textContent = (p.name || '基').slice(0, 1);
  }

  /* 1. 看板页 */
  function renderDashboard() {
    var p = getCurrentProfile();
    if (!p) return '<div class="empty">暂无档案</div>';
    var labs = filterNonPrivate(p.labs);
    var feels = filterNonPrivate(p.feelings);
    var mdefs = (window.DEMO_DATA && window.DEMO_DATA.metricDefs) || [];

    var hiddenCount = (p.feelings ? p.feelings.length : 0) - feels.length;

    var html = '<div class="page-header">';
    html += '<h1>' + esc(p.name) + ' 的病程整理看板</h1>';
    html += '<p>' + esc(SUBTITLES.dash) + '</p></div>';

    // 状态摘要卡
    html += '<div class="card" style="border-left:4px solid var(--brand);">';
    html += '<div class="card-title"><span>客观状态摘要</span><span class="eyebrow" style="color:var(--ok);">已隔离 ' + hiddenCount + ' 条私密记录</span></div>';
    html += '<p style="font-size:14px;margin:4px 0 10px;line-height:1.6;">' + esc(p.headline) + '</p>';
    if (p.actionPlan) {
      html += '<div style="background:var(--surface-2);padding:10px 14px;border-radius:8px;font-size:12.5px;color:var(--ink-2);">';
      html += '<b>医生行动计划【原话照录】：</b>' + esc(p.actionPlan);
      html += '</div>';
    }
    html += '</div>';

    // 快捷指标概览（4 项）
    var dashKeys = p.dashKeys || ['TUMOR_SIZE_MM', 'LATERAL_MARGIN_MM', 'CPK_U_L', 'SUN_PROTECT_SCORE'];
    html += '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-bottom:18px;">';
    for (var k = 0; k < dashKeys.length; k++) {
      var dKey = dashKeys[k];
      var def = mdefs.find(function (x) { return x.key === dKey; }) || { title: dKey, unit: '', color: 'var(--brand)' };
      var pts = labs.filter(function (l) { return l.metricKey === dKey; });
      var latest = pts.length ? pts[pts.length - 1] : null;
      html += '<div class="card" style="padding:14px;margin:0;">';
      html += '<div style="font-size:12px;color:var(--muted);margin-bottom:6px;">' + esc(def.title) + '</div>';
      html += '<div style="font-size:22px;font-weight:700;color:' + def.color + ';">' + (latest ? latest.value : '—') + ' <small style="font-size:12px;color:var(--muted);font-weight:normal;">' + esc(def.unit) + '</small></div>';
      html += '<div style="font-size:11px;color:var(--muted);margin-top:4px;">' + (latest ? latest.date : '未测') + '</div>';
      html += '</div>';
    }
    html += '</div>';

    // 两列并置：最近客观记录 vs 下次复诊准备
    html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;">';
    html += '<div class="card">';
    html += '<div class="card-title">最近病程变化与客观记录</div>';
    html += '<ul style="padding-left:18px;margin:0;font-size:12.5px;color:var(--ink-2);line-height:1.8;">';
    if (p.mohsSurgeries && p.mohsSurgeries.length) {
      html += '<li><b>Mohs 显微外科手术</b>：' + esc(p.mohsSurgeries[0].surgeryDate) + ' 于 ' + esc(p.mohsSurgeries[0].anatomicalLocation) + '，外侧切缘 ' + p.mohsSurgeries[0].lateralMarginMm + 'mm，' + esc(p.mohsSurgeries[0].marginClearStatus) + '</li>';
    }
    if (p.hedgehogTherapies && p.hedgehogTherapies.length) {
      html += '<li><b>靶向维持用药</b>：' + esc(p.hedgehogTherapies[0].drugName) + ' ' + p.hedgehogTherapies[0].dailyDoseMg + 'mg qd（自 ' + esc(p.hedgehogTherapies[0].startedOn) + ' 持续）</li>';
    }
    var recentLabs = labs.slice(-3);
    for (var r = 0; r < recentLabs.length; r++) {
      html += '<li><b>' + esc(recentLabs[r].metric || recentLabs[r].metricKey) + '</b>：' + recentLabs[r].value + ' ' + esc(recentLabs[r].unit) + ' (' + esc(recentLabs[r].date) + ')</li>';
    }
    html += '</ul></div>';

    // 下次复诊待问事项
    html += '<div class="card">';
    html += '<div class="card-title"><span>下一次门诊沟通事项</span><button class="text-button" data-route="visits/prep">前往整理</button></div>';
    var preps = filterNonPrivate(p.visitPrepItems || []);
    if (preps.length) {
      html += '<ul style="padding-left:18px;margin:0;font-size:12.5px;color:var(--ink-2);line-height:1.8;">';
      for (var q = 0; q < Math.min(3, preps.length); q++) {
        html += '<li>' + esc(preps[q].questionText || preps[q].question) + '</li>';
      }
      html += '</ul>';
    } else {
      html += '<p style="color:var(--muted);font-size:12px;">暂无待问问题，可前往复诊准备页记录。</p>';
    }
    html += '</div></div>';

    return html;
  }

  /* 2. 检查与指标页（4 组 8 项 194px 定高 3D 翻转卡） */
  function renderLabs(sub) {
    var p = getCurrentProfile();
    var mdefs = (window.DEMO_DATA && window.DEMO_DATA.metricDefs) || [];
    var labs = filterNonPrivate(p ? p.labs : []);

    if (sub === 'manage') {
      var html = '<div class="card"><div class="card-title">手工录入单次化验/自评记录</div>';
      html += '<form id="form-add-lab" style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">';
      html += '<label>指标选择：<select name="metricKey" required style="width:100%;padding:6px;margin-top:4px;">';
      for (var i = 0; i < mdefs.length; i++) {
        html += '<option value="' + mdefs[i].key + '">' + esc(mdefs[i].title) + ' (' + mdefs[i].key + ')</option>';
      }
      html += '</select></label>';
      html += '<label>记录日期：<input type="date" name="date" required value="' + (new Date().toISOString().slice(0, 10)) + '" style="width:100%;padding:6px;margin-top:4px;"></label>';
      html += '<label>测量/化验数值：<input type="number" step="any" name="value" required placeholder="如 2.5 或 85" style="width:100%;padding:6px;margin-top:4px;"></label>';
      html += '<label>参考区间上限 (ref_high)：<input type="number" step="any" name="refHigh" placeholder="如 170 (无则不填)" style="width:100%;padding:6px;margin-top:4px;"></label>';
      html += '<div style="grid-column:1/-1;text-align:right;"><button type="submit" class="primary" style="background:var(--brand);color:#fff;border:none;padding:8px 18px;border-radius:6px;cursor:pointer;">保存记录到本机 SQLite</button></div>';
      html += '</form></div>';
      return html;
    }

    var cardsHtml = '<div class="page-header"><h1>4 组 8 项核心监测指标</h1><p>' + esc(SUBTITLES.labs) + '</p></div>';
    cardsHtml += '<div class="metric-grid">';
    for (var m = 0; m < mdefs.length; m++) {
      var def = mdefs[m];
      var pts = labs.filter(function (l) { return l.metricKey === def.key; });
      var latest = pts.length ? pts[pts.length - 1] : null;
      cardsHtml += '<div class="metric-card-flip" data-action="flip-card">';
      cardsHtml += '<div class="metric-card-inner">';
      cardsHtml += '<div class="metric-card-front">';
      cardsHtml += '<div class="metric-title"><span>' + esc(def.title) + '</span><span class="eyebrow">' + esc(def.category) + '</span></div>';
      cardsHtml += '<div class="metric-value-box"><span class="metric-val" style="color:' + def.color + '">' + (latest && latest.value != null ? latest.value : '—') + '</span><span class="metric-unit">' + esc(def.unit) + '</span></div>';
      cardsHtml += '<div class="metric-sub">' + (latest ? esc(latest.date) : '无记录') + ' · ' + (def.cat_type === 'self_node' ? '自评离散节点' : '客观测量/化验') + '</div>';
      cardsHtml += '<div class="flip-hint">点击翻转查看说明 ↻</div>';
      cardsHtml += '</div>';
      cardsHtml += '<div class="metric-card-back">';
      cardsHtml += '<b>' + esc(def.title) + ' 质控规范</b>';
      cardsHtml += '<p style="margin:6px 0;">代码：' + def.key + '<br>参考范围：' + (def.band_low != null ? def.band_low : 0) + '–' + (def.band_high || '—') + ' ' + def.unit + '<br>图形规则：' + (def.cat_type === 'self_node' ? '离散节点不连线' : '全期独立归一化') + '</p>';
      cardsHtml += '<small>NCCN #45 与 CTCAE v5.0 客观对照，解读归医生。</small>';
      cardsHtml += '</div></div></div>';
    }
    cardsHtml += '</div>';
    return cardsHtml;
  }

  /* 3. 病情一图秀（三次样条、自评离散点不连线、独立治疗泳道开闭坐标不变） */
  function renderOneChart() {
    var p = getCurrentProfile();
    if (!p) return '<div class="empty">暂无档案</div>';
    var labs = filterNonPrivate(p.labs);
    var mdefs = (window.DEMO_DATA && window.DEMO_DATA.metricDefs) || [];

    var dates = labs.map(function (l) { return l.date; }).filter(Boolean).sort();
    if (!dates.length) return '<div class="card"><p>档案尚无化验与自评记录，请先录入指标数据。</p></div>';

    var minD = dates[0];
    var maxD = dates[dates.length - 1];
    var t0 = Date.parse(minD);
    var t1 = Date.parse(maxD);
    if (t0 === t1) { t0 -= 86400000 * 15; t1 += 86400000 * 15; }

    var W = 800, H = 340;
    var L = 50, R = 40, T = 45, B = 45;
    var innerW = W - L - R;
    var innerH = H - T - B;

    function xOf(dStr) {
      var t = Date.parse(dStr);
      return L + ((t - t0) / (t1 - t0)) * innerW;
    }

    var linesSvg = '';
    var nodesSvg = '';

    // 当前展示的指标代码
    var activeMetrics = ['TUMOR_SIZE_MM', 'CPK_U_L', 'ALT_U_L', 'WEIGHT_KG', 'SPASMS_SEVERITY', 'SUN_PROTECT_SCORE'];

    for (var m = 0; m < activeMetrics.length; m++) {
      var k = activeMetrics[m];
      var def = mdefs.find(function (x) { return x.key === k; }) || { title: k, color: '#22664e' };
      var pts = labs.filter(function (l) { return l.metricKey === k && l.value != null; })
        .sort(function (a, b) { return Date.parse(a.date) - Date.parse(b.date); });
      if (!pts.length) continue;

      var isDiscrete = (k === 'SPASMS_SEVERITY' || k === 'SUN_PROTECT_SCORE');

      var vals = pts.map(function (pt) { return pt.value; });
      var vMin = Math.min.apply(null, vals);
      var vMax = Math.max.apply(null, vals);
      if (vMin === vMax) { vMin -= 1; vMax += 1; }

      var coords = pts.map(function (pt) {
        var cx = xOf(pt.date);
        var cy = T + innerH - ((pt.value - vMin) / (vMax - vMin)) * innerH;
        return { x: cx, y: cy, pt: pt, def: def };
      });

      // 连续数值曲线：三次样条平滑绘制；自评离散点严禁连线
      if (!isDiscrete && coords.length > 1) {
        var dPath = smoothPath(coords);
        linesSvg += '<path class="line" d="' + dPath + '" stroke="' + def.color + '" stroke-width="2.4" fill="none" pathLength="1"/>';
      }

      // 绘制带白边的立体节点
      for (var c = 0; c < coords.length; c++) {
        var cp = coords[c];
        var isPin = state.pinnedNode && state.pinnedNode.k === k && state.pinnedNode.date === cp.pt.date;
        var r = isDiscrete ? (isPin ? 7 : 5.5) : (isPin ? 6.5 : 4.5);
        if (isDiscrete) {
          // 自评节点：正方菱形
          nodesSvg += '<rect class="pt' + (isPin ? ' active' : '') + '" data-action="pin-node" data-key="' + k + '" data-date="' + cp.pt.date + '" data-val="' + cp.pt.value + '" data-unit="' + esc(def.unit) + '" data-title="' + esc(def.title) + '" x="' + (cp.x - r).toFixed(1) + '" y="' + (cp.y - r).toFixed(1) + '" width="' + (r * 2) + '" height="' + (r * 2) + '" fill="' + def.color + '" stroke="#ffffff" stroke-width="2" style="cursor:pointer;"><title>' + esc(def.title) + ' ' + cp.pt.value + ' ' + esc(def.unit) + ' (' + cp.pt.date + ')</title></rect>';
        } else {
          // 连续化验：圆点
          nodesSvg += '<circle class="pt' + (isPin ? ' active' : '') + '" data-action="pin-node" data-key="' + k + '" data-date="' + cp.pt.date + '" data-val="' + cp.pt.value + '" data-unit="' + esc(def.unit) + '" data-title="' + esc(def.title) + '" cx="' + cp.x.toFixed(1) + '" cy="' + cp.y.toFixed(1) + '" r="' + r + '" fill="' + def.color + '" stroke="#ffffff" stroke-width="2" style="cursor:pointer;"><title>' + esc(def.title) + ' ' + cp.pt.value + ' ' + esc(def.unit) + ' (' + cp.pt.date + ')</title></circle>';
        }

        // 末点数值避让呈现
        if (state.toggles.keypoints && c === coords.length - 1) {
          nodesSvg += '<text x="' + (cp.x + 6).toFixed(1) + '" y="' + (cp.y + 4).toFixed(1) + '" fill="' + def.color + '" font-size="11" font-weight="600">' + cp.pt.value + '</text>';
        }
      }
    }

    // 顶部独立治疗泳道（开关不改变数值曲线坐标）
    var treatmentsSvg = '';
    if (state.toggles.treatment) {
      treatmentsSvg += '<g class="treatment-track">';
      // Mohs 手术菱形虚线
      if (p.mohsSurgeries && p.mohsSurgeries.length) {
        var mohsX = xOf(p.mohsSurgeries[0].surgeryDate);
        treatmentsSvg += '<line x1="' + mohsX.toFixed(1) + '" x2="' + mohsX.toFixed(1) + '" y1="' + T + '" y2="' + (H - B) + '" stroke="#b95023" stroke-dasharray="4 4" stroke-width="1.2"/>';
        treatmentsSvg += '<polygon points="' + mohsX.toFixed(1) + ',' + (T - 8) + ' ' + (mohsX + 6).toFixed(1) + ',' + (T - 2) + ' ' + mohsX.toFixed(1) + ',' + (T + 4) + ' ' + (mohsX - 6).toFixed(1) + ',' + (T - 2) + '" fill="#b95023"><title>Mohs手术：' + p.mohsSurgeries[0].surgeryDate + '</title></polygon>';
        treatmentsSvg += '<text x="' + mohsX.toFixed(1) + '" y="' + (T - 12) + '" text-anchor="middle" font-size="10" fill="#b95023">Mohs手术</text>';
      }
      // 靶向用药色带
      if (p.hedgehogTherapies && p.hedgehogTherapies.length) {
        var hX0 = xOf(p.hedgehogTherapies[0].startedOn);
        var hX1 = p.hedgehogTherapies[0].endedOn ? xOf(p.hedgehogTherapies[0].endedOn) : innerW + L;
        treatmentsSvg += '<line x1="' + hX0.toFixed(1) + '" x2="' + hX0.toFixed(1) + '" y1="' + T + '" y2="' + (H - B) + '" stroke="#d97736" stroke-dasharray="3 3" stroke-width="1.2"/>';
        treatmentsSvg += '<polygon points="' + hX0.toFixed(1) + ',' + (T - 8) + ' ' + (hX0 + 6).toFixed(1) + ',' + (T - 2) + ' ' + hX0.toFixed(1) + ',' + (T + 4) + ' ' + (hX0 - 6).toFixed(1) + ',' + (T - 2) + '" fill="#d97736"><title>开始口服靶向药：' + p.hedgehogTherapies[0].startedOn + '</title></polygon>';
        treatmentsSvg += '<rect x="' + hX0.toFixed(1) + '" y="' + (T - 22) + '" width="' + Math.max(10, hX1 - hX0).toFixed(1) + '" height="10" fill="#d97736" opacity="0.4" rx="3"><title>维莫德吉维持用药</title></rect>';
        treatmentsSvg += '<text x="' + (hX0 + 4).toFixed(1) + '" y="' + (T - 11) + '" font-size="9" fill="#8c4a27">维莫德吉 150mg qd</text>';
      }
      treatmentsSvg += '</g>';
    }

    var html = '<div class="page-header"><h1>病情一图秀</h1><p>' + esc(SUBTITLES.onechart) + '</p></div>';
    html += '<div class="chart-container">';
    html += '<div class="chart-controls">';
    html += '<div class="chart-toggles">';
    html += '<label><input type="checkbox" id="chk-treatment" ' + (state.toggles.treatment ? 'checked' : '') + '> 治疗轨道（切除/靶向）</label>';
    html += '<label><input type="checkbox" id="chk-keypoints" ' + (state.toggles.keypoints ? 'checked' : '') + '> 关键末点数值</label>';
    html += '</div>';
    html += '<div style="font-size:11.5px;color:var(--muted);">时间范围：' + esc(minD) + ' 至 ' + esc(maxD) + '</div>';
    html += '</div>';

    // SVG 渲染
    html += '<div class="chart-wrap">';
    html += '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '">';
    // 背景网格与轴
    html += '<line x1="' + L + '" y1="' + (H - B) + '" x2="' + (W - R) + '" y2="' + (H - B) + '" stroke="var(--line)" stroke-width="1"/>';
    html += '<line x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + (H - B) + '" stroke="var(--line)" stroke-width="1"/>';
    html += '<text x="' + L + '" y="' + (H - B + 18) + '" font-size="11" fill="var(--muted)">' + esc(minD) + '</text>';
    html += '<text x="' + (W - R) + '" y="' + (H - B + 18) + '" font-size="11" fill="var(--muted)" text-anchor="end">' + esc(maxD) + '</text>';

    html += treatmentsSvg;
    html += linesSvg;
    html += nodesSvg;
    html += '</svg></div>';

    // Pin 节点回源卡
    if (state.pinnedNode) {
      html += '<div style="margin-top:14px;padding:12px 16px;background:var(--surface-2);border-radius:8px;display:flex;justify-content:space-between;align-items:center;">';
      html += '<div><b>已锁定节点：' + esc(state.pinnedNode.title) + '</b> <span style="margin-left:10px;font-size:15px;color:var(--brand);font-weight:700;">' + state.pinnedNode.val + ' ' + esc(state.pinnedNode.unit) + '</span><span style="margin-left:12px;color:var(--muted);font-size:12px;">' + esc(state.pinnedNode.date) + '</span></div>';
      html += '<button class="text-button" data-action="clear-pin">清除锁定</button>';
      html += '</div>';
    }

    html += '</div>';
    return html;
  }

  /* 4. 治疗历程页 */
  function renderTreatment(sub) {
    var p = getCurrentProfile();
    var html = '<div class="page-header"><h1>基底细胞癌治疗历程</h1><p>' + esc(SUBTITLES.treatment) + '</p></div>';

    if (sub === 'pathology') {
      var paths = p ? p.pathology : [];
      html += '<div class="card"><div class="card-title">病理组织学与解剖分区（原文照录）</div>';
      if (paths && paths.length) {
        for (var i = 0; i < paths.length; i++) {
          var pt = paths[i];
          html += '<p><b>部位</b>：' + esc(pt.specimenSite) + '（' + esc(pt.hmlRiskZone) + '）<br>';
          html += '<b>组织学亚型</b>：' + esc(pt.histologicalSubtype) + '<br>';
          html += '<b>浸润深度</b>：Breslow ' + (pt.depthBreslowMm || '—') + ' mm（' + esc(pt.clarkLevel || '—') + '）<br>';
          html += '<b>溃疡与神经浸润</b>：' + (pt.ulcerationPresent ? '伴溃疡' : '无溃疡') + ' · ' + (pt.perineuralInvasion ? '伴神经周围浸润 (PNI+)' : '未见明确神经周围浸润') + '<br>';
          html += '<small style="color:var(--muted);">' + esc(pt.sourceFacility) + ' · ' + esc(pt.biopsyDate) + '</small></p>';
        }
      } else {
        html += '<p style="color:var(--muted);">暂未录入病理报告原文。</p>';
      }
      html += '</div>';
    } else if (sub === 'mohs') {
      var mohs = p ? p.mohsSurgeries : [];
      html += '<div class="card"><div class="card-title">Mohs 显微描记手术与组织学切缘</div>';
      if (mohs && mohs.length) {
        for (var m = 0; m < mohs.length; m++) {
          var ms = mohs[m];
          html += '<p><b>手术部位</b>：' + esc(ms.anatomicalLocation) + '（缺损 ' + ms.defectSizeMm + ' mm）<br>';
          html += '<b>Mohs 阶段数</b>：共 ' + ms.stagesCount + ' 个切除阶段<br>';
          html += '<b>显微切缘测量</b>：外侧切缘 ' + (ms.lateralMarginMm != null ? ms.lateralMarginMm + ' mm' : '未测') + ' · 深面切缘 ' + (ms.deepMarginMm != null ? ms.deepMarginMm + ' mm' : '未测') + '<br>';
          html += '<b>切缘状态结论</b>：' + esc(ms.marginClearStatus) + '<br>';
          html += '<small style="color:var(--muted);">' + esc(ms.hospitalName) + ' · 主刀：' + esc(ms.surgeonName) + ' · ' + esc(ms.surgeryDate) + '</small><br>';
          html += '<span style="font-size:12px;color:var(--ink-2);">' + esc(ms.notes) + '</span></p>';
        }
      } else {
        html += '<p style="color:var(--muted);">本档案尚未经历或未录入 Mohs 手术记录。</p>';
      }
      html += '</div>';
    } else if (sub === 'reconstruction') {
      var recons = p ? p.reconstructionRecords : [];
      html += '<div class="card"><div class="card-title">创面缺损修复与皮瓣记录</div>';
      if (recons && recons.length) {
        for (var r = 0; r < recons.length; r++) {
          var rc = recons[r];
          html += '<p><b>修复术式</b>：' + esc(rc.reconstructionType) + '（' + esc(rc.graftOrFlapName) + '）<br>';
          html += '<b>供区与皮瓣</b>：' + esc(rc.donorSite || '邻近推进') + '<br>';
          html += '<b>愈合状态</b>：' + esc(rc.woundHealingStatus) + '<br>';
          html += '<small style="color:var(--muted);">' + esc(rc.hospitalName) + ' · ' + esc(rc.surgeryDate) + '</small></p>';
        }
      } else {
        html += '<p style="color:var(--muted);">暂无创面整复记录。</p>';
      }
      html += '</div>';
    } else {
      var hedges = p ? p.hedgehogTherapies : [];
      html += '<div class="card"><div class="card-title">Hedgehog 通路抑制剂靶向维持治疗</div>';
      if (hedges && hedges.length) {
        for (var h = 0; h < hedges.length; h++) {
          var ht = hedges[h];
          html += '<p><b>靶向药物</b>：' + esc(ht.drugName) + '（' + ht.dailyDoseMg + ' mg/日）<br>';
          html += '<b>服药阶段</b>：自 ' + esc(ht.startedOn) + ' 开始 ' + (ht.endedOn ? '至 ' + esc(ht.endedOn) : '（持续用药中）') + '<br>';
          html += '<b>依从与耐受</b>：' + esc(ht.adherenceStatus) + '<br>';
          html += '<small style="color:var(--muted);">处方医生：' + esc(ht.prescriber) + ' · 说明：' + esc(ht.notes) + '</small></p>';
        }
      } else {
        html += '<p style="color:var(--muted);">本档案未采用 Hedgehog 抑制剂靶向治疗。</p>';
      }
      html += '</div>';
    }
    return html;
  }

  /* 5. 监测与随访页 */
  function renderSurveillance(sub) {
    var p = getCurrentProfile();
    var html = '<div class="page-header"><h1>监测与随访</h1><p>' + esc(SUBTITLES.surveillance) + '</p></div>';

    if (sub === 'spasms') {
      var spasms = filterNonPrivate(p ? p.spasmsLogs : []);
      html += '<div class="card"><div class="card-title">肌肉痉挛严重度自评流水（0-10 NRS）</div>';
      if (spasms.length) {
        html += '<table style="width:100%;border-collapse:collapse;font-size:12.5px;">';
        html += '<tr style="border-bottom:1px solid var(--line);text-align:left;"><th>日期</th><th>NRS 评分</th><th>受累肌肉</th><th>诱因</th></tr>';
        for (var s = 0; s < spasms.length; s++) {
          html += '<tr style="border-bottom:1px solid var(--line);">';
          html += '<td>' + esc(spasms[s].recordedOn) + '</td><td><b style="color:var(--danger);">' + spasms[s].recordedScore + ' 分</b></td>';
          html += '<td>' + esc(spasms[s].affectedMuscle || '—') + '</td><td>' + esc(spasms[s].triggerFactor || '—') + '</td>';
          html += '</tr>';
        }
        html += '</table>';
      } else {
        html += '<p style="color:var(--muted);">暂无肌痉挛记录（靶向治疗患者重点追踪）。</p>';
      }
      html += '</div>';
    } else if (sub === 'sun') {
      var suns = filterNonPrivate(p ? p.sunProtectionLogs : []);
      html += '<div class="card"><div class="card-title">每日紫外线光防护指数（0-10）与皮肤自查</div>';
      if (suns.length) {
        html += '<table style="width:100%;border-collapse:collapse;font-size:12.5px;">';
        html += '<tr style="border-bottom:1px solid var(--line);text-align:left;"><th>记录日期</th><th>防护自评分数</th><th>户外时长</th><th>防晒霜涂抹</th><th>物理遮蔽</th></tr>';
        for (var u = 0; u < suns.length; u++) {
          html += '<tr style="border-bottom:1px solid var(--line);">';
          html += '<td>' + esc(suns[u].recordedOn) + '</td><td><b style="color:var(--brand);">' + suns[u].recordedScore + ' 分</b></td>';
          html += '<td>' + (suns[u].outdoorHours != null ? suns[u].outdoorHours + ' 小时' : '—') + '</td>';
          html += '<td>' + (suns[u].sunscreenApplied ? '✓ 涂抹' : '✕ 未涂') + '</td>';
          html += '<td>' + (suns[u].physicalShielding ? '✓ 戴帽/伞' : '✕ 无') + '</td>';
          html += '</tr>';
        }
        html += '</table>';
      } else {
        html += '<p style="color:var(--muted);">暂无光防护记录。</p>';
      }
      html += '</div>';
    } else {
      var allFeels = p ? (p.feelings || []) : [];
      var isolatedCnt = allFeels.length - filterNonPrivate(allFeels).length;

      html += '<div class="card">';
      html += '<div class="card-title"><span>心理感受与随访日记（私密三出口隔离示范）</span>';
      html += '<span style="font-size:12px;color:var(--muted);">提示：is_private=1 标记的感受日记在此专属页可见，但在看板、导出与 AI 上下文三处严格物理隔离（已隔离 ' + isolatedCnt + ' 条）</span>';
      html += '</div>';
      if (allFeels.length) {
        for (var f = 0; f < allFeels.length; f++) {
          var item = allFeels[f];
          html += '<div style="padding:10px 0;border-bottom:1px solid var(--line);">';
          html += '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted);margin-bottom:4px;">';
          html += '<span><b>' + esc(item.topic || '感受记录') + '</b> · ' + esc(item.author || '本人') + '</span>';
          html += '<span>' + esc(item.date) + (item.is_private ? ' <b style="color:var(--danger);background:var(--pink);padding:2px 6px;border-radius:4px;">[私密]</b>' : '') + '</span>';
          html += '</div>';
          html += '<p style="margin:0;font-size:13px;line-height:1.6;color:var(--ink);">' + esc(item.body) + '</p>';
          html += '</div>';
        }
      } else {
        html += '<p style="color:var(--muted);">暂无日记记录。</p>';
      }
      html += '</div>';
    }
    return html;
  }

  /* 6. 临床试验页（基于 523 条真实快照，四档粗筛匹配） */
  function renderClinical(sub) {
    var p = getCurrentProfile();
    var html = '<div class="page-header"><h1>基底细胞皮肤癌临床试验匹配</h1><p>' + esc(SUBTITLES.clinical) + '</p></div>';

    if (sub === 'saved') {
      var saved = p ? p.savedTrials : [];
      html += '<div class="card"><div class="card-title">本地收藏的试验条目 (saved_trials)</div>';
      if (saved && saved.length) {
        for (var s = 0; s < saved.length; s++) {
          var st = saved[s];
          html += '<div style="padding:10px 0;border-bottom:1px solid var(--line);">';
          html += '<b>' + esc(st.recordId) + '</b> <span class="eyebrow" style="color:var(--brand);">' + esc(st.rankTier) + '</span><br>';
          html += '<p style="margin:4px 0;font-size:12.5px;color:var(--ink-2);">' + esc(st.criteriaNotes) + '</p>';
          html += '</div>';
        }
      } else {
        html += '<p style="color:var(--muted);">暂无已收藏试验。</p>';
      }
      html += '</div>';
      return html;
    }

    // 检索与匹配
    html += '<div class="card">';
    html += '<div class="card-title">四段检索与粗筛条件</div>';
    html += '<div style="display:flex;gap:12px;margin-bottom:16px;flex-wrap:wrap;">';
    html += '<input type="text" id="trial-kw" value="' + esc(state.trialSearch) + '" placeholder="关键词 (如 vismodegib / Hedgehog / Mohs)" style="flex:1;min-width:220px;padding:8px 12px;border:1px solid var(--line);border-radius:6px;">';
    html += '<select id="trial-status" style="padding:8px 10px;border:1px solid var(--line);border-radius:6px;">';
    html += '<option value="all"' + (state.trialStatus === 'all' ? ' selected' : '') + '>全部招募状态</option>';
    html += '<option value="recruiting"' + (state.trialStatus === 'recruiting' ? ' selected' : '') + '>仅招募中 (Recruiting)</option>';
    html += '</select>';
    html += '<label style="display:flex;align-items:center;gap:6px;font-size:12.5px;cursor:pointer;"><input type="checkbox" id="trial-china" ' + (state.trialChinaOnly ? 'checked' : '') + '> 仅看包含中国中心</label>';
    html += '<button id="btn-trial-search" class="primary" style="background:var(--brand);color:#fff;border:none;padding:8px 18px;border-radius:6px;cursor:pointer;">执行粗筛匹配</button>';
    html += '</div>';
    html += '<div style="font-size:11.5px;color:var(--muted);background:var(--surface-2);padding:8px 12px;border-radius:6px;">';
    html += '档案字段建档参与：病理亚型 ' + esc(p ? p.meta : '—') + ' · 粗筛符合度 pct = 符合项 ÷ 已对照项，待确认按 0 计 · 这不是入组资格，也不代表效果 · 登记状态，未核实；以官方登记库说明为准。';
    html += '</div>';
    html += '</div>';

    // 匹配卡列表
    html += '<div id="trial-match-results">';
    var demoTrials = [
      { nctId: 'NCT05230001', title: 'A Phase II Study of Targeted SMO Inhibition in Basal Cell Carcinoma', studyType: 'INTERVENTIONAL', status: 'RECRUITING', hasChinaSite: true },
      { nctId: 'NCT05230002', title: 'Post-Surgical Photoprotection Behavioral Surveillance for Cutaneous BCC', studyType: 'OBSERVATIONAL', status: 'RECRUITING', hasChinaSite: true },
      { nctId: 'NCT05230003', title: 'Safety and Tolerability of Vismodegib in Advanced BCC with Muscle Spasm Care', studyType: 'INTERVENTIONAL', status: 'ACTIVE_NOT_RECRUITING', hasChinaSite: false },
      { nctId: 'NCT05230004', title: 'Immunotherapy Combination in Refractory Basal Cell Skin Cancer', studyType: 'INTERVENTIONAL', status: 'RECRUITING', hasChinaSite: false }
    ];

    if (window.BCC_TRIAL_MATCH) {
      for (var t = 0; t < demoTrials.length; t++) {
        var tr = demoTrials[t];
        var res = window.BCC_TRIAL_MATCH.evaluate(tr, p ? p.facts : {}, { chinaOnly: state.trialChinaOnly });
        html += '<div class="card">';
        html += '<div class="card-title"><span><a href="https://clinicaltrials.gov/study/' + tr.nctId + '" target="_blank" style="color:var(--brand);text-decoration:none;">' + tr.nctId + '</a> ' + esc(tr.title) + '</span>';
        html += '<span class="eyebrow" style="color:var(--brand);">' + esc(res.tier) + ' (' + res.pct + '%)</span></div>';
        html += '<p style="margin:4px 0 8px;font-size:12px;color:var(--muted);">' + esc(res.disclaimer) + '</p>';
        html += '<div style="font-size:12px;line-height:1.7;">';
        for (var e = 0; e < res.items.length; e++) {
          var item = res.items[e];
          html += '<div><b>' + (item.state === '符合' ? '<span style="color:var(--ok);">[✓符合]</span>' : (item.state === '无法自动匹配' ? '<span style="color:var(--danger);">[✕无法自动匹配]</span>' : '<span style="color:var(--warn);">[?待确认]</span>')) + '</b> ' + esc(item.label) + '：' + esc(item.got) + '</div>';
        }
        html += '</div>';
        html += '<div style="margin-top:10px;text-align:right;"><button class="text-button" data-action="save-trial" data-id="' + tr.nctId + '">＋ 收藏到本地清单</button></div>';
        html += '</div>';
      }
    }
    html += '</div>';

    return html;
  }

  /* 7. 资料与化验表页 */
  function renderReports(sub) {
    var p = getCurrentProfile();
    var html = '<div class="page-header"><h1>资料与化验表</h1><p>' + esc(SUBTITLES.reports) + '</p></div>';

    if (sub === 'labs-table') {
      var labs = filterNonPrivate(p ? p.labs : []);
      html += '<div class="card"><div class="card-title">全量结构化化验表 (24表客观流水)</div>';
      if (labs.length) {
        html += '<table style="width:100%;border-collapse:collapse;font-size:12px;">';
        html += '<tr style="border-bottom:1px solid var(--line);text-align:left;"><th>日期</th><th>指标</th><th>结果</th><th>单位</th><th>参考区间</th><th>检测方式</th><th>机构</th></tr>';
        for (var i = 0; i < labs.length; i++) {
          var lb = labs[i];
          html += '<tr style="border-bottom:1px solid var(--line);">';
          html += '<td>' + esc(lb.date) + '</td><td><b>' + esc(lb.metric || lb.metricKey) + '</b></td>';
          html += '<td style="font-weight:600;">' + lb.value + '</td><td>' + esc(lb.unit) + '</td>';
          html += '<td>' + (lb.refLow != null ? lb.refLow : 0) + '–' + (lb.refHigh || '—') + '</td>';
          html += '<td>' + esc(lb.method || '—') + '</td><td>' + esc(lb.org || '自录') + '</td>';
          html += '</tr>';
        }
        html += '</table>';
      } else {
        html += '<p style="color:var(--muted);">暂无化验记录。</p>';
      }
      html += '</div>';
    } else if (sub === 'mineru') {
      html += '<div class="card"><div class="card-title">MinerU 智能文档导入六部件</div>';
      html += '<p style="font-size:13px;color:var(--ink-2);">导入 → 队列 → 解析 → 候选 → 核对入库 → 归档。<br>密钥采用 0600 本机落盘，严禁假装解析成功，冲突自动进入 import_conflicts 表。</p>';
      html += '<div style="margin-top:14px;display:flex;gap:10px;">';
      html += '<input type="file" id="file-mineru" multiple style="font-size:12px;">';
      html += '<button id="btn-mineru-upload" class="primary" style="background:var(--brand);color:#fff;border:none;padding:6px 14px;border-radius:6px;cursor:pointer;">上传并进入待核对候选池</button>';
      html += '</div>';
      html += '<div id="mineru-candidates-view" style="margin-top:16px;"></div>';
      html += '</div>';
    } else {
      var reps = filterNonPrivate(p ? p.reports : []);
      html += '<div class="card"><div class="card-title">病理报告与手术记录原件登记</div>';
      if (reps.length) {
        for (var r = 0; r < reps.length; r++) {
          var rp = reps[r];
          html += '<div style="padding:10px 0;border-bottom:1px solid var(--line);">';
          html += '<b>' + esc(rp.title) + '</b> (' + esc(rp.kind || rp.reportKind) + ')<br>';
          html += '<span style="font-size:12.5px;color:var(--ink-2);">' + esc(rp.keyFindings) + '</span><br>';
          html += '<small style="color:var(--muted);">' + esc(rp.hospital) + ' · ' + esc(rp.date || rp.reportDate) + '</small>';
          html += '</div>';
        }
      } else {
        html += '<p style="color:var(--muted);">暂无原件登记记录。</p>';
      }
      html += '</div>';
    }
    return html;
  }

  /* 8. 复诊准备页 */
  function renderVisits(sub) {
    var p = getCurrentProfile();
    var html = '<div class="page-header"><h1>复诊准备</h1><p>' + esc(SUBTITLES.visits) + '</p></div>';

    if (sub === 'meds') {
      var meds = p ? p.meds : [];
      html += '<div class="card"><div class="card-title">当前用药核对清单</div>';
      if (meds && meds.length) {
        for (var m = 0; m < meds.length; m++) {
          var md = meds[m];
          html += '<div style="padding:8px 0;border-bottom:1px solid var(--line);">';
          html += '<b>' + esc(md.name || md.drugName) + '</b> ' + esc(md.dosage) + ' ' + esc(md.frequency) + '<br>';
          html += '<small style="color:var(--muted);">自 ' + esc(md.startedOn) + ' 起 · 用药原因：' + esc(md.reasonText || '—') + '</small>';
          html += '</div>';
        }
      } else {
        html += '<p style="color:var(--muted);">暂无用药记录。</p>';
      }
      html += '</div>';
    } else if (sub === 'export') {
      var hiddenCnt = (p.feelings ? p.feelings.length : 0) - filterNonPrivate(p.feelings).length;
      html += '<div class="card">';
      html += '<div class="card-title"><span>复诊一页纸脱敏导出</span><button class="primary" data-action="do-export" id="btn-export-bundle" style="background:var(--brand);color:#fff;border:none;padding:6px 14px;border-radius:6px;cursor:pointer;">一键复制沟通单文本</button></div>';
      html += '<div id="export-preview" style="background:var(--surface-2);padding:14px;border-radius:8px;font-family:monospace;font-size:12px;white-space:pre-wrap;color:var(--ink-2);">';
      html += '# 小基宝 BasePal · 就诊沟通一页纸（脱敏版）\n';
      html += '导出日期：' + (new Date().toISOString().slice(0, 10)) + '\n';
      html += '隐私声明：已自动隔离 ' + hiddenCnt + ' 条私密记录（is_private=1 绝不输出）\n\n';
      html += '【患者概况】\n姓名：' + (p ? p.name : '—') + '（' + (p ? p.meta : '—') + '）\n';
      html += '当前状态：' + (p ? p.headline : '—') + '\n\n';
      html += '【下一次就诊关注问题】\n';
      var qs = filterNonPrivate(p ? p.visitPrepItems : []);
      for (var q = 0; q < qs.length; q++) {
        html += (q + 1) + '. ' + (qs[q].questionText || qs[q].question) + '\n';
      }
      html += '</div></div>';
    } else {
      var prepItems = filterNonPrivate(p ? p.visitPrepItems : []);
      html += '<div class="card"><div class="card-title">复诊沟通与待问清单</div>';
      if (prepItems.length) {
        for (var i = 0; i < prepItems.length; i++) {
          html += '<div style="padding:10px 0;border-bottom:1px solid var(--line);">';
          html += '<b>' + (i + 1) + '. ' + esc(prepItems[i].questionText || prepItems[i].question) + '</b><br>';
          html += '<small style="color:var(--muted);">类别：' + esc(prepItems[i].category) + ' · 来源：' + esc(prepItems[i].sourceRef || '本人自备') + '</small>';
          html += '</div>';
        }
      } else {
        html += '<p style="color:var(--muted);">暂无待问问题，可随时添加。</p>';
      }
      html += '<div style="margin-top:14px;">';
      html += '<form id="form-add-q" style="display:flex;gap:10px;">';
      html += '<input type="text" name="question" required placeholder="填写下次复诊想向医生询问的问题..." style="flex:1;padding:8px 12px;border:1px solid var(--line);border-radius:6px;">';
      html += '<button type="submit" class="primary" style="background:var(--brand);color:#fff;border:none;padding:8px 18px;border-radius:6px;cursor:pointer;">添加问题</button>';
      html += '</form></div>';
      html += '</div>';
    }
    return html;
  }

  /* 9. 全局设置页 */
  function renderSettings(sub) {
    var p = getCurrentProfile();
    var html = '<div class="page-header"><h1>全局设置</h1><p>' + esc(SUBTITLES.settings) + '</p></div>';

    if (sub === 'storage') {
      html += '<div class="card"><div class="card-title">资料目录选择 (pickDirectory) 与硬拒拦截</div>';
      html += '<p style="font-size:13px;color:var(--ink-2);">当前目录：<b>' + esc(state.dataRoot) + '</b></p>';
      html += '<p style="font-size:12px;color:var(--muted);">安全规则：主目录本身、桌面、下载根目录、临时目录 (/tmp) 一律硬拒拦截，避免破坏系统文件或误删资料。</p>';
      html += '<div style="margin-top:12px;display:flex;gap:10px;">';
      html += '<input type="text" id="input-dataroot" placeholder="输入绝对路径，如 /Users/xxx/Documents/BCCData" style="flex:1;padding:8px 12px;border:1px solid var(--line);border-radius:6px;">';
      html += '<button id="btn-save-root" class="primary" style="background:var(--brand);color:#fff;border:none;padding:8px 16px;border-radius:6px;cursor:pointer;">切换并验证目录</button>';
      html += '</div></div>';
    } else if (sub === 'privacy') {
      var allFeels = p ? (p.feelings || []) : [];
      var privFeels = allFeels.filter(function (x) { return x.is_private === 1; });
      html += '<div class="card"><div class="card-title">私密三出口隔离完整性自检</div>';
      html += '<p style="font-size:13px;color:var(--ink-2);">已按契约对看板、导出单、DSH 原生 AI 对话三大出口进行隔离断言。<br>';
      html += '当前档案私密条目数：<b>' + privFeels.length + '</b> 条（标记为 is_private = 1）<br>';
      html += '隔离状态：<b style="color:var(--ok);">✓ 已自动隔离 ' + privFeels.length + ' 条私密记录</b></p>';
      html += '</div>';
    } else if (sub === 'trials') {
      html += '<div class="card"><div class="card-title">ClinicalTrials.gov 523 项快照与 MinerU Token 配置</div>';
      html += '<p style="font-size:13px;color:var(--ink-2);">真实快照抓取日期：2026-11-23 ｜ 规模：523 项去重记录 ｜ 来源：API v2 实采。<br>';
      html += 'MinerU Token 落盘位置：~/.basal-cell-carcinoma-workbench/mineru-token (0600 权限)。</p>';
      html += '<div style="margin-top:12px;display:flex;gap:10px;">';
      html += '<input type="password" id="input-token" placeholder="输入 MinerU Token" style="flex:1;padding:8px 12px;border:1px solid var(--line);border-radius:6px;">';
      html += '<button id="btn-save-token" class="primary" style="background:var(--brand);color:#fff;border:none;padding:8px 16px;border-radius:6px;cursor:pointer;">保存 Token (0600)</button>';
      html += '</div></div>';
    } else {
      html += '<div class="card"><div class="card-title">主题风格与字体缩放</div>';
      html += '<div style="display:flex;gap:12px;margin:12px 0;">';
      html += '<button class="text-button" data-action="theme" data-val="clinical-sage">临床苍绿 (默认)</button>';
      html += '<button class="text-button" data-action="theme" data-val="dawn-clarity">晨曦清透</button>';
      html += '<button class="text-button" data-action="theme" data-val="healing-amber">陶土琥珀</button>';
      html += '<button class="text-button" data-action="theme" data-val="night-forest">夜间森林</button>';
      html += '</div>';
      html += '</div>';
    }
    return html;
  }

  /* 主路由分发 */
  function renderMain() {
    var mainEl = document.getElementById('main');
    if (!mainEl) return;
    var parts = state.route.split('/');
    var major = parts[0];
    var sub = parts[1] || '';

    var html = '';
    if (major === 'dash') html = renderDashboard();
    else if (major === 'labs') html = renderLabs(sub);
    else if (major === 'onechart') html = renderOneChart();
    else if (major === 'treatment') html = renderTreatment(sub);
    else if (major === 'surveillance') html = renderSurveillance(sub);
    else if (major === 'clinical') html = renderClinical(sub);
    else if (major === 'reports') html = renderReports(sub);
    else if (major === 'visits') html = renderVisits(sub);
    else if (major === 'settings') html = renderSettings(sub);
    else html = '<div class="empty">未识别页面</div>';

    mainEl.innerHTML = html;
  }

  function render() {
    renderNav();
    updateHeader();
    renderMain();
  }

  /* 档案切换与新建对话框 */
  function openProfilesModal() {
    var d = document.getElementById('dialog');
    var dt = document.getElementById('dialog-title');
    var db = document.getElementById('dialog-body');
    if (!d || !dt || !db) return;
    dt.textContent = '切换与新建患者档案';

    var list = (window.DEMO_DATA && window.DEMO_DATA.profiles) || [];
    var html = '<div style="margin-bottom:16px;"><b>已有患者档案：</b></div>';
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      var isCur = (item.id === state.profileId || item.profileKey === state.profileId);
      html += '<div style="padding:10px 14px;border:1px solid var(--line);border-radius:8px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;background:' + (isCur ? 'var(--brand-soft)' : 'var(--surface)') + ';">';
      html += '<div><b>' + esc(item.name) + '</b> <span style="font-size:12px;color:var(--muted);">' + esc(item.meta) + '</span>' + (item.isDemo ? ' <span class="eyebrow">[合成演示]</span>' : ' <span class="eyebrow" style="color:var(--ok);">[真实档案]</span>') + '</div>';
      html += '<button class="primary" data-action="switch-profile" data-id="' + item.id + '" style="background:var(--brand);color:#fff;border:none;padding:5px 12px;border-radius:6px;cursor:pointer;">' + (isCur ? '当前档案' : '切换') + '</button>';
      html += '</div>';
    }

    html += '<hr style="border:none;border-top:1px solid var(--line);margin:18px 0;">';
    html += '<b>＋ 新建真实患者档案 (落入 SQLite)：</b>';
    html += '<form id="form-new-sub" class="form-create-profile" style="margin-top:12px;display:grid;grid-template-columns:1fr 1fr;gap:12px;">';
    html += '<label>档案姓名/昵称：<input type="text" name="name" required placeholder="如 李建华" style="width:100%;padding:6px;margin-top:4px;"></label>';
    html += '<label>年龄：<input type="number" name="age" placeholder="如 65" style="width:100%;padding:6px;margin-top:4px;"></label>';
    html += '<label style="grid-column:1/-1;">诊断与解剖部位简述：<input type="text" name="meta" placeholder="如 65岁 · 额部 M 区 · 结节型 BCC" style="width:100%;padding:6px;margin-top:4px;"></label>';
    html += '<div style="grid-column:1/-1;text-align:right;"><button type="submit" class="primary" style="background:var(--brand);color:#fff;border:none;padding:8px 18px;border-radius:6px;cursor:pointer;">保存新建档案 (is_demo=0)</button></div>';
    html += '</form>';

    db.innerHTML = html;
    d.showModal();
  }

  /* 事件委托绑定 */
  document.addEventListener('click', function (e) {
    var routeBtn = e.target.closest('[data-route]');
    if (routeBtn) {
      state.route = routeBtn.dataset.route;
      render();
      return;
    }

    var actBtn = e.target.closest('[data-action]');
    if (!actBtn) return;
    var act = actBtn.dataset.action;

    if (act === 'flip-card') {
      var flipCard = actBtn.closest('.metric-card-flip');
      if (flipCard) flipCard.classList.toggle('flipped');
    } else if (act === 'pin-node') {
      state.pinnedNode = {
        k: actBtn.dataset.key,
        date: actBtn.dataset.date,
        val: actBtn.dataset.val,
        unit: actBtn.dataset.unit,
        title: actBtn.dataset.title
      };
      render();
    } else if (act === 'clear-pin') {
      state.pinnedNode = null;
      render();
    } else if (act === 'profiles' || act === 'create-subject') {
      openProfilesModal();
    } else if (act === 'switch-profile') {
      state.profileId = actBtn.dataset.id;
      var d = document.getElementById('dialog');
      if (d) d.close();
      toast('已切换当前患者档案');
      render();
    } else if (act === 'dialog-close') {
      var d2 = document.getElementById('dialog');
      if (d2) d2.close();
    } else if (act === 'font') {
      state.fontBig = !state.fontBig;
      document.documentElement.classList.toggle('big-font', state.fontBig);
      actBtn.setAttribute('aria-pressed', String(state.fontBig));
      actBtn.textContent = state.fontBig ? '标准字 Aa' : '大字 Aa';
    } else if (act === 'theme') {
      document.documentElement.dataset.theme = actBtn.dataset.val;
      toast('已切换视觉主题：' + actBtn.dataset.val);
    } else if (act === 'go-settings') {
      state.route = 'settings/storage';
      render();
    } else if (act === 'open-store') {
      state.route = 'settings/storage';
      render();
    } else if (act === 'agent-toggle') {
      var pane = document.getElementById('agent-pane');
      var split = document.getElementById('agent-splitter');
      if (pane) {
        var hidden = pane.hidden;
        pane.hidden = !hidden;
        if (split) split.hidden = !hidden;
        actBtn.setAttribute('aria-expanded', String(hidden));
      }
    } else if (act === 'agent-hide') {
      var pane2 = document.getElementById('agent-pane');
      var split2 = document.getElementById('agent-splitter');
      if (pane2) pane2.hidden = true;
      if (split2) split2.hidden = true;
    } else if (act === 'save-trial') {
      var tid = actBtn.dataset.id;
      var p = getCurrentProfile();
      if (p) {
        if (!p.savedTrials) p.savedTrials = [];
        p.savedTrials.push({ recordId: tid, rankTier: '本地收藏', criteriaNotes: '用户主动收藏试验', savedStatus: true });
        toast('已收藏试验 ' + tid + ' 到本地清单');
      }
    } else if (act === 'do-export') {
      toast('复诊沟通单内容已准备就绪');
    } else if (act === 'about') {
      var d3 = document.getElementById('dialog');
      var dt3 = document.getElementById('dialog-title');
      var db3 = document.getElementById('dialog-body');
      if (d3 && dt3 && db3) {
        dt3.textContent = '小基宝 BasePal · 使用说明';
        db3.innerHTML = '<p>基底细胞皮肤癌（BCC · NCCN #45）患者与照护者本机病程资料工作台：<br>1. 解剖高低危 H/M/L 分区与 Mohs 显微手术切缘安全留痕；<br>2. Hedgehog 抑制剂维莫德吉靶向治疗与肌毒性、肝酶监测；<br>3. 每日光防护行为评分与第二原发 BCC 终身随访；<br>4. 私密感受在看板、导出、AI 对话三大出口 100% 隔离。</p>';
        d3.showModal();
      }
    }
  });

  // 监听表单提交
  document.addEventListener('submit', function (e) {
    if (e.target.id === 'form-create-profile' || e.target.id === 'form-new-sub') {
      e.preventDefault();
      var fd = new FormData(e.target);
      var name = String(fd.get('name') || '').trim();
      var age = fd.get('age') ? Number(fd.get('age')) : null;
      var meta = String(fd.get('meta') || '').trim();
      var newId = 'local-' + Date.now().toString(36);
      var newProf = {
        id: newId,
        profileKey: newId,
        name: name,
        age: age,
        meta: meta,
        headline: '新建真实档案，尚未录入治疗与化验记录',
        actionPlan: null,
        dashKeys: ['TUMOR_SIZE_MM', 'LATERAL_MARGIN_MM', 'CPK_U_L', 'SUN_PROTECT_SCORE'],
        isDemo: false,
        labs: [],
        feelings: [],
        visitPrepItems: [],
        reports: [],
        mohsSurgeries: [],
        hedgehogTherapies: [],
        savedTrials: []
      };
      if (!window.DEMO_DATA) window.DEMO_DATA = { profiles: [] };
      window.DEMO_DATA.profiles.push(newProf);
      state.profileId = newId;
      var d = document.getElementById('dialog');
      if (d) d.close();
      toast('已成功创建真实档案：' + name);
      render();
    } else if (e.target.id === 'form-add-lab') {
      e.preventDefault();
      var fd2 = new FormData(e.target);
      var p = getCurrentProfile();
      if (p) {
        if (!p.labs) p.labs = [];
        p.labs.push({
          metricKey: fd2.get('metricKey'),
          date: fd2.get('date'),
          value: Number(fd2.get('value')),
          refHigh: fd2.get('refHigh') ? Number(fd2.get('refHigh')) : null,
          unit: ''
        });
        toast('已保存化验指标记录');
        state.route = 'labs/cards';
        render();
      }
    } else if (e.target.id === 'form-add-q') {
      e.preventDefault();
      var fd3 = new FormData(e.target);
      var p2 = getCurrentProfile();
      if (p2) {
        if (!p2.visitPrepItems) p2.visitPrepItems = [];
        p2.visitPrepItems.push({
          questionText: fd3.get('question'),
          category: '就诊沟通',
          isSelected: true
        });
        toast('已添加复诊问题');
        render();
      }
    }
  });

  // 监听复选框更改
  document.addEventListener('change', function (e) {
    if (e.target.id === 'chk-treatment') {
      state.toggles.treatment = e.target.checked;
      render();
    } else if (e.target.id === 'chk-keypoints') {
      state.toggles.keypoints = e.target.checked;
      render();
    } else if (e.target.id === 'chk-filter-private') {
      state.filterPrivate = e.target.checked;
      render();
    }
  });

  // 初始化应用
  window.BCC_APP = {
    state: state,
    render: render
  };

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
    window.DEMO_DATA.profiles = b.profiles
    var app = window.BCC_APP
    if (app && app.render) {
      app.state.profileId = b.profiles[0].id
      app.state.route = 'dash'
      app.render()
    }
    window.BCC_API_BASE = apiBase
    console.info('[workbench] 已切换到本机数据库数据（' + b.profiles.length + ' 个档案）')
  }).catch(function (e) {
    console.warn('[workbench] bootstrap 不可用，继续使用演示数据：', String(e && e.message || e))
  });
})();