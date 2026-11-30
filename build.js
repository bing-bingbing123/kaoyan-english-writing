// 把 src/ 里的碎片拼成单文件 index.html
const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, 'src');
const read = (n) => {
  const p = path.join(src, n);
  if (!fs.existsSync(p)) throw new Error('缺少 ' + p);
  return fs.readFileSync(p, 'utf8');
};

const css = read('ui.css');
const body = read('body.html');
const data = read('data.js');
const tpl2 = read('tpl2.js');
const essays = read('essays.js');
const predict = read('predict.js');
const app = read('app.js');

const HEAD = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="format-detection" content="telephone=no" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="theme-color" content="#f2efe7" />
<meta name="description" content="2027 考研英语一作文 · 6 套模板（稳妥 / 基础 / 进阶 / 图表 / 书信 / 通知）+ 近十年真题套用 + 2027 预测套用，逐句标注填什么词性与易错点" />
<title>考研英语一 · 作文模板与套用</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23b3121b'/%3E%3Ctext x='32' y='46' font-size='36' text-anchor='middle' fill='%23fff' font-family='serif'%3E文%3C/text%3E%3C/svg%3E" />
<style>
`;

const out =
  HEAD +
  css +
  '\n</style>\n</head>\n' +
  body +
  '\n<script>\n' +
  data +
  '\n</script>\n<script>\n' +
  tpl2 +
  '\n</script>\n<script>\n' +
  essays +
  '\n</script>\n<script>\n' +
  predict +
  '\n</script>\n<script>\n' +
  app +
  '\n</script>\n</body>\n</html>\n';

const target = path.join(__dirname, 'index.html');
fs.writeFileSync(target, out, 'utf8');
const kb = (Buffer.byteLength(out, 'utf8') / 1024).toFixed(1);
console.log(`已生成 index.html  (${kb} KB, ${out.split('\n').length} 行)`);
