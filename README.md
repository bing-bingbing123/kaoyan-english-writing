# 考研英语一 · 作文骨架与拼装器

单文件网页，双击 `index.html` 就能用，不需要联网、不需要装任何东西。手机浏览器打开也一样。

**内容规模**：6 类题型骨架（单图 / 双图 / 图表 / 图文 / 书信 / 通知）+ 13 套主题词块包 + 10 年大作文真题套用示范 + 4 篇小作文 + 功能句库 25 条。

## 这东西解决什么问题

大多数人背的「万能模板」有三个毛病：句子是死的，换一幅图就套不上；语法有硬伤，阅卷老师一眼看出来；字数不受控，一写就过 160–200 的红线。

这里的做法是把模板拆成两层：

- **骨架层**（固定）：每个题型 10–12 个句子位置，句子本身一字不改，背下来就能用。
- **槽位层**（可换）：句子里的 `{topic}` `{cause1}` `{example}` 由「主题包」填充，一套主题包 = 一篇作文的全部可变内容。

所以考场上你要做的只有三件事：看图上发生了什么、判断属于哪个主题、把对应的包填进骨架。

## 五个标签页

1. **拼装器**：选题型 → 选主题 → 右侧改数据或要点 → 左边成文实时变。红色是主题包填的，蓝色是你自己输入的。字数实时卡 160–200，超了会标红并告诉你删哪句。
2. **骨架**：六套骨架逐句拆开，英文原文 + 中文对照，标出哪句是可选的（就是控制字数的开关）。
3. **主题库**：13 套主题包，每套 9 个槽位中英对照，可以「拿去拼装」直接跳转。
4. **真题**：2017–2026 英语一，每篇给图画要点、套用对照表（哪段用哪句、槽里填什么）、套出来的成文。
5. **句子库 / 默写**：功能句按用途分组；默写页随机抽主题让你凭记忆写，对照原文后自评，评「模糊」「忘了」的会攒成复习清单（存本地 localStorage）。

## 关于真题的两点说明

**题型在变，而且变得比想象中快。** 查证后确认：

- 2024 英语一大作文是**图画 + 柱状图**（左图市民在公园慢跑，右图某市公园数量 2020 年 406 座 → 2022 年 607 座）
- 2026 英语一大作文**直接就是图表题**（养老机器人消费者接受度：不接受 46.3% / 部分接受 24.9% / 完全接受 27.9%；首要关注点：便利 39.3%、安全 32.8%、价格 10.7%）

所以「英语一只考图画」已经不成立了，三种题型都得准备。这也是本站把图表、图文各做一套骨架的原因。

**题目按公开回忆版整理。** 图画细节、提示语措辞可能与真题原文有出入，**主题判断以真题为准**，描述句请照你考场上看到的那幅图改写。

来源：[新东方 · 近三年考研英语作文真题盘点](https://kaoyan.xdf.cn/202611/15491348.html)、[新东方 · 2021 英语一大作文点评](https://mtoutiao.xdf.cn/kaoyan/202101/11140078.html)、[中公 · 2022 英语一作文解析](http://m.offcn.com/zzss/2021/1229/35841.html)、[新东方在线 · 2023 英语一作文原文](https://m.koolearn.com/kaoyan/20221224/1578637.html)、[启航 · 2026 英语一大作文](https://m-jixun.iqihang.com/info/yyzd/2026767906.html)。

## 和原模板比，改了什么

原模板（别处给的）主要问题：

| 原句 | 问题 | 现在 |
|---|---|---|
| `Admittedly, in contemporary society...` | Admittedly 是让步词，放在开头引出现象不成立 | 改成 `This is by no means a rare scene in our daily life.` |
| `a lack of persistence plays a key role` | 逻辑倒置，起关键作用的应是「坚持」 | 改成 `persistence is what separates those who succeed from those who give up` |
| `resulting from technological advancements, people are surrounded by...` | 悬垂分词，逻辑主语不是 people | 拆成两句，原因写清楚 |
| `several Chinese characters can be noticed, which say` | 别扭的中式被动 | 改成 `a caption reads "..."`，且不再要求你逐字翻译汉字 |
| `Without it, people are easily frustrated by obstacles.` | 只在「品质类」成立，换题材即报废 | 每个主题包自带反面后果，不再通用一句 |
| 第三段 3 句 | 40 词的结尾在 20 分作文里偏薄 | 补到 3–4 句，建议句必须具体 |

## 文件结构

```
index.html          ← 最终产物，单文件，双击即用
src/legacy.css      ← 视觉基底（沿用考研政治站的样式，保证两站一致）
src/extra.css       ← 本站在此之上的增量样式
src/body.html       ← 页面结构
src/data.js         ← 全部内容：SKEL 骨架 / THEMES 主题包 / PAST 真题 / BANK 句库
src/app.js          ← 交互逻辑
build.js            ← 把 src/ 拼成 index.html
check.js            ← 字数与语法雷区检查
verify.js           ← DOM 与依赖自检
```

改内容只动 `src/data.js`，然后：

```bash
node build.js     # 重新生成 index.html
node check.js     # 查每篇字数是否在 160–200 / 90–120
node verify.js    # 查 id 引用、题型覆盖、是否有外部依赖
```

**注意**：不要用 PowerShell 的 `Set-Content` 直接改 `src/` 里的文件，中文会被写成 GBK 而乱码。用编辑器改，或者用 `[System.IO.File]::WriteAllText(..., UTF8)`。

## 数据格式

`THEMES` 里每套主题必须提供这些字段（骨架按名字取用）：

```js
{
  id, tag, tone,
  topic,        // 主题词，放进 "the importance of ___"
  scene,        // 单图描述从句
  left, right,  // 双图左右（没有就留空，拼装器会自动跳过该主题）
  cause1, cause2,   // 原因从句
  example,      // that 从句
  negative,     // we may ___ 的短语
  suggestion,   // we ___ 的动作短语
  result        // we can ___ 的结果短语
}
```

`SKEL` 里每句是 `{p: 段号, k: 句名, en, zh, opt}`，`opt: true` 表示默认关掉、字数不够时再开。

## 版权

真题题目与图画内容版权归教育部教育考试院及原命题方所有；本题库仅为个人学习整理的答题框架，不构成押题，不做商业分发。
