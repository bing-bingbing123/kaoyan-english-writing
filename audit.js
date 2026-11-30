/* 全量审计：结构 / 数据 / 成文 / 死引用 */
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(__dirname, 'src', 'app.js'), 'utf8');
// 只扫可见标记：样式与脚本里的注释不算内容
const visible = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');

let pass = 0, fail = 0;
const ok = (m) => { pass++; console.log('  ✓ ' + m); };
const bad = (m) => { fail++; console.log('  ✗ ' + m); };

/* ---------- 1. 结构 ---------- */
console.log('\n[1] 页面结构');
const navBtns = [...visible.matchAll(/data-v="(\w+)"/g)].map(m => m[1]);
const views = [...visible.matchAll(/<section class="view[^"]*" id="v-(\w+)"/g)].map(m => m[1]);
if (JSON.stringify(navBtns.sort()) === JSON.stringify(views.sort())) ok(`导航与视图一致：${navBtns.join(' / ')}`);
else bad(`导航 ${navBtns} 与视图 ${views} 不一致`);

const tplKeys = [...visible.matchAll(/data-t="(\w+)"/g)].map(m => m[1]);
const panes = [...visible.matchAll(/data-pane="(\w+)"/g)].map(m => m[1]);
const paneIds = [...visible.matchAll(/id="pane-(\w+)"/g)].map(m => m[1]);
if (panes.length && panes.every(p => paneIds.includes(p))) ok(`子页签 ${panes.join('/')} 都有对应面板`);
else bad(`子页签与面板不匹配：${panes} vs ${paneIds}`);

/* ---------- 2. 数据 ---------- */
console.log('\n[2] 框架数据');
global.window = {};
eval(fs.readFileSync(path.join(__dirname, 'src', 'data.js'), 'utf8'));
eval(fs.readFileSync(path.join(__dirname, 'src', 'tpl2.js'), 'utf8'));
eval(fs.readFileSync(path.join(__dirname, 'src', 'essays.js'), 'utf8'));
const W = global.window;

const cnt = (s) => (s.match(/\{\}/g) || []).length;
let structOk = true;
tplKeys.forEach(k => {
  if (W.TP && W.TP[k]) {
    const tp = W.TP[k];
    if (tp.positions.length !== 12) { bad(`${k} 句位数 ${tp.positions.length} ≠ 12`); structOk = false; }
    tp.positions.forEach((p, i) => {
      if (p.opts.length !== 2) { bad(`${k} 第 ${i + 1} 位只有 ${p.opts.length} 个写法`); structOk = false; }
      p.opts.forEach((o, oi) => {
        if ((o.slots || []).length !== cnt(o.t)) {
          bad(`${k} 第 ${i + 1} 位写法 ${oi + 1}：空 ${cnt(o.t)} 个，但只标了 ${(o.slots || []).length} 个语法形态`);
          structOk = false;
        }
      });
    });
    const frameSlots = W.FRAME[k].reduce((a, f) => a + cnt(f.t), 0);
    if (frameSlots !== tp.positions.reduce((a, p) => a + cnt(p.opts[0].t), 0)) {
      bad(`${k} FRAME 与 ① 套空位数不一致`); structOk = false;
    }
  } else if (!W.BLANK[k]) {
    bad(`题型 ${k} 既不在 TP 也不在 BLANK`); structOk = false;
  }
});
if (structOk) ok(`${tplKeys.length} 个题型：句位数、写法数、空位与语法形态一一对应`);

/* ---------- 3. 成文 ---------- */
console.log('\n[3] 成文文本');
const wc = (s) => s.replace(/\n+/g, ' ').trim().split(/\s+/).filter(Boolean).length;
function build(seg) {
  const frames = W.FRAME[seg.type];
  let fi = 0; const out = [];
  frames.forEach(f => {
    const parts = f.t.split('{}');
    const need = parts.length - 1;
    const vals = []; let miss = false;
    for (let i = 0; i < need; i++) {
      const v = seg.fills[fi++];
      if (v == null) { miss = true; break; }
      vals.push(v);
    }
    if (miss) { fi += (need - vals.length - 1); return; }
    let s = parts[0];
    for (let j = 0; j < vals.length; j++) s += vals[j] + parts[j + 1];
    out.push(s);
  });
  return { text: out.join(' '), left: seg.fills.length - fi, n: out.length };
}

[...W.SEG, ...W.SEGL].forEach(seg => {
  const r = build(seg);
  const isL = seg.type === 'letter';
  const n = wc(r.text);
  const name = String(seg.theme);
  const probs = [];
  if (r.left !== 0) probs.push(`剩余 ${r.left} 个 fill`);
  if (isL ? (n < 90 || n > 120) : (n < 160 || n > 200)) probs.push(`${n} 词超范围`);
  if (/  /.test(r.text)) probs.push('双空格');
  if (/\{\}|______/.test(r.text)) probs.push('残留占位符');
  if (/ ,| \.| \.\./.test(r.text)) probs.push('标点前空格');
  if (/\b(\w+) \1\b/i.test(r.text)) probs.push('重复词');
  const sents = r.text.split(/(?<=[.!?"])\s+/).filter(Boolean);
  const dup = sents.filter((s, i) => sents.indexOf(s) !== i);
  if (dup.length) probs.push('重复句：' + dup[0].slice(0, 30));
  if (sents.some(s => !/[.!?"]$/.test(s.trim())) && !isL) probs.push('有句子缺结束标点');
  if (probs.length) bad(`${name}：${probs.join('；')}`);
  else ok(`${name.padEnd(18)} ${String(n).padStart(3)} 词，${r.n} 句，无异常`);
});

/* ---------- 4. 死引用 ---------- */
console.log('\n[4] 死引用与残留');
const dead = [];
[['PREDICT'], ['SKEL'], ['BANK'], ['THEMES'], ['renderSample'], ['renderSkel'], ['renderBank'], ['newDrill'], ['drill.']]
  .forEach(([k]) => { if (app.includes(k)) dead.push('app.js 仍引用 ' + k); });
['预测', '稳妥版', '默写', '衔接词', '句库', 'pane-skel', 'pane-sample'].forEach(k => {
  if (visible.includes(k)) dead.push('页面仍含「' + k + '」');
});
if (dead.length) dead.forEach(bad); else ok('无死引用、无已删功能的残留文案');

const ids = new Set([...visible.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
const refs = new Set([...app.matchAll(/\$\("#([A-Za-z0-9_-]+)"\)/g)].map(m => m[1]));
const missing = [...refs].filter(r => !ids.has(r));
if (missing.length) bad('找不到的 id：' + missing.join(', ')); else ok(`app.js 引用的 ${refs.size} 个 id 全部存在`);

console.log(`\n===== ${pass} 项通过，${fail} 项失败 =====`);
process.exit(fail ? 1 : 0);
