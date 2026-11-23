/**
 * 领域服务（小基宝 BasePal · 基底细胞皮肤癌工作台）：
 * 数据根管理 → SQLite 持久化开库/迁移 → 合成档案播种 → CRUD 写入 → 临床试验 523 条快照检索与四档匹配 → MinerU 六部件。
 */
import { join, dirname } from 'node:path';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { openStore, closeStore, migrate } from './store.js';
import {
  resolveMineruToken, saveMineruToken, MINERU_TOKEN_URL, defaultTokenFile,
  importFiles, toCandidates, parseLocalText, extractWithMineru, describeMineruFailure,
} from './mineru.js';
import { extractObservationCandidates } from './extract.js';
import { seedDemoData, METRIC_GROUPS_SEED } from './demo.js';
import { readBootstrap, bootstrapForExit, readDerivedStatus } from './readmodels.js';
import { DB_FILE } from '../lib/identity.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const TRIALS_SNAPSHOT_PATH = join(HERE, '..', 'research', 'trials-snapshot.json');

let _cachedTrials = null;
function loadTrialsSnapshot() {
  if (_cachedTrials) return _cachedTrials;
  if (!existsSync(TRIALS_SNAPSHOT_PATH)) return { snapshotDate: '2026-11-23', stats: { recordCount: 0 }, studies: [] };
  try {
    _cachedTrials = JSON.parse(readFileSync(TRIALS_SNAPSHOT_PATH, 'utf8'));
    return _cachedTrials;
  } catch {
    return { snapshotDate: '2026-11-23', stats: { recordCount: 0 }, studies: [] };
  }
}

export class Workbench {
  constructor({ root, seedDemo = true, tokenFile = null } = {}) {
    if (typeof root !== 'string' || root.trim() === '') throw new Error('Workbench 需要 root（用户资料目录）');
    this.root = root;
    this.dbFile = join(root, DB_FILE);
    this.db = null;
    this.seedDemo = seedDemo;
    this.tokenFile = tokenFile;
  }

  open() {
    if (this.db) return this;
    this.db = openStore(this.dbFile);
    this.migrations = migrate(this.db);
    if (!this._rootApplied) {
      this._rootApplied = true;
      try {
        const row = this.db.prepare("SELECT value FROM app_setting WHERE key='data_root'").get();
        if (row?.value && row.value !== this.root && existsSync(row.value)) {
          closeStore(this.db);
          this.root = row.value;
          this.dbFile = join(this.root, DB_FILE);
          this.db = openStore(this.dbFile);
          this.migrations = migrate(this.db);
        }
      } catch { /* ignore */ }
    }
    this.seeded = this.seedDemo ? seedDemoData(this.db) : { skipped: true, profiles: 0 };
    return this;
  }

  close() {
    if (this.db) {
      closeStore(this.db);
      this.db = null;
    }
  }

  get dataRoot() { return this.root; }

  setDataRoot(nextRoot) {
    this.open();
    const dir = String(nextRoot || '').trim();
    if (!dir || dir === this.root) return this.root;
    const prevRoot = this.root;
    const prevFile = this.dbFile;
    closeStore(this.db);
    this.db = null;
    try {
      this.dbFile = join(dir, DB_FILE);
      this.db = openStore(this.dbFile);
      this.migrations = migrate(this.db);
      this.root = dir;
      this.db.prepare("INSERT INTO app_setting(key,value,updated_at) VALUES('data_root',?,datetime('now')) ON CONFLICT(key) DO UPDATE SET value=excluded.value, updated_at=excluded.updated_at").run(dir);
      this.seeded = this.seedDemo ? seedDemoData(this.db) : { skipped: true, profiles: 0 };
      return this.root;
    } catch (error) {
      this.root = prevRoot;
      this.dbFile = prevFile;
      try { this.db = openStore(this.dbFile); } catch { this.db = null; }
      throw error;
    }
  }

  bootstrap(exit = 'full') {
    this.open();
    return exit === 'full' ? readBootstrap(this.db) : bootstrapForExit(this.db, exit);
  }

  derivedStatus(profileKey) {
    this.open();
    return readDerivedStatus(this.db, profileKey);
  }

