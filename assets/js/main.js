/* ============================================================================
   Yousef Salameh — portfolio interactions
   Needs: gsap + ScrollTrigger + Lenis (assets/vendor) and content.js
   ========================================================================== */
(() => {
  "use strict";

  /* ---------------------------------------------------------------- setup */
  const params = new URLSearchParams(location.search);
  let lang = params.get("lang") || safeGet("lang") || "ar";
  if (!SITE[lang]) lang = "ar";
  const T = SITE[lang];
  const RTL = lang === "ar";
  const root = document.documentElement;
  root.lang = lang;
  root.dir = RTL ? "rtl" : "ltr";
  document.title = T.meta.title;
  document.querySelector('meta[name="description"]').setAttribute("content", T.meta.description);

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wide = () => innerWidth >= 900;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const h = (tag, attrs = {}, html = "") => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (html) e.innerHTML = html; return e; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const get = path => path.split(".").reduce((o, k) => (o ? o[k] : undefined), T);
  const NS = "http://www.w3.org/2000/svg";
  const svg = (tag, attrs = {}) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>';
  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  T.nav.skip = RTL ? "تخطَّ إلى المحتوى" : "Skip to content";
  $$("[data-t]").forEach(el => { const v = get(el.dataset.t); if (v != null) el.textContent = v; });

  /* ---------------------------------------------------------------- logos */
  const toolByLogo = Object.fromEntries(SITE.tools.map(t => [t.logo, t]));
  // each logo file is checked once; until it loads (or if it is missing) a text badge stands in
  const logoState = {};             // slug -> "ok" | "missing" | "pending"
  const short = n => (n.length > 7 ? n.slice(0, 2) : n);
  function upgrade(slug) {
    $$(`[data-logo="${slug}"]`).forEach(el => {
      el.className = "logo " + (el.dataset.cls || ""); el.textContent = "";
      el.style.setProperty("--src", `url("${new URL(`assets/logos/${slug}.svg`, location.href).href}")`);
    });
  }
  function logo(slug, cls = "") {
    const name = (toolByLogo[slug] && toolByLogo[slug].name) || slug;
    const span = h("span", { class: "logo-text " + cls, role: "img", "aria-label": name, "data-logo": slug, "data-cls": cls });
    span.textContent = short(name);
    if (logoState[slug] === "ok") { upgrade(slug); span.className = "logo " + cls; span.textContent = ""; span.style.setProperty("--src", `url("${new URL(`assets/logos/${slug}.svg`, location.href).href}")`); }
    else if (!logoState[slug]) {
      logoState[slug] = "pending";
      const img = new Image();
      img.onload = () => { logoState[slug] = "ok"; upgrade(slug); };
      img.onerror = () => { logoState[slug] = "missing"; };
      img.src = `assets/logos/${slug}.svg`;
    }
    return span;
  }

  /* ---------------------------------------------------------------- language */
  const langBtn = $("#lang");
  langBtn.textContent = T.nav.lang;
  langBtn.setAttribute("aria-label", T.nav.langLabel);
  langBtn.addEventListener("click", () => {
    const next = lang === "ar" ? "en" : "ar";
    safeSet("lang", next);
    try { sessionStorage.setItem("scrollY", String(scrollY)); } catch (e) {}
    const u = new URL(location.href); u.searchParams.delete("lang"); location.href = u.toString();
  });

  /* ---------------------------------------------------------------- hero name */
  $$(".name-line").forEach(line => {
    line.innerHTML = [...line.textContent].map(c => `<span class="ch">${c === " " ? "&nbsp;" : esc(c)}</span>`).join("");
  });

  /* ---------------------------------------------------------------- manifesto */
  const mani = $("#manifesto");
  mani.innerHTML = T.manifesto.split(" ").map(w => `<span class="w">${esc(w)}</span>`).join(" ");
  const maniWords = $$(".w", mani);

  /* ---------------------------------------------------------------- principles */
  const pList = $("#principles");
  T.principles.items.forEach((it, i) => pList.append(h("li", { class: i ? "" : "is-on" }, `<h3>${esc(it.name)}</h3><p>${esc(it.text)}</p>`)));
  const ticks = h("div", { class: "principles-ticks", "aria-hidden": "true" }, T.principles.items.map((_, i) => `<i class="${i ? "" : "is-on"}"></i>`).join(""));
  pList.parentElement.append(ticks);
  let pIdx = 0;
  function setPrinciple(i) {
    if (i === pIdx) return; pIdx = i;
    $$("li", pList).forEach((li, k) => li.classList.toggle("is-on", k === i));
    $$("i", ticks).forEach((t, k) => t.classList.toggle("is-on", k <= i));
    const n = $("#pNum"); n.textContent = i + 1;
    if (!reduce) gsap.fromTo(n, { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .6, ease: "expo.out" });
  }

  /* ---------------------------------------------------------------- the system loop */
  const S = T.system, stages = S.stages, N = stages.length;
  const loop = $("#loop");
  const LS = 600, C = 300, R = 220;
  const lsvg = svg("svg", { viewBox: `0 0 ${LS} ${LS}`, role: "group", "aria-label": S.title });
  lsvg.append(svg("circle", { class: "ring", cx: C, cy: C, r: R + 52 }));
  lsvg.append(svg("circle", { class: "ring-dash", cx: C, cy: C, r: R }));
  // the progress arc runs the same way as the stage order (counter-clockwise in Arabic)
  const prog = svg("circle", { class: "ring-prog", cx: C, cy: C, r: R, transform: RTL ? `matrix(-1 0 0 1 ${LS} 0) rotate(-90 ${C} ${C})` : `rotate(-90 ${C} ${C})` });
  const circ = 2 * Math.PI * R;
  prog.setAttribute("stroke-dasharray", circ); prog.setAttribute("stroke-dashoffset", circ);
  lsvg.append(prog);
  lsvg.append(svg("circle", { class: "hub", cx: C, cy: C, r: 104 }));
  lsvg.append(svg("circle", { class: "hub-dash", cx: C, cy: C, r: 86 }));
  const hubName = svg("text", { class: "hub-name", x: C, y: C - 2 }); hubName.textContent = S.center;
  const hubSub = svg("text", { class: "hub-sub", x: C, y: C + 28 }); hubSub.textContent = S.centerSub.toUpperCase();
  lsvg.append(hubName, hubSub);
  const nodes = [];
  stages.forEach((st, i) => {
    let a = -Math.PI / 2 + (i / N) * Math.PI * 2;
    if (RTL) a = -Math.PI / 2 - (i / N) * Math.PI * 2;
    const x = C + R * Math.cos(a), y = C + R * Math.sin(a);
    const g = svg("g", { class: "node", tabindex: "0", role: "button", "aria-label": `${i + 1}. ${st.name}` });
    g.append(svg("circle", { cx: x, cy: y, r: 34 }));
    const t = svg("text", { x, y: y + 1 }); t.textContent = String(i + 1).padStart(2, "0"); g.append(t);
    const ca = Math.cos(a), side = Math.abs(ca) > .35;
    const lx = side ? x + Math.sign(ca) * 48 : x, ly = side ? y + 5 : y + Math.sin(a) * 58 + 5;
    const label = svg("text", { class: "node-label", x: lx, y: ly, style: side ? `text-anchor:${ca > 0 ? "start" : "end"}` : "" });
    label.textContent = st.name;
    lsvg.append(g, label);
    nodes.push({ g, label });
    const go = () => jumpStage(i);
    g.addEventListener("click", go);
    g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
  });
  loop.append(lsvg);

  const stageEl = $("#stage");
  let sIdx = -1;
  function renderStage(i) {
    const st = stages[i], L = S.labels;
    stageEl.innerHTML = `
      <div class="stage-top"><span class="stage-num">${String(i + 1).padStart(2, "0")}</span>
        <h3 class="stage-name">${esc(st.name)}<span class="stage-en">${esc(st.en)}</span></h3></div>
      <div class="effort">
        <div class="effort-row"><span>${esc(L.manual)}</span><div class="effort-bar"><i style="transform:scaleX(0)"></i></div><p class="effort-note">${esc(st.manual)}</p></div>
        <div class="effort-row effort-row--auto"><span>${esc(L.auto)}</span><div class="effort-bar"><i style="transform:scaleX(0)"></i></div><p class="effort-note">${esc(st.auto)}</p></div>
      </div>
      <div class="stage-cols"><div><h4>${esc(L.challenge)}</h4><p>${esc(st.challenge)}</p></div>
        <div><h4>${esc(L.solution)}</h4><p>${esc(st.solution)}</p></div></div>
      <div class="stage-meta">
        <div><h4 class="stage-sub">${esc(L.flow)}</h4><div class="flow">${st.flow.map(f => `<span>${esc(f)}</span>`).join(ARROW)}</div></div>
        <div><h4 class="stage-sub">${esc(L.tools)}</h4><div class="stage-tools"></div></div>
      </div>`;
    const tl = $(".stage-tools", stageEl);
    st.tools.forEach(s => { const d = h("span", { class: "tool-dot", title: (toolByLogo[s] || {}).name || s }); d.append(logo(s)); tl.append(d); });
    const bars = $$(".effort-bar i", stageEl);
    requestAnimationFrame(() => {
      bars[0].style.transition = bars[1].style.transition = "transform 1s cubic-bezier(.2,.7,.1,1) .15s";
      bars[0].style.transform = "scaleX(.92)"; bars[1].style.transform = `scaleX(${st.effort})`;
    });
  }
  function setStage(i, instant) {
    if (i === sIdx) return;
    sIdx = i;
    nodes.forEach((n, k) => { n.g.classList.toggle("is-on", k === i); n.g.classList.toggle("is-done", k < i); n.label.classList.toggle("is-on", k === i); });
    if (instant || reduce) { renderStage(i); return; }
    stageEl.classList.add("is-swapping");
    setTimeout(() => { renderStage(i); stageEl.classList.remove("is-swapping"); }, 220);
  }
  function setRing(p) { prog.setAttribute("stroke-dashoffset", circ * (1 - Math.max(0, Math.min(1, p)))); }
  let systemST = null;
  function jumpStage(i) {
    if (systemST && systemST.isActive !== undefined && systemST.end > systemST.start) {
      const y = systemST.start + ((i + .5) / N) * (systemST.end - systemST.start);
      lenis ? lenis.scrollTo(y, { duration: 1.1 }) : scrollTo({ top: y, behavior: "smooth" });
    } else { setStage(i); setRing((i + 1) / N); }
  }
  setStage(0, true); setRing(1 / N);

  /* ---------------------------------------------------------------- demo */
  const D = T.demo;
  const GRAPHS = {
    publish: { nodes: [["googlesheets", "Sheets", 120, 230], ["googledrive", "Drive", 300, 230], ["make", "Make", 500, 230], ["youtube", "YouTube", 820, 70], ["instagram", "Instagram", 820, 180], ["tiktok", "TikTok", 820, 290], ["telegram", "Telegram", 820, 400]],
      edges: [[0, 1], [1, 2], [2, 3], [2, 4], [2, 5], [2, 6], [2, 0, "back"]],
      steps: [{ pulse: 0 }, { edges: [0] }, { edges: [1] }, { edges: [2] }, { edges: [3] }, { edges: [4] }, { edges: [5] }, { edges: [6] }] },
    leads: { nodes: [["instagram", "Instagram", 140, 120], ["googleforms", "Forms", 140, 340], ["make", "Make", 430, 230], ["googlesheets", "Sheets", 680, 230], ["gmail", "Gmail", 880, 230]],
      edges: [[0, 2], [1, 2], [2, 3], [3, 4]],
      steps: [{ edges: [0] }, { edges: [1] }, { pulse: 2 }, { pulse: 2 }, { edges: [2] }, { edges: [3] }] },
    research: { nodes: [["make", "Make", 120, 230], ["apify", "Apify", 320, 230], ["claude", "Claude", 560, 120], ["googlegemini", "Gemini", 560, 340], ["googlesheets", "Sheets", 840, 230]],
      edges: [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4]],
      steps: [{ pulse: 0 }, { edges: [0] }, { edges: [1, 2] }, { pulse: 2 }, { edges: [3, 4] }, { pulse: 4 }] },
    report: { nodes: [["youtube", "YouTube", 130, 90], ["instagram", "Instagram", 130, 230], ["tiktok", "TikTok", 130, 370], ["googlesheets", "Sheets", 420, 230], ["claude", "Claude", 640, 230], ["gmail", "Gmail", 860, 230]],
      edges: [[0, 3], [1, 3], [2, 3], [3, 4], [4, 5]],
      steps: [{ edges: [0] }, { edges: [1] }, { edges: [2] }, { pulse: 3 }, { edges: [3] }, { edges: [4] }] }
  };
  const graphEl = $("#demoGraph"), logEl = $("#demoLog"), runBtn = $("#demoRun"), stateEl = $("#demoState"), opsEl = $("#demoOps"), tabsEl = $("#demoTabs");
  let current = D.scenarios[0].id, running = false, runToken = 0, gNodes = [], gEdges = [];
  D.scenarios.forEach((sc, i) => {
    const b = h("button", { class: "chip", type: "button", role: "tab", "aria-selected": i ? "false" : "true", "aria-pressed": i ? "false" : "true" });
    b.textContent = sc.name;
    b.addEventListener("click", () => { if (current === sc.id) return; current = sc.id; $$(".chip", tabsEl).forEach(x => { x.setAttribute("aria-pressed", x === b); x.setAttribute("aria-selected", x === b); }); drawGraph(); });
    tabsEl.append(b);
  });
  function setState(s) {
    const box = stateEl.parentElement;
    box.classList.toggle("is-running", s === "run"); box.classList.toggle("is-done", s === "done");
    stateEl.textContent = s === "run" ? D.running : s === "done" ? D.done : D.idle;
    runBtn.textContent = s === "run" ? D.running + "…" : s === "done" ? D.replay : D.run;
    runBtn.disabled = s === "run";
  }
  function edgePath(a, b, back) {
    if (back) return `M ${a.x} ${a.y + 38} C ${a.x} 448, ${b.x} 448, ${b.x} ${b.y + 38}`;
    const mx = (a.x + b.x) / 2;
    return `M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
  }
  function drawGraph() {
    runToken++; running = false;
    const G = GRAPHS[current];
    graphEl.innerHTML = "";
    const s = svg("svg", { viewBox: "0 0 1000 460", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": D.scenarios.find(x => x.id === current).name });
    const pts = G.nodes.map(n => ({ x: RTL ? 1000 - n[2] : n[2], y: n[3] }));
    gEdges = G.edges.map(([a, b, back]) => {
      const d = edgePath(pts[a], pts[b], back);
      const base = svg("path", { class: "edge", d });
      const live = svg("path", { class: "edge-live", d });
      s.append(base, live);
      const len = live.getTotalLength();
      live.style.strokeDasharray = len; live.style.strokeDashoffset = len;
      return { base, live, len, to: b };
    });
    gNodes = G.nodes.map((n, i) => {
      const p = pts[i];
      const g = svg("g", { class: "mod" });
      g.append(svg("circle", { class: "bg", cx: p.x, cy: p.y, r: 38 }));
      const fo = svg("foreignObject", { x: p.x - 16, y: p.y - 16, width: 32, height: 32 });
      const wrap = h("div", { style: "width:32px;height:32px;display:grid;place-items:center;color:#F5F1EA" });
      wrap.append(logo(n[0])); fo.append(wrap); g.append(fo);
      const t = svg("text", { x: p.x, y: p.y + 62 }); t.textContent = n[1]; g.append(t);
      s.append(g);
      return { g, p };
    });
    graphEl.append(s);
    logEl.innerHTML = `<li class="is-empty">${esc(D.idle)}…</li>`;
    opsEl.textContent = "0";
    setState("idle");
  }
  function pulse(n) { if (!n) return; n.g.classList.add("is-hit"); setTimeout(() => { n.g.classList.remove("is-hit"); n.g.classList.add("is-done"); }, 420); }
  function travel(e, token) {
    return new Promise(res => {
      const s = graphEl.querySelector("svg");
      const dot = svg("circle", { class: "packet", r: 7 }); s.append(dot);
      const dur = reduce ? 1 : 620, t0 = performance.now();
      (function step(now) {
        if (token !== runToken) { dot.remove(); return res(); }
        const k = Math.min(1, (now - t0) / dur), ease = 1 - Math.pow(1 - k, 3);
        const pt = e.live.getPointAtLength(e.len * ease);
        dot.setAttribute("cx", pt.x); dot.setAttribute("cy", pt.y);
        e.live.style.strokeDashoffset = e.len * (1 - ease);
        if (k < 1) requestAnimationFrame(step); else { dot.remove(); pulse(gNodes[e.to]); res(); }
      })(t0);
    });
  }
  const wait = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));
  async function run() {
    if (running) return;
    drawGraph();
    const token = runToken, G = GRAPHS[current], logs = D.scenarios.find(x => x.id === current).logs;
    running = true; setState("run"); logEl.innerHTML = "";
    const t0 = performance.now(); let ops = 0;
    for (let i = 0; i < G.steps.length; i++) {
      if (token !== runToken) return;
      const st = G.steps[i];
      if (st.pulse != null) { pulse(gNodes[st.pulse]); await wait(450); }
      if (st.edges) await Promise.all(st.edges.map(k => travel(gEdges[k], token)));
      if (token !== runToken) return;
      const secs = ((performance.now() - t0) / 1000).toFixed(1);
      const li = h("li", {}, `<time>${secs}s</time><span>${esc(logs[i] || "")}</span>`);
      logEl.append(li);
      while (logEl.children.length > 7) logEl.firstElementChild.remove();
      opsEl.textContent = String(++ops);
      await wait(180);
    }
    running = false; setState("done");
  }
  runBtn.addEventListener("click", run);
  drawGraph();

  /* ---------------------------------------------------------------- video pipeline */
  const V = T.video, vSteps = $("#videoSteps"), phone = $("#phone");
  V.steps.forEach((s, i) => {
    const li = h("li", { class: i ? "" : "is-on", tabindex: "0" }, `<h3>${esc(s.name)}<small dir="ltr">${esc(s.tag)}</small></h3><p>${esc(s.text)}</p>`);
    li.addEventListener("click", () => setVideo(i));
    li.addEventListener("keydown", e => { if (e.key === "Enter") setVideo(i); });
    vSteps.append(li);
  });
  const wave = $(".ph-wave", phone);
  for (let i = 0; i < 46; i++) {
    const b = h("i"); const cut = (i > 9 && i < 15) || (i > 27 && i < 32) || i > 42;
    if (cut) { b.className = "cut"; b.style.height = 8 + Math.random() * 8 + "%"; } else b.style.height = 22 + Math.abs(Math.sin(i * 1.7)) * 70 + "%";
    wave.append(b);
  }
  const sfx = $(".ph-sfx", phone);
  [12, 33, 58, 81].forEach(x => { const i = h("i"); i.style.left = x + "%"; sfx.append(i); });
  const cap = $(".ph-caption", phone);
  V.phone.caption.forEach((w, i) => cap.append(h("b", { class: i === 0 ? "is-key" : "" }, esc(w))));
  $(".ph-panel-card b", phone).textContent = V.phone.panel;
  $(".ph-done span", phone).textContent = V.phone.done;
  let vIdx = -1, capTimer = null, waveTimer = null;
  function setVideo(i) {
    if (i === vIdx) return; vIdx = i;
    phone.className = "phone s" + i;
    $$("li", vSteps).forEach((li, k) => li.classList.toggle("is-on", k === i));
    $("#phoneTag").textContent = V.steps[i].tag;
    $("#phoneStep").textContent = `${i + 1} / ${V.steps.length}`;
    clearTimeout(waveTimer); wave.classList.remove("is-cut");
    if (i === 1) waveTimer = setTimeout(() => wave.classList.add("is-cut"), reduce ? 0 : 700);
    if (i > 1) wave.classList.add("is-cut");
    clearInterval(capTimer);
    const bs = $$("b", cap);
    if (i >= 4) { let k = 0; const tick = () => { bs.forEach((b, j) => b.classList.toggle("is-on", j <= k)); k = (k + 1) % (bs.length + 1); }; tick(); if (!reduce) capTimer = setInterval(tick, 520); else bs.forEach(b => b.classList.add("is-on")); }
  }
  setVideo(0);

  /* ---------------------------------------------------------------- capabilities */
  const CP = T.caps, capList = $("#capsList"), capF = $("#capsFilters");
  CP.items.forEach(it => capList.append(h("li", { "data-cat": it.cat }, `<em>${esc(CP.filters[it.cat])}</em><b>${esc(it.name)}</b><span>${esc(it.text)}</span>`)));
  Object.entries(CP.filters).forEach(([k, v], i) => {
    const b = h("button", { class: "chip", type: "button", "aria-pressed": i ? "false" : "true" }); b.textContent = v;
    b.addEventListener("click", () => {
      $$(".chip", capF).forEach(x => x.setAttribute("aria-pressed", x === b));
      $$("li", capList).forEach(li => li.classList.toggle("is-dim", k !== "all" && li.dataset.cat !== k));
    });
    capF.append(b);
  });

  /* ---------------------------------------------------------------- tools orrery */
  const orrery = $("#orrery"), groupsEl = $("#toolGroups");
  const rings = [SITE.tools.filter(t => t.group === "platforms" || t.group === "design"), SITE.tools.filter(t => t.group === "auto"), SITE.tools.filter(t => t.group === "ai")];
  rings.forEach((list, r) => {
    const orb = h("div", { class: "orb" });
    list.forEach((t, i) => {
      const a = (i / list.length) * Math.PI * 2 + r * .6;
      const el = h("button", { class: "tool", type: "button", "data-group": t.group, "aria-label": t.name });
      el.style.left = 50 + 50 * Math.cos(a) + "%"; el.style.top = 50 + 50 * Math.sin(a) + "%";
      el.append(logo(t.logo)); el.append(h("span", { class: "tip" }, esc(t.name)));
      orb.append(el);
    });
    orrery.append(orb);
  });
  orrery.append(h("div", { class: "core", "aria-hidden": "true" }));
  Object.entries(T.tools.groups).forEach(([k, v], i) => {
    const b = h("button", { class: "chip", type: "button", "aria-pressed": i ? "false" : "true" }); b.textContent = v;
    b.addEventListener("click", () => {
      $$(".chip", groupsEl).forEach(x => x.setAttribute("aria-pressed", x === b));
      $$(".tool", orrery).forEach(t => { const on = k === "all" || t.dataset.group === k; t.classList.toggle("is-dim", !on); t.classList.toggle("is-lit", on && k !== "all"); });
    });
    groupsEl.append(b);
  });

  /* ---------------------------------------------------------------- contact */
  const CT = T.contact, cfg = SITE.contact, rows = $("#contactRows");
  const row = (k, href, text, extra) => { const li = h("li", {}, `<span class="k">${esc(k)}</span><a class="v" href="${esc(href)}" ${href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${esc(text)}</a>`); if (extra) li.append(extra); else li.append(h("span")); rows.append(li); };
  if (cfg.email) {
    const copy = h("button", { class: "copy", type: "button" }); copy.textContent = CT.copy;
    copy.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(cfg.email); } catch (e) { const ta = h("textarea"); ta.value = cfg.email; document.body.append(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
      copy.textContent = CT.copied; copy.classList.add("is-done");
      setTimeout(() => { copy.textContent = CT.copy; copy.classList.remove("is-done"); }, 1800);
    });
    row(CT.email, "mailto:" + cfg.email, cfg.email, copy);
  }
  if (cfg.whatsapp) row(CT.whatsapp, "https://wa.me/" + cfg.whatsapp, cfg.whatsappLabel || cfg.whatsapp);
  if (cfg.instagram) row(CT.instagram, "https://instagram.com/" + cfg.instagram, "@" + cfg.instagram);
  if (cfg.linkedin) row(CT.linkedin, cfg.linkedin, cfg.linkedin.replace(/^https?:\/\/(www\.)?/, ""));
  $("#year").textContent = new Date().getFullYear();

  /* ---------------------------------------------------------------- orbit canvas */
  const cv = $("#orbit"), cx = cv.getContext("2d");
  let W = 0, H = 0, DPR = 1;
  function size() { DPR = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0); }
  size(); addEventListener("resize", size);
  const STATES = {
    hero:       { x: .80, y: .86, r: .62, a: 1,   arc: .34 },
    manifesto:  { x: .50, y: .50, r: .95, a: .32, arc: .2 },
    principles: { x: .12, y: .52, r: .52, a: .65, arc: .3 },
    system:     { x: .50, y: .55, r: 1.25, a: .16, arc: .1 },
    demo:       { x: .92, y: .12, r: .42, a: .45, arc: .28 },
    video:      { x: .06, y: .88, r: .5,  a: .45, arc: .3 },
    caps:       { x: .50, y: 1.12, r: .75, a: .4, arc: .25 },
    tools:      { x: .50, y: .50, r: 1.35, a: .14, arc: .12 },
    contact:    { x: .96, y: .02, r: .62, a: 1,   arc: .34 }
  };
  const cur = { ...STATES.hero, arc: 0 }; let target = STATES.hero;
  const mouse = { x: .5, y: .5, sx: .5, sy: .5 };
  addEventListener("pointermove", e => { mouse.x = e.clientX / W; mouse.y = e.clientY / H; }, { passive: true });
  let tAcc = 0, last = performance.now(), visible = true;
  document.addEventListener("visibilitychange", () => { visible = !document.hidden; });
  function draw(now) {
    const dt = Math.min(50, now - last); last = now;
    if (visible) {
      tAcc += reduce ? 0 : dt * .00012;
      const k = 1 - Math.pow(.94, dt / 16.7);
      for (const p of ["x", "y", "r", "a", "arc"]) cur[p] += (target[p] - cur[p]) * k;
      mouse.sx += (mouse.x - mouse.sx) * .05; mouse.sy += (mouse.y - mouse.sy) * .05;
      const m = Math.min(W, H);
      const ox = cur.x * W + (mouse.sx - .5) * 36, oy = cur.y * H + (mouse.sy - .5) * 36;
      const R0 = cur.r * m;
      cx.clearRect(0, 0, W, H);
      cx.globalAlpha = cur.a;
      cx.lineWidth = 1;
      [1, .78, .56, .36].forEach((f, i) => {
        cx.beginPath(); cx.arc(ox, oy, R0 * f, 0, Math.PI * 2);
        if (i === 1) { cx.setLineDash([4, 9]); cx.strokeStyle = "rgba(232,71,43,.7)"; }
        else { cx.setLineDash([]); cx.strokeStyle = "rgba(245,241,234,.13)"; }
        cx.stroke();
      });
      cx.setLineDash([]);
      // ember arc on the outer ring
      const a0 = -2.3 + tAcc * 1.2;
      cx.beginPath(); cx.arc(ox, oy, R0, a0, a0 + cur.arc * Math.PI * 2);
      cx.strokeStyle = "#E8472B"; cx.lineWidth = 3; cx.lineCap = "round"; cx.stroke();
      // planets
      const dots = [[.78, 2.6 + tAcc * 3.1, 7, "#E8472B"], [.56, .4 - tAcc * 2.2, 4.5, "rgba(189,182,168,.9)"], [1, 4.1 + tAcc * 1.6, 4, "rgba(189,182,168,.7)"], [.36, 1.2 + tAcc * 4, 3.5, "rgba(232,71,43,.8)"]];
      dots.forEach(([f, ang, rad, col]) => { cx.beginPath(); cx.arc(ox + Math.cos(ang) * R0 * f, oy + Math.sin(ang) * R0 * f, rad, 0, Math.PI * 2); cx.fillStyle = col; cx.fill(); });
      cx.globalAlpha = 1;
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) target = STATES[e.target.dataset.orbit] || target; }), { rootMargin: "-45% 0px -45% 0px" });
  $$("[data-orbit]").forEach(s => io.observe(s));

  /* ---------------------------------------------------------------- cursor */
  const cursor = $(".cursor");
  if (matchMedia("(hover: hover)").matches && !reduce) {
    let x = -100, y = -100, tx = -100, ty = -100;
    addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; cursor.classList.add("is-on"); }, { passive: true });
    document.addEventListener("pointerleave", () => cursor.classList.remove("is-on"));
    (function follow() { x += (tx - x) * .22; y += (ty - y) * .22; cursor.style.transform = `translate(${x}px, ${y}px)`; requestAnimationFrame(follow); })();
    document.addEventListener("pointerover", e => cursor.classList.toggle("is-hover", !!e.target.closest("a, button, .node, .tool, .video-steps li")));
  }

  /* ---------------------------------------------------------------- scroll engine */
  gsap.registerPlugin(ScrollTrigger);
  let lenis = null;
  if (!reduce && typeof Lenis !== "undefined") {
    lenis = new Lenis({ lerp: .09, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
      const id = a.getAttribute("href"); if (id.length < 2) return;
      const el = $(id); if (!el) return; e.preventDefault(); lenis.scrollTo(el, { offset: id === "#top" ? 0 : -10, duration: 1.4 });
    }));
  }

  // hero: one orchestrated entrance, then the name eases away as you scroll
  const chars = $$(".name .ch");
  if (!reduce) {
    gsap.set(chars, { yPercent: 115, rotate: 8, opacity: 0 });
    gsap.set([".hero-foot", ".scroll-cue", ".top"], { opacity: 0 });
    const intro = gsap.timeline({ delay: .15 });
    intro.to(chars, { yPercent: 0, rotate: 0, opacity: 1, duration: 1.25, ease: "expo.out", stagger: .045 })
      .to(".hero-foot", { opacity: 1, duration: .9, ease: "power2.out" }, "-=.7")
      .to([".top", ".scroll-cue"], { opacity: 1, duration: .8 }, "-=.6");
    gsap.to(".name", { yPercent: -18, scale: .9, opacity: .15, ease: "none", transformOrigin: "left center",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  }

  // manifesto: words light up with the scroll
  ScrollTrigger.create({
    trigger: ".manifesto", start: "top 75%", end: "bottom 55%", scrub: reduce ? false : .3,
    onUpdate: s => { const n = Math.round(s.progress * maniWords.length); maniWords.forEach((w, i) => { w.style.opacity = i < n ? 1 : .14; }); }
  });
  if (reduce) maniWords.forEach(w => (w.style.opacity = 1));

  // pinned sequences (desktop, motion allowed)
  const mm = gsap.matchMedia();
  mm.add({ pin: "(min-width: 900px) and (prefers-reduced-motion: no-preference)" }, ctx => {
    if (!ctx.conditions.pin) { document.body.classList.add("static"); return; }
    document.body.classList.remove("static");
    ScrollTrigger.create({ trigger: ".principles-pin", start: "top top", end: "+=180%", pin: true, scrub: true,
      onUpdate: s => setPrinciple(Math.min(2, Math.floor(s.progress * 3 * .999))) });
    systemST = ScrollTrigger.create({ trigger: ".system-pin", start: "top top", end: "+=" + N * 70 + "%", pin: true, scrub: true,
      onUpdate: s => { setRing(s.progress); setStage(Math.min(N - 1, Math.floor(s.progress * N * .999))); } });
    return () => { systemST = null; };
  });

  // progress bar + active nav (created after the pins so their positions include the pinned scroll)
  const bar = $(".progress i");
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: s => { bar.style.transform = `scaleX(${s.progress})`; } });
  $$(".nav a").forEach(a => {
    const sec = $(a.getAttribute("href"));
    if (sec) ScrollTrigger.create({ trigger: sec, start: "top 50%", end: "bottom 50%", onToggle: s => a.classList.toggle("is-active", s.isActive) });
  });

  // video steps follow the scroll
  $$("li", vSteps).forEach((li, i) => ScrollTrigger.create({ trigger: li, start: "top 60%", end: "bottom 60%", onToggle: s => { if (s.isActive) setVideo(i); } }));

  // run the demo once when it comes into view
  ScrollTrigger.create({ trigger: "#demo", start: "top 55%", once: true, onEnter: () => run() });

  // quiet reveals: section titles only
  if (!reduce) $$(".sec-title, .contact-title").forEach(t => gsap.from(t, { y: 36, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: t, start: "top 85%" } }));

  // restore scroll after a language switch
  let restore = null; try { restore = sessionStorage.getItem("scrollY"); sessionStorage.removeItem("scrollY"); } catch (e) {}
  addEventListener("load", () => {
    ScrollTrigger.refresh();
    if (restore) { const y = +restore; lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y); }
  });
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
