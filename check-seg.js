// 验证分句渲染：占位符消耗是否对齐、字数、红黑拆分
const fs = require('fs');
global.window = {};
eval(fs.readFileSync('src/data.js', 'utf8'));
eval(fs.readFileSync('src/tpl2.js', 'utf8'));
eval(fs.readFileSync('src/essays.js', 'utf8'));
const W = global.window;

// 复刻 app.js 的 segHTML 逻辑（输出纯文本 + 标记）
function segText(seg) {
  const frames = W.FRAME[seg.type];
  let fi = 0; const paras = {};
  const problems = [];
  frames.forEach((f, idx) => {
    const parts = f.t.split('{}');
    const need = parts.length - 1;
    const vals = [];
    let miss = false;
    for (let i = 0; i < need; i++) {
      const v = seg.fills[fi++];
      if (v == null) { miss = true; break; }
      vals.push(v);
    }
    if (miss) { fi += (need - vals.length - 1); return; }
    let s = '';
    for (let j = 0; j < parts.length; j++) {
      s += '«' + parts[j] + '»';
      if (j < vals.length) s += vals[j];
    }
    (paras[f.p] = paras[f.p] || []).push(s);
  });
  if (fi !== seg.fills.length) problems.push(`fills 剩余 ${seg.fills.length - fi} 个未被消耗`);
  return { text: paras, problems };
}

function plain(seg) {
  const frames = W.FRAME[seg.type]; let fi = 0; const cur = [];
  frames.forEach(f => {
    const parts = f.t.split('{}'), need = parts.length - 1, vals = [];
    let miss = false;
    for (let i = 0; i < need; i++) { const v = seg.fills[fi++]; if (v == null) { miss = true; break; } vals.push(v); }
    if (miss) { fi += (need - vals.length - 1); return; }
    let s = parts[0];
    for (let j = 0; j < vals.length; j++) s += vals[j] + parts[j + 1];
    cur.push(s);
  });
  return cur.join(' ');
}
const wc = s => s.replace(/\n+/g, ' ').trim().split(/\s+/).filter(Boolean).length;

console.log('=== 占位符对齐检查 ===');
[...W.SEG, ...W.SEGL].forEach(seg => {
  const r = segText(seg);
  const n = wc(plain(seg));
  const tag = `${seg.year} ${seg.theme}`;
  const bad = r.problems.length ? ' !! ' + r.problems.join(';') : '';
  const range = seg.type === 'letter' ? (n < 90 || n > 120 ? '  <<字数' : '') : (n < 160 || n > 200 ? '  <<字数' : '');
  console.log(tag.padEnd(26), String(n).padStart(3) + '词' + range + bad);
});

console.log('\n=== 2026 拆分样例（«»=骨架红，中间=填入）===');
const y = W.SEG.find(s => s.year === 2026);
const t = segText(y).text;
[1, 2, 3].forEach(p => console.log('\n[第' + p + '段]\n' + t[p].join(' ')));

console.log('\n=== 2025 双图首段 ===');
const y2 = W.SEG.find(s => s.year === 2025);
console.log(segText(y2).text[1].join(' '));