  listSubjects() {
    this.open();
    return this.db.prepare('SELECT profile_key, name, age, meta, is_demo, created_on FROM subjects ORDER BY rowid DESC').all()
      .map((r) => ({ profileKey: r.profile_key, name: r.name, age: r.age, meta: r.meta, isDemo: !!r.is_demo, createdOn: r.created_on }));
  }

  createSubject({ name, age = null, meta = '', headline = '' } = {}) {
    this.open();
    const clean = String(name || '').trim();
    if (!clean) throw new Error('请填写档案名（可以是昵称）');
    if (clean.length > 40) throw new Error('档案名太长（≤40 字）');
    const key = 'local-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
    const today = new Date().toISOString().slice(0, 10);
    const dashKeys = JSON.stringify(['TUMOR_SIZE_MM', 'LATERAL_MARGIN_MM', 'CPK_U_L', 'SUN_PROTECT_SCORE']);
    this.db.prepare('INSERT INTO subjects (profile_key, name, age, meta, headline, dash_keys, created_on, is_demo) VALUES (?,?,?,?,?,?,?,0)')
      .run(key, clean, age != null ? Number(age) : null, String(meta || '').trim() || '新建真实档案 · 待补充诊断与治疗记录', String(headline || '').trim() || '新建档案，尚未录入治疗与化验记录', dashKeys, today);
    const insGroup = this.db.prepare('INSERT OR IGNORE INTO metric_group_titles (category, title, sort_order) VALUES (?,?,?)');
    for (const g of METRIC_GROUPS_SEED) insGroup.run(g.category, g.title, g.ord);
    return { profileKey: key, name: clean, isDemo: false, records: this.listSubjects() };
  }

  deleteSubject(profileKey) {
    this.open();
    const key = String(profileKey || '').trim();
    const sub = this.db.prepare('SELECT is_demo FROM subjects WHERE profile_key = ?').get(key);
    if (!sub || sub.is_demo === 1) {
      return { deleted: null, reason: '不存在或演示档案不可删除', records: this.listSubjects() };
    }
    const tables = [
      'lab_results', 'bcc_pathology', 'mohs_surgeries', 'reconstruction_records',
      'hedgehog_therapies', 'immune_therapies', 'spasms_logs', 'sun_protection_logs',
      'skin_self_exam_logs', 'feelings_logs', 'trials_matches', 'visit_prep_items',
      'reports', 'documents', 'meds', 'profile_facts', 'section_titles',
    ];
    this.db.exec('BEGIN');
    try {
      for (const t of tables) this.db.prepare(`DELETE FROM ${t} WHERE profile_key = ?`).run(key);
      const info = this.db.prepare('DELETE FROM subjects WHERE profile_key = ? AND is_demo = 0').run(key);
      this.db.exec('COMMIT');
      const changed = Number(info?.changes ?? 0);
      return { deleted: changed > 0 ? key : null, records: this.listSubjects() };
    } catch (error) {
      this.db.exec('ROLLBACK');
      throw error;
    }
  }

