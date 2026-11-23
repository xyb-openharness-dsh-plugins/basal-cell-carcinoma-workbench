import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createDatabase } from '../lib/db.mjs';

test('lib/db.mjs: createDatabase 内存建库、播种与业务表完整性', () => {
  const handle = createDatabase({ file: ':memory:', seedDemo: true });
  try {
    assert.equal(handle.tables().length, 25);
    assert.equal(handle.listSubjects().length, 2);
    const subA = handle.getSubject('demo_a_chen');
    assert.equal(subA.name, '陈康平');
    assert.equal(handle.derivedStatus('demo_a_chen').latestTumorSize.value, 14);
  } finally {
    handle.close();
  }
});

test('lib/db.mjs: 真实 SQLite 文件持久化跨重开不丢数据', () => {
  const dir = mkdtempSync(join(tmpdir(), 'bcc-db-persist-'));
  const file = join(dir, 'test.sqlite');
  try {
    const h1 = createDatabase({ file, seedDemo: true });
    const key = h1.createSubject({ name: '持久化测试患者', age: 65, meta: '高危H区' });
    h1.close();

    const h2 = createDatabase({ file, seedDemo: true });
    const found = h2.getSubject(key);
    assert.ok(found);
    assert.equal(found.name, '持久化测试患者');
    assert.equal(found.isDemo, false);
    h2.close();
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('lib/db.mjs: bootstrap 导出与 AI 出口均剥离私密记录', () => {
  const handle = createDatabase({ file: ':memory:', seedDemo: true });
  try {
    const exp = handle.bootstrap('export');
    const ai = handle.bootstrap('ai');
    assert.ok(!JSON.stringify(exp).includes('心里有些烦躁失眠'));
    assert.ok(!JSON.stringify(ai).includes('心里有些烦躁失眠'));
    assert.ok(!JSON.stringify(exp).includes('半夜经常被小腿肌肉抽筋疼醒'));
    assert.ok(!JSON.stringify(ai).includes('半夜经常被小腿肌肉抽筋疼醒'));
  } finally {
    handle.close();
  }
});

test('lib/db.mjs: 空档案名抛出校验异常', () => {
  const handle = createDatabase({ file: ':memory:', seedDemo: false });
  try {
    assert.throws(() => handle.createSubject({ name: '   ' }), /档案名称不能为空/);
  } finally {
    handle.close();
  }
});

test('lib/db.mjs: 档案 B（张爱珍）全周期数据与时序指标完整性', () => {
  const handle = createDatabase({ file: ':memory:', seedDemo: true });
  try {
    const subB = handle.getSubject('demo_b_zhang');
    assert.equal(subB.name, '张爱珍');
    const st = handle.derivedStatus('demo_b_zhang');
    assert.equal(st.latestCpk.value, 145);
    assert.equal(st.latestAlt.value, 28);
    assert.equal(st.latestSpasms.score, 2);
  } finally {
    handle.close();
  }
});
