/**
 * 读模型（小基宝 BasePal · 基底细胞皮肤癌工作台）：
 *   1. 将 SQLite 24 表还原成前端与 demo-data.js 同源结构；
 *   2. 严格实现三出口私密隔离合同 filterNonPrivate()：
 *      - 出口 1：看板摘要（buildDashboardSummary）
 *      - 出口 2：复诊/病历导出（buildExportBundle）
 *      - 出口 3：DSH 原生 AI 对话上下文（buildAgentContext）
 *      任何 is_private = 1 记录、以及私密自评/私密感受，一律在三大出口中剥离。
 *   3. 所有裸 SELECT 均带 ORDER BY rowid。
 */

export const SNAPSHOT_TODAY = '2026-11-23';

export function filterNonPrivate(records) {
  if (!Array.isArray(records)) return [];
  return records.filter((item) => !(item && (item.is_private === 1 || item.isPrivate === true || item.private === true)));
}

export function readMetricDefs(db) {
  return db.prepare('SELECT * FROM metric_defs ORDER BY sort_order, rowid').all();
}

export function readMetricGroupTitles(db) {
  return db.prepare('SELECT * FROM metric_group_titles ORDER BY sort_order, rowid').all();
}

export function readSectionTitles(db, profileKey) {
  return db.prepare('SELECT * FROM section_titles WHERE profile_key = ? ORDER BY ord, rowid').all(profileKey);
}

