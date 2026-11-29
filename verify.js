// 静态自检：id 引用、重复 id、题型覆盖、外部依赖
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(__dirname, 'src', 'app.js'), 'utf8');
// 只扫标记部分，避免把内联脚本里的字符串当成属性
const markup = html.replace(/<script[\s\S]*?<\/script>/g, '');

const ids = new Set();
const dup = [];
const idRe = /\bid="([^"]+)"/g;
let m;
while ((m = idRe.exec(markup))) {
  if (ids.has(m[1])) dup.push(m[1]);
  ids.add(m[1]);
}

const refs = new Set();
const refRe = /\$\("#([A-Za-z0-9_-]+)"\)/g;
while ((m = refRe.exec(app))) refs.add(m[1]);

const missing = [...refs].filter((r) => !ids.has(r));

console.log('=== DOM 自检 ===');
console.log(`HTML 里的 id：${ids.size} 个`);
console.log(`app.js 引用的 id：${refs.size} 个`);
console.log(missing.length ? `!! 找不到的 id：${missing.join(', ')}` : '所有引用的 id 都存在 ✓');
console.log(dup.length ? `!! 重复 id：${dup.join(', ')}` : '没有重复 id ✓');

const types = [...markup.matchAll(/data-type="(\w+)"/g)].map((x) => x[1]);
const dataSrc = fs.readFileSync(path.join(__dirname, 'src', 'data.js'), 'utf8');
const skelTypes = [...dataSrc.matchAll(/^  (pic|two|chart|picChart|letter|notice): \{/gm)].map((x) => x[1]);

console.log('\n=== 题型自检 ===');
console.log(`按钮：${types.join(' / ')}`);
console.log(`骨架：${skelTypes.join(' / ')}`);
const miss2 = types.filter((t) => !skelTypes.includes(t));
console.log(miss2.length ? `!! 缺骨架：${miss2.join(', ')}` : '按钮与骨架一一对应 ✓');

const external = /src="http|<link[^>]+href="http/.test(html);
console.log('\n=== 产物 ===');
console.log(`index.html ${(Buffer.byteLength(html, 'utf8') / 1024).toFixed(1)} KB`);
console.log(external ? '!! 存在外部依赖' : '外部依赖：无，完全离线可用 ✓');