  addRecord({ kind, profileKey, payload = {}, private: isPrivate } = {}) {
    this.open();
    const cleanKey = String(profileKey || '').trim();
    if (!cleanKey) throw new Error('缺少 profileKey');
    const sub = this.db.prepare('SELECT profile_key FROM subjects WHERE profile_key = ?').get(cleanKey);
    if (!sub) throw new Error('档案不存在：' + cleanKey);
    const P = payload || {};
    const privDefault = (kind === 'feel') ? 1 : 0;
    const priv = isPrivate === undefined ? privDefault : (isPrivate ? 1 : 0);
    const today = new Date().toISOString().slice(0, 10);
    let info;

    if (kind === 'lab') {
      if (!P.date || P.value == null) throw new Error('化验日期与结果为必填项');
      const mdef = this.db.prepare('SELECT key, unit FROM metric_defs WHERE key = ? OR title = ?').get(String(P.metricKey || P.metric || ''), String(P.metric || P.metricKey || ''));
      if (!mdef) throw new Error('未知指标：' + (P.metricKey || P.metric));
      const resId = 'lab-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
      info = this.db.prepare(`INSERT INTO lab_results
        (result_id, profile_key, metric_key, measured_on, numeric_value, unit, ref_low, ref_high, recorded_method, testing_facility, report_code, is_private, created_on)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`)
        .run(resId, cleanKey, mdef.key, P.date, Number(P.value), P.unit || mdef.unit || '',
          P.refLow != null ? Number(P.refLow) : null, P.refHigh != null ? Number(P.refHigh) : null,
          P.method || '手工录入', P.org || '自录', P.reportCode || null, priv, today);
    } else if (kind === 'pathology') {
      if (!P.histologicalSubtype && !P.subtype) throw new Error('病理组织学亚型原文为必填项');
      const recId = 'path-' + Date.now().toString(36);
      info = this.db.prepare(`INSERT INTO bcc_pathology
        (record_id, profile_key, biopsy_date, specimen_site, h_m_l_risk_zone, histological_subtype,
         depth_breslow_mm, clark_level, ulceration_present, perineural_invasion, source_facility, report_doc_id)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`)
        .run(recId, cleanKey, P.biopsyDate || today, P.specimenSite || '未记录部位', P.riskZone || P.hmlRiskZone || 'M区',
          P.histologicalSubtype || P.subtype, P.depthBreslowMm != null ? Number(P.depthBreslowMm) : null,
          P.clarkLevel || null, P.ulcerationPresent ? 1 : 0, P.perineuralInvasion ? 1 : 0,
          P.sourceFacility || '', P.reportDocId || null);
    } else if (kind === 'mohs') {
      if (!P.anatomicalLocation) throw new Error('手术部位为必填项');
      const sId = 'mohs-' + Date.now().toString(36);
      info = this.db.prepare(`INSERT INTO mohs_surgeries
        (surgery_id, profile_key, surgery_date, anatomical_location, defect_size_mm, stages_count,
         lateral_margin_mm, deep_margin_mm, margin_clear_status, surgeon_name, hospital_name, notes)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`)
        .run(sId, cleanKey, P.surgeryDate || today, P.anatomicalLocation, P.defectSizeMm != null ? Number(P.defectSizeMm) : null,
          P.stagesCount != null ? Number(P.stagesCount) : 1, P.lateralMarginMm != null ? Number(P.lateralMarginMm) : null,
          P.deepMarginMm != null ? Number(P.deepMarginMm) : null, P.marginClearStatus || '切缘待核',
          P.surgeonName || '', P.hospitalName || '', P.notes || '');
    } else if (kind === 'recon') {
      const rId = 'recon-' + Date.now().toString(36);
      info = this.db.prepare(`INSERT INTO reconstruction_records
        (recon_id, profile_key, surgery_date, reconstruction_type, graft_or_flap_name, donor_site, wound_healing_status, hospital_name)
        VALUES (?,?,?,?,?,?,?,?)`)
        .run(rId, cleanKey, P.surgeryDate || today, P.reconstructionType || '直接缝合',
          P.graftOrFlapName || '', P.donorSite || '', P.woundHealingStatus || '良好', P.hospitalName || '');
    } else if (kind === 'hedgehog') {
      if (!P.drugName) throw new Error('靶向药物名称为必填项');
      const tId = 'hedge-' + Date.now().toString(36);
      info = this.db.prepare(`INSERT INTO hedgehog_therapies
        (therapy_id, profile_key, drug_name, daily_dose_mg, started_on, ended_on, adherence_status, prescriber, notes)
        VALUES (?,?,?,?,?,?,?,?,?)`)
        .run(tId, cleanKey, P.drugName, Number(P.dailyDoseMg) || 150, P.startedOn || today, P.endedOn || null,
          P.adherenceStatus || '规律服药', P.prescriber || '', P.notes || '');
    } else if (kind === 'spasms') {
      const logId = 'spasm-' + Date.now().toString(36);
      info = this.db.prepare(`INSERT INTO spasms_logs
        (log_id, profile_key, recorded_on, recorded_score, affected_muscle, duration_minutes, trigger_factor, is_private)
        VALUES (?,?,?,?,?,?,?,?)`)
        .run(logId, cleanKey, P.recordedOn || today, Number(P.recordedScore) || 0,
          P.affectedMuscle || '', P.durationMinutes != null ? Number(P.durationMinutes) : null, P.triggerFactor || '', priv);
    } else if (kind === 'sun') {
      const logId = 'sun-' + Date.now().toString(36);
      info = this.db.prepare(`INSERT INTO sun_protection_logs
        (log_id, profile_key, recorded_on, recorded_score, outdoor_hours, uv_index_value, sunscreen_applied, physical_shielding, is_private)
        VALUES (?,?,?,?,?,?,?,?,?)`)
        .run(logId, cleanKey, P.recordedOn || today, Number(P.recordedScore) || 0,
          P.outdoorHours != null ? Number(P.outdoorHours) : null, P.uvIndexValue != null ? Number(P.uvIndexValue) : null,
          P.sunscreenApplied ? 1 : 0, P.physicalShielding ? 1 : 0, priv);
    } else if (kind === 'feel' || kind === 'feelings') {
      if (!P.body && !P.noteBody) throw new Error('记录内容为必填项');
      const fId = 'feel-' + Date.now().toString(36);
      info = this.db.prepare('INSERT INTO feelings_logs (feeling_id, profile_key, recorded_on, topic, note_body, author, is_private) VALUES (?,?,?,?,?,?,?)')
        .run(fId, cleanKey, P.recordedOn || today, P.topic || '', P.body || P.noteBody, P.author || '本人', priv);
    } else if (kind === 'q' || kind === 'visit_prep') {
      if (!P.questionText && !P.question) throw new Error('复诊问题内容为必填项');
      const itId = 'prep-' + Date.now().toString(36);
      info = this.db.prepare('INSERT INTO visit_prep_items (item_id, profile_key, category, question_text, source_ref, is_selected, is_answered, is_private) VALUES (?,?,?,?,?,?,?,?)')
        .run(itId, cleanKey, P.category || '就诊沟通', P.questionText || P.question, P.sourceRef || '', P.isSelected !== false ? 1 : 0, 0, priv);
    } else if (kind === 'report') {
      if (!P.title) throw new Error('报告名称为必填项');
      const repId = 'rep-' + Date.now().toString(36);
      info = this.db.prepare('INSERT INTO reports (report_id, profile_key, report_date, report_kind, title, key_findings, hospital, doc_id, is_private) VALUES (?,?,?,?,?,?,?,?,?)')
        .run(repId, cleanKey, P.reportDate || today, P.reportKind || '病理报告', P.title, P.keyFindings || '', P.hospital || '', P.docId || null, priv);
    } else if (kind === 'meds') {
      if (!P.drugName && !P.name) throw new Error('药名为必填项');
      const mId = 'med-' + Date.now().toString(36);
      info = this.db.prepare('INSERT INTO meds (med_id, profile_key, drug_name, dosage, frequency, started_on, ended_on, reason_text) VALUES (?,?,?,?,?,?,?,?)')
        .run(mId, cleanKey, P.drugName || P.name, P.dosage || '', P.frequency || '', P.startedOn || today, P.endedOn || null, P.reasonText || '');
    } else if (kind === 'trial_save') {
      if (!P.recordId) throw new Error('试验编号为必填项');
      const mId = 'match-' + Date.now().toString(36);
      info = this.db.prepare(`INSERT INTO trials_matches
        (match_id, profile_key, record_id, rank_tier, match_ratio_pct, compared_count, criteria_notes, saved_status)
        VALUES (?,?,?,?,?,?,?,?)`)
        .run(mId, cleanKey, P.recordId, P.rankTier || '部分对得上', P.matchRatioPct != null ? Number(P.matchRatioPct) : null,
          Number(P.comparedCount) || 5, P.criteriaNotes || '用户主动保存收藏', 1);
    } else {
      throw new Error('不支持的记录类型：' + kind);
    }
    return { ok: true, id: info.lastInsertRowid, kind };
  }