export function readSubject(db, pr) {
  const key = pr.profile_key;
  const metricDefs = readMetricDefs(db);
  const metricMap = Object.fromEntries(metricDefs.map((m) => [m.key, m]));
  const metricGroups = readMetricGroupTitles(db);

  const pathology = db.prepare('SELECT * FROM bcc_pathology WHERE profile_key = ? ORDER BY rowid').all(key).map((p) => ({
    id: p.record_id,
    recordId: p.record_id,
    biopsyDate: p.biopsy_date,
    specimenSite: p.specimen_site,
    hmlRiskZone: p.h_m_l_risk_zone,
    histologicalSubtype: p.histological_subtype,
    depthBreslowMm: p.depth_breslow_mm,
    clarkLevel: p.clark_level,
    ulcerationPresent: p.ulceration_present === 1,
    perineuralInvasion: p.perineural_invasion === 1,
    sourceFacility: p.source_facility || '',
    reportDocId: p.report_doc_id || '',
  }));

  const mohsSurgeries = db.prepare('SELECT * FROM mohs_surgeries WHERE profile_key = ? ORDER BY rowid').all(key).map((m) => ({
    id: m.surgery_id,
    surgeryId: m.surgery_id,
    surgeryDate: m.surgery_date,
    anatomicalLocation: m.anatomical_location,
    defectSizeMm: m.defect_size_mm,
    stagesCount: m.stages_count,
    lateralMarginMm: m.lateral_margin_mm,
    deepMarginMm: m.deep_margin_mm,
    marginClearStatus: m.margin_clear_status,
    surgeonName: m.surgeon_name || '',
    hospitalName: m.hospital_name || '',
    notes: m.notes || '',
  }));

  const reconstructionRecords = db.prepare('SELECT * FROM reconstruction_records WHERE profile_key = ? ORDER BY rowid').all(key).map((r) => ({
    id: r.recon_id,
    reconId: r.recon_id,
    surgeryDate: r.surgery_date,
    reconstructionType: r.reconstruction_type,
    graftOrFlapName: r.graft_or_flap_name || '',
    donorSite: r.donor_site || '',
    woundHealingStatus: r.wound_healing_status || '',
    hospitalName: r.hospital_name || '',
  }));

  const hedgehogTherapies = db.prepare('SELECT * FROM hedgehog_therapies WHERE profile_key = ? ORDER BY rowid').all(key).map((h) => ({
    id: h.therapy_id,
    therapyId: h.therapy_id,
    drugName: h.drug_name,
    dailyDoseMg: h.daily_dose_mg,
    startedOn: h.started_on,
    endedOn: h.ended_on || null,
    adherenceStatus: h.adherence_status || '',
    prescriber: h.prescriber || '',
    notes: h.notes || '',
  }));

  const immuneTherapies = db.prepare('SELECT * FROM immune_therapies WHERE profile_key = ? ORDER BY cycle_index, rowid').all(key).map((c) => ({
    id: c.cycle_id,
    cycleId: c.cycle_id,
    drugName: c.drug_name,
    doseText: c.dose_text || '',
    cycleIndex: c.cycle_index,
    administeredOn: c.administered_on,
    iraeObserved: c.irae_observed || '',
    hospitalName: c.hospital_name || '',
  }));

  const spasmsLogs = db.prepare('SELECT * FROM spasms_logs WHERE profile_key = ? ORDER BY recorded_on DESC, rowid DESC').all(key).map((s) => ({
    id: s.log_id,
    logId: s.log_id,
    recordedOn: s.recorded_on,
    recordedScore: s.recorded_score,
    affectedMuscle: s.affected_muscle || '',
    durationMinutes: s.duration_minutes,
    triggerFactor: s.trigger_factor || '',
    is_private: s.is_private ? 1 : 0,
    private: !!s.is_private,
  }));

  const sunProtectionLogs = db.prepare('SELECT * FROM sun_protection_logs WHERE profile_key = ? ORDER BY recorded_on DESC, rowid DESC').all(key).map((s) => ({
    id: s.log_id,
    logId: s.log_id,
    recordedOn: s.recorded_on,
    recordedScore: s.recorded_score,
    outdoorHours: s.outdoor_hours,
    uvIndexValue: s.uv_index_value,
    sunscreenApplied: s.sunscreen_applied === 1,
    physicalShielding: s.physical_shielding === 1,
    is_private: s.is_private ? 1 : 0,
    private: !!s.is_private,
  }));

  const skinSelfExamLogs = db.prepare('SELECT * FROM skin_self_exam_logs WHERE profile_key = ? ORDER BY exam_date DESC, rowid DESC').all(key).map((e) => ({
    id: e.exam_id,
    examId: e.exam_id,
    examDate: e.exam_date,
    bodyRegion: e.body_region,
    newLesionSuspected: e.new_lesion_suspected === 1,
    dermoscopyPerformed: e.dermoscopy_performed === 1,
    is_private: e.is_private ? 1 : 0,
    private: !!e.is_private,
  }));

  const labs = db.prepare('SELECT * FROM lab_results WHERE profile_key = ? ORDER BY measured_on, rowid').all(key).map((l) => ({
    id: l.result_id,
    resultId: l.result_id,
    metricKey: l.metric_key,
    metric: metricMap[l.metric_key]?.title || l.metric_key,
    date: l.measured_on ?? null,
    value: l.numeric_value,
    numericValue: l.numeric_value,
    unit: l.unit || metricMap[l.metric_key]?.unit || '',
    refLow: l.ref_low,
    refHigh: l.ref_high,
    method: l.recorded_method || '',
    org: l.testing_facility || '',
    reportId: l.report_code ?? null,
    is_private: l.is_private ? 1 : 0,
    private: !!l.is_private,
  }));

  const feelRows = db.prepare('SELECT * FROM feelings_logs WHERE profile_key = ? ORDER BY recorded_on DESC, rowid DESC').all(key);
  const feelings = feelRows.map((f) => ({
    id: f.feeling_id,
    feelingId: f.feeling_id,
    date: f.recorded_on,
    topic: f.topic || '',
    body: f.note_body,
    author: f.author || '',
    is_private: f.is_private ? 1 : 0,
    private: !!f.is_private,
  }));

  const visitPrepItems = db.prepare('SELECT * FROM visit_prep_items WHERE profile_key = ? ORDER BY rowid').all(key).map((q) => ({
    id: q.item_id,
    itemId: q.item_id,
    category: q.category,
    questionText: q.question_text,
    sourceRef: q.source_ref || '',
    isSelected: q.is_selected === 1,
    isAnswered: q.is_answered === 1,
    is_private: q.is_private ? 1 : 0,
    private: !!q.is_private,
  }));

  const reports = db.prepare('SELECT * FROM reports WHERE profile_key = ? ORDER BY report_date DESC, rowid DESC').all(key).map((r) => ({
    id: r.report_id,
    reportId: r.report_id,
    date: r.report_date,
    reportDate: r.report_date,
    reportKind: r.report_kind,
    title: r.title,
    keyFindings: r.key_findings || '',
    hospital: r.hospital || '',
    docId: r.doc_id || null,
    is_private: r.is_private ? 1 : 0,
    private: !!r.is_private,
  }));

  const documents = db.prepare('SELECT * FROM documents WHERE profile_key = ? ORDER BY doc_date DESC, rowid DESC').all(key).map((d) => ({
    id: d.doc_id,
    docId: d.doc_id,
    name: d.file_name,
    fileName: d.file_name,
    docKind: d.doc_kind,
    date: d.doc_date,
    docDate: d.doc_date,
    fileSizeBytes: d.file_size_bytes,
    mimeType: d.mime_type,
    storagePath: d.storage_path,
    isVerified: d.is_verified === 1,
    is_private: d.is_private ? 1 : 0,
    private: !!d.is_private,
  }));

  const meds = db.prepare('SELECT * FROM meds WHERE profile_key = ? ORDER BY rowid').all(key).map((m) => ({
    id: m.med_id,
    medId: m.med_id,
    drugName: m.drug_name,
    name: m.drug_name,
    dosage: m.dosage || '',
    frequency: m.frequency || '',
    startedOn: m.started_on,
    endedOn: m.ended_on || null,
    reasonText: m.reason_text || '',
  }));

  const facts = {};
  for (const f of db.prepare('SELECT * FROM profile_facts WHERE profile_key = ? ORDER BY rowid').all(key)) {
    facts[f.fact_key] = f.fact_val;
  }

  const savedTrials = db.prepare('SELECT * FROM trials_matches WHERE profile_key = ? ORDER BY rowid').all(key).map((t) => ({
    id: t.match_id,
    matchId: t.match_id,
    recordId: t.record_id,
    rankTier: t.rank_tier,
    matchRatioPct: t.match_ratio_pct,
    comparedCount: t.compared_count,
    criteriaNotes: t.criteria_notes || '',
    savedStatus: t.saved_status === 1,
  }));

  let dashKeys = ['TUMOR_SIZE_MM', 'LATERAL_MARGIN_MM', 'CPK_U_L', 'SUN_PROTECT_SCORE'];
  try {
    const parsed = JSON.parse(pr.dash_keys || '[]');
    if (Array.isArray(parsed) && parsed.length) dashKeys = parsed;
  } catch { /* fallback */ }

  return {
    id: key,
    profileKey: key,
    name: pr.name || '',
    age: pr.age ?? null,
    meta: pr.meta || '',
    tag: pr.meta || '',
    headline: pr.headline || '',
    actionPlan: pr.action_plan ?? null,
    dashKeys,
    createdOn: pr.created_on ?? null,
    isDemo: !!pr.is_demo,
    facts,
    metricDefs,
    metricGroups,
    pathology,
    mohsSurgeries,
    reconstructionRecords,
    hedgehogTherapies,
    immuneTherapies,
    spasmsLogs,
    sunProtectionLogs,
    skinSelfExamLogs,
    labs,
    feelings,
    visitPrepItems,
    reports,
    documents,
    meds,
    savedTrials,
  };
}

