// 校验：逐篇数词 + 骨架拼装后的词数区间
const fs = require('fs');
const path = require('path');

global.window = {};
const src = fs.readFileSync(path.join(__dirname, 'src', 'data.js'), 'utf8');
// eslint-disable-next-line no-eval
eval(src);
const { THEMES, SKEL, PAST } = global.window;

const count = (s) => s.trim().split(/\s+/).filter(Boolean).length;

console.log('=== 大作文真题字数（要求 160–200）===');
let bad = 0;
for (const e of PAST.big) {
  const n = count(e.essay);
  const flag = n < 160 ? '  << 偏少' : n > 200 ? '  << 超字数!' : '';
  if (flag) bad++;
  console.log(`${e.year}  ${e.type.padEnd(6)} ${String(n).padStart(3)} 词${flag}`);
}

console.log('\n=== 小作文字数（要求约 100）===');
for (const e of PAST.small) {
  const n = count(e.essay.replace(/\n/g, ' '));
  console.log(`${e.year}  ${String(n).padStart(3)} 词`);
}

// 骨架拼装模拟
function build(type, theme, chart) {
  const t = THEMES.find((x) => x.id === theme) || {};
  const sk = SKEL[type];
  const paras = [];
  for (const line of sk.lines) {
    if (line.opt) continue;
    let s = line.en;
    s = s.replace(/\{(\w+)\}/g, (m, k) => {
      if (k === 'cap') return 'This is exactly what we need';
      if (chart && chart[k]) return chart[k];
      return t[k] != null ? t[k] : m;
    });
    if (s.includes('{')) {
      // 占位未填（如图表字段缺失），跳过
      continue;
    }
    (paras[line.p - 1] = paras[line.p - 1] || []).push(s);
  }
  return paras.map((p) => p.join(' ')).join('\n\n');
}

console.log('\n=== 拼装器默认（精简版）字数 ===');
const chart = global.window.CHART_DEFAULT;
for (const type of ['pic', 'two', 'chart', 'picChart']) {
  console.log(`\n[${type}]`);
  for (const t of THEMES) {
    if (!SKEL[type].need.every((n) => t[n] != null || ['cap', 'chartIntro', 'data1', 'data2'].includes(n))) {
      console.log(`  ${t.tag}: (字段不全，跳过)`);
      continue;
    }
    const out = build(type, t.id, chart);
    const n = count(out);
    const flag = n < 160 ? '  << 偏少' : n > 200 ? '  << 超字数!' : '';
    if (flag) bad++;
    console.log(`  ${t.tag.padEnd(6)} ${String(n).padStart(3)} 词${flag}`);
  }
}

console.log('\n=== 常用语法雷区扫描 ===');
const all = PAST.big.map((e) => e.essay).join('\n') + PAST.small.map((e) => e.essay).join('\n');
const rules = [
  [/Admittedly,/g, 'Admittedly（误用为引入现象）'],
  [/lack of \w+ plays a key role/g, 'lack of X plays a key role（逻辑倒置）'],
  [/resulting from [^,]+,/g, 'resulting from 悬垂分词'],
  [/can be noticed, which say/g, '中式被动'],
  [/[ \t]{2,}/g, '多余空格'],
  [/ ,/g, '空格加逗号'],
  [/\.\./g, '双句点']
];
let hits = 0;
for (const [re, name] of rules) {
  const m = all.match(re);
  if (m) { hits++; console.log(`  ! ${name}: ${m.length} 处`); }
}
if (!hits) console.log('  未发现模板原文里的典型雷区。');

console.log(`\n超限篇目：${bad}`);