  /** 35 号临床试验检索与四档分层匹配（接入 research/trials-snapshot.json 523 条真实快照） */
  trialMatch(keyword = '', { status = 'all', chinaOnly = false, studyType = 'all', limit = 40 } = {}) {
    const snap = loadTrialsSnapshot();
    const q = String(keyword || '').trim().toLowerCase();
    const all = Array.isArray(snap.studies) ? snap.studies : (Array.isArray(snap.trials) ? snap.trials : []);
    const filtered = all.filter((t) => {
      if (chinaOnly && !t.hasChinaSite) return false;
      if (status === 'recruiting' && !/^(RECRUITING|NOT_YET_RECRUITING|ENROLLING_BY_INVITATION)$/i.test(t.status || t.overallStatus || '')) return false;
      if (studyType !== 'all' && String(t.studyType || '').toUpperCase() !== studyType.toUpperCase()) return false;
      if (!q) return true;
      const hay = [t.nctId, t.briefTitle || t.title, ...(t.conditions || []), ...(t.interventions || []).map((x) => (typeof x === 'string' ? x : x.name || ''))].join(' ').toLowerCase();
      return hay.includes(q);
    });

    const rows = filtered.slice(0, limit).map((t) => {
      const title = t.briefTitle || t.title || '';
      const conds = (t.conditions || []).join(' ');
      const relevant = /basal cell|bcc|hedgehog|vismodegib|sonidegib|cemiplimab/i.test(`${title} ${conds}`);
      const recruiting = /^(RECRUITING|NOT_YET_RECRUITING|ENROLLING_BY_INVITATION)$/i.test(t.status || t.overallStatus || '');

      let tier = '需补充信息';
      if (!relevant) tier = '硬性条件不满足';
      else if (recruiting && (t.hasChinaSite || /INTERVENTIONAL/i.test(t.studyType || ''))) tier = '字段都对得上';
      else if (recruiting) tier = '部分对得上';

      return {
        recordId: t.nctId,
        nctId: t.nctId,
        title: title,
        overallStatus: t.status || t.overallStatus || 'UNKNOWN',
        studyType: t.studyType || '',
        phase: t.phase || '',
        hasChinaSite: !!t.hasChinaSite,
        url: t.url || `https://clinicaltrials.gov/study/${t.nctId}`,
        rankTier: tier,
        disclaimer: '这不是入组资格，也不代表效果；登记状态，未核实；登记 ≠ 有效 ≠ 安全 ≠ 可入组',
        evidence: [
          { item: '疾病诊断', status: relevant ? '符合' : '无法自动匹配', note: '根据登记适应症与入排标准核对；条目无法结构化需人工核对' },
          { item: '就诊地区', status: t.hasChinaSite ? '符合' : '待确认', note: '国内中心分布需与主治医生核实' },
          { item: '招募状态', status: recruiting ? '符合' : '待确认', note: '登记状态，未核实，以研究中心实时答复为准' },
        ],
      };
    });

    return {
      snapshotDate: snap.meta?.snapshotDate || snap.snapshotDate || '2026-11-23',
      totalInSnapshot: all.length,
      matchedCount: filtered.length,
      records: rows,
      note: '检索基于 ClinicalTrials.gov API v2 真实快照（523条）；待确认项按 0 计；这不是入组资格，也不代表效果。',
    };
  }

