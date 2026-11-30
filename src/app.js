/* ============================================================
   交互 v5 · 两个页面：模板 / 真题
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
  var state = { tpl: "pic" };

  /* ---------- 分句渲染：骨架红 + 内容黑 ---------- */
  function segHTML(seg) {
    var frames = window.FRAME[seg.type];
    var fi = 0, paras = {};
    frames.forEach(function (f) {
      var parts = f.t.split("{}");
      var need = parts.length - 1;
      var vals = [], miss = false;
      for (var i = 0; i < need; i++) {
        var v = seg.fills[fi++];
        if (v == null) { miss = true; break; }
        vals.push(v);
      }
      if (miss) { fi += (need - vals.length - 1); return; }
      var html = "";
      for (var j = 0; j < parts.length; j++) {
        html += '<span class="fr">' + esc(parts[j]) + "</span>";
        if (j < vals.length) html += '<span class="ct">' + esc(vals[j]) + "</span>";
      }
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
    var frames = window.FRAME[seg.type], fi = 0, cur = [];
    frames.forEach(function (f) {
      var parts = f.t.split("{}"), need = parts.length - 1, vals = [], miss = false;
      for (var i = 0; i < need; i++) {
        var v = seg.fills[fi++];
        if (v == null) { miss = true; break; }
        vals.push(v);
      }
      if (miss) { fi += (need - vals.length - 1); return; }
      var s = parts[0];
      for (var j = 0; j < vals.length; j++) s += vals[j] + parts[j + 1];
      cur.push(s);
    });
    return cur.join("\n\n");
  }

  function countWords(s) {
    return s.replace(/\n+/g, " ").trim().split(/\s+/).filter(Boolean).length;
  }

  /* ---------------- 模板：新框架（12 句位 × 2 写法） ---------------- */
  function renderTP(key) {
    var t = window.TP[key], frames = window.FRAME[key];
    var fixed = 0, blanks = 0;
    frames.forEach(function (f) {
      blanks += (f.t.match(/\{\}/g) || []).length;
      fixed += f.t.replace(/\{\}/g, " ").trim().split(/\s+/).filter(Boolean).length;
    });

    var html = '<div class="tpl"><h2 class="tpl-t">' + esc(t.name) + "</h2>" +
      '<p class="tpl-s">12 个句位 · 每句位 2 个写法 · 固定 ' + fixed + " 词 + " + blanks + " 个空</p>" +
      '<div class="budget">每空 6–8 词 → 全文约 <b>' + (fixed + blanks * 6) + "–" + (fixed + blanks * 8) +
      "</b> 词（要求 160–200）。① 和 ② 任选一套，混用也可以，只要每段内部统一。</div>";

    var lastP = null;
    t.positions.forEach(function (pos, idx) {
      if (pos.p !== lastP) { html += '<div class="psec">第 ' + pos.p + " 段</div>"; lastP = pos.p; }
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
  }

  /* ---------------- 模板：书信 / 通知（旧填空式，仍在使用） ---------------- */
  function renderBLANK(key) {
    var b = window.BLANK[key];
    var fixed = 0, blanks = 0;
    b.lines.forEach(function (l) {
      blanks += (l.en.match(/______/g) || []).length;
      fixed += l.en.replace(/______/g, " ").trim().split(/\s+/).filter(Boolean).length;
    });
    var minW = Math.max(1, Math.ceil((90 - fixed) / Math.max(blanks, 1)));

    var html = '<div class="tpl"><h2 class="tpl-t">' + esc(b.title) + "</h2>" +
      '<p class="tpl-s">' + esc(b.sub) + "</p>";
    if (b.note) html += '<div class="tpl-note">' + esc(b.note) + "</div>";
    html += '<div class="budget">固定 <b>' + fixed + "</b> 词 + <b>" + blanks +
      "</b> 个空 → 每空至少 <b>" + minW + "</b> 词，全文约 <b>" + (fixed + blanks * minW) + "</b> 词起（要求约 100）。</div>";

    var lastP = null, names = b.secNames || {};
    b.lines.forEach(function (l) {
      if (l.p !== lastP) {
        if (l.p >= 1) html += '<div class="psec">' + esc(names[l.p] || ("第 " + l.p + " 段")) + "</div>";
        lastP = l.p;
      }
      var en = esc(l.en).replace(/______/g, '<span class="blk"></span>').replace(/\n/g, "<br>");
      html += '<div class="tl"><span class="tl-no">' + String(l.no).padStart(2, "0") + "</span><div>" +
        '<div class="tl-en">' + en + (l.must === false ? '<span class="tag op">可选</span>' : "") + "</div>" +
        '<div class="tl-cn">' + esc(l.zh).replace(/\n/g, "<br>") + "</div>" +
        (l.fill ? '<div class="tl-tip">填：' + esc(l.fill) + "</div>" : "") +
        (l.warn ? '<div class="tl-warn">⚠ ' + esc(l.warn) + "</div>" : "") +
        "</div></div>";
    });
    html += "</div>";
    $("#tplRoot").innerHTML = html;
    state.tpl = key;
  }

  function renderTpl(key) {
    if (window.TP && window.TP[key]) return renderTP(key);
    return renderBLANK(key);
  }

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

  /* ---------------- 真题 ---------------- */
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
      '<div class="foot"><button class="btn copy-seg" data-id="' + esc(seg.id) + '">复制这篇</button></div>' +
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
      '<div class="foot"><button class="btn copy-seg" data-id="' + esc(l.id) + '">复制这封</button></div>' +
      "</div></div>";
  }

  function renderPast() {
    var order = { pic: 0, two: 1, chart: 2, picChart: 3 };
    var big = window.SEG.slice().sort(function (a, b) { return (order[a.type] || 9) - (order[b.type] || 9); });
    $("#pastBig").innerHTML = big.map(function (s, i) { return segCard(s, i === 0); }).join("");
    $("#pastSmall").innerHTML = window.SEGL.map(function (l) { return letterCard(l); }).join("");

    $$(".ch").forEach(function (h) {
      h.addEventListener("click", function () { h.parentNode.classList.toggle("open"); });
    });
    $$(".copy-seg").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.dataset.id, txt = "";
        window.SEG.concat(window.SEGL).forEach(function (x) { if (x.id === id) txt = segPlain(x); });
        if (txt) copy(txt, b);
      });
    });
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
        $$(".pane").forEach(function (p) { p.classList.toggle("on", p.id === "pane-" + b.dataset.pane); });
        window.scrollTo(0, 0);
      });
    });

    $$("#pastTabs button").forEach(function (b) {
      b.addEventListener("click", function () {
        $$("#pastTabs button").forEach(function (x) { x.classList.toggle("on", x === b); });
        var k = b.dataset.p;
        $("#pastBig").hidden = k !== "big";
        $("#pastSmall").hidden = k !== "small";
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

    window.addEventListener("scroll", function () {
      $("#toTop").classList.toggle("on", (window.scrollY || 0) > 600);
    }, { passive: true });
    $("#toTop").addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

    renderTpl("pic");
    renderMenu();
    renderPast();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
