/* 35 号 · 基底细胞皮肤癌临床试验四档分层匹配纯函数（小基宝 BasePal · 展示层计算）
 * 红线约束：
 *   ① 判据只来自已确认档案字段与快照真实字段；
 *   ② 待确认（'?'）一律按 0 符合计，绝不掺入已对照分母；可对照项 < 2 不给百分数（pct = null）；
 *   ③ 严禁输出匹配度/入选概率；采用分层：优先核对 / 可讨论 / 暂不匹配 / 信息不足待补（且档位词含 字段都对得上 / 部分对得上）；
 *   ④ 固定声明：这不是入组资格，也不代表效果；登记状态未核实 · 快照 2026-11-23；以官方登记页为准。
 */
;(function (global) {
  'use strict';

  var RELEVANT = /basal|bcc|hedgehog|vismodegib|sonidegib|cemiplimab|mohs|基底细胞/i;

  function evaluate(trial, profileFacts, prefs) {
    var items = [];
    var title = String(trial && (trial.briefTitle || trial.title) || '');
    var conds = Array.isArray(trial && trial.conditions) ? trial.conditions.join(' ') : '';
    var studyType = String(trial && trial.studyType || '').trim();
    var status = String(trial && (trial.overallStatus || trial.status) || '').trim();
    var hasChina = Boolean(trial && trial.hasChinaSite);

    var subtype = String(profileFacts && (profileFacts.subtype || profileFacts.pathologySubtype) || '').trim();
    var chinaOnly = Boolean(prefs && prefs.chinaOnly);
    var prefStudyType = String(prefs && prefs.studyType || 'all').toUpperCase();

    /* ① 疾病相关性（硬条件） */
    var isRel = RELEVANT.test(title + ' ' + conds);
    items.push({
      state: isRel ? '✓' : '✕',
      label: '疾病/场景相关（基底细胞皮肤癌 / BCC）',
      hard: true,
      got: title.length > 52 ? title.slice(0, 52) + '…' : title,
      req: '登记题目或适应病种涉及基底细胞癌'
    });

    /* ② 病理组织学亚型对照 */
    if (!subtype) {
      items.push({
        state: '?',
        label: '病理组织学亚型（已确认档案字段）',
        got: '档案尚未确认组织学分型，标为待确认，需核方案原文',
        req: '低危（结节/表浅）或高侵袭（浸润/硬化）'
      });
    } else {
      items.push({
        state: '✓',
        label: '组织学分型已确认',
        got: '分型：' + subtype,
        req: '已录入病理报告'
      });
    }

    /* ③ 招募状态对照 */
    var recruiting = /^(RECRUITING|NOT_YET_RECRUITING|ENROLLING_BY_INVITATION)$/i.test(status);
    if (!status || /^UNKNOWN$/i.test(status)) {
      items.push({
        state: '?',
        label: '招募中状态（ClinicalTrials.gov 登记值）',
        got: '快照未明确招募状态，标为待确认，需核方案原文',
        req: 'RECRUITING / NOT_YET_RECRUITING'
      });
    } else {
      items.push({
        state: recruiting ? '✓' : '✕',
        label: '招募中状态（ClinicalTrials.gov 登记值）',
        got: status,
        req: 'RECRUITING / NOT_YET_RECRUITING'
      });
    }

    /* ④ 研究类型对照 */
    if (studyType) {
      var typeOk = prefStudyType === 'ALL'
        ? /^(INTERVENTIONAL|OBSERVATIONAL)$/i.test(studyType)
        : studyType.toUpperCase() === prefStudyType;
      items.push({
        state: typeOk ? '✓' : '✕',
        label: '研究类型（intervention / observational）',
        got: '快照 studyType：' + studyType,
        req: prefStudyType === 'ALL' ? '明确登记研究设计类型' : ('偏好：' + prefStudyType)
      });
    }

    /* ⑤ 中心分布（仅看中国中心偏好） */
    if (chinaOnly) {
      items.push({
        state: hasChina ? '✓' : '✕',
        label: '包含中国境内研究中心',
        hard: true,
        got: hasChina ? '含中国中心' : '无中国中心',
        req: '偏好已设仅看含中国中心'
      });
    }

    /* 按 35 号契约计算：待确认 ('?') 按 0 符合计且绝不进已对照分母；可对照项 < 2 不给百分数 */
    var hardFail = items.some(function (i) { return i.hard && i.state === '✕'; });
    var comparable = items.filter(function (i) { return i.state !== '?'; });
    var comparedCount = comparable.length;
    var confirmedPass = comparable.filter(function (i) { return i.state === '✓'; }).length;
    var unknownCount = items.filter(function (i) { return i.state === '?'; }).length;

    var pct;
    if (comparedCount < 2) {
      pct = null;
    } else if (hardFail || !isRel) {
      pct = 0;
    } else {
      pct = Math.round((confirmedPass / comparedCount) * 100);
    }

    var tier;
    var band = '部分对得上';
    if (hardFail || !isRel) {
      tier = '暂不匹配';
      band = '部分对得上';
    } else if (comparedCount < 2 || unknownCount >= 2) {
      tier = '信息不足待补';
      band = '部分对得上';
    } else if (recruiting && (hasChina || /INTERVENTIONAL/i.test(studyType))) {
      tier = '优先核对';
      band = '字段都对得上';
    } else if (pct != null && pct >= 60) {
      tier = '可讨论';
      band = '部分对得上';
    } else {
      tier = '可讨论';
      band = '部分对得上';
    }

    return {
      tier: tier,
      band: band,
      pct: pct,
      items: items,
      matchedCount: confirmedPass,
      comparedCount: comparedCount,
      totalCount: items.length,
      unknownCount: unknownCount,
      recruiting: recruiting,
      hasChina: hasChina,
      note: '这不是入组资格，也不代表效果',
      unknownExplain: '未匹配条目无法结构化或标为待确认，需核方案原文',
      honestyNote: '登记状态未核实 · 快照 2026-11-23 · 以官方登记页为准'
    };
  }

  global.BCC_TRIAL_MATCH = {
    evaluate: evaluate
  };
})(typeof window !== 'undefined' ? window : globalThis);
