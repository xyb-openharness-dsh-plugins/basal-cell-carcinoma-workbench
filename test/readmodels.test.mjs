import test from 'node:test';
import assert from 'node:assert/strict';
import { openStore, closeStore } from '../dsh/store.js';
import { seedDemoData } from '../dsh/demo.js';
import {
  readBootstrap, readDerivedStatus, bootstrapForExit,
  filterNonPrivate, buildDashboardSummary, buildExportBundle, buildAgentContext,
} from '../dsh/readmodels.js';

function seededDb() {
  const db = openStore(':memory:');
  seedDemoData(db);
  return db;
}

test('readmodels: 播种 2 套基底细胞皮肤癌演示档案（陈康平 / 张爱珍）与 8 项核心指标', () => {
  const db = seededDb();
  try {
    const boot = readBootstrap(db);
    assert.equal(boot.TODAY, '2026-11-23');
    assert.equal(boot.metricDefs.length, 8);
    assert.equal(boot.profiles.length, 2);
    assert.equal(boot.profiles[0].id, 'demo_a_chen');
    assert.equal(boot.profiles[0].name, '陈康平');
    assert.equal(boot.profiles[1].id, 'demo_b_zhang');
    assert.equal(boot.profiles[1].name, '张爱珍');
  } finally {
    closeStore(db);
  }
});

test('readmodels: 档案 A（陈康平）含病灶/切缘化验及 Mohs 手术记录', () => {
  const db = seededDb();
  try {
    const a = readBootstrap(db).profiles[0];
    assert.equal(a.labs.filter((l) => l.metricKey === 'TUMOR_SIZE_MM').length, 1);
    assert.equal(a.labs.filter((l) => l.metricKey === 'LATERAL_MARGIN_MM').length, 1);
    assert.equal(a.labs.filter((l) => l.metricKey === 'DEEP_MARGIN_MM').length, 1);
    assert.equal(a.mohsSurgeries.length, 1);
    assert.equal(a.reconstructionRecords.length, 1);
    assert.equal(a.feelings.filter((f) => f.is_private === 1).length, 2);
  } finally {
    closeStore(db);
  }
});

test('readmodels: 档案 B（张爱珍）含 8 季度 CPK/ALT/体重及维莫德吉全周期随访', () => {
  const db = seededDb();
  try {
    const b = readBootstrap(db).profiles[1];
    const cpk = b.labs.filter((l) => l.metricKey === 'CPK_U_L');
    const alt = b.labs.filter((l) => l.metricKey === 'ALT_U_L');
    const weight = b.labs.filter((l) => l.metricKey === 'WEIGHT_KG');
    const spasms = b.labs.filter((l) => l.metricKey === 'SPASMS_SEVERITY');
    const sun = b.labs.filter((l) => l.metricKey === 'SUN_PROTECT_SCORE');

    assert.equal(cpk.length, 8);
    assert.equal(alt.length, 8);
    assert.equal(weight.length, 8);
    assert.equal(spasms.length, 8);
    assert.equal(sun.length, 8);
    assert.equal(b.hedgehogTherapies.length, 1);
    assert.equal(b.feelings.filter((f) => f.is_private === 1).length, 3);
  } finally {
    closeStore(db);
  }
});

test('readmodels: 出口 1（看板摘要）严格隔离私密感受（陈康平 2 条，张爱珍 3 条）', () => {
  const db = seededDb();
  try {
    const a = readBootstrap(db).profiles[0];
    const dashA = buildDashboardSummary(a);
    assert.equal(dashA.isolatedPrivateCount, 2);
    assert.ok(!JSON.stringify(dashA).includes('心里有些烦躁失眠'));

    const b = readBootstrap(db).profiles[1];
    const dashB = buildDashboardSummary(b);
    assert.equal(dashB.isolatedPrivateCount, 3);
    assert.ok(!JSON.stringify(dashB).includes('半夜经常被小腿肌肉抽筋疼醒'));
  } finally {
    closeStore(db);
  }
});

test('readmodels: 出口 2（复诊导出）严格剥离全部 is_private=1 记录', () => {
  const db = seededDb();
  try {
    const exp = bootstrapForExit(db, 'export');
    const txt = JSON.stringify(exp);
    assert.ok(!txt.includes('心里有些烦躁失眠'));
    assert.ok(!txt.includes('半夜经常被小腿肌肉抽筋疼醒'));
    assert.equal(exp.profiles[0].feelings.length, 1);
    assert.equal(exp.profiles[1].feelings.length, 2);
  } finally {
    closeStore(db);
  }
});

test('readmodels: 出口 3（AI 上下文）强制过滤私密记录并声明边界', () => {
  const db = seededDb();
  try {
    const ai = bootstrapForExit(db, 'ai');
    const txt = JSON.stringify(ai);
    assert.ok(!txt.includes('心里有些烦躁失眠'));
    assert.ok(!txt.includes('半夜经常被小腿肌肉抽筋疼醒'));
    assert.ok(ai.profiles[0].boundary.includes('已隔离全部私密记录'));
  } finally {
    closeStore(db);
  }
});

test('readmodels: filterNonPrivate 正确拦截 is_private=1 / private=true', () => {
  const rows = [
    { id: 1, is_private: 0 },
    { id: 2, is_private: 1 },
    { id: 3, private: true },
    { id: 4, isPrivate: true },
    { id: 5, private: false },
  ];
  const out = filterNonPrivate(rows);
  assert.deepEqual(out.map((x) => x.id), [1, 5]);
});

test('readmodels: readDerivedStatus 准确计算最新指标与比值', () => {
  const db = seededDb();
  try {
    const stA = readDerivedStatus(db, 'demo_a_chen');
    assert.equal(stA.latestTumorSize.value, 14);
    assert.equal(stA.latestLateralMargin.value, 2.5);
    assert.equal(stA.latestDeepMargin.value, 1.8);

    const stB = readDerivedStatus(db, 'demo_b_zhang');
    assert.equal(stB.latestCpk.value, 145);
    assert.equal(stB.latestAlt.value, 28);
    assert.equal(stB.latestSpasms.score, 2);
  } finally {
    closeStore(db);
  }
});