  mineruStatus() {
    const resolved = resolveMineruToken({ env: process.env, tokenFile: this.tokenFile });
    return {
      tokenUrl: MINERU_TOKEN_URL,
      configured: !!resolved,
      source: resolved?.source ?? null,
      masked: resolved ? '****' + String(resolved.token).slice(-4) : null,
      tokenFile: resolved?.source === 'file' ? (this.tokenFile || defaultTokenFile()) : null,
      note: resolved
        ? (resolved.source === 'file'
          ? '已从本机密钥文件读取（0600 权限）；只显示后 4 位'
          : '来自环境变量 MINERU_TOKEN（兜底来源）；建议在设置页保存到本机密钥文件')
        : '未配置：设置页可手工填入并保存到本机密钥文件（.gitignore 已忽略）',
    };
  }

  saveMineruToken(input = {}) {
    const token = String(input?.token ?? input ?? '').trim();
    const result = saveMineruToken(token, { tokenFile: this.tokenFile });
    if (!result.saved) return { ok: false, error: result.reason === 'empty-token' ? 'Token 为空，未保存' : 'Token 过长，未保存' };
    const after = resolveMineruToken({ env: process.env, tokenFile: this.tokenFile });
    return { ok: true, path: result.path, masked: after ? '****' + String(after.token).slice(-4) : null, note: '已保存到本机密钥文件（0600）' };
  }