export function readBootstrap(db) {
  const rows = db.prepare('SELECT * FROM subjects ORDER BY rowid').all();
  return {
    TODAY: SNAPSHOT_TODAY,
    metricDefs: readMetricDefs(db),
    profiles: rows.map((pr) => readSubject(db, pr)),
  };
}

/** 出口 1：看板摘要（严格剔除 is_private = 1 记录，包括私密自评与私密感受） */
export function buildDashboardSummary(profile) {
  const publicLabs = filterNonPrivate(profile.labs);
  const publicFeelings = filterNonPrivate(profile.feelings);
  const publicSun = filterNonPrivate(profile.sunProtectionLogs);
  const publicSpasms = filterNonPrivate(profile.spasmsLogs);
  const publicPrep = filterNonPrivate(profile.visitPrepItems);
  const latestByKey = (k) => {
    const arr = publicLabs.filter((l) => l.metricKey === k);
    return arr.length ? arr[arr.length - 1] : null;
  };

  const hiddenCount =
    (profile.labs?.length || 0) - publicLabs.length +
    (profile.feelings?.length || 0) - publicFeelings.length +
    (profile.sunProtectionLogs?.length || 0) - publicSun.length +
    (profile.spasmsLogs?.length || 0) - publicSpasms.length +
    (profile.visitPrepItems?.length || 0) - publicPrep.length;

  return {
    profileKey: profile.id,
    name: profile.name,
    meta: profile.meta,
    headline: profile.headline,
    actionPlan: profile.actionPlan,
    latestMetrics: Object.fromEntries((profile.dashKeys || []).map((k) => [k, latestByKey(k)])),
    publicFeelings,
    publicSun,
    publicSpasms,
    topQuestions: publicPrep.slice(0, 3),
    isolatedPrivateCount: hiddenCount,
    isolationNotice: `已自动隔离 ${hiddenCount} 条私密记录`,
  };
}

