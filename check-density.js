// 量每段的「骨架词 / 内容词」比例
const fs = require('fs');
global.window = {};
eval(fs.readFileSync('src/data.js', 'utf8'));
eval(fs.readFileSync('src/essays.js', 'utf8'));
const W = global.window;
const wc = s => s.trim().split(/\s+/).filter(Boolean).length;

function analyse(seg, label) {
  const frames = W.FRAME[seg.type];
  let fi = 0;
  const paras = {};   // p -> {frame, content, lines}
  frames.forEach(f => {
    const parts = f.t.split('{}');
    const need = parts.length - 1;
    const vals = [];
    let miss = false;
    for (let i = 0; i < need; i++) {
      const v = seg.fills[fi++];
      if (v == null) { miss = true; break; }
      vals.push(v);
    }
    if (miss) return;
    const pf = parts.reduce((a, b) => a + wc(b), 0);
    const pc = vals.reduce((a, b) => a + wc(b), 0);
    const o = paras[f.p] = paras[f.p] || { frame: 0, content: 0, lines: [] };
    o.frame += pf; o.content += pc;
    o.lines.push({ t: f.t, vals, pf, pc });
  });

  console.log('\n===== ' + label + ' =====');
  [1, 2, 3].forEach(p => {
    const o = paras[p]; if (!o) return;
    const tot = o.frame + o.content;
    const pct = Math.round(o.content / tot * 100);
    console.log(`第${p}段  共 ${String(tot).padStart(3)} 词 | 骨架 ${String(o.frame).padStart(2)} | 内容 ${String(o.content).padStart(2)} | 内容占比 ${pct}%`);
    o.lines.forEach((l, i) => {
      console.log(`   · 骨架${String(l.pf).padStart(2)}词 / 内容${String(l.pc).padStart(2)}词  ${l.vals.length ? '空:' + l.vals.join(' | ').slice(0, 48) : '（无空）'}`);
    });
  });
}

const pos = W.SEG.find(s => s.id === 's-pos');
analyse(pos, '稳妥版范例 · 坚持（168 词）');
const y26 = W.SEG.find(s => s.year === 2026);
analyse(y26, '2026 图表');
