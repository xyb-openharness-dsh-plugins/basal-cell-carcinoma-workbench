/**
 * 合成演示档案播种器（小基宝 BasePal · 基底细胞皮肤癌工作台）。
 * 严格对应 docs/CLINICAL-DATA.md 与 4 组 8 项核心指标契约：
 *   - 档案 A：demo_a_chen（陈康平 · 63岁 · 鼻背部H区 · Mohs显微切除术后早期恢复期）
 *   - 档案 B：demo_b_zhang（张爱珍 · 71岁 · 局部晚期不可手术切除 · 口服维莫德吉靶向治疗18个月全周期随访）
 * 演示档案 is_demo = 1，与真实新建档案（is_demo = 0）并存。
 */

export const METRIC_DEFS_SEED = [
  { key: 'TUMOR_SIZE_MM', title: '肿瘤最大径 (皮损最大径)', category: 'primary_lesion', unit: 'mm', dec: 1, cat_type: 'lesion_mm', band_low: 0, band_high: 20, color: '#2d7a6e', ord: 1 },
  { key: 'LATERAL_MARGIN_MM', title: '外侧组织学切缘距离', category: 'resection_margins', unit: 'mm', dec: 1, cat_type: 'lesion_mm', band_low: 1.0, band_high: 10.0, color: '#399384', ord: 2 },
  { key: 'DEEP_MARGIN_MM', title: '深面组织学切缘距离', category: 'resection_margins', unit: 'mm', dec: 1, cat_type: 'lesion_mm', band_low: 1.0, band_high: 10.0, color: '#4ab3a1', ord: 3 },
  { key: 'CPK_U_L', title: '肌酸激酶 (CPK)', category: 'targeted_safety', unit: 'U/L', dec: 0, cat_type: 'lab_uln', band_low: 24, band_high: 170, color: '#d97736', ord: 4 },
  { key: 'ALT_U_L', title: '丙氨酸氨基转移酶 (ALT)', category: 'targeted_safety', unit: 'U/L', dec: 0, cat_type: 'lab_uln', band_low: 7, band_high: 40, color: '#e09848', ord: 5 },
  { key: 'WEIGHT_KG', title: '体重', category: 'targeted_safety', unit: 'kg', dec: 1, cat_type: 'body_weight', band_low: 45, band_high: 80, color: '#e8af68', ord: 6 },
  { key: 'SPASMS_SEVERITY', title: '肌痉挛严重度评分', category: 'self_lifestyle', unit: '分', dec: 0, cat_type: 'self_node', band_low: 0, band_high: 10, color: '#c85040', ord: 7 },
  { key: 'SUN_PROTECT_SCORE', title: '每日紫外线光防护指数', category: 'self_lifestyle', unit: '分', dec: 0, cat_type: 'self_node', band_low: 0, band_high: 10, color: '#5b7ec2', ord: 8 },
];

export const METRIC_GROUPS_SEED = [
  { category: 'primary_lesion', title: '原发皮损负荷', ord: 1 },
  { category: 'resection_margins', title: '手术切缘安全', ord: 2 },
  { category: 'targeted_safety', title: '靶向毒性与机体负荷', ord: 3 },
  { category: 'self_lifestyle', title: '自评症状与光防护', ord: 4 },
];

export function hasDemoData(db) {
  const row = db.prepare('SELECT COUNT(*) AS c FROM subjects WHERE is_demo = 1').get();
  return Number(row?.c ?? 0) > 0;
}

