const fs = require('fs');
global.window = {};
eval(fs.readFileSync('src/data.js', 'utf8'));
eval(fs.readFileSync('src/tpl2.js', 'utf8'));
eval(fs.readFileSync('src/essays.js', 'utf8'));
const W = global.window;
const wc = s => s.trim().split(/\s+/).filter(Boolean).length;

function segInfo(seg) {
  const frames = W.FRAME[seg.type];
  let fi = 0; const rows = [];
  frames.forEach(f => {
    const parts = f.t.split('{}');
    const need = parts.length - 1;
    const vals = []; let miss = false;
    for (let i = 0; i < need; i++) {
      const v = seg.fills[fi++];
      if (v == null) { miss = true; break; }
      vals.push(v);
    }
    if (miss) return;
    const pf = parts.reduce((a, b) => a + wc(b), 0);
    const pc = vals.reduce((a, b) => a + wc(b), 0);
    rows.push({ p: f.p, pf, pc, vals });
  });
  let F = 0, C = 0;
  const byP = {};
  rows.forEach(r => {
    F += r.pf; C += r.pc;
    const o = byP[r.p] = byP[r.p] || { f: 0, c: 0 };
    o.f += r.pf; o.c += r.pc;
  });
  return { F, C, byP, rows };
}

console.log('=== 四篇范文：骨架 / 内容 ===');
W.SEG.forEach(s => {
  const i = segInfo(s);
  const tot = i.F + i.C;
  console.log(`${(s.theme + '').padEnd(16)} 共${String(tot).padStart(3)}词  骨架${String(i.F).padStart(2)}  内容${String(i.C).padStart(3)}  内容占比 ${Math.round(i.C / tot * 100)}%`);
});

const pic = W.SEG.find(s => s.type === 'pic');
const pi = segInfo(pic);
console.log('\n=== 单图分段 ===');
[1, 2, 3].forEach(p => {
  const o = pi.byP[p];
  console.log(`第${p}段  骨架${o.f}  内容${o.c}  内容占比 ${Math.round(o.c / (o.f + o.c) * 100)}%`);
});

console.log('\n=== 单图逐句（骨架词 / 内容词）===');
const fr = W.FRAME.pic;
let k = 0;
pi.rows.forEach((r, idx) => {
  const f = fr.filter(x => x.t.split('{}').length - 1 >= 0)[idx];
  console.log(`${String(idx + 1).padStart(2)}. 骨架${String(r.pf).padStart(2)} / 内容${String(r.pc).padStart(2)}  ${r.pc === 0 ? '← 零内容' : ''}`);
});