/** 出口 2：复诊一页纸/病历导出包（默认剔除全部 is_private = 1 记录） */
export function buildExportBundle(profile) {
  const hiddenCount =
    (profile.feelings?.length || 0) - filterNonPrivate(profile.feelings).length +
    (profile.labs?.length || 0) - filterNonPrivate(profile.labs).length +
    (profile.sunProtectionLogs?.length || 0) - filterNonPrivate(profile.sunProtectionLogs).length +
    (profile.spasmsLogs?.length || 0) - filterNonPrivate(profile.spasmsLogs).length +
    (profile.visitPrepItems?.length || 0) - filterNonPrivate(profile.visitPrepItems).length;

  return {
    exportedAt: SNAPSHOT_TODAY,
    privacyNotice: `已按隐私设置隔离私密记录（is_private=1 条目不进入导出；已自动隔离 ${hiddenCount} 条私密记录）`,
    profileKey: profile.id,
    name: profile.name,
    meta: profile.meta,
    headline: profile.headline,
    actionPlan: profile.actionPlan,
    facts: profile.facts,
    pathology: profile.pathology,
    mohsSurgeries: profile.mohsSurgeries,
    reconstructionRecords: profile.reconstructionRecords,
    hedgehogTherapies: profile.hedgehogTherapies,
    immuneTherapies: profile.immuneTherapies,
    spasmsLogs: filterNonPrivate(profile.spasmsLogs),
    sunProtectionLogs: filterNonPrivate(profile.sunProtectionLogs),
    skinSelfExamLogs: filterNonPrivate(profile.skinSelfExamLogs),
    labs: filterNonPrivate(profile.labs),
    feelings: filterNonPrivate(profile.feelings),
    visitPrepItems: filterNonPrivate(profile.visitPrepItems),
    reports: filterNonPrivate(profile.reports),
    documents: filterNonPrivate(profile.documents),
    meds: profile.meds,
    isolatedPrivateCount: hiddenCount,
  };
}

/** 出口 3：传给 DSH 原生右侧 AI 面板的病历上下文（强制运行 filterNonPrivate） */
export function buildAgentContext(profile) {
  const bundle = buildExportBundle(profile);
  return {
    workbench: '小基宝 BasePal · 基底细胞皮肤癌工作台',
    boundary: '仅回顾，不解读；解读归医生；已隔离全部私密记录',
    privacyNotice: `已自动隔离 ${bundle.isolatedPrivateCount} 条私密记录`,
    subject: { name: bundle.name, meta: bundle.meta, headline: bundle.headline, actionPlan: bundle.actionPlan },
    pathology: (bundle.pathology || []).map((p) => ({
      biopsyDate: p.biopsyDate,
      specimenSite: p.specimenSite,
      hmlRiskZone: p.hmlRiskZone,
      histologicalSubtype: p.histologicalSubtype,
      depthBreslowMm: p.depthBreslowMm,
      ulcerationPresent: p.ulcerationPresent,
      perineuralInvasion: p.perineuralInvasion,
    })),
    treatmentSummary: {
      mohs: (bundle.mohsSurgeries || []).map((m) => `${m.surgeryDate} ${m.anatomicalLocation} Mohs手术 (切缘${m.lateralMarginMm}mm, ${m.marginClearStatus})`),
      reconstruction: (bundle.reconstructionRecords || []).map((r) => `${r.surgeryDate} ${r.reconstructionType} (${r.graftOrFlapName})`),
      hedgehog: (bundle.hedgehogTherapies || []).map((h) => `${h.drugName} ${h.dailyDoseMg}mg/d (自 ${h.startedOn})`),
      immune: (bundle.immuneTherapies || []).map((c) => `${c.drugName} C${c.cycleIndex} (${c.administeredOn})`),
    },
    recentLabs: (bundle.labs || []).slice(-10).map((l) => ({
      metricKey: l.metricKey, date: l.date, value: l.value, unit: l.unit, refHigh: l.refHigh,
    })),
    recentSpasms: (bundle.spasmsLogs || []).slice(0, 5).map((s) => ({
      date: s.recordedOn, score: s.recordedScore, muscle: s.affectedMuscle,
    })),
    recentSunProtection: (bundle.sunProtectionLogs || []).slice(0, 5).map((s) => ({
      date: s.recordedOn, score: s.recordedScore, outdoorHours: s.outdoorHours,
    })),
    visitQuestions: (bundle.visitPrepItems || []).filter((q) => q.isSelected).map((q) => q.questionText),
  };
}

