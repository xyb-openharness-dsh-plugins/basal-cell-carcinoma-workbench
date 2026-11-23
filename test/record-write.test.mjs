import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Workbench } from '../dsh/workbench.js';

function makeWb() {
  const dir = mkdtempSync(join(tmpdir(), 'bcc-wb-test-'));
  const wb = new Workbench({ root: dir });
  wb.open();
  return { wb, dir, cleanup: () => { wb.close(); rmSync(dir, { recursive: true, force: true }); } };
}

test('record-write: createSubject 写入真实患者档案 is_demo=0 且与演示档案并存', () => {
  const { wb, cleanup } = makeWb();
  try {
    const created = wb.createSubject({ name: '新患者李先生', age: 60, meta: '高危H区' });
    assert.ok(created.profileKey.startsWith('local-'));
    assert.equal(created.isDemo, false);
    const all = wb.listSubjects();
    assert.equal(all.length, 3);
    assert.equal(all.filter((s) => !s.isDemo).length, 1);
  } finally {
    cleanup();
  }
});

test('record-write: deleteSubject 保护演示档案不可删除、允许删除真实档案', () => {
  const { wb, cleanup } = makeWb();
  try {
    const deny = wb.deleteSubject('demo_a_chen');
    assert.equal(deny.deleted, null);
    const created = wb.createSubject({ name: '临时档案' });
    const ok = wb.deleteSubject(created.profileKey);
    assert.equal(ok.deleted, created.profileKey);
    assert.equal(wb.listSubjects().length, 2);
  } finally {
    cleanup();
  }
});

test('record-write: addRecord 写入 lab 与 sun（自评记录可指定 is_private）', () => {
  const { wb, cleanup } = makeWb();
  try {
    const rLab = wb.addRecord({
      kind: 'lab', profileKey: 'demo_a_chen',
      payload: { metricKey: 'TUMOR_SIZE_MM', date: '2026-11-23', value: 14.0 },
    });
    assert.equal(rLab.ok, true);
    const rSun = wb.addRecord({
      kind: 'sun', profileKey: 'demo_a_chen',
      payload: { recordedOn: '2026-11-23', recordedScore: 8, sunscreenApplied: true },
    });
    assert.equal(rSun.ok, true);
    const boot = wb.bootstrap();
    const a = boot.profiles.find((p) => p.id === 'demo_a_chen');
    assert.ok(a.labs.some((l) => l.date === '2026-11-23' && l.value === 14.0));
  } finally {
    cleanup();
  }
});

test('record-write: addRecord 支持 pathology / mohs / recon / hedgehog / spasms', () => {
  const { wb, cleanup } = makeWb();
  try {
    const { profileKey } = wb.createSubject({ name: '新患者B' });
    assert.equal(wb.addRecord({ kind: 'pathology', profileKey, payload: { specimenSite: '鼻背部', hmlRiskZone: 'H区', histologicalSubtype: '结节型' } }).ok, true);
    assert.equal(wb.addRecord({ kind: 'mohs', profileKey, payload: { anatomicalLocation: '鼻背部', lateralMarginMm: 2.0, deepMarginMm: 1.5 } }).ok, true);
    assert.equal(wb.addRecord({ kind: 'recon', profileKey, payload: { reconstructionType: '局部皮瓣', graftOrFlapName: '推进皮瓣' } }).ok, true);
    assert.equal(wb.addRecord({ kind: 'hedgehog', profileKey, payload: { drugName: '维莫德吉', dailyDoseMg: 150 } }).ok, true);
    assert.equal(wb.addRecord({ kind: 'spasms', profileKey, payload: { recordedScore: 4, affectedMuscle: '小腿' } }).ok, true);

    const sub = wb.bootstrap().profiles.find((p) => p.id === profileKey);
    assert.equal(sub.pathology.length, 1);
    assert.equal(sub.mohsSurgeries.length, 1);
    assert.equal(sub.reconstructionRecords.length, 1);
    assert.equal(sub.hedgehogTherapies.length, 1);
    assert.equal(sub.spasmsLogs.length, 1);
  } finally {
    cleanup();
  }
});

test('record-write: addRecord 支持 q / report / feel / meds / trial_save', () => {
  const { wb, cleanup } = makeWb();
  try {
    assert.equal(wb.addRecord({ kind: 'q', profileKey: 'demo_a_chen', payload: { questionText: '复查频率？' } }).ok, true);
    assert.equal(wb.addRecord({ kind: 'report', profileKey: 'demo_a_chen', payload: { title: '病理报告单' } }).ok, true);
    assert.equal(wb.addRecord({ kind: 'feel', profileKey: 'demo_a_chen', payload: { body: '私密随访测试记录' } }).ok, true);
    assert.equal(wb.addRecord({ kind: 'meds', profileKey: 'demo_a_chen', payload: { drugName: '防晒乳' } }).ok, true);
    assert.equal(wb.addRecord({ kind: 'trial_save', profileKey: 'demo_a_chen', payload: { recordId: 'NCT00019331' } }).ok, true);
  } finally {
    cleanup();
  }
});

test('record-write: 非法参数与不存在的档案必须抛错拒绝', () => {
  const { wb, cleanup } = makeWb();
  try {
    assert.throws(() => wb.createSubject({ name: '' }), /请填写档案名/);
    assert.throws(() => wb.addRecord({ kind: 'lab', profileKey: 'ghost', payload: { date: '2026-11-23', value: 1 } }), /档案不存在/);
    assert.throws(() => wb.addRecord({ kind: 'unknown_kind', profileKey: 'demo_a_chen', payload: {} }), /不支持的记录类型/);
  } finally {
    cleanup();
  }
});