  mineruImport({ profileKey, files } = {}) {
    this.open();
    const key = String(profileKey || '').trim();
    if (!key) throw new Error('缺少 profileKey');
    if (!this.db.prepare('SELECT 1 FROM subjects WHERE profile_key = ?').get(key)) throw new Error('档案不存在：' + key);
    const list = Array.isArray(files) ? files : [];
    const result = importFiles(list);
    const batchId = 'batch-' + Date.now().toString(36);
    this.db.prepare('INSERT INTO import_batches (batch_id, profile_key, created_on, source_file_name, file_size_bytes, status_code) VALUES (?,?,?,?,?,?)')
      .run(batchId, key, new Date().toISOString().slice(0, 10), `上传 ${list.length} 个文件`, 0, result.accepted.length ? 'pending' : 'failed');
    return { ok: true, batchId, batchRowId: batchId, accepted: result.accepted, rejected: result.rejected };
  }

  mineruExtractLocal({ batchId, batchRowId, profileKey, text, name, dateHint } = {}) {
    this.open();
    const bId = batchId || batchRowId;
    if (!bId) throw new Error('缺少批次（先导入登记）');
    const pKey = String(profileKey || 'demo_a_chen').trim();
    const source = String(text || '');
    if (!source.trim()) throw new Error('文本为空，不抽取');
    const cands = extractObservationCandidates(source, dateHint ?? null);
    const ins = this.db.prepare('INSERT INTO import_candidates (candidate_id, batch_id, profile_key, metric_key, extracted_date, extracted_val, confidence_pct, in_use) VALUES (?,?,?,?,?,?,?,0)');
    const out = [];
    for (const c of cands) {
      const cid = 'cand-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
      const mKey = c.payload.metricCode;
      const dt = c.payload.date || new Date().toISOString().slice(0, 10);
      const val = c.payload.value;
      ins.run(cid, bId, pKey, mKey, dt, val, Math.round(c.confidence * 100));
      out.push({ candidateId: cid, batchId: bId, metricKey: mKey, date: dt, value: val, confidence: c.confidence });
    }
    return { ok: true, batchId: bId, batchRowId: bId, candidatesCount: out.length, candidates: out };
  }

  async mineruCloudExtract({ batchId, filePath } = {}) {
    this.open();
    const tokenInfo = resolveMineruToken({ env: process.env, tokenFile: this.tokenFile });
    if (!tokenInfo) {
      return { ok: false, error: 'needsSetup', message: '未配置 MinerU Token：请在设置页保存 Token 或设置 MINERU_TOKEN 环境变量' };
    }
    try {
      const result = await extractWithMineru({ filePath, token: tokenInfo.token });
      return { ok: true, result };
    } catch (err) {
      return { ok: false, error: 'extractFailed', message: describeMineruFailure(err) };
    }
  }

  mineruVerify({ candidateId, inUse, edits = {} } = {}) {
    this.open();
    const cid = String(candidateId);
    const row = this.db.prepare('SELECT * FROM import_candidates WHERE candidate_id = ?').get(cid);
    if (!row) throw new Error('候选不存在：' + cid);
    const updatedVal = edits.extractedVal != null ? Number(edits.extractedVal) : row.extracted_val;
    this.db.prepare('UPDATE import_candidates SET in_use = ?, extracted_val = ? WHERE candidate_id = ?')
      .run(inUse ? 1 : 0, updatedVal, cid);

    // 核对入库冲突：若存在相同日期、相同指标但不同数值的已有结果，记录到 import_conflicts
    const existing = this.db.prepare('SELECT * FROM lab_results WHERE profile_key = ? AND metric_key = ? AND measured_on = ?')
      .get(row.profile_key, row.metric_key, row.extracted_date);
    if (existing && Math.abs(existing.numeric_value - updatedVal) > 1e-4) {
      const confId = 'conf-' + Date.now().toString(36);
      this.db.prepare('INSERT INTO import_conflicts (conflict_id, batch_id, profile_key, metric_key, candidate_date, candidate_val, existing_val, conflict_reason) VALUES (?,?,?,?,?,?,?,?)')
        .run(confId, row.batch_id, row.profile_key, row.metric_key, row.extracted_date, updatedVal, existing.numeric_value, '数值与既有化验单记录不一致，请核对原件');
    }

    return { ok: true, candidateId: cid, inUse: !!inUse, extractedVal: updatedVal };
  }
}
