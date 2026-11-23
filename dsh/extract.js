/**
 * 小基宝 BasePal · 文档 markdown → 候选指标抽取（按基底细胞皮肤癌 4 组 8 项核心指标定制；metricCode 对应 metric_defs.key）。
 *
 * 职责边界：只抄写，不判断。不输出分期/复发/严重度结论，只把原文的项目、数值、单位、日期抄成候选，等待逐条核对。
 */

const SUPERSCRIPT = { 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', 12: '¹²' };
const ENTITIES = { '&lt;': '<', '&gt;': '>', '&amp;': '&', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' };

function decodeEntities(text) {
  return String(text).replace(/&(?:lt|gt|amp|quot|#39|nbsp);/g, (entity) => ENTITIES[entity] ?? entity);
}

export function htmlTablesToPipes(markdown) {
  const source = String(markdown ?? '');
  if (!/<table/i.test(source)) return source;
  return source.replace(/<table[\s\S]*?<\/table>/gi, (table) => {
    const rows = table.match(/<tr[\s\S]*?<\/tr>/gi) || [];
    const lines = [];
    for (const row of rows) {
      const cells = row.match(/<t[dh][^>]*>[\s\S]*?<\/t[dh]>/gi) || [];
      const out = [];
      for (const cell of cells) {
        const openTag = (cell.match(/^<t[dh][^>]*>/i) || [''])[0];
        const span = Number((openTag.match(/colspan\s*=\s*["']?(\d+)/i) || [])[1] || 1);
        const text = cell
          .replace(/^<t[dh][^>]*>/i, '')
          .replace(/<\/t[dh]>$/i, '')
          .replace(/<[^>]+>/g, '')
          .replace(/\|/g, '/')
          .replace(/\s+/g, ' ')
          .trim();
        out.push(decodeEntities(text), ...Array(Math.max(0, span - 1)).fill(''));
      }
      if (out.length) lines.push(`| ${out.join(' | ')} |`);
    }
    if (!lines.length) return '';
    const columns = lines[0].split('|').length - 2;
    const separator = `| ${Array.from({ length: columns }, () => '---').join(' | ')} |`;
    return `\n${lines[0]}\n${separator}\n${lines.slice(1).join('\n')}\n`;
  });
}

/** 基底细胞皮肤癌 4 组 8 项核心监测指标别名表（与 metric_defs.key 对齐） */
export const METRIC_ALIASES = [
  // 排除项
  [/(?:糖化血红蛋白|HbA1c|平均红细胞|MCH|MCHC|肌酐清除率|尿肌酐|eGFR)/iu, null],
  [/(?:门冬氨酸氨基转移酶|AST|GOT)/iu, null],

  // 8项核心指标
  [/(?:肿瘤最大径|病灶最大径|皮损最大径|肿瘤长径|TUMOR_SIZE_MM)/iu, 'TUMOR_SIZE_MM'],
  [/(?:外侧组织学切缘|外侧切缘距离|侧切缘|LATERAL_MARGIN_MM)/iu, 'LATERAL_MARGIN_MM'],
  [/(?:深面组织学切缘|深面切缘距离|基底切缘|底切缘|DEEP_MARGIN_MM)/iu, 'DEEP_MARGIN_MM'],
  [/(?:肌酸磷酸激酶|肌酸激酶|\bCPK\b|\bCK\b|CPK_U_L)/iu, 'CPK_U_L'],
  [/(?:丙氨酸氨基转移酶|谷丙转氨酶|\bALT\b|\bGPT\b|ALT_U_L)/iu, 'ALT_U_L'],
  [/(?:体重|体质量|\bWEIGHT\b|WEIGHT_KG)/iu, 'WEIGHT_KG'],
  [/(?:肌痉挛严重度|肌肉痉挛评分|抽筋程度|SPASMS_SEVERITY)/iu, 'SPASMS_SEVERITY'],
  [/(?:防晒行为自评|每日光防护|紫外线防护|SUN_PROTECT_SCORE)/iu, 'SUN_PROTECT_SCORE'],
];

export function normalizeAliases(raw) {
  const clean = String(raw || '').trim();
  for (const [re, code] of METRIC_ALIASES) {
    if (re.test(clean)) return code;
  }
  return null;
}

export function extractObservationCandidates(text, dateHint = null) {
  const cleanText = htmlTablesToPipes(text);
  const lines = cleanText.split('\n');
  const candidates = [];
  const dateRegex = /\b(\d{4}[-/年]\d{1,2}[-/月]\d{1,2}日?)\b/;

  let currentDate = dateHint;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    const dateMatch = line.match(dateRegex);
    if (dateMatch) {
      currentDate = dateMatch[1].replace(/年|月/g, '-').replace(/日/g, '');
    }

    if (line.includes('|')) {
      const parts = line.split('|').map((p) => p.trim()).filter(Boolean);
      if (parts.length >= 2) {
        const namePart = parts[0];
        const valPart = parts[1];
        const code = normalizeAliases(namePart);
        if (code) {
          const numMatch = valPart.match(/[-+]?[0-9]*\.?[0-9]+/);
          if (numMatch) {
            candidates.push({
              confidence: 0.9,
              sourceLocator: `line:${i + 1}`,
              payload: {
                metricCode: code,
                matchedName: namePart,
                value: parseFloat(numMatch[0]),
                valueText: valPart,
                date: currentDate,
                unit: parts[2] || '',
              },
            });
          }
        }
      }
    } else {
      for (const [re, code] of METRIC_ALIASES) {
        if (!code) continue;
        if (re.test(line)) {
          const numMatch = line.match(/[-+]?[0-9]*\.?[0-9]+/);
          if (numMatch) {
            candidates.push({
              confidence: 0.8,
              sourceLocator: `line:${i + 1}`,
              payload: {
                metricCode: code,
                matchedName: line.slice(0, 30),
                value: parseFloat(numMatch[0]),
                valueText: numMatch[0],
                date: currentDate,
                unit: '',
              },
            });
            break;
          }
        }
      }
    }
  }
  return candidates;
}
