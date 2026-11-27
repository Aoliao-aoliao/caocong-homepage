// 按钮渲染脚本：一般不需要修改。要增删网站请改 sites.js
(function () {
  var ICONS = {
    github: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z",
    server: "M12 2C6.48 2 2 6.48 2 12c0 1.54.31 3.03.87 4.38l1.41-1.41C3.5 14.07 3 13.08 3 12c0-4.97 4.03-9 9-9s9 4.03 9 9-4.03 9-9 9c-1.08 0-2.07-.5-2.97-1.28l-1.41 1.41C9.97 21.69 11.46 22 13 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 5c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0 8c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z",
    bilibili: "M17.813 4.653h.854c1.51.054 2.769.578 3.773 1.574 1.004.995 1.524 2.249 1.56 3.76v7.36c-.036 1.51-.556 2.769-1.56 3.773s-2.262 1.524-3.773 1.56H5.333c-1.51-.036-2.769-.556-3.773-1.56S.036 18.858 0 17.347v-7.36c.036-1.511.556-2.765 1.56-3.76 1.004-.996 2.262-1.52 3.773-1.574h.774l-1.174-1.12a1.234 1.234 0 0 1-.373-.906c0-.356.124-.658.373-.907l.027-.027c.267-.249.573-.373.92-.373.347 0 .653.124.92.373L9.653 4.44c.071.071.134.142.187.213h4.267a.836.836 0 0 1 .16-.213l2.853-2.747c.267-.249.573-.373.92-.373.347 0 .662.151.929.4.267.249.391.551.391.907 0 .355-.124.657-.373.906zM5.333 7.24c-.746.018-1.373.276-1.88.773-.506.498-.769 1.13-.786 1.894v7.52c.017.764.28 1.395.786 1.893.507.498 1.134.756 1.88.773h13.334c.746-.017 1.373-.275 1.88-.773.506-.498.769-1.129.786-1.893v-7.52c-.017-.765-.28-1.396-.786-1.894-.507-.497-1.134-.755-1.88-.773zM8 11.107c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c0-.373.129-.689.386-.947.258-.257.574-.386.947-.386zm8 0c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c.017-.391.15-.711.4-.96.249-.249.56-.373.933-.373Z",
    blog: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
    cloud: "M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z",
    image: "M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z",
    compass: "M12 10.9c-.61 0-1.1.49-1.1 1.1s.49 1.1 1.1 1.1c.61 0 1.1-.49 1.1-1.1s-.49-1.1-1.1-1.1zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm2.19 12.19L6 18l3.81-8.19L18 6l-3.81 8.19z",
    chart: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z",
    music: "M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z",
    link: "M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z",
    telegram: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z",
    card: "M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z",
    clock: "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z",
    apps: "M13 13v8h8v-8h-8zM3 21h8v-8H3v8zM3 3v8h8V3H3zm13.66-1.31L11 7.34 16.66 13l5.66-5.66-5.66-5.65z",
    home: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",
    mail: "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z",
    star: "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z",
    code: "M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z",
    play: "M8 5v14l11-7z",
    chat: "M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z",
    folder: "M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z",
    heart: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
    download: "M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z",
    book: "M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z",
    lock: "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"
  };
  var box = document.currentScript.previousElementSibling.previousElementSibling;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var C = " data-astro-cid-zamss57n";
  var n = 0;
  var button = function (s, span) {
    var i = n++;
    var color = s.color || ["orange", "pink", "amber", "rose", "purple"][i % 5];
    return '<a href="' + esc(s.url) + '"' + (s.desc ? ' title="' + esc(s.desc) + '" aria-label="' + esc(s.desc) + '"' : '') + ' target="_blank" rel="noopener noreferrer" class="social-link glow-on-hover flex items-center gap-2 md:gap-3 px-4 md:px-6 py-2 md:py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 transition-all duration-300 group hover:scale-105 hover:shadow-lg text-sm md:text-base glow-c-' + color + '" style="animation-delay: ' + (i * 0.1).toFixed(1) + 's' + (span ? ';--span:' + span : '') + '" data-magnetic' + C + '>' +
      '<svg class="w-5 h-5 md:w-6 md:h-6 fill-current text-gray-300 group-hover:text-white transition-colors relative z-10 icon-bounce" viewBox="0 0 24 24"' + C + '><path d="' + (ICONS[s.icon] || ICONS.link) + '"' + C + '></path></svg>' +
      '<span class="text-gray-300 group-hover:text-white font-medium transition-colors relative z-10"' + C + '> ' + esc(s.name) + ' </span>' + (s.dot ? '<span class="site-dot" aria-hidden="true"></span>' : '') +
      '<svg class="w-4 h-4 text-gray-400 group-hover:text-white opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-1 transition-all duration-300 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"' + C + '><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"' + C + '></path></svg></a>';
  };
  box.classList.add("sites-box");
  var LINE = '<div class="sites-divider w-full h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>';
  var itemsOf = function (g) { return Array.isArray(g) ? g : (g.items || []); };
  // 把 len 个按钮平均分成 rows 行，返回每个按钮在 12 格里占几格（电脑端用）
  var spansFor = function (len, rows) {
    var out = [], left = len;
    for (var r = rows; r > 0; r--) { var size = Math.ceil(left / r); for (var k = 0; k < size; k++) out.push(12 / size); left -= size; }
    return out;
  };
  var grid = function (items, rows, extra) {
    var len = items.length, cls = " sites-grid--" + len, spans = [];
    if (len >= 3) { cls = " sites-grid--auto"; spans = spansFor(len, Math.min(len, Math.max(rows || 0, Math.ceil(len / 4)))); }
    return '<div class="sites-grid' + cls + (extra || "") + '">' + items.map(function (s, k) { return button(s, spans[k]); }).join("") + '</div>';
  };

  // 带小标题的组有两个或以上时，做成标签切换：一次只显示一组。否则沿用“分割线 + 小标题”全部摊开。
  var tabs = SITES.filter(function (g) { return !Array.isArray(g) && g.title; });
  var useTabs = tabs.length >= 2;
  // 各标签的行数取齐，切换时卡片高度不变：电脑端每行最多 4 个，手机端每行最多 2 个
  var rowsPc = Math.max.apply(null, tabs.map(function (g) { return Math.ceil(itemsOf(g).length / 4); }).concat(1));
  var rowsMb = Math.max.apply(null, tabs.map(function (g) { return Math.ceil(itemsOf(g).length / 2); }).concat(1));
  var html = "", first = true;
  SITES.forEach(function (group) {
    if (useTabs && tabs.indexOf(group) >= 0) return;
    var head = group.title ? '<div class="sites-divider sites-title"><span>' + esc(group.title) + '</span></div>' : (first ? "" : LINE);
    html += head + grid(itemsOf(group));
    first = false;
  });
  if (useTabs) {
    html += '<div class="sites-divider sites-tabs"><div class="sites-seg" role="tablist"><span class="sites-seg-thumb" aria-hidden="true">' + tabs.map(function (g, t) {
      return '<i class="sites-tint-' + (t % 3) + (t ? "" : " is-active") + '"></i>';
    }).join("") + '</span>' + tabs.map(function (g, t) {
      return '<button type="button" class="sites-tab sites-tint-' + (t % 3) + (t ? "" : " is-active") + '" role="tab" aria-selected="' + (t ? "false" : "true") + '">' +
        (ICONS[g.icon] ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICONS[g.icon] + '"></path></svg>' : '') +
        '<span>' + esc(g.title) + '</span><span class="sites-tab-count">' + itemsOf(g).length + '</span></button>';
    }).join("") + '</div></div><div class="sites-panels">' + tabs.map(function (g, t) {
      return grid(itemsOf(g), rowsPc, " sites-panel" + (t ? "" : " is-active"));
    }).join("") + '</div>';
  }
  box.innerHTML = html;
  if (useTabs) {
    var seg = box.querySelector(".sites-seg"), thumb = box.querySelector(".sites-seg-thumb"), holder = box.querySelector(".sites-panels");
    var btns = box.querySelectorAll(".sites-tab"), panels = box.querySelectorAll(".sites-panel"), tints = thumb.querySelectorAll("i");
    var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };
    var current = 0;
    var mobile = window.matchMedia("(max-width: 767px)");
    // 滑块移到当前标签下面
    var placeThumb = function () {
      var b = btns[current];
      thumb.style.width = b.offsetWidth + "px";
      thumb.style.transform = "translateX(" + b.offsetLeft + "px)";
    };
    // 手机端各组行数不同：卡片高度跟着当前这组变。先按最高的那组给外层留好位置，这样切换时上面的内容不会跟着跳。
    var fit = function (reserve) {
      var card = box.closest ? box.closest(".glass-card") : null, wrap = card && card.parentElement;
      if (!mobile.matches) { holder.style.height = ""; if (wrap) wrap.style.minHeight = ""; return; }
      if (reserve && wrap) { holder.style.height = ""; wrap.style.minHeight = ""; wrap.style.minHeight = wrap.offsetHeight + "px"; }
      holder.style.height = panels[current].offsetHeight + "px";
    };
    var select = function (t) {
      current = t;
      each(btns, function (x, k) { x.classList.toggle("is-active", k === t); x.setAttribute("aria-selected", k === t ? "true" : "false"); });
      each(panels, function (x, k) { x.classList.toggle("is-active", k === t); });
      each(tints, function (x, k) { x.classList.toggle("is-active", k === t); });
      seg.classList.add("is-touched");
      placeThumb(); fit(false);
    };
    each(btns, function (b, t) { b.addEventListener("click", function () { select(t); }); });
    var refresh = function () { placeThumb(); fit(true); };
    refresh();
    requestAnimationFrame(function () { seg.classList.add("is-ready"); });
    window.addEventListener("load", refresh);
    window.addEventListener("resize", refresh);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
  }
})();