/** 按出口返回 bootstrap（dashboard / export / ai 均过滤对应私密内容） */
export function bootstrapForExit(db, exit = 'full') {
  const full = readBootstrap(db);
  if (exit === 'export') {
    return { TODAY: full.TODAY, profiles: full.profiles.map((p) => buildExportBundle(p)) };
  }
  if (exit === 'ai' || exit === 'agent') {
    return { TODAY: full.TODAY, profiles: full.profiles.map((p) => buildAgentContext(p)) };
  }
  if (exit === 'dashboard' || exit === 'dash') {
    return { TODAY: full.TODAY, profiles: full.profiles.map((p) => buildDashboardSummary(p)) };
  }
  return full;
}

/** 计算客观派生状态（读时计算，不落库；不作诊断/复发结论） */
export function readDerivedStatus(db, profileKey) {
  const pr = db.prepare('SELECT * FROM subjects WHERE profile_key = ?').get(profileKey);
  if (!pr) return null;
  const sub = readSubject(db, pr);
  const publicLabs = filterNonPrivate(sub.labs);
  const latestOf = (k) => {
    const arr = publicLabs.filter((l) => l.metricKey === k);
    return arr.length ? arr[arr.length - 1] : null;
  };

  const tumorSize = latestOf('TUMOR_SIZE_MM');
  const latMargin = latestOf('LATERAL_MARGIN_MM');
  const deepMargin = latestOf('DEEP_MARGIN_MM');
  const cpk = latestOf('CPK_U_L');
  const alt = latestOf('ALT_U_L');
  const weight = latestOf('WEIGHT_KG');
  const spasms = latestOf('SPASMS_SEVERITY');
  const sun = latestOf('SUN_PROTECT_SCORE');

  const cpkRatio = cpk && cpk.refHigh ? Number((cpk.value / cpk.refHigh).toFixed(2)) : null;
  const altRatio = alt && alt.refHigh ? Number((alt.value / alt.refHigh).toFixed(2)) : null;

  return {
    latestTumorSize: tumorSize ? { value: tumorSize.value, unit: tumorSize.unit, date: tumorSize.date } : null,
    latestLateralMargin: latMargin ? { value: latMargin.value, unit: latMargin.unit, date: latMargin.date } : null,
    latestDeepMargin: deepMargin ? { value: deepMargin.value, unit: deepMargin.unit, date: deepMargin.date } : null,
    latestCpk: cpk ? { value: cpk.value, unit: cpk.unit, date: cpk.date, ratioToHigh: cpkRatio } : null,
    latestAlt: alt ? { value: alt.value, unit: alt.unit, date: alt.date, ratioToHigh: altRatio } : null,
    latestWeight: weight ? { value: weight.value, unit: weight.unit, date: weight.date } : null,
    latestSpasms: spasms ? { score: spasms.value, date: spasms.date } : null,
    latestSunProtect: sun ? { score: sun.value, date: sun.date } : null,
  };
}
