/* ============================================================
   英语作文站 · 交互
   ============================================================ */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };
  var LSK = "yw_essay_station_v1";

  var SIGN = { s7: 1, s8: 1 };   // 书信落款行
  var CENTER = { t: 1 };         // NOTICE 标题

  var state = {
    type: "pic",
    themeId: "persist",
    full: false,
    zh: false,
    chart: JSON.parse(JSON.stringify(window.CHART_DEFAULT)),
    letter: {
      name: "Paul",
      topic: "the hand-written letters of Chinese families",
      point1: "most of them were written between parents and children who lived far apart",
      point2: "they show how people expressed feelings when a letter took weeks to arrive",
      point3: "some of them are now on display in the city library until the end of this month"
    },
    notice: {
      purpose: "help students understand traditional Chinese culture",
      activity: "a lecture on Peking opera",
      place: "Lecture Hall 3",
      time: "7 p.m. on December 15",
      contact: "the office of the Student Union",
      deadline: "December 10"
    }
  };

  function themeById(id) {
    for (var i = 0; i < window.THEMES.length; i++) if (window.THEMES[i].id === id) return window.THEMES[i];
    return window.THEMES[0];
  }

  /* 该主题能否用于该题型（槽位字段是否齐全） */
  function usable(type, t) {
    var sk = window.SKEL[type];
    if (!sk || !sk.need.length) return true;
    for (var i = 0; i < sk.need.length; i++) {
      var k = sk.need[i];
      if (["cap", "chartIntro", "data1", "data2"].indexOf(k) >= 0) continue;
      if (t[k] == null) return false;
    }
    return true;
  }

  /* 取一个槽位的值 → {v, kind}，kind: fill(主题) / u(用户输入) / q(占位) */
  function slotValue(type, t, k) {
    if (k === "cap") return { v: "This is exactly what we need", kind: "q" };
    if (type === "letter") {
      if (k === "name") return { v: state.letter.name, kind: "u" };
      if (k === "topic") return { v: state.letter.topic, kind: "u" };
      if (/^point[123]$/.test(k)) return { v: state.letter[k], kind: "u" };
    }
    if (type === "notice" && state.notice[k] != null) return { v: state.notice[k], kind: "u" };
    if ((k === "chartIntro" || k === "data1" || k === "data2") && state.chart[k] != null) {
      return { v: state.chart[k], kind: "u" };
    }
    if (t[k] != null) return { v: t[k], kind: "fill" };
    return null;
  }

  /* 渲染一句：返回 {p,k,enH,enP,zhP} 或 null（槽位缺失） */
  function renderLine(type, t, line) {
    var val = {};
    var miss = false;
    var re = /\{(\w+)\}/g, m;
    while ((m = re.exec(line.en))) {
      var sv = slotValue(type, t, m[1]);
      if (!sv) { miss = true; break; }
      val[m[1]] = sv;
    }
    if (miss) return null;

    var enH = line.en.replace(/\{(\w+)\}/g, function (_, k) {
      var sv = val[k];
      var cls = sv.kind === "u" ? " u" : sv.kind === "q" ? " q" : "";
      return '<em class="fill' + cls + '">' + esc(sv.v) + "</em>";
    });
    var enP = line.en.replace(/\{(\w+)\}/g, function (_, k) { return val[k].v; });
    var zhP = line.zh.replace(/\{(\w+)\}/g, function (m2, k) {
      return val[k] ? val[k].v : m2;
    });
    return { p: line.p, k: line.k, enH: enH, enP: enP, zhP: zhP };
  }

  function buildDoc(type, t, full) {
    var sk = window.SKEL[type];
    var paras = [], signs = [], center = null;
    sk.lines.forEach(function (line) {
      if (line.opt && !full) return;
      var r = renderLine(type, t, line);
      if (!r) return;
      if (CENTER[r.k]) { center = r; return; }
      if (SIGN[r.k]) { signs.push(r); return; }
      (paras[r.p] = paras[r.p] || []).push(r);
    });
    return { paras: paras, signs: signs, center: center };
  }

  function plainDoc(doc) {
    var out = [];
    if (doc.center) out.push(doc.center.enP);
    doc.paras.forEach(function (p) {
      if (!p || !p.length) return;
      out.push(p.map(function (r) { return r.enP; }).join(" "));
    });
    if (doc.signs.length) out.push(doc.signs.map(function (r) { return r.enP; }).join("\n"));
    return out.join("\n\n");
  }

  function countWords(s) {
    return s.replace(/\n+/g, " ").trim().split(/\s+/).filter(Boolean).length;
  }

  /* ---------------- 拼装器：成文区 ---------------- */
  function renderPaper() {
    var t = themeById(state.themeId);
    var type = state.type;
    var doc = buildDoc(type, t, state.full);
    var isLetter = type === "letter", isNotice = type === "notice";

    var html = "";
    if (doc.center) html += '<p class="center">' + doc.center.enH + "</p>";
    doc.paras.forEach(function (p, idx) {
      if (!p || !p.length) return;
      html += '<p data-p="' + idx + '">' + p.map(function (r) { return r.enH; }).join(" ") + "</p>";
      if (state.zh) {
        html += '<p class="tr">' + p.map(function (r) { return esc(r.zhP); }).join(" ") + "</p>";
      }
    });
    if (doc.signs.length) {
      html += '<div class="sign">' + doc.signs.map(function (r) { return r.enH; }).join("<br>") + "</div>";
    }
    $("#paperBody").innerHTML = html;

    var plain = plainDoc(doc);
    var n = countWords(plain);
    var isSmall = isLetter || isNotice;
    var lo = isSmall ? 90 : 160, hi = isSmall ? 120 : 200;

    var wc = $("#wc");
    wc.innerHTML = "<b>" + n + "</b><span>词 / 建议 " + lo + "–" + hi + "</span>";
    wc.className = "wc" + (n > hi ? " over" : "");

    var note = $("#wcNote");
    if (n > hi) note.innerHTML = "超出 " + (n - hi) + " 词。关掉「完整版」，或删掉 If we fail… 那一句。";
    else if (n < lo) note.innerHTML = "还差 " + (lo - n) + " 词。打开「完整版」，会补上两句可选句。";
    else note.innerHTML = "字数在安全区间，考场上照这个长度写。";

    $("#paperTitle").textContent = isSmall
      ? (isLetter ? "书信 · 回复型" : "通知")
      : "大作文 · " + window.SKEL[type].name;
    $("#skHint").textContent = window.SKEL[type].hint;
  }

  /* ---------------- 拼装器：控制区（只在切题型时重建） ---------------- */
  function field(k, label, val) {
    return '<div class="field"><label>' + esc(label) + "</label>" +
      '<input data-k="' + k + '" value="' + esc(val) + '"></div>';
  }

  function renderCtrl() {
    var type = state.type;
    var t = themeById(state.themeId);
    var isLetter = type === "letter", isNotice = type === "notice";

    $("#themeName").textContent = t.tag + " · " + t.topic;
    $("#themeBox").hidden = isLetter || isNotice;

    var extra = $("#ctrlExtra");
    if (type === "chart" || type === "picChart") {
      extra.innerHTML = '<div class="ctrl-t">图表数据</div>' +
        field("chartIntro", "图表讲的是什么", state.chart.chartIntro) +
        field("data1", "数据 1（占比 / 变化）", state.chart.data1) +
        field("data2", "数据 2（关注点 / 排序）", state.chart.data2);
    } else if (isLetter) {
      extra.innerHTML = '<div class="ctrl-t">书信要点</div>' +
        field("name", "收信人", state.letter.name) +
        field("topic", "主题（一句话）", state.letter.topic) +
        field("point1", "要点 1", state.letter.point1) +
        field("point2", "要点 2", state.letter.point2) +
        field("point3", "要点 3", state.letter.point3);
    } else if (isNotice) {
      extra.innerHTML = '<div class="ctrl-t">通知要素</div>' +
        field("purpose", "目的", state.notice.purpose) +
        field("activity", "活动", state.notice.activity) +
        field("place", "地点", state.notice.place) +
        field("time", "时间", state.notice.time) +
        field("contact", "报名处", state.notice.contact) +
        field("deadline", "截止", state.notice.deadline);
    } else {
      extra.innerHTML = "";
    }

    var group = isLetter ? state.letter : isNotice ? state.notice : state.chart;
    extra.hidden = !extra.innerHTML.trim();
    $$("input", extra).forEach(function (inp) {
      inp.addEventListener("input", function () {
        group[inp.dataset.k] = inp.value;
        renderPaper();           // 只重绘成文，不动输入框，焦点不丢
      });
    });
  }

  function renderBuild() {
    var t = themeById(state.themeId);
    if (!usable(state.type, t)) {
      var pool = window.THEMES.filter(function (x) { return usable(state.type, x); });
      if (pool.length) state.themeId = pool[0].id;
    }
    renderCtrl();
    renderPaper();
    $$("#themeList .th-btn").forEach(function (b) {
      b.classList.toggle("on", b.dataset.id === state.themeId);
    });
  }

  /* ---------------- 填空版裸模板 ---------------- */
  function blankPlain(key) {
    var b = window.BLANK[key], paras = [], lastP = null;
    b.lines.forEach(function (l) {
      if (l.p !== lastP) { paras.push([]); lastP = l.p; }
      paras[paras.length - 1].push(l.en);
    });
    return paras.map(function (p) { return p.join(" "); }).join("\n\n");
  }

  function renderBlank(key) {
    var b = window.BLANK[key];
    var html = '<div style="font-family:var(--serif);font-size:17px;font-weight:700">' + esc(b.title) + "</div>" +
      '<div style="font-family:var(--mono);font-size:10px;color:var(--faint);letter-spacing:.1em;margin:3px 0 14px">' + esc(b.sub) + "</div>";
    if (b.note) html += '<p class="bl-note">' + esc(b.note) + "</p>";

    var lastP = null;
    var hints = (window.FILL_HINT && window.FILL_HINT[key]) || {};
    var names = b.secNames || {};
    b.lines.forEach(function (l) {
      if (l.p !== lastP) {
        if (l.p >= 1) html += '<div class="bl-sec">' + esc(names[l.p] || ("第 " + l.p + " 段")) + "</div>";
        lastP = l.p;
      }
      var en = esc(l.en).replace(/______/g, '<span class="bl"></span>').replace(/\n/g, "<br>");
      var hint = l.fill || hints[l.no];
      html += '<div class="bl-row"><span class="bl-no">' + String(l.no).padStart(2, "0") + "</span>" +
        '<span class="bl-func">' + esc(l.func) + "</span>" +
        '<div><div class="bl-en">' + en + (l.must ? "" : ' <span class="sk-opt">可选</span>') +
        (l.s ? ' <span class="sk-opt st">' + esc(l.s) + "</span>" : "") + "</div>" +
        '<div class="bl-zh">' + esc(l.zh).replace(/\n/g, "<br>") + "</div>" +
        (hint ? '<div class="bl-fill">填：' + esc(hint) + "</div>" : "") +
        (l.warn ? '<div class="bl-warn">⚠ ' + esc(l.warn) + "</div>" : "") +
        "</div></div>";
    });
    // 字数预算：只按必填句算
    var fixed = 0, blanks = 0;
    b.lines.forEach(function (l) {
      if (l.must === false) return;
      blanks += (l.en.match(/______/g) || []).length;
      fixed += l.en.replace(/______/g, " ").trim().split(/\s+/).filter(Boolean).length;
    });
    var w5 = fixed + blanks * 5, w6 = fixed + blanks * 6, w7 = fixed + blanks * 7;
    var isBig = /^big|^chart/.test(key);
    var lo = isBig ? 160 : 90, hi = isBig ? 200 : 120;
    var minW = Math.max(1, Math.ceil((lo - fixed) / blanks));
    var maxW = Math.max(minW, Math.floor((hi - fixed) / blanks));
    var budget = "字数预算：固定 <b>" + fixed + "</b> 词 + <b>" + blanks + "</b> 个空 → 每空 <b>" +
      minW + "–" + maxW + "</b> 词，全文 <b>" + (fixed + blanks * minW) + "–" + (fixed + blanks * maxW) + "</b> 词";
    budget += isBig ? "（要求 160–200）" : "（要求约 100，别超过 120）";
    if (!isBig) budget += "　·　三个要点各写 10–12 词就够";
    html += '<div class="bl-budget">' + budget + "</div>";

    if (b.samples && b.samples.length) {
      html += '<div class="bl-sec">填好的范文</div>';
      b.samples.forEach(function (sp) {
        html += '<div class="sm-card"><div class="sm-h"><span class="sk-opt st">' + esc(sp.tag) + "</span>" +
          '<span class="sm-wc">' + countWords(sp.en) + " 词</span></div>" +
          '<div class="essay">' + essayHTML(sp.en) + "</div></div>";
      });
    }

    $("#blankRoot").innerHTML = html;
    state.blank = key;
  }

  /* ---------------- 骨架 ---------------- */
  function renderSkel() {
    var root = $("#skelRoot"), html = "";
    Object.keys(window.SKEL).forEach(function (type, ti) {
      var sk = window.SKEL[type];
      var fixed = sk.lines.filter(function (l) { return !l.opt; }).length;
      html += '<div class="sk-card' + (ti === 0 ? " open" : "") + '">' +
        '<div class="sk-h"><span class="sk-type">' + esc(sk.name) + "</span>" +
        '<span class="sk-hint">' + esc(sk.hint) + "</span>" +
        '<span class="sk-count">' + fixed + " 句固定 / " + sk.lines.length + " 句总</span></div>" +
        '<div class="sk-b">';
      var lastP = 0;
      sk.lines.forEach(function (l, i) {
        if (l.p !== lastP) {
          html += '<div class="sk-para">第 ' + l.p + " 段</div>";
          lastP = l.p;
        }
        var en = esc(l.en).replace(/\{(\w+)\}/g, function (m, k) {
          return '<em class="fill q">{' + k + "}</em>";
        });
        html += '<div class="sk-line"><span class="sk-no">' + (i + 1) + "</span><div>" +
          '<div class="sk-en">' + en + (l.opt ? '<span class="sk-opt">可选</span>' : "") + "</div>" +
          '<div class="sk-zh">' + esc(l.zh) + "</div></div></div>";
      });
      html += "</div></div>";
    });
    root.innerHTML = html;
    $$(".sk-h", root).forEach(function (h) {
      h.addEventListener("click", function () { h.parentNode.classList.toggle("open"); });
    });
  }

  /* ---------------- 主题库 ---------------- */
  var FIELDS = [
    ["scene", "单图描述句"], ["left", "双图 · 左"], ["right", "双图 · 右"],
    ["cause1", "原因一"], ["cause2", "原因二"], ["example", "举例"],
    ["negative", "反面后果"], ["suggestion", "建议动作"], ["result", "升华结果"]
  ];

  function renderThemes() {
    var root = $("#themeRoot"), html = "";
    window.THEMES.forEach(function (t) {
      html += '<div class="theme-card" data-id="' + t.id + '">' +
        '<div class="tc-h"><span class="tc-tag">' + esc(t.tag) + '</span><span class="tc-tone">' + esc(t.tone) + "</span></div>" +
        '<div class="tc-topic">' + esc(t.topic) + "</div>" +
        '<div class="tc-body">';
      FIELDS.forEach(function (f) {
        if (t[f[0]] == null) return;
        html += '<div class="tc-row"><span class="k">' + esc(f[1]) + '</span><span class="v">' + esc(t[f[0]]) + "</span></div>";
      });
      html += "</div>" +
        '<div class="tc-f"><button class="btn th-btn" data-id="' + t.id + '">展开</button>' +
        '<button class="btn primary use-btn" data-id="' + t.id + '">拿去拼装</button></div></div>';
    });
    root.innerHTML = html;

    $$(".theme-card .th-btn", root).forEach(function (b) {
      b.addEventListener("click", function () {
        var card = b.closest(".theme-card");
        card.classList.toggle("open");
        b.textContent = card.classList.contains("open") ? "收起" : "展开";
      });
    });
    $$(".use-btn", root).forEach(function (b) {
      b.addEventListener("click", function () {
        state.themeId = b.dataset.id;
        if (state.type === "letter" || state.type === "notice") {
          state.type = "pic";
          $$("#typeSeg button").forEach(function (x) { x.classList.toggle("on", x.dataset.type === "pic"); });
        }
        switchView("build");
        renderBuild();
      });
    });
  }

  /* ---------------- 真题 ---------------- */
  function essayHTML(text) {
    return text.split(/\n\n/).map(function (p) {
      return "<p>" + esc(p).replace(/\n/g, "<br>") + "</p>";
    }).join("");
  }

  function renderPast() {
    $("#pastBig").innerHTML = window.PAST.big.map(function (e, i) {
      var map = e.map.map(function (r) {
        return "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td><td>" + esc(r[2]) + "</td></tr>";
      }).join("");
      return '<div class="past-card' + (i === 0 ? " open" : "") + '">' +
        '<div class="past-h"><span class="past-y">' + e.year + "</span>" +
        '<span class="past-meta"><span class="chip len">' + esc(e.type) + '</span><span class="chip trig">' + esc(e.theme) + "</span></span></div>" +
        '<div class="past-b"><p class="past-brief">' + esc(e.brief) + "</p>" +
        '<table class="past-map"><thead><tr><th>位置</th><th>用哪句</th><th>槽里填什么</th></tr></thead><tbody>' + map + "</tbody></table>" +
        '<div class="essay">' + essayHTML(e.essay) + "</div>" +
        '<div class="btn-row" style="margin-top:16px"><button class="btn copy-past" data-big="' + e.year + '">复制这篇</button>' +
        '<span class="bar-txt">' + countWords(e.essay) + " 词</span></div></div></div>";
    }).join("");

    $("#pastSmall").innerHTML = window.PAST.small.map(function (e) {
      return '<div class="past-card">' +
        '<div class="past-h"><span class="past-y">' + esc(String(e.year)) + "</span>" +
        '<span class="past-meta"><span class="chip len">' + esc(e.kind) + "</span></span></div>" +
        '<div class="past-b"><p class="past-brief">' + esc(e.brief) + "</p>" +
        '<div class="essay">' + essayHTML(e.essay) + "</div>" +
        '<div class="btn-row" style="margin-top:16px"><button class="btn copy-past" data-small="' + esc(String(e.year)) + '">复制这篇</button>' +
        '<span class="bar-txt">' + countWords(e.essay) + " 词</span></div></div></div>";
    }).join("");

    $$(".past-h").forEach(function (h) {
      h.addEventListener("click", function () { h.parentNode.classList.toggle("open"); });
    });
    $$(".copy-past").forEach(function (b) {
      b.addEventListener("click", function () {
        var txt = "", k = b.dataset.big, s = b.dataset.small;
        if (k) {
          window.PAST.big.forEach(function (x) { if (String(x.year) === k) txt = x.essay; });
        } else {
          window.PAST.small.forEach(function (x) { if (String(x.year) === s) txt = x.essay; });
        }
        if (txt) copy(txt, b);
      });
    });
  }

  /* ---------------- 句子库 ---------------- */
  function renderBank() {
    var root = $("#bankRoot"), html = "";
    window.BANK.forEach(function (g, gi) {
      html += '<div class="sk-card' + (gi === 0 ? " open" : "") + '">' +
        '<div class="sk-h"><span class="sk-type">' + esc(g.title) + "</span>" +
        '<span class="sk-hint">' + esc(g.sub) + "</span>" +
        '<span class="sk-count">' + g.items.length + " 句</span></div>" +
        '<div class="sk-b">';
      g.items.forEach(function (it, i) {
        html += '<div class="sk-line"><span class="sk-no">' + (i + 1) + "</span><div>" +
          '<div class="sk-en"><span class="sk-opt">' + esc(it[0]) + "</span> " + esc(it[1]) + "</div>" +
          '<div class="sk-zh">' + esc(it[2]) + "</div></div></div>";
      });
      html += "</div></div>";
    });
    root.innerHTML = html;
    $$(".sk-h", root).forEach(function (h) {
      h.addEventListener("click", function () { h.parentNode.classList.toggle("open"); });
    });
  }

  /* ---------------- 默写 ---------------- */
  var drill = { theme: null };

  function newDrill() {
    var pool = window.THEMES.filter(function (t) { return usable("pic", t); });
    drill.theme = pool[Math.floor(Math.random() * pool.length)];
    $("#drillQ").innerHTML = "以 <b>" + esc(drill.theme.tag) + "</b> 为题，用「单图图画」骨架写一篇 160–200 词。" +
      '<br><span class="hint">主题词 <i>' + esc(drill.theme.topic) + "</i> · 先说图上发生什么，再给两个原因、一个例子，最后建议收尾。</span>";
    $("#drillTa").value = "";
    $("#drillAns").classList.remove("on");
    $("#drillAnsBody").innerHTML = "";
    $("#drillRate").hidden = true;
  }

  function revealDrill() {
    var txt = plainDoc(buildDoc("pic", drill.theme, true));
    $("#drillAnsBody").innerHTML = txt.split(/\n\n/).map(function (p) {
      return "<p>" + esc(p) + "</p>";
    }).join("") + '<p style="font-family:var(--mono);font-size:10px;color:var(--faint);margin:0">参考长度 ' + countWords(txt) + " 词</p>";
    $("#drillAns").classList.add("on");
    $("#drillRate").hidden = false;
  }

  /* ---------------- 本地记录 ---------------- */
  function loadStore() {
    try { return JSON.parse(localStorage.getItem(LSK)) || { wrong: [] }; }
    catch (e) { return { wrong: [] }; }
  }
  function saveStore(s) { try { localStorage.setItem(LSK, JSON.stringify(s)); } catch (e) { } }

  function renderWrong() {
    var s = loadStore(), root = $("#wrongRoot");
    if (!s.wrong.length) {
      root.innerHTML = '<div class="wrong-empty">还没有记录。默写后点「模糊」「忘了」，这里会攒成复习清单。</div>';
      return;
    }
    root.innerHTML = s.wrong.map(function (w) {
      return '<div class="wrong-item"><span class="w-no">' + esc(w.tag) + "</span>" +
        '<div class="w-t"><h4>' + esc(w.topic) + "</h4><span>" + esc(w.date) + "</span></div>" +
        '<span class="w-lv ' + (w.lv === "忘了" ? "no" : "mid") + '">' + esc(w.lv) + "</span></div>";
    }).join("");
  }

  /* ---------------- 复制 ---------------- */
  function copy(text, btn) {
    var done = function () {
      var old = btn.textContent;
      btn.textContent = "已复制";
      setTimeout(function () { btn.textContent = old; }, 1400);
    };
    var fb = function () {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fb);
    } else fb();
  }

  /* ---------------- 视图切换 ---------------- */
  function switchView(name) {
    $$(".view").forEach(function (v) { v.classList.toggle("on", v.id === "view-" + name); });
    $$(".nav-btn").forEach(function (b) { b.classList.toggle("on", b.dataset.view === name); });
    window.scrollTo(0, 0);
  }

  /* ---------------- 初始化 ---------------- */
  function init() {
    $$(".nav-btn").forEach(function (b) {
      b.addEventListener("click", function () { switchView(b.dataset.view); });
    });

    $$("#typeSeg button").forEach(function (b) {
      b.addEventListener("click", function () {
        state.type = b.dataset.type;
        $$("#typeSeg button").forEach(function (x) { x.classList.toggle("on", x === b); });
        renderBuild();
      });
    });

    $("#fullToggle").addEventListener("change", function (e) { state.full = e.target.checked; renderPaper(); });
    $("#zhToggle").addEventListener("change", function (e) { state.zh = e.target.checked; renderPaper(); });

    $("#copyEssay").addEventListener("click", function () {
      copy(plainDoc(buildDoc(state.type, themeById(state.themeId), state.full)), this);
    });

    $("#themeList").innerHTML = window.THEMES.map(function (t) {
      return '<button class="chip trig th-btn" data-id="' + t.id + '">' + esc(t.tag) + "</button>";
    }).join("");
    $$("#themeList .th-btn").forEach(function (b) {
      b.addEventListener("click", function () { state.themeId = b.dataset.id; renderBuild(); });
    });

    $$("#pastSeg button").forEach(function (b) {
      b.addEventListener("click", function () {
        $$("#pastSeg button").forEach(function (x) { x.classList.toggle("on", x === b); });
        var k = b.dataset.past;
        $("#pastBig").hidden = k !== "big";
        $("#pastSmall").hidden = k !== "small";
      });
    });

    $$("#blankSeg button").forEach(function (b) {
      b.addEventListener("click", function () {
        $$("#blankSeg button").forEach(function (x) { x.classList.toggle("on", x === b); });
        renderBlank(b.dataset.blank);
      });
    });
    $("#printBlank").addEventListener("click", function () { window.print(); });
    $("#copyBlank").addEventListener("click", function () {
      copy(blankPlain(state.blank || "big"), this);
    });

    $("#drillNew").addEventListener("click", newDrill);    $("#drillShow").addEventListener("click", revealDrill);
    $$("#drillRate button").forEach(function (b) {
      b.addEventListener("click", function () {
        var s = loadStore();
        s.wrong.unshift({
          tag: drill.theme.tag,
          topic: drill.theme.topic,
          lv: b.dataset.lv,
          date: new Date().toLocaleDateString("zh-CN")
        });
        s.wrong = s.wrong.slice(0, 60);
        saveStore(s);
        renderWrong();
        newDrill();
      });
    });
    $("#wrongClear").addEventListener("click", function () {
      if (!confirm("清空默写记录？")) return;
      saveStore({ wrong: [] });
      renderWrong();
    });

    window.addEventListener("scroll", function () {
      var y = window.scrollY || document.documentElement.scrollTop;
      $("#appbar").classList.toggle("lift", y > 8);
      $("#toTop").classList.toggle("on", y > 520);
    }, { passive: true });
    $("#toTop").addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    renderSkel();
    renderThemes();
    renderPast();
    renderBank();
    renderBuild();
    renderBlank("big3");
    newDrill();
    renderWrong();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