export function seedDemoData(db) {
  const insMetric = db.prepare(`INSERT OR IGNORE INTO metric_defs
    (key, title, category, unit, dec, cat_type, band_low, band_high, color, sort_order)
    VALUES (?,?,?,?,?,?,?,?,?,?)`);
  for (const m of METRIC_DEFS_SEED) {
    insMetric.run(m.key, m.title, m.category, m.unit, m.dec, m.cat_type, m.band_low, m.band_high, m.color, m.ord);
  }

  const insGroup = db.prepare(`INSERT OR IGNORE INTO metric_group_titles (category, title, sort_order) VALUES (?,?,?)`);
  for (const g of METRIC_GROUPS_SEED) {
    insGroup.run(g.category, g.title, g.ord);
  }

  if (hasDemoData(db)) return { skipped: true, profiles: 0 };

  db.exec('BEGIN');
  try {
    const insSub = db.prepare(`INSERT INTO subjects
      (profile_key, name, age, meta, headline, action_plan, dash_keys, created_on, is_demo)
      VALUES (?,?,?,?,?,?,?,?,1)`);
    const insSec = db.prepare(`INSERT INTO section_titles (profile_key, key, title, ord) VALUES (?,?,?,?)`);
    const insPath = db.prepare(`INSERT INTO bcc_pathology
      (record_id, profile_key, biopsy_date, specimen_site, h_m_l_risk_zone, histological_subtype,
       depth_breslow_mm, clark_level, ulceration_present, perineural_invasion, source_facility, report_doc_id)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`);
    const insMohs = db.prepare(`INSERT INTO mohs_surgeries
      (surgery_id, profile_key, surgery_date, anatomical_location, defect_size_mm, stages_count,
       lateral_margin_mm, deep_margin_mm, margin_clear_status, surgeon_name, hospital_name, notes)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`);
    const insRecon = db.prepare(`INSERT INTO reconstruction_records
      (recon_id, profile_key, surgery_date, reconstruction_type, graft_or_flap_name, donor_site, wound_healing_status, hospital_name)
      VALUES (?,?,?,?,?,?,?,?)`);
    const insHedgehog = db.prepare(`INSERT INTO hedgehog_therapies
      (therapy_id, profile_key, drug_name, daily_dose_mg, started_on, ended_on, adherence_status, prescriber, notes)
      VALUES (?,?,?,?,?,?,?,?,?)`);
    const insImmune = db.prepare(`INSERT INTO immune_therapies
      (cycle_id, profile_key, drug_name, dose_text, cycle_index, administered_on, irae_observed, hospital_name)
      VALUES (?,?,?,?,?,?,?,?)`);
    const insSpasms = db.prepare(`INSERT INTO spasms_logs
      (log_id, profile_key, recorded_on, recorded_score, affected_muscle, duration_minutes, trigger_factor, is_private)
      VALUES (?,?,?,?,?,?,?,?)`);
    const insSun = db.prepare(`INSERT INTO sun_protection_logs
      (log_id, profile_key, recorded_on, recorded_score, outdoor_hours, uv_index_value, sunscreen_applied, physical_shielding, is_private)
      VALUES (?,?,?,?,?,?,?,?,?)`);
    const insExam = db.prepare(`INSERT INTO skin_self_exam_logs
      (exam_id, profile_key, exam_date, body_region, new_lesion_suspected, dermoscopy_performed, is_private)
      VALUES (?,?,?,?,?,?,?)`);
    const insFeel = db.prepare(`INSERT INTO feelings_logs
      (feeling_id, profile_key, recorded_on, topic, note_body, author, is_private)
      VALUES (?,?,?,?,?,?,?)`);
    const insTrial = db.prepare(`INSERT INTO trials_matches
      (match_id, profile_key, record_id, rank_tier, match_ratio_pct, compared_count, criteria_notes, saved_status)
      VALUES (?,?,?,?,?,?,?,?)`);
    const insPrep = db.prepare(`INSERT INTO visit_prep_items
      (item_id, profile_key, category, question_text, source_ref, is_selected, is_answered, is_private)
      VALUES (?,?,?,?,?,?,?,?)`);
    const insRep = db.prepare(`INSERT INTO reports
      (report_id, profile_key, report_date, report_kind, title, key_findings, hospital, doc_id, is_private)
      VALUES (?,?,?,?,?,?,?,?,?)`);
    const insDoc = db.prepare(`INSERT INTO documents
      (doc_id, profile_key, doc_date, doc_kind, file_name, file_size_bytes, mime_type, storage_path, is_verified, is_private)
      VALUES (?,?,?,?,?,?,?,?,?,?)`);
    const insMed = db.prepare(`INSERT INTO meds
      (med_id, profile_key, drug_name, dosage, frequency, started_on, ended_on, reason_text)
      VALUES (?,?,?,?,?,?,?,?)`);
    const insFact = db.prepare(`INSERT INTO profile_facts
      (fact_id, profile_key, fact_key, fact_val, fact_source, recorded_at)
      VALUES (?,?,?,?,?,?)`);
    const insLab = db.prepare(`INSERT INTO lab_results
      (result_id, profile_key, metric_key, measured_on, numeric_value, unit, ref_low, ref_high, recorded_method, testing_facility, report_code, is_private, created_on)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`);

    // ==========================================
    // 档案 A：陈康平（demo_a_chen）
    // ==========================================
    insSub.run(
      'demo_a_chen',
      '陈康平',
      63,
      '63 岁 · 男 · 鼻背部 H 区 · 结节溃疡型 BCC · Mohs 显微切除术后早期恢复期',
      '高危 H 区鼻背部结节溃疡型 BCC 行 Mohs 显微外科手术（两刀切缘阴性）+ 局部皮瓣推进修复术后',
      '术后 2 周复查伤口拆线与皮瓣血运，术后每 3-6 个月皮肤专科随访与全身体表筛查（医生原话）',
      JSON.stringify(['TUMOR_SIZE_MM', 'LATERAL_MARGIN_MM', 'DEEP_MARGIN_MM', 'SUN_PROTECT_SCORE']),
      '2026-10-16',
    );

    const secA = [
      ['pathology', '病理组织学与解剖分区', 1],
      ['mohs_surgery', 'Mohs显微切除与组织学切缘', 2],
      ['reconstruction', '组织缺损与皮瓣修复', 3],
      ['sun_followup', '防晒行为与复发随访', 4],
    ];
    for (const [k, t, o] of secA) insSec.run('demo_a_chen', k, t, o);

    insPath.run(
      'path-a-1', 'demo_a_chen', '2026-08-25', '鼻背部正中', 'H区', '结节型伴浅表溃疡',
      3.2, 'IV级', 1, 0, '复旦大学附属华山医院皮肤科', 'doc-a-path-01',
    );

    insMohs.run(
      'mohs-a-1', 'demo_a_chen', '2026-09-18', '鼻背部', 18.0, 2,
      2.5, 1.8, '组织学切缘阴性 (100%全周底边缘评估)', '徐医生', '复旦大学附属华山医院皮肤外科',
      '第1阶段切缘外下方查见肿瘤巢残留；第2阶段扩切后外侧与深面切缘均阴性。',
    );

    insRecon.run(
      'recon-a-1', 'demo_a_chen', '2026-09-18', '局部皮瓣修复', '双叶推进皮瓣 (Bilobed flap)',
      '鼻唇沟与鼻背侧邻近皮肤', '皮瓣血运良好，边缘轻度红肿，愈合中', '复旦大学附属华山医院皮肤外科',
    );

    insSun.run('sun-a-1', 'demo_a_chen', '2026-10-16', 8.0, 1.5, 3.2, 1, 1, 0);
    insExam.run('exam-a-1', 'demo_a_chen', '2026-10-16', '面部及颈部', 0, 1, 0);

    // 单点化验
    const labsA = [
      ['lab-a-1', 'TUMOR_SIZE_MM', '2026-08-25', 14.0, 'mm', 0, 20, '皮肤病理标本大体测量', '华山医院病理科', 'PATH-20260825-01'],
      ['lab-a-2', 'LATERAL_MARGIN_MM', '2026-09-18', 2.5, 'mm', 1.0, 10.0, 'Mohs冰冻切片显微测量', '华山医院Mohs手术室', 'MOHS-20260918-02'],
      ['lab-a-3', 'DEEP_MARGIN_MM', '2026-09-18', 1.8, 'mm', 1.0, 10.0, 'Mohs冰冻切片显微测量', '华山医院Mohs手术室', 'MOHS-20260918-02'],
      ['lab-a-4', 'CPK_U_L', '2026-10-16', 78.0, 'U/L', 24, 195, '生化酶学法', '华山医院检验科', 'BIO-20261016-01'],
      ['lab-a-5', 'ALT_U_L', '2026-10-16', 22.0, 'U/L', 9, 50, '速率法', '华山医院检验科', 'BIO-20261016-01'],
      ['lab-a-6', 'WEIGHT_KG', '2026-10-16', 68.5, 'kg', 45, 80, '标准体重计', '门诊分诊台', 'WT-20261016-01'],
      ['lab-a-7', 'SPASMS_SEVERITY', '2026-10-16', 0.0, '分', 0, 10, '患者自评0-10 NRS', '自评', 'SELF-20261016-01'],
      ['lab-a-8', 'SUN_PROTECT_SCORE', '2026-10-16', 8.0, '分', 0, 10, '每日光防护自评', '自测', 'SELF-20261016-02'],
    ];
    for (const [id, mk, dt, val, u, rl, rh, mth, org, rc] of labsA) {
      insLab.run(id, 'demo_a_chen', mk, dt, val, u, rl, rh, mth, org, rc, 0, dt);
    }

    // 感受记录：2条私密（is_private=1），1条非私密（is_private=0）
    insFeel.run('feel-a-1', 'demo_a_chen', '2026-09-20', '术后面容焦虑', '鼻梁上的皮瓣缝线看着很明显，出门总怕别人盯着看，心情很低落', '本人', 1);
    insFeel.run('feel-a-2', 'demo_a_chen', '2026-10-12', '夜间伤口紧绷牵拉', '夜里伤口周围偶尔牵拉刺痛，总担心是不是没切干净复发了，没敢跟老伴说', '本人', 1);
    insFeel.run('feel-a-3', 'demo_a_chen', '2026-10-16', '门诊拆线复查', '术后一个月门诊复查，医生说皮瓣存活良好，叮嘱做好鼻部防晒', '本人', 0);

    // 临床试验匹配
    insTrial.run('trial-a-1', 'demo_a_chen', 'NCT05230001', '字段都对得上', 85.0, 6, '入排标准包含术后切缘阴性随访队列，年龄符合要求，无免疫缺陷', 0);
    insTrial.run('trial-a-2', 'demo_a_chen', 'NCT05230002', '部分对得上', 60.0, 5, '招募头面部皮肤恶性肿瘤术后防晒干预研究，需补充近3个月日照时数', 0);

    // 就诊准备
    insPrep.run('prep-a-1', 'demo_a_chen', '伤口与护理', '鼻部皮瓣缝合处拆线后多久可以涂抹硅酮祛疤凝胶？', '术后医嘱记录', 1, 0, 0);
    insPrep.run('prep-a-2', 'demo_a_chen', '日常防护', '出门戴遮阳帽会压到鼻梁伤口，是否有推荐的无压迫防晒方式？', '自诉记录', 1, 0, 0);

    // 报告与文档
    insRep.run('rep-a-1', 'demo_a_chen', '2026-08-25', '病理报告', '鼻背部皮肤活检组织病理诊断报告', '结节型基底细胞癌，基底细胞团巢状浸润至真皮网状层，边缘局灶溃疡形成。', '复旦大学附属华山医院', 'doc-a-1', 0);
    insRep.run('rep-a-2', 'demo_a_chen', '2026-09-18', '手术记录', '鼻背部Mohs显微描绘手术及局部双叶皮瓣成形术记录', 'Mohs第二阶段达组织学切缘阴性，创面以邻近推进皮瓣整复。', '复旦大学附属华山医院', 'doc-a-2', 0);
    insDoc.run('doc-a-1', 'demo_a_chen', '2026-08-25', '病理报告扫描件', 'huashan-pathology-20260825.pdf', 1048576, 'application/pdf', '/docs/demo/a_pathology.pdf', 1, 0);
    insDoc.run('doc-a-2', 'demo_a_chen', '2026-09-18', '手术记录单', 'huashan-mohs-surgery-20260918.pdf', 2097152, 'application/pdf', '/docs/demo/a_surgery.pdf', 1, 0);

    insMed.run('med-a-1', 'demo_a_chen', '重组人表皮生长因子凝胶', '适量', '外用 bid', '2026-09-19', null, '促进术后皮瓣创面愈合');
    insFact.run('fact-a-1', 'demo_a_chen', '解剖分区', 'H区（高危）', '病理报告', '2026-08-25');
    insFact.run('fact-a-2', 'demo_a_chen', '手术方式', 'Mohs显微切除术', '手术记录', '2026-09-18');

    // ==========================================
    // 档案 B：张爱珍（demo_b_zhang）
    // ==========================================
    insSub.run(
      'demo_b_zhang',
      '张爱珍',
      71,
      '71 岁 · 女 · 左面颊部 M 区 · 局部晚期浸润型不可手术切除 · 口服维莫德吉靶向治疗第 18 个月',
      '局部晚期浸润型 BCC 侵及眶下区不耐受扩大切除，口服维莫德吉 150mg qd 靶向维持治疗 18 个月全周期毒性随访',
      '持续每日口服维莫德吉，每月监测 CPK 与肝肾功能，每 3 个月面部增强 MRI 评估病灶并警惕严重肌痉挛与恶液质（医生原话）',
      JSON.stringify(['CPK_U_L', 'ALT_U_L', 'WEIGHT_KG', 'SPASMS_SEVERITY']),
      '2026-11-15',
    );

    const secB = [
      ['pathology', '病理组织学与解剖分区', 1],
      ['hedgehog_therapy', 'Hedgehog通路抑制剂靶向用药', 2],
      ['toxicity_monitoring', '肌肉与肝脏毒性指标监测', 3],
      ['symptom_care', '肌痉挛应对与光防护自查', 4],
    ];
    for (const [k, t, o] of secB) insSec.run('demo_b_zhang', k, t, o);

    insPath.run(
      'path-b-1', 'demo_b_zhang', '2025-04-20', '左面颊部近下眼睑', 'M区', '浸润型伴硬化型基底细胞癌',
      8.5, 'V级', 1, 1, '中国医学科学院皮肤病医院', 'doc-b-path-01',
    );

    insHedgehog.run(
      'hedge-b-1', 'demo_b_zhang', '维莫德吉胶囊 (Vismodegib)', 150.0, '2025-05-10', null,
      '规律按时每日服药，偶因轻度恶心于晚餐后服用', '李主任医师', '用于不可手术切除的局部晚期基底细胞癌 (laBCC)',
    );

    // 8 点全周期化验数据（来自 docs/CLINICAL-DATA.md §5 表格）
    const pointsB = [
      { dt: '2025-05-10', cpk: 85, alt: 26, wt: 62.0, spasm: 0, size: 38.0, sun: 4.0 },
      { dt: '2025-07-15', cpk: 165, alt: 38, wt: 60.5, spasm: 3, size: 32.0, sun: 6.0 },
      { dt: '2025-10-18', cpk: 340, alt: 65, wt: 58.2, spasm: 8, size: 24.0, sun: 7.0 },
      { dt: '2026-01-20', cpk: 280, alt: 52, wt: 56.8, spasm: 6, size: 18.0, sun: 8.0 },
      { dt: '2026-04-16', cpk: 195, alt: 44, wt: 56.0, spasm: 4, size: 14.0, sun: 8.0 },
      { dt: '2026-07-18', cpk: 180, alt: 36, wt: 55.5, spasm: 3, size: 11.0, sun: 9.0 },
      { dt: '2026-09-20', cpk: 160, alt: 32, wt: 55.8, spasm: 2, size: 9.0, sun: 9.0 },
      { dt: '2026-11-15', cpk: 145, alt: 28, wt: 56.2, spasm: 2, size: 8.5, sun: 9.0 },
    ];

    pointsB.forEach((pt, i) => {
      const idx = i + 1;
      insLab.run(`lab-b-cpk-${idx}`, 'demo_b_zhang', 'CPK_U_L', pt.dt, pt.cpk, 'U/L', 24, 170, '酶动力学法', '皮研所生化室', `BIO-2025-${idx}`, 0, pt.dt);
      insLab.run(`lab-b-alt-${idx}`, 'demo_b_zhang', 'ALT_U_L', pt.dt, pt.alt, 'U/L', 7, 40, '速率法', '皮研所生化室', `BIO-2025-${idx}`, 0, pt.dt);
      insLab.run(`lab-b-wt-${idx}`, 'demo_b_zhang', 'WEIGHT_KG', pt.dt, pt.wt, 'kg', 45, 80, '医院门诊标准体重计', '门诊分诊台', `WT-2025-${idx}`, 0, pt.dt);
      insLab.run(`lab-b-size-${idx}`, 'demo_b_zhang', 'TUMOR_SIZE_MM', pt.dt, pt.size, 'mm', 0, 20, '临床卡尺测量', '皮肤科门诊', `SIZE-2025-${idx}`, 0, pt.dt);
      insLab.run(`lab-b-spasm-${idx}`, 'demo_b_zhang', 'SPASMS_SEVERITY', pt.dt, pt.spasm, '分', 0, 10, '肌痉挛0-10 NRS自评', '自评', `SELF-S-${idx}`, 0, pt.dt);
      insLab.run(`lab-b-sun-${idx}`, 'demo_b_zhang', 'SUN_PROTECT_SCORE', pt.dt, pt.sun, '分', 0, 10, '每日防晒行为综合评分', '自评', `SELF-P-${idx}`, 0, pt.dt);

      insSpasms.run(`spasm-b-${idx}`, 'demo_b_zhang', pt.dt, pt.spasm, '小腿腓肠肌及下肢肌肉', pt.spasm > 3 ? 15 : 5, '夜间受凉或活动后', 0);
      insSun.run(`sun-b-${idx}`, 'demo_b_zhang', pt.dt, pt.sun, 1.0, 4.0, 1, 1, 0);
    });

    // 感受记录：3条私密（is_private=1），2条非私密（is_private=0）
    insFeel.run('feel-b-1', 'demo_b_zhang', '2025-10-22', '半夜抽筋剧痛', '半夜小腿抽筋疼得直哭，头发大把大把掉，心里特别沮丧，甚至想过停药算了', '本人', 1);
    insFeel.run('feel-b-2', 'demo_b_zhang', '2026-04-18', '厌食体重下降', '吃什么都没有味道，吃两口就饱，体重掉了十几斤，总觉得自己撑不下去', '本人', 1);
    insFeel.run('feel-b-3', 'demo_b_zhang', '2026-09-22', '复查前焦虑失眠', '每次去医院抽血复查前几天就失眠，生怕肿瘤又长起来耐药了', '本人', 1);
    insFeel.run('feel-b-4', 'demo_b_zhang', '2025-10-25', '对症缓解调护', '医生给开了钙剂并交代温水泡脚，女儿买了个按摩仪，抽筋稍微缓解了些', '家属记录', 0);
    insFeel.run('feel-b-5', 'demo_b_zhang', '2026-11-15', '18个月复查平稳', '18 个月复查，面部鼓起来的包块平下去了大半，能正常买菜做饭了', '本人', 0);

    // 临床试验匹配
    insTrial.run('trial-b-1', 'demo_b_zhang', 'NCT05230003', '字段都对得上', 90.0, 7, '招募口服Hedgehog抑制剂经治局部晚期BCC患者，年龄71岁符合，无活动性肝炎', 0);
    insTrial.run('trial-b-2', 'demo_b_zhang', 'NCT05230004', '部分对得上', 70.0, 6, 'PD-1联合靶向二线队列，需确认病灶近期RECIST评估是否进展', 0);

    // 就诊准备
    insPrep.run('prep-b-1', 'demo_b_zhang', '不良反应控制', '针对维莫德吉引起的夜间肌痉挛，是否可以联合辅酶Q10或左卡尼汀缓解？', '患者自述', 1, 0, 0);
    insPrep.run('prep-b-2', 'demo_b_zhang', '疗效复查', '下一次面部增强MRI预约在什么时候，是否需要停药后检查？', '医生建议备忘', 1, 0, 0);

    insRep.run('rep-b-1', 'demo_b_zhang', '2025-04-20', '穿刺活检病理报告', '左面颊部溃疡穿刺病理组织学检查', '浸润型基底细胞癌，侵及骨膜深面纤维软组织，神经周围浸润阳性。', '中国医学科学院皮肤病医院', 'doc-b-1', 0);
    insRep.run('rep-b-2', 'demo_b_zhang', '2026-01-20', '生化全项化验单', '门诊生化检验报告单', 'CPK 280 U/L (升高)，ALT 52 U/L (轻度偏高)，血肌酐 68 umol/L 正常。', '中国医学科学院皮肤病医院', 'doc-b-2', 0);
    insDoc.run('doc-b-1', 'demo_b_zhang', '2025-04-20', '病理报告', 'p研所-path-20250420.pdf', 1572864, 'application/pdf', '/docs/demo/b_path.pdf', 1, 0);
    insDoc.run('doc-b-2', 'demo_b_zhang', '2026-01-20', '化验单', 'p研所-biochem-20260120.pdf', 838860, 'application/pdf', '/docs/demo/b_biochem.pdf', 1, 0);

    insMed.run('med-b-1', 'demo_b_zhang', '维莫德吉胶囊', '150mg', '口服 qd', '2025-05-10', null, '局部晚期基底细胞癌靶向治疗');
    insFact.run('fact-b-1', 'demo_b_zhang', '解剖分区', 'M区（中危）', '病理报告', '2025-04-20');
    insFact.run('fact-b-2', 'demo_b_zhang', '治疗方式', 'Hedgehog抑制剂靶向治疗', '用药处方', '2025-05-10');

    db.exec('COMMIT');
    return { skipped: false, profiles: 2 };
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}
