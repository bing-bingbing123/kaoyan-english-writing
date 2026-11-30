/* ============================================================
   交互 v2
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
  var LSK = "yw_essay_v2";
  var state = { tpl: "big3", seg: null };

  /* ---------------- 分句渲染：骨架红 + 内容黑 ---------------- */
  function segHTML(seg) {
    var frames = window.FRAME[seg.type];
    var fi = 0, paras = [], cur = [], skipP = 1;
    if (seg.type === "letter") skipP = 0;

    frames.forEach(function (f) {
      var parts = f.t.split("{}");
      var need = parts.length - 1;
      var vals = [];
      var miss = false;
      for (var i = 0; i < need; i++) {
        var v = seg.fills[fi++];
        if (v == null) { miss = true; break; }
        vals.push(v);
      }
      if (miss) { fi += (need - vals.length - 1); return; }
      if (f.opt && vals.length === 0) return;

      var html = "";
      for (var j = 0; j < parts.length; j++) {
        html += '<span class="fr">' + esc(parts[j]) + "</span>";
        if (j < vals.length) html += '<span class="ct">' + esc(vals[j]) + "</span>";
      }
      if (f.cls === "greet") html += "";
      (paras[f.p] = paras[f.p] || []).push(html);
    });

    var out = [];
    for (var p = 0; p <= 4; p++) {
      if (!paras[p] || !paras[p].length) continue;
      if (p === 0) out.push('<p class="greet">' + paras[p].join("") + "</p>");
      else if (p === 4) out.push('<p class="sign">' + paras[p].join("") + "</p>");
      else out.push("<p>" + paras[p].join(" ") + "</p>");
    }
    return out.join("");
  }

  function segPlain(seg) {
    var frames = window.FRAME[seg.type], fi = 0, out = [], cur = [];
    frames.forEach(function (f) {
      var parts = f.t.split("{}"), need = parts.length - 1, vals = [], miss = false;
      for (var i = 0; i < need; i++) {
        var v = seg.fills[fi++];
        if (v == null) { miss = true; break; }
        vals.push(v);
      }
      if (miss) return;
      var s = parts[0];
      for (var j = 0; j < vals.length; j++) s += vals[j] + parts[j + 1];
      cur.push(s);
    });
    return cur.join("\n\n");
  }

  function countWords(s) {
    return s.replace(/\n+/g, " ").trim().split(/\s+/).filter(Boolean).length;
  }

  /* ---------------- 模板页 ---------------- */
  /* ---------------- 模板页入口 ---------------- */
  function renderTpl(key) {
    if (window.TP && window.TP[key]) return renderTP(key);
    return renderBLANK(key);
  }

  /* 新框架：12 个句位，每个 2 个写法 */
  function renderTP(key) {
    var t = window.TP[key];
    var frames = window.FRAME[key];
    var fixed = 0, blanks = 0;
    frames.forEach(function (f) {
      blanks += (f.t.match(/\{\}/g) || []).length;
      fixed += f.t.replace(/\{\}/g, " ").trim().split(/\s+/).filter(Boolean).length;
    });
    var lo = fixed + blanks * 6, hi = fixed + blanks * 8;

    var html = '<div class="tpl"><h2 class="tpl-t">' + esc(t.name) + "</h2>" +
      '<p class="tpl-s">12 个句位 · 每个 2 个写法 · 固定 ' + fixed + " 词 + " + blanks + " 个空</p>" +
      '<div class="budget">范文按每句位 <b>①</b> 套写。每空 6–8 词 → 全文约 <b>' + lo + "–" + hi +
      "</b> 词（要求 160–200）。填空处标的是<b>语法形态</b>，照那个形态填，句子就不会错。</div>";

    var lastP = null;
    t.positions.forEach(function (pos, idx) {
      if (pos.p !== lastP) {
        html += '<div class="psec">第 ' + pos.p + " 段</div>";
        lastP = pos.p;
      }
      html += '<div class="tl"><span class="tl-no">' + String(idx + 1).padStart(2, "0") + "</span><div>" +
        '<div class="tl-func">' + esc(pos.func) + (pos.opt ? '<span class="tag op">可选</span>' : "") + "</div>";
      pos.opts.forEach(function (o, oi) {
        var k = 0;
        var en = esc(o.t).replace(/\{\}/g, function () {
          var s = (o.slots && o.slots[k]) || "……";
          k++;
          return '<span class="slot"><i>' + esc(s) + "</i></span>";
        });
        html += '<div class="opt' + (oi === 0 ? " main" : "") + '">' +
          '<span class="otag">' + (oi === 0 ? "①" : "②") + "</span>" +
          '<div><div class="tl-en">' + en + "</div>" +
          (o.ex ? '<div class="tl-ex">例：' + esc(o.ex) + "</div>" : "") +
          "</div></div>";
      });
      html += "</div></div>";
    });
    html += "</div>";
    $("#tplRoot").innerHTML = html;
    state.tpl = key;
    renderSample(key);
  }

  /* 旧版填空题（书信 / 通知仍在用） */
  function renderBLANK(key) {
    var b = window.BLANK[key];
    var html = '<div class="tpl"><h2 class="tpl-t">' + esc(b.title) + "</h2>" +
      '<p class="tpl-s">' + esc(b.sub) + "</p>";
    if (b.note) html += '<div class="tpl-note">' + esc(b.note) + "</div>";

    var fixed = 0, blanks = 0;
    b.lines.forEach(function (l) {
      if (l.must === false) return;
      blanks += (l.en.match(/______/g) || []).length;
      fixed += l.en.replace(/______/g, " ").trim().split(/\s+/).filter(Boolean).length;
    });
    var isBig = /^big|^chart/.test(key);
    var lo = isBig ? 160 : 90, hi = isBig ? 200 : 120;
    var minW = Math.max(1, Math.ceil((lo - fixed) / Math.max(blanks, 1)));
    var maxW = Math.max(minW, Math.floor((hi - fixed) / Math.max(blanks, 1)));
    html += '<div class="budget">固定 <b>' + fixed + "</b> 词 + <b>" + blanks +
      "</b> 个空 → 每空 <b>" + minW + "–" + maxW + "</b> 词，全文 <b>" +
      (fixed + blanks * minW) + "–" + (fixed + blanks * maxW) + "</b> 词" +
      (isBig ? "（要求 160–200）" : "（要求约 100）") + "</div>";

    var lastP = null, names = b.secNames || {};
    b.lines.forEach(function (l) {
      if (l.p !== lastP) {
        if (l.p >= 1) html += '<div class="psec">' + esc(names[l.p] || ("第 " + l.p + " 段")) + "</div>";
        lastP = l.p;
      }
      var en = esc(l.en)
        .replace(/______/g, '<span class="blk"></span>')
        .replace(/\n/g, "<br>");
      html += '<div class="tl"><span class="tl-no">' + String(l.no).padStart(2, "0") + "</span><div>" +
        '<div class="tl-en">' + en +
        (l.s ? '<span class="tag st">' + esc(l.s) + "</span>" : "") +
        (l.must === false ? '<span class="tag op">可选</span>' : "") + "</div>" +
        '<div class="tl-cn">' + esc(l.zh).replace(/\n/g, "<br>") + "</div>" +
        (l.fill ? '<div class="tl-tip">填：' + esc(l.fill) + "</div>" : "") +
        (l.warn ? '<div class="tl-warn">⚠ ' + esc(l.warn) + "</div>" : "") +
        "</div></div>";
    });

    html += "</div>";
    $("#tplRoot").innerHTML = html;
    state.tpl = key;
    renderSample(key);
  }

  function renderSample(key) {
    var legend = '<div class="legend"><span><i class="r"></i>红色＝骨架（背死）</span>' +
      '<span><i class="k"></i>黑底＝考场上填的</span></div>';
    if (window.TP && window.TP[key]) {
      var sg = window.SEG.filter(function (s) { return s.id === key; })[0];
      var h = legend;
      if (sg) {
        h += '<div class="card open"><div class="ch" style="cursor:default">' +
          '<span class="ch-t">' + esc(sg.theme) + "</span>" +
          '<span class="badge">' + countWords(segPlain(sg)) + " 词</span>" +
          '<span class="badge sc">自评 ' + esc(sg.score) + "</span></div>" +
          '<div class="cb" style="display:block">' +
          (sg.brief ? '<p class="cbrief">' + esc(sg.brief) + "</p>" : "") +
          '<div class="essay">' + segHTML(sg) + "</div></div></div>";
      }
      $("#sampleRoot").innerHTML = h;
      return;
    }
    var b = window.BLANK[key];
    var own = b.samples && b.samples.length;
    var list = own ? b.samples : window.SEG.slice(0, 2);
    var html = legend;
    if (!own) html += '<p class="pnote">这套没有单独范文，先看稳妥版的两篇范例。</p>';
    list.forEach(function (sp) {
      var seg = window.SEG.filter(function (x) { return x.id === sp.seg || x.theme === sp.tag; })[0];
      if (!seg && own) seg = null;
      var body = seg ? segHTML(seg)
        : sp.en.split(/\n\n/).map(function (p) { return "<p>" + esc(p).replace(/\n/g, "<br>") + "</p>"; }).join("");
      html += '<div class="card open"><div class="ch" style="cursor:default">' +
        '<span class="ch-t">' + esc(sp.tag || (seg && seg.theme)) + "</span>" +
        '<span class="badge">' + (seg ? countWords(segPlain(seg)) : countWords(sp.en || "")) + " 词</span></div>" +
        '<div class="cb" style="display:block"><div class="essay">' + body + "</div></div></div>";
    });
    $("#sampleRoot").innerHTML = html;
  }

  /* ---------------- 骨架 ---------------- */
  /* ---------------- 思路菜单 ---------------- */
  function renderMenu() {
    var root = $("#menuRoot");
    if (!root) return;
    root.innerHTML = (window.MENU || []).map(function (g) {
      return '<div class="psec">' + esc(g.title) + "</div>" +
        g.items.map(function (it) {
          return '<div class="bk-l"><div class="bk-e">' + esc(it[0]) + "</div>" +
            '<div class="bk-z">' + esc(it[1]) + "</div></div>";
        }).join("");
    }).join("");
  }

  function renderSkel() {
    var html = "";
    Object.keys(window.SKEL).forEach(function (k, i) {
      var sk = window.SKEL[k];
      html += '<div class="sk' + (i === 0 ? " open" : "") + '"><div class="sk-h">' +
        '<span class="sk-n">' + esc(sk.name) + "</span>" +
        '<span class="sk-d">' + esc(sk.hint) + "</span></div>";
      html += '<div class="sk-b">';
      var lp = 0;
      sk.lines.forEach(function (l, n) {
        if (l.p !== lp) { html += '<div class="psec">第 ' + l.p + " 段</div>"; lp = l.p; }
        var en = esc(l.en).replace(/\{(\w+)\}/g, '<span class="blk" style="min-width:64px"></span>');
        html += '<div class="sk-l"><span class="sk-i">' + (n + 1) + "</span><div>" +
          '<div class="sk-e">' + en + (l.opt ? '<span class="tag op">可选</span>' : "") + "</div>" +
          '<div class="sk-z">' + esc(l.zh) + "</div></div></div>";
      });
      html += "</div></div>";
    });
    $("#skRoot").innerHTML = html;
    $$(".sk-h", $("#skRoot")).forEach(function (h) {
      h.addEventListener("click", function () { h.parentNode.classList.toggle("open"); });
    });
  }

  /* ---------------- 句库 ---------------- */
  function renderBank() {
    var html = "";
    window.BANK.forEach(function (g) {
      html += '<div class="psec">' + esc(g.title) + "　<span style=\"color:var(--faint);letter-spacing:0\">" + esc(g.sub) + "</span></div>";
      g.items.forEach(function (it) {
        html += '<div class="bk-l"><span class="bk-k">' + esc(it[0]) + "</span>" +
          '<div class="bk-e">' + esc(it[1]) + "</div>" +
          '<div class="bk-z">' + esc(it[2]) + "</div></div>";
      });
    });
    $("#bkRoot").innerHTML = html;
  }

  /* ---------------- 近五年真题 ---------------- */
  function segCard(seg, open) {
    var map = (seg.map || []).map(function (r) {
      return "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td><td>" + esc(r[2]) + "</td></tr>";
    }).join("");
    return '<div class="card' + (open ? " open" : "") + '">' +
      '<div class="ch"><span class="cy">' + esc(String(seg.year)) + "</span>" +
      '<span class="ch-t">' + esc(seg.theme) + "</span>" +
      '<span class="badge sc">自评 ' + esc(seg.score) + "</span>" +
      '<span class="badge">' + countWords(segPlain(seg)) + " 词</span>" +
      '<span class="car">›</span></div>' +
      '<div class="cb">' +
      (seg.brief ? '<p class="cbrief">' + esc(seg.brief) + "</p>" : "") +
      (map ? '<table class="map"><thead><tr><th>位置</th><th>用哪句</th><th>填什么</th></tr></thead><tbody>' + map + "</tbody></table>" : "") +
      '<div class="legend"><span><i class="r"></i>骨架</span><span><i class="k"></i>填入内容</span></div>' +
      '<div class="essay">' + segHTML(seg) + "</div>" +
      '<div class="foot"><button class="btn copy-seg" data-id="' + seg.id + '">复制这篇</button></div>' +
      "</div></div>";
  }

  function letterCard(l) {
    return '<div class="card"><div class="ch"><span class="cy">' + esc(String(l.year)) + "</span>" +
      '<span class="ch-t">' + esc(l.theme) + "</span>" +
      '<span class="badge sc">自评 ' + esc(l.score) + "</span>" +
      '<span class="badge">' + countWords(segPlain(l)) + " 词</span>" +
      '<span class="car">›</span></div>' +
      '<div class="cb">' + (l.brief ? '<p class="cbrief">' + esc(l.brief) + "</p>" : "") +
      '<div class="legend"><span><i class="r"></i>格式与骨架</span><span><i class="k"></i>三个要点</span></div>' +
      '<div class="essay">' + segHTML(l) + "</div>" +
      '<div class="foot"><button class="btn copy-seg" data-id="' + l.id + '">复制这封</button></div>' +
      "</div></div>";
  }

  function renderPast() {
    var order = { pic: 0, two: 1, chart: 2, picChart: 3 };
    var big = window.SEG.slice().sort(function (a, b) { return (order[a.type] || 9) - (order[b.type] || 9); });
    $("#pastBig").innerHTML = big.map(function (s, i) { return segCard(s, i === 0); }).join("");
    $("#pastSmall").innerHTML = window.SEGL.map(function (l) { return letterCard(l); }).join("");
    bindCards();
  }

  /* ---------------- 预测 ---------------- */
  function essayHTML(t) {
    return t.split(/\n\n/).map(function (p) { return "<p>" + esc(p).replace(/\n/g, "<br>") + "</p>"; }).join("");
  }

  function renderPred() {
    $("#predBig").innerHTML = window.PREDICT.big.map(function (e, i) {
      var map = (e.map || []).map(function (r) {
        return "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td><td>" + esc(r[2]) + "</td></tr>";
      }).join("");
      return '<div class="card' + (i === 0 ? " open" : "") + '"><div class="ch">' +
        '<span class="ch-t" style="font-size:15px;font-weight:700;color:var(--ink)">' + esc(e.tag) + "</span>" +
        '<span class="badge">' + esc(e.type) + "</span>" +
        '<span class="badge sc">自评 ' + esc(e.score) + "</span>" +
        '<span class="badge">' + countWords(e.essay) + " 词</span>" +
        '<span class="car">›</span></div><div class="cb">' +
        '<p class="cbrief">' + esc(e.why) + "</p>" +
        '<table class="map"><thead><tr><th>位置</th><th>用哪句</th><th>填什么</th></tr></thead><tbody>' + map + "</tbody></table>" +
        '<div class="essay">' + essayHTML(e.essay) + "</div>" +
        '<div class="foot"><button class="btn copy-pred" data-id="' + esc(e.id) + '">复制这篇</button>' +
        '<span style="font-size:11.5px;color:var(--faint)">逐句红黑拆解见「近五年真题」页</span></div>' +
        "</div></div>";
    }).join("");

    $("#predSmall").innerHTML = window.PREDICT.small.map(function (e) {
      return '<div class="card"><div class="ch">' +
        '<span class="ch-t" style="font-size:15px;font-weight:700;color:var(--ink)">' + esc(e.tag) + "</span>" +
        '<span class="badge">' + esc(e.type) + "</span>" +
        '<span class="badge">' + countWords(e.essay) + " 词</span>" +
        '<span class="car">›</span></div><div class="cb">' +
        '<p class="cbrief">' + esc(e.why) + "</p>" +
        '<div class="essay">' + essayHTML(e.essay) + "</div>" +
        '<div class="foot"><button class="btn copy-pred" data-id="' + esc(e.id) + '">复制这封</button></div>' +
        "</div></div>";
    }).join("");

    $$(".copy-pred").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.dataset.id, txt = "";
        window.PREDICT.big.concat(window.PREDICT.small).forEach(function (x) { if (x.id === id) txt = x.essay; });
        if (txt) copy(txt, b);
      });
    });
    bindCards();
  }

  function bindCards() {
    $$(".ch").forEach(function (h) {
      if (h.dataset.bound) return;
      h.dataset.bound = "1";
      h.addEventListener("click", function () { h.parentNode.classList.toggle("open"); });
    });
    $$(".copy-seg").forEach(function (b) {
      if (b.dataset.bound) return;
      b.dataset.bound = "1";
      b.addEventListener("click", function () {
        var id = b.dataset.id, txt = "";
        window.SEG.concat(window.SEGL).forEach(function (x) { if (x.id === id) txt = segPlain(x); });
        if (txt) copy(txt, b);
      });
    });
  }

  /* ---------------- 默写 ---------------- */
  var drill = { seg: null };
  function newDrill() {
    var pool = window.SEG.slice();
    drill.seg = pool[Math.floor(Math.random() * pool.length)];
    $("#dq").innerHTML = "以 <b>" + esc(drill.seg.theme) + "</b> 为题，用「" + esc(drill.seg.type === "chart" ? "图表" : drill.seg.type === "two" ? "双图" : drill.seg.type === "picChart" ? "图文" : "单图") + "」框架写一篇 160–200 词。" +
      '<br><span style="color:var(--faint)">先默 12 个句位，再按〔〕里标的语法形态填。</span>';
    $("#dta").value = "";
    $("#dAns").classList.remove("on");
    $("#dAnsBody").innerHTML = "";
    $("#dRate").hidden = true;
  }

  function showDrill() {
    $("#dAnsBody").innerHTML =
      '<div class="legend"><span><i class="r"></i>骨架</span><span><i class="k"></i>填入内容</span></div>' +
      '<div class="essay">' + segHTML(drill.seg) + "</div>" +
      '<div style="font-size:11px;color:var(--faint);margin-top:12px">参考长度 ' + countWords(segPlain(drill.seg)) + " 词</div>";
    $("#dAns").classList.add("on");
    $("#dRate").hidden = false;
  }

  /* ---------------- 本地记录 ---------------- */
  function loadStore() {
    try { return JSON.parse(localStorage.getItem(LSK)) || { wrong: [] }; }
    catch (e) { return { wrong: [] }; }
  }
  function saveStore(s) { try { localStorage.setItem(LSK, JSON.stringify(s)); } catch (e) { } }
  function renderWrong() {
    var s = loadStore();
    if (!s.wrong.length) {
      $("#wrongRoot").innerHTML = '<div class="empty">还没有记录。默写后点「模糊」「忘了」，会攒在这里。</div>';
      return;
    }
    $("#wrongRoot").innerHTML = s.wrong.map(function (w) {
      return '<div class="wi"><span style="font-weight:700">' + esc(w.year) + "</span>" +
        "<span>" + esc(w.theme) + "</span>" +
        '<span style="color:var(--faint);margin-left:8px">' + esc(w.date) + "</span>" +
        '<span class="lv ' + (w.lv === "忘了" ? "no" : "") + '">' + esc(w.lv) + "</span></div>";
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
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fb);
    else fb();
  }

  /* ---------------- 初始化 ---------------- */
  function init() {
    $$("#nav button").forEach(function (b) {
      b.addEventListener("click", function () {
        $$("#nav button").forEach(function (x) { x.classList.toggle("on", x === b); });
        $$(".view").forEach(function (v) { v.classList.toggle("on", v.id === "v-" + b.dataset.v); });
        window.scrollTo(0, 0);
      });
    });

    $$("#tplTabs button[data-t]").forEach(function (b) {
      b.addEventListener("click", function () {
        $$("#tplTabs button[data-t]").forEach(function (x) { x.classList.toggle("on", x === b); });
        renderTpl(b.dataset.t);
      });
    });

    $$("#subTabs button").forEach(function (b) {
      b.addEventListener("click", function () {
        $$("#subTabs button").forEach(function (x) { x.classList.toggle("on", x === b); });
        $$(".pane").forEach(function (p) {
          p.classList.toggle("on", p.id === "pane-" + b.dataset.pane);
        });
        window.scrollTo(0, 0);
      });
    });

    ["pastTabs", "predTabs"].forEach(function (id) {
      $$("#" + id + " button").forEach(function (b) {
        b.addEventListener("click", function () {
          $$("#" + id + " button").forEach(function (x) { x.classList.toggle("on", x === b); });
          var k = b.dataset.p;
          var pre = id === "pastTabs" ? "#past" : "#pred";
          $(pre + "Big").hidden = k !== "big";
          $(pre + "Small").hidden = k !== "small";
        });
      });
    });

    $("#printBtn").addEventListener("click", function () { window.print(); });
    $("#copyBtn").addEventListener("click", function () {
      var txt;
      if (window.TP && window.TP[state.tpl]) {
        txt = window.FRAME[state.tpl].map(function (f) { return f.t; }).join("\n");
      } else {
        txt = window.BLANK[state.tpl].lines.map(function (l) { return l.en; }).join("\n");
      }
      copy(txt, this);
    });

    $("#dNew").addEventListener("click", newDrill);
    $("#dShow").addEventListener("click", showDrill);
    $$("#dRate button").forEach(function (b) {
      b.addEventListener("click", function () {
        var s = loadStore();
        s.wrong.unshift({
          year: drill.seg.year, theme: drill.seg.theme, lv: b.dataset.lv,
          date: new Date().toLocaleDateString("zh-CN")
        });
        s.wrong = s.wrong.slice(0, 60);
        saveStore(s); renderWrong(); newDrill();
      });
    });
    $("#wrongClear").addEventListener("click", function () {
      if (!confirm("清空复习清单？")) return;
      saveStore({ wrong: [] }); renderWrong();
    });

    window.addEventListener("scroll", function () {
      $("#toTop").classList.toggle("on", (window.scrollY || 0) > 600);
    }, { passive: true });
    $("#toTop").addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

    renderTpl("pic");
    renderSkel();
    renderMenu();
    renderBank();
    renderPast();
    renderPred();
    newDrill();
    renderWrong();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
