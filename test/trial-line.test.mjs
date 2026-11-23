import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { Workbench } from '../dsh/workbench.js';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));

function makeWb() {
  const dir = mkdtempSync(join(tmpdir(), 'bcc-trials-'));
  const wb = new Workbench({ root: dir });
  wb.open();
  return { wb, cleanup: () => { wb.close(); rmSync(dir, { recursive: true, force: true }); } };
}

test('trial-line: 后端接入真实 523 条快照并支持关键词检索', () => {
  const { wb, cleanup } = makeWb();
  try {
    const all = wb.trialMatch('');
    assert.equal(all.totalInSnapshot, 523);
    assert.equal(all.snapshotDate, '2026-11-23');
    assert.ok(all.records.length > 0);
    const hit = wb.trialMatch('NCT00019331');
    assert.equal(hit.matchedCount, 1);
    assert.equal(hit.records[0].nctId, 'NCT00019331');
  } finally {
    cleanup();
  }
});

test('trial-line: 招募中状态筛选准确', () => {
  const { wb, cleanup } = makeWb();
  try {
    const rec = wb.trialMatch('', { status: 'recruiting', limit: 100 });
    assert.equal(rec.matchedCount, 83);
  } finally {
    cleanup();
  }
});

test('trial-line: 所有匹配记录不输出百分比且标注登记未核实', () => {
  const { wb, cleanup } = makeWb();
  try {
    const res = wb.trialMatch('carcinoma');
    assert.ok(res.records.length > 0);
    const allowedTiers = new Set(['字段都对得上', '部分对得上', '需补充信息', '硬性条件不满足']);
    for (const r of res.records) {
      assert.ok(allowedTiers.has(r.rankTier));
      assert.ok(r.disclaimer.includes('未核实'));
      assert.ok(!/%/.test(r.rankTier));
    }
  } finally {
    cleanup();
  }
});

test('trial-line: 前端 trial-match.js 待确认项按 0 计且缺档案字段返回待确认', () => {
  const code = readFileSync(join(ROOT, 'prototypes/v0.1/trial-match.js'), 'utf8');
  const ctx = {};
  vm.runInNewContext(code, ctx);
  const M = ctx.BCC_TRIAL_MATCH;
  assert.ok(M);
  const trial = { title: 'Basal Cell Carcinoma Study', conditions: ['Basal Cell Carcinoma'], studyType: 'INTERVENTIONAL', overallStatus: 'RECRUITING' };
  const sparseRes = M.evaluate(trial, { subtype: '' }, {});
  assert.equal(sparseRes.unknownCount >= 1, true);

  const fullRes = M.evaluate(trial, { subtype: '结节型' }, { studyType: 'INTERVENTIONAL' });
  assert.equal(fullRes.tier, '优先核对');
  assert.equal(typeof fullRes.pct, 'number');
  assert.equal(fullRes.pct, 100);
  assert.equal(fullRes.comparedCount >= 2, true);

  const tooFewRes = M.evaluate({ title: 'Basal Cell Carcinoma Study' }, { subtype: '' }, {});
  assert.equal(tooFewRes.pct, null);
});
