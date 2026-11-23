/* 小基宝 BasePal · 基底细胞皮肤癌（BCC · NCCN #45）数据模型（schema/0001_initial.sql，冻结）
 *
 * 核心设计：
 *   1. 零判读列：不设自动推断字段；部位分区（H/M/L区）、切缘状态、组织学亚型原文照录；
 *   2. 显式 NULL ≠ 0：未测切缘、未录入体重一律 NULL；
 *   3. 更正只新增版本（ver/superseded_by），保留历史行；
 *   4. 事实四层不合并：文档 / 导入候选 / 客观记录 / 指标分表分开；
 *   5. 私密记录默认隔离：feelings_logs 缺省 is_private=1；三出口统一过滤。
 */

PRAGMA foreign_keys = ON;

/* ---------- 1. 档案与骨架（2） ---------- */
CREATE TABLE subjects (
  profile_key   TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  age           INTEGER,
  meta          TEXT,
  headline      TEXT,
  action_plan   TEXT,
  dash_keys     TEXT,
  created_on    TEXT,
  is_demo       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE section_titles (
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  key           TEXT NOT NULL,
  title         TEXT NOT NULL,
  ord           INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, key)
);

/* ---------- 2. 核心指标定义与化验（3） ---------- */
/* 4 组 8 项：lesion_margin / target_toxicity / liver_weight / self_sun */
CREATE TABLE metric_defs (
  key           TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL,
  unit          TEXT,
  dec           INTEGER DEFAULT 0,
  cat_type      TEXT NOT NULL,
  band_low      REAL,
  band_high     REAL,
  color         TEXT NOT NULL,
  sort_order    INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE metric_group_titles (
  category      TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  sort_order    INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE lab_results (
  result_id     TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  measured_on   TEXT NOT NULL,
  numeric_value REAL NOT NULL,
  unit          TEXT NOT NULL,
  ref_low       REAL,
  ref_high      REAL,
  recorded_method TEXT,
  testing_facility TEXT,
  report_code   TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  created_on    TEXT NOT NULL
);

/* ---------- 3. 基底细胞癌专护（8） ---------- */
CREATE TABLE bcc_pathology (
  record_id     TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  biopsy_date   TEXT NOT NULL,
  specimen_site TEXT NOT NULL,
  h_m_l_risk_zone TEXT NOT NULL,
  histological_subtype TEXT NOT NULL,
  depth_breslow_mm REAL,
  clark_level   TEXT,
  ulceration_present INTEGER,
  perineural_invasion INTEGER,
  source_facility TEXT,
  report_doc_id TEXT
);

CREATE TABLE mohs_surgeries (
  surgery_id    TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  surgery_date  TEXT NOT NULL,
  anatomical_location TEXT NOT NULL,
  defect_size_mm REAL,
  stages_count  INTEGER,
  lateral_margin_mm REAL,
  deep_margin_mm REAL,
  margin_clear_status TEXT NOT NULL,
  surgeon_name  TEXT,
  hospital_name TEXT,
  notes         TEXT
);

CREATE TABLE reconstruction_records (
  recon_id      TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  surgery_date  TEXT NOT NULL,
  reconstruction_type TEXT NOT NULL,
  graft_or_flap_name TEXT,
  donor_site    TEXT,
  wound_healing_status TEXT,
  hospital_name TEXT
);

CREATE TABLE hedgehog_therapies (
  therapy_id    TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  drug_name     TEXT NOT NULL,
  daily_dose_mg REAL NOT NULL,
  started_on    TEXT NOT NULL,
  ended_on      TEXT,
  adherence_status TEXT,
  prescriber    TEXT,
  notes         TEXT
);

CREATE TABLE immune_therapies (
  cycle_id      TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  drug_name     TEXT NOT NULL,
  dose_text     TEXT,
  cycle_index   INTEGER NOT NULL,
  administered_on TEXT NOT NULL,
  irae_observed TEXT,
  hospital_name TEXT
);

CREATE TABLE spasms_logs (
  log_id        TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  recorded_on   TEXT NOT NULL,
  recorded_score REAL NOT NULL,
  affected_muscle TEXT,
  duration_minutes INTEGER,
  trigger_factor TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE sun_protection_logs (
  log_id        TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  recorded_on   TEXT NOT NULL,
  recorded_score REAL NOT NULL,
  outdoor_hours REAL,
  uv_index_value REAL,
  sunscreen_applied INTEGER,
  physical_shielding INTEGER,
  is_private    INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE skin_self_exam_logs (
  exam_id       TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  exam_date     TEXT NOT NULL,
  body_region   TEXT NOT NULL,
  new_lesion_suspected INTEGER,
  dermoscopy_performed INTEGER,
  is_private    INTEGER NOT NULL DEFAULT 0
);

/* ---------- 4. 私密感受、试验与就诊准备（3） ---------- */
CREATE TABLE feelings_logs (
  feeling_id    TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  recorded_on   TEXT NOT NULL,
  topic         TEXT,
  note_body     TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE trials_matches (
  match_id      TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  record_id     TEXT NOT NULL,
  rank_tier     TEXT NOT NULL,
  match_ratio_pct REAL,
  compared_count INTEGER NOT NULL,
  criteria_notes TEXT,
  saved_status  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE visit_prep_items (
  item_id       TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  category      TEXT NOT NULL,
  question_text TEXT NOT NULL,
  source_ref    TEXT,
  is_selected   INTEGER NOT NULL DEFAULT 1,
  is_answered   INTEGER NOT NULL DEFAULT 0,
  is_private    INTEGER NOT NULL DEFAULT 0
);

/* ---------- 5. 报告、文档与用药（3） ---------- */
CREATE TABLE reports (
  report_id     TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  report_date   TEXT NOT NULL,
  report_kind   TEXT NOT NULL,
  title         TEXT NOT NULL,
  key_findings  TEXT,
  hospital      TEXT,
  doc_id        TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE documents (
  doc_id        TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  doc_date      TEXT NOT NULL,
  doc_kind      TEXT NOT NULL,
  file_name     TEXT NOT NULL,
  file_size_bytes INTEGER,
  mime_type     TEXT,
  storage_path  TEXT,
  is_verified   INTEGER NOT NULL DEFAULT 1,
  is_private    INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE meds (
  med_id        TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  drug_name     TEXT NOT NULL,
  dosage        TEXT,
  frequency     TEXT,
  started_on    TEXT NOT NULL,
  ended_on      TEXT,
  reason_text   TEXT
);

/* ---------- 6. 档案事实与导入账本（5） ---------- */
CREATE TABLE profile_facts (
  fact_id       TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  fact_key      TEXT NOT NULL,
  fact_val      TEXT NOT NULL,
  fact_source   TEXT,
  recorded_at   TEXT NOT NULL
);

CREATE TABLE import_batches (
  batch_id      TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  created_on    TEXT NOT NULL,
  source_file_name TEXT NOT NULL,
  file_size_bytes INTEGER,
  status_code   TEXT NOT NULL
);

CREATE TABLE import_candidates (
  candidate_id  TEXT PRIMARY KEY,
  batch_id      TEXT NOT NULL REFERENCES import_batches(batch_id),
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  extracted_date TEXT NOT NULL,
  extracted_val REAL NOT NULL,
  confidence_pct REAL,
  in_use        INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE import_conflicts (
  conflict_id   TEXT PRIMARY KEY,
  batch_id      TEXT NOT NULL REFERENCES import_batches(batch_id),
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL,
  candidate_date TEXT NOT NULL,
  candidate_val REAL NOT NULL,
  existing_val  REAL NOT NULL,
  conflict_reason TEXT NOT NULL
);

CREATE TABLE care_teams (
  team_id       TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  specialist_role TEXT NOT NULL,
  doctor_name   TEXT NOT NULL,
  hospital      TEXT,
  contact_info  TEXT
);

/* 0002_app_setting.sql — 应用级键值设置（本机偏好、数据目录指针等；不存任何病情事实） */
CREATE TABLE app_setting (
  key           TEXT PRIMARY KEY,
  value         TEXT,
  updated_at    TEXT
);
