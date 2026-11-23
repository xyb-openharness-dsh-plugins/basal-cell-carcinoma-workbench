import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  resolveMineruToken, saveMineruToken, importFiles,
  parseLocalText, toCandidates,
} from '../dsh/mineru.js';
import { extractObservationCandidates } from '../dsh/extract.js';
import { Workbench } from '../dsh/workbench.js';

test('mineru: resolveMineruToken 文件优先于环境变量', () => {
  const res = resolveMineruToken({
    readFileFn: () => 'file-token-1234',
    env: { MINERU_TOKEN: 'env-token-9999' },
    tokenFile: '/fake/path',
  });
  assert.equal(res.source, 'file');
  assert.equal(res.token, 'file-token-1234');
});

test('mineru: saveMineruToken 落盘 0600 密钥文件并拒绝空串', () => {
  const dir = mkdtempSync(join(tmpdir(), 'bcc-token-'));
  const file = join(dir, 'mineru-token');
  try {
    assert.equal(saveMineruToken('', { tokenFile: file }).saved, false);
    const saved = saveMineruToken('demo-mineru-key-8888', { tokenFile: file });
    assert.equal(saved.saved, true);
    assert.equal(statSync(file).mode & 0o777, 0o600);
    const resolved = resolveMineruToken({ tokenFile: file, env: {} });
    assert.equal(resolved.token, 'demo-mineru-key-8888');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('mineru: 导入格式过滤与大小限制', () => {
  const batch = importFiles([
    { name: 'report.txt', size: 100 },
    { name: 'scan.pdf', size: 2048 },
    { name: 'bad.exe', size: 10 },
  ]);
  assert.equal(batch.accepted.length, 2);
  assert.equal(batch.rejected.length, 1);
});

test('mineru: extractObservationCandidates 精准抽取 BCC 指标并排除无关项', () => {
  const md = [
    '报告日期：2026-09-18',
    '| 项目 | 结果 | 单位 |',
    '| --- | --- | --- |',
    '| 肿瘤最大径 | 14.5 | mm |',
    '| 外侧组织学切缘 | 2.5 | mm |',
    '| 深面组织学切缘 | 2.0 | mm |',
    '| 糖化血红蛋白 (HbA1c) | 6.2 | % |',
    '| 肌酸磷酸激酶 (CPK) | 78 | U/L |',
    '| 丙氨酸氨基转移酶 (ALT) | 22 | U/L |',
    '| 门冬氨酸氨基转移酶 (AST) | 25 | U/L |',
    '| 体重 | 68.5 | kg |',
  ].join('\n');
  const cands = extractObservationCandidates(md, '2026-09-18');
  const codes = cands.map((c) => c.payload.metricCode);
  assert.deepEqual(codes, ['TUMOR_SIZE_MM', 'LATERAL_MARGIN_MM', 'DEEP_MARGIN_MM', 'CPK_U_L', 'ALT_U_L', 'WEIGHT_KG']);
});

test('mineru: Workbench 端到端导入与候选存储', () => {
  const dir = mkdtempSync(join(tmpdir(), 'bcc-mineru-wb-'));
  const wb = new Workbench({ root: dir });
  try {
    wb.open();
    const imp = wb.mineruImport({ profileKey: 'demo_a_chen', files: [{ name: 'lab.txt', size: 120 }] });
    assert.equal(imp.ok, true);
    const ext = wb.mineruExtractLocal({
      batchId: imp.batchId,
      profileKey: 'demo_a_chen',
      name: 'lab.txt',
      text: '报告日期：2026-09-18\n肿瘤最大径: 14.5 mm\n肌酸磷酸激酶: 78 U/L',
      dateHint: '2026-09-18',
    });
    assert.equal(ext.candidatesCount, 2);
    const ver = wb.mineruVerify({ candidateId: ext.candidates[0].candidateId, inUse: true });
    assert.equal(ver.inUse, true);
  } finally {
    wb.close();
    rmSync(dir, { recursive: true, force: true });
  }
});
