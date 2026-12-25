(function () {
  "use strict";
  var S = window.SITE, $ = function (s) { return document.querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement, ar = false;
  var intl = S.whatsappCountryCode + S.whatsappLocal.replace(/\D/g, "").replace(/^0/, "");
  function t(pair) { return pair[ar ? 1 : 0]; }
  function waUrl(text) { return "https://wa.me/" + intl + "?text=" + encodeURIComponent(text); }

  // ---- Content lists: image id, [English, Arabic], ... ----
  var LOOKS = [
    ["1643383", ["Soft neutrals, dark floor", "درجات هادية وأرضية غامقة"], "living", "w8"],
    ["6301182", ["Brass and long curtains", "نحاس وستاير طويلة"], "living", ""],
    ["6283972", ["Black and white kitchen", "مطبخ أبيض وأسود"], "kitchen", "w5"],
    ["1648776", ["Charcoal with teal", "فحمي مع تركواز"], "living", "w7"],
    ["6782567", ["Quiet panelled bedroom", "غرفة نوم هادية ببانوهات"], "bed", "w7"],
    ["3316924", ["Warm light home office", "مكتب منزلي بإضاءة دافية"], "work", "w5"],
    ["6489083", ["Plum bed, linen walls", "سرير برقوقي وحيطان كتان"], "bed", ""],
    ["2089698", ["Open island kitchen", "مطبخ مفتوح بجزيرة"], "kitchen", "w8"],
    ["7534561", ["Classic rug, modern room", "سجادة كلاسيك وغرفة مودرن"], "living", "w6"],
    ["7018391", ["Blush and bronze bedroom", "غرفة نوم وردي وبرونز"], "bed", "w6"]
  ];
  var ROOMS = [
    ["276724", ["Living", "المعيشة"], ["Dark wood, wool, low light", "خشب غامق وصوف وإضاءة هادية"]],
    ["1571463", ["Dining", "السفرة"], ["Oak, linen, glass", "أرو وكتان وزجاج"]],
    ["6585757", ["Bedroom", "النوم"], ["Stone, walnut, sheer curtains", "حجر وجوز وستاير شفافة"]],
    ["6283972", ["Kitchen", "المطبخ"], ["Matt black, white lacquer", "أسود مطفي ولاكيه أبيض"]],
    ["3316924", ["Office", "المكتب"], ["Timber, warm strip light", "خشب وإضاءة دافية"]],
    ["6436774", ["Bathroom", "الحمام"], ["Marble, chrome", "رخام وكروم"]]
  ];
  var WALLS = [
    ["#ffffff", ["As it is", "الأصلي"]], ["#486b5a", ["Deep green", "أخضر غامق"]],
    ["#b5654a", ["Terracotta", "تيراكوتا"]], ["#5d7396", ["Dusk blue", "أزرق هادي"]],
    ["#cdb193", ["Sandstone", "رملي"]], ["#7c4a57", ["Plum", "برقوقي"]]
  ];
  var WALL_COLS = [["4352247", "1571468", "3705539", "2062426"], ["6782567", "6301182", "2082087", "1866149"], ["7534561", "3097112", "1643383", "6436774"], ["3705539", "6489083", "4352247", "2089698"]];
  var LINES = [["Rooms made <b>for living.</b>", "غرف معمولة <b>للحياة.</b>"], ["Sketch, sample, <b>build.</b>", "نرسم، نختار، <b>ننفذ.</b>"]];

  function img(id, alt) { return '<img src="img/' + id + '.webp" alt="' + (alt || "") + '" loading="lazy">'; }

  var filter = "all", wall = 1;
  function drawLooks() {
    $("#grid").classList.toggle("filtered", filter !== "all");
    $("#grid").innerHTML = LOOKS.filter(function (l) { return filter === "all" || l[2] === filter; }).map(function (l) {
      return '<button type="button" class="tile ' + l[3] + '" data-id="' + l[0] + '">' + img(l[0]) + "<span>" + t(l[1]) + "</span></button>";
    }).join("");
  }
  function drawWalls() {
    $("#swatches").innerHTML = WALLS.map(function (w, i) {
      return '<button type="button" data-i="' + i + '" aria-pressed="' + (i === wall) + '"><i style="background:' + (i ? w[0] : "#e2d9ca") + '"></i>' + t(w[1]) + "</button>";
    }).join("");
    $("#room").style.setProperty("--wall", WALLS[wall][0]);
    $("#paintcta").href = waUrl(ar ? "أهلاً، عجبني لون الحيطة ده: " + WALLS[wall][1][1] : "Hello, I like this wall colour: " + WALLS[wall][1][0]);
  }

  // ---- Language ----
  var tr = $$("[data-ar]");
  tr.forEach(function (el) { el._en = el.innerHTML; });
  function splitStatement() {
    var el = $("#statement");
    el.innerHTML = el.textContent.split(" ").map(function (w) { return "<span>" + w + "</span>"; }).join(" ");
    light();
  }
  function setLang(isAr) {
    ar = isAr;
    root.lang = ar ? "ar" : "en"; root.dir = ar ? "rtl" : "ltr";
    tr.forEach(function (el) { el.innerHTML = ar ? el.getAttribute("data-ar") : el._en; });
    var name = ar ? S.nameAr : S.name;
    $$("[data-name]").forEach(function (e) { e.textContent = name; });
    document.title = name + (ar ? " | تصميم داخلي في مصر" : " | Interior design in Egypt");
    var b = $("#lang"); b.textContent = ar ? "EN" : "ع"; b.style.fontSize = ar ? "15px" : ""; b.lang = ar ? "en" : "ar"; b.setAttribute("aria-label", ar ? "English" : "العربية");
    $$("a[data-whatsapp]").forEach(function (a) { a.href = waUrl(ar ? S.whatsappMessageAr : S.whatsappMessage); a.target = "_blank"; a.rel = "noopener"; });
    drawLooks(); drawWalls(); splitStatement();
    $("#rail").innerHTML = ROOMS.map(function (r) { return "<article>" + img(r[0]) + "<div><h3>" + t(r[1]) + "</h3><p>" + t(r[2]) + "</p></div></article>"; }).join("");
    var line = LINES.map(function (l) { return '<span dir="auto"><em style="font-style:normal">' + t(l) + '</em><svg><use href="#i-logo"/></svg></span>'; }).join("");
    $("#marquee").innerHTML = line.repeat(8);
    showStep();
  }
  $("#lang").onclick = function () {
    setLang(!ar);
    try { localStorage.setItem("lang", ar ? "ar" : "en"); } catch (e) {}
  };
  $$("[data-tel]").forEach(function (a) { a.textContent = S.whatsappLocal; a.href = "tel:+" + intl; });

  // ---- Header, menu, scroll ----
  var top = $("#top"), burger = $("#burger");
  function menu(open) { top.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); document.body.style.overflow = open ? "hidden" : ""; }
  burger.onclick = function () { menu(!top.classList.contains("open")); };
  $("#menu").onclick = function (e) { if (e.target.closest("a")) menu(false); };
  addEventListener("keydown", function (e) { if (e.key === "Escape") menu(false); });
  function light() {
    var w = $$("#statement span"), r = $("#statement").getBoundingClientRect();
    var p = (innerHeight * 0.9 - r.top) / (innerHeight * 0.45 + r.height * 0.5);
    w.forEach(function (s, i) { s.classList.toggle("on", i / w.length < p); });
  }
  function onScroll() { top.classList.toggle("solid", scrollY > innerHeight * 0.75); light(); }
  addEventListener("scroll", onScroll, { passive: true });

  // ---- Gallery ----
  $("#filters").onclick = function (e) {
    var b = e.target.closest("button"); if (!b) return;
    filter = b.dataset.f; press(this, b); drawLooks();
  };
  function press(group, b) { $$("button", group).forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); }
  var box = $("#box");
  $("#grid").onclick = function (e) {
    var b = e.target.closest(".tile"); if (!b) return;
    var cap = b.textContent; box.querySelector("img").src = "img/" + b.dataset.id + ".webp"; box.querySelector("img").alt = cap; box.querySelector("p").textContent = cap; box.showModal();
  };
  box.onclick = function (e) { if (e.target.tagName !== "IMG") box.close(); };

  // ---- Compare, light, paint ----
  $("#compare input").oninput = function () { $("#compare").style.setProperty("--x", this.value + "%"); };
  $("#light").onclick = function (e) { var b = e.target.closest("button"); if (!b) return; press(this, b); $("#compare").classList.toggle("eve", b.dataset.l === "eve"); };
  $("#swatches").onclick = function (e) { var b = e.target.closest("button"); if (!b) return; wall = +b.dataset.i; drawWalls(); $$("button", this)[wall].focus(); };
  $("#evening").onchange = function () { $("#room").classList.toggle("eve", this.checked); };

  // ---- Rooms rail ----
  function slide(d) { var r = $("#rail"); r.scrollBy({ left: d * (ar ? -1 : 1) * (r.firstElementChild.offsetWidth + 18), behavior: "smooth" }); }
  $("#prev").onclick = function () { slide(-1); }; $("#next").onclick = function () { slide(1); };
  $("#cols").innerHTML = WALL_COLS.map(function (c) { return "<div>" + c.concat(c).map(function (i) { return img(i); }).join("") + "</div>"; }).join("");

  // ---- Three-step form that opens WhatsApp ----
  var step = 0, steps = $$("[data-step]"), form = $("#form");
  function showStep() {
    steps.forEach(function (s, i) { s.hidden = i !== step; });
    $$(".prog i").forEach(function (p, i) { p.classList.toggle("on", i <= step); });
    $("#back").hidden = !step;
    $("#go").textContent = step < 2 ? t(["Next", "التالي"]) : t(["Continue on WhatsApp", "كمّل على واتساب"]);
  }
  $("#back").onclick = function () { step--; showStep(); };
  form.onsubmit = function (e) {
    e.preventDefault();
    if (step < 2) { step++; showStep(); return; }
    var f = form.elements, name = f.name.value.trim();
    $("#err").hidden = !!name; f.name.setAttribute("aria-invalid", !name);
    if (!name) { f.name.focus(); return; }
    function pick(n) { var i = form.querySelector("[name=" + n + "]:checked"); return ar ? i.dataset.v : i.value; }
    var rows = [[["Name", "الاسم"], name], [["Space", "المكان"], pick("type")], [["Size", "المساحة"], pick("size")], [["Area", "المنطقة"], f.area.value.trim()], [["Notes", "ملاحظات"], f.notes.value.trim()]];
    var msg = t(["Hello, I'd like to book a consultation.", "أهلاً، حابب أحجز استشارة."]) + "\n" + rows.filter(function (r) { return r[1]; }).map(function (r) { return t(r[0]) + ": " + r[1]; }).join("\n");
    location.href = waUrl(msg);
  };

  // ---- Start ----
  $("#year").textContent = new Date().getFullYear();
  var saved = null; try { saved = localStorage.getItem("lang"); } catch (e) {}
  var q = new URLSearchParams(location.search).get("lang");
  setLang((q || saved) === "ar"); onScroll();
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8%" });
    $$("main h2, .about .arch, .compare, .paint, .scope, .card").forEach(function (el) { el.classList.add("rv"); io.observe(el); });
  }
})();
