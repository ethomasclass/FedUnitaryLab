/* The Centralization Dial: app logic. Content lives in data.js. */
(function () {
  "use strict";

  const STORE_KEY = "centralizationDial_v1";
  const TARGET_MIN = 25;
  const STEP_NAMES = ["Start", "Dossier", "Briefings", "Results", "Check", "Certificate"];
  const app = document.getElementById("app");

  // ---------- state ----------
  const params = new URLSearchParams(location.search);
  let S = load();
  if (params.get("reset") === "1") {
    S = null; clearStore();
    params.delete("reset");
    const qs = params.toString();
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : ""));
  }
  if (!S) S = fresh();

  function fresh() {
    return {
      name: "", countryId: null, screen: "start", idx: 0,
      unity: 60, eff: 60, decisions: [], pending: null, evidence: null,
      checks: [null, null, null], explain: "", startedAt: null, finishedAt: null
    };
  }
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) {} }
  function load() { try { return JSON.parse(localStorage.getItem(STORE_KEY)); } catch (e) { return null; } }
  function clearStore() { try { localStorage.removeItem(STORE_KEY); } catch (e) {} }

  const country = () => COUNTRIES.find(c => c.id === S.countryId);
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const clamp = v => Math.max(0, Math.min(100, v));

  // ---------- chrome: steps + clock ----------
  function stepIndex() {
    return { start: 0, dossier: 1, situation: 2, results: 3, check: 4, certificate: 5 }[S.screen] || 0;
  }
  function renderSteps() {
    const cur = stepIndex();
    document.getElementById("steps").innerHTML = STEP_NAMES.map((n, i) =>
      `<li class="${i < cur ? "done" : i === cur ? "current" : ""}">${n}</li>`).join("");
  }
  function tick() {
    const el = document.getElementById("clock");
    if (!S.startedAt) { el.textContent = `0:00 / ${TARGET_MIN}:00`; return; }
    const end = S.finishedAt || Date.now();
    const secs = Math.floor((end - S.startedAt) / 1000);
    const m = Math.floor(secs / 60), s = String(secs % 60).padStart(2, "0");
    el.textContent = `${m}:${s} / ${TARGET_MIN}:00`;
    el.classList.toggle("over", m >= TARGET_MIN);
  }
  setInterval(tick, 1000);

  function go(screen) { S.screen = screen; save(); render(); window.scrollTo(0, 0); }

  // ---------- dial SVG ----------
  // positions 1..5 map to angles -100..100 degrees (0 = straight up)
  const IMG = id => `assets/${id}.webp`;
  const angleFor = n => -100 + (n - 1) * 50;
  function dialSVG(value, interactive) {
    const cx = 130, cy = 130, r = 92;
    const ticks = [1, 2, 3, 4, 5].map(n => {
      const a = (angleFor(n) - 90) * Math.PI / 180;
      const x1 = cx + Math.cos(a) * (r + 6), y1 = cy + Math.sin(a) * (r + 6);
      const x2 = cx + Math.cos(a) * (r + 18), y2 = cy + Math.sin(a) * (r + 18);
      const lx = cx + Math.cos(a) * (r + 34), ly = cy + Math.sin(a) * (r + 34);
      const on = value === n;
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="tick ${on ? "on" : ""}"/>
        <g class="tick-hit ${on ? "on" : ""}" ${interactive ? `data-set="${n}" role="button" tabindex="-1" aria-label="Set dial to ${n}"` : ""}>
          <circle cx="${lx}" cy="${ly}" r="15"/><text x="${lx}" y="${ly + 5}" text-anchor="middle">${n}</text></g>`;
    }).join("");
    const rot = value ? angleFor(value) : 0;
    // arc gradient track
    const arc = (a0, a1) => {
      const p = a => { const t = (a - 90) * Math.PI / 180; return [cx + Math.cos(t) * r, cy + Math.sin(t) * r]; };
      const [x0, y0] = p(a0), [x1, y1] = p(a1);
      return `M ${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
    };
    const ridges = Array.from({ length: 36 }, (_, i) => {
      const t = (i * 10 - 90) * Math.PI / 180;
      return `<line x1="${cx + Math.cos(t) * 50}" y1="${cy + Math.sin(t) * 50}" x2="${cx + Math.cos(t) * 57}" y2="${cy + Math.sin(t) * 57}"/>`;
    }).join("");
    return `<svg class="dial ${interactive ? "live" : ""}" viewBox="-22 -24 304 238" role="${interactive ? "slider" : "img"}" aria-label="Centralization dial" aria-valuemin="1" aria-valuemax="5" aria-valuenow="${value || ""}">
      <defs><linearGradient id="dg" x1="0" x2="1"><stop offset="0" stop-color="var(--unitary)"/><stop offset="1" stop-color="var(--federal)"/></linearGradient><radialGradient id="kg" cx="40%" cy="30%" r="75%"><stop offset="0" stop-color="#4a5576"/><stop offset="1" stop-color="#151b2e"/></radialGradient></defs>
      <path d="${arc(-110, 110)}" class="track"/>
      <path d="${arc(-110, 110)}" class="track-color" stroke="url(#dg)"/>
      ${ticks}
      <g class="knob">
        <circle cx="${cx}" cy="${cy + 4}" r="60" class="knob-shadow"/>
        <circle cx="${cx}" cy="${cy}" r="58" class="knob-outer"/>
        <g class="knob-rot" style="transform: rotate(${rot}deg); transform-origin: ${cx}px ${cy}px">
          <g class="ridges">${ridges}</g>
          <circle cx="${cx}" cy="${cy}" r="46" class="knob-inner"/>
          <g class="pointer" style="opacity:${value ? 1 : .3}">
            <line x1="${cx}" y1="${cy - 26}" x2="${cx}" y2="${cy - 54}" />
            <circle cx="${cx}" cy="${cy - 54}" r="5"/>
          </g>
        </g>
        <ellipse cx="${cx - 14}" cy="${cy - 22}" rx="30" ry="16" class="knob-shine"/>
        <text x="${cx}" y="${cy + 9}" text-anchor="middle" class="knob-num">${value || "?"}</text>
      </g>
      ${interactive && !value ? `<text x="${cx}" y="${cy + 28}" text-anchor="middle" class="drag-hint">drag</text>` : ""}
      <text x="-6" y="206" class="end-lbl">More unitary</text>
      <text x="266" y="206" text-anchor="end" class="end-lbl">More federal</text>
    </svg>`;
  }

  // ---------- meters ----------
  function meters(prevU, prevE) {
    const bar = (label, val, prev, cls, hint) => {
      const d = prev == null ? 0 : val - prev;
      const delta = d === 0 ? "" : `<span class="delta ${d > 0 ? "up" : "down"}">${d > 0 ? "+" : ""}${d}</span>`;
      return `<div class="meter ${cls}" title="${hint}">
        <div class="meter-top"><span>${label}</span><span><b>${val}</b> ${delta}</span></div>
        <div class="meter-track"><div class="meter-fill" style="width:${val}%"></div></div>
        <div class="meter-hint">${hint}</div></div>`;
    };
    return `<div class="meters">
      ${bar("National Unity", S.unity, prevU, "unity", "Do regions feel heard, or are they pulling away?")}
      ${bar("Effectiveness", S.eff, prevE, "eff", "Is the response fast, consistent, and coordinated?")}
    </div>`;
  }

  // ---------- screens ----------
  function render() {
    renderSteps(); tick();
    ({ start: screenStart, dossier: screenDossier, situation: screenSituation,
       results: screenResults, check: screenCheck, certificate: screenCert }[S.screen] || screenStart)();
  }

  function screenStart() {
    app.innerHTML = `
    <section class="hero card">
      <div class="hero-text">
        <p class="eyebrow">Simulation Lab · about 25 minutes</p>
        <h1>You've just been named chief advisor to a real country.</h1>
        <p class="lead">Six crises are about to land on your desk. For each one, you'll turn the <b>Centralization Dial</b> to decide who handles it: the national government, the regions, or something in between. Use your country's geography and makeup to choose. Choose badly and your country either <b>pulls apart</b> or <b>grinds to a halt</b>.</p>
        <ol class="plan">
          <li><b>2 min</b> Get your country</li>
          <li><b>3 min</b> Read your dossier</li>
          <li><b>14 min</b> Handle six crises</li>
          <li><b>6 min</b> Results, reveal, and check questions</li>
        </ol>
        <label class="name-label" for="nm">Type your first and last name</label>
        <div class="name-row">
          <input id="nm" type="text" autocomplete="name" placeholder="First Last" value="${esc(S.name)}">
          <button class="btn primary" id="startBtn">Get my country</button>
        </div>
        <p class="err" id="err" hidden>Please type your full name first. It goes on your certificate.</p>
      </div>
      <div class="hero-dial">
        ${dialSVG(3, false)}
        <ul class="legend">${DIAL_LABELS.map(d => `<li><span class="num n${d.n}">${d.n}</span><div><b>${d.short}</b><br><small>${d.long}</small></div></li>`).join("")}</ul>
      </div>
    </section>`;
    const nm = document.getElementById("nm");
    nm.focus();
    const begin = () => {
      const v = nm.value.trim();
      if (v.split(/\s+/).length < 2) { document.getElementById("err").hidden = false; return; }
      S.name = v;
      if (!S.countryId) {
        const forced = COUNTRIES.find(c => c.id === (params.get("country") || "").toLowerCase());
        S.countryId = (forced || COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)]).id;
      }
      if (!S.startedAt) S.startedAt = Date.now();
      go("dossier");
    };
    document.getElementById("startBtn").onclick = begin;
    nm.onkeydown = e => { if (e.key === "Enter") begin(); };
  }

  function factsList(c, selectable) {
    return `<ul class="facts">${c.facts.map(f => `
      <li ${selectable ? `class="fact-pick ${S.evidence === f.id ? "picked" : ""}" data-fact="${f.id}" role="button" tabindex="0" aria-pressed="${S.evidence === f.id}"` : ""}>
        <span class="fact-lbl">${esc(f.label)}</span><span class="fact-txt">${esc(f.text)}</span></li>`).join("")}</ul>`;
  }

  function screenDossier() {
    const c = country();
    app.innerHTML = `
    <section class="card dossier" style="--cc:${c.color}">
      <div class="banner tall kenburns" style="background-image:url(${IMG(c.id)})">
        <div class="banner-text">
          <span class="stamp">CLASSIFIED</span>
          <p class="eyebrow">Briefing for Advisor ${esc(S.name)}</p>
          <h1>Your country: ${esc(c.name)}</h1>
          <p class="lead">${esc(c.tagline)}</p>
        </div>
      </div>
      <div class="inner">
      <p class="instruct">Read every fact below. During each crisis you'll have to <b>cite one of these facts</b> as evidence for your dial setting, and the dossier will stay on screen. Ask yourself: <i>Is ${esc(c.name)} big or small? Diverse or uniform? Are there regions that might want to break away?</i></p>
      ${factsList(c, false)}
      <div class="actions"><button class="btn primary" id="go">Start the briefings</button></div>
      </div>
    </section>`;
    document.getElementById("go").onclick = () => { S.idx = 0; S.pending = null; S.evidence = null; go("situation"); };
  }

  function evaluate(c, sit, val) {
    const [lo, hi] = c.ideal[sit.id];
    if (val < lo) return { dir: "central", off: lo - val };
    if (val > hi) return { dir: "regional", off: val - hi };
    return { dir: "fit", off: 0 };
  }

  // ---------- tactile dial ----------
  let audio = null;
  function detentClick(strong) {
    try { if (navigator.vibrate) navigator.vibrate(strong ? 14 : 6); } catch (e) {}
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const t = audio.currentTime, o = audio.createOscillator(), g = audio.createGain();
      o.type = "square"; o.frequency.setValueAtTime(strong ? 1400 : 2200, t);
      g.gain.setValueAtTime(strong ? .05 : .03, t); g.gain.exponentialRampToValueAtTime(.0001, t + .03);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .035);
    } catch (e) {}
  }
  const nearest = deg => Math.max(1, Math.min(5, Math.round((deg + 100) / 50) + 1));

  function wireDial(c) {
    const svg = app.querySelector(".dial.live");
    const rotG = svg.querySelector(".knob-rot");
    const num = svg.querySelector(".knob-num");
    let shown = S.pending;

    function paint(n) {
      svg.querySelectorAll(".tick-hit").forEach((g, i) => g.classList.toggle("on", i + 1 === n));
      svg.querySelectorAll(".tick").forEach((l, i) => l.classList.toggle("on", i + 1 === n));
      num.textContent = n || "?";
      svg.setAttribute("aria-valuenow", n || "");
      svg.querySelector(".pointer").style.opacity = n ? 1 : .3;
      const hint = svg.querySelector(".drag-hint"); if (hint) hint.remove();
      app.querySelectorAll(".opt").forEach((b, i) => { b.classList.toggle("sel", i + 1 === n); b.setAttribute("aria-pressed", i + 1 === n); });
      document.getElementById("lock").disabled = !(n && S.evidence);
    }
    function commit(n, animate) {
      if (animate) { rotG.style.transform = `rotate(${angleFor(n)}deg)`; }
      if (n !== S.pending) { S.pending = n; save(); }
      if (n !== shown) { detentClick(true); shown = n; }
      paint(n);
    }

    // drag / click anywhere on the dial
    const angleAt = e => {
      const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      const p = pt.matrixTransform(svg.getScreenCTM().inverse());
      const deg = Math.atan2(p.x - 130, -(p.y - 130)) * 180 / Math.PI;
      return Math.max(-112, Math.min(112, deg));
    };
    let dragging = false, live = shown;
    svg.addEventListener("pointerdown", e => {
      e.preventDefault(); dragging = true; svg.setPointerCapture(e.pointerId);
      svg.classList.add("dragging"); svg.focus({ preventScroll: true });
      const d = angleAt(e); rotG.style.transform = `rotate(${d}deg)`;
      live = nearest(d); if (live !== shown) { detentClick(false); } paint(live); shown = live;
    });
    svg.addEventListener("pointermove", e => {
      if (!dragging) return;
      const d = angleAt(e); rotG.style.transform = `rotate(${d}deg)`;
      const n = nearest(d);
      if (n !== live) { live = n; detentClick(false); paint(n); }
    });
    const end = () => {
      if (!dragging) return; dragging = false;
      svg.classList.remove("dragging");
      shown = live; commit(live, true);
    };
    svg.addEventListener("pointerup", end);
    svg.addEventListener("pointercancel", end);

    // keyboard
    svg.tabIndex = 0;
    svg.addEventListener("keydown", e => {
      let n = S.pending;
      if (e.key === "ArrowRight" || e.key === "ArrowUp") n = Math.min(5, (n || 2) + 1);
      else if (e.key === "ArrowLeft" || e.key === "ArrowDown") n = Math.max(1, (n || 4) - 1);
      else if (/^[1-5]$/.test(e.key)) n = +e.key;
      else return;
      e.preventDefault(); commit(n, true);
    });

    // option buttons turn the knob too
    app.querySelectorAll(".opt").forEach((b, i) => b.onclick = () => commit(i + 1, true));
  }

  function screenSituation() {
    const nx = SITUATIONS[S.idx + 1]; if (nx) { const im = new Image(); im.src = IMG(nx.id); }
    const c = country();
    const sit = SITUATIONS[S.idx];
    const done = S.decisions[S.idx];
    const val = done ? done.value : S.pending;

    let right;
    if (!done) {
      right = `
        <div class="dial-wrap">${dialSVG(val, true)}</div>
        <fieldset class="options">
          <legend>Turn the dial: who handles this crisis?</legend>
          ${sit.options.map((o, i) => `
            <button class="opt ${val === i + 1 ? "sel" : ""}" data-set="${i + 1}" aria-pressed="${val === i + 1}">
              <span class="num n${i + 1}">${i + 1}</span><span class="opt-text"><b>${esc(o[0])}</b><span class="opt-steps">${esc(o[1])}</span>${o[2] ? `<span class="opt-example"><span class="ex-tag">Example rule</span>${esc(o[2])}</span>` : ""}</span></button>`).join("")}
        </fieldset>
        <div class="evidence-q ${S.evidence ? "ok" : ""}">
          <b>Evidence:</b> ${S.evidence ? `You cited <i>${esc(c.facts.find(f => f.id === S.evidence).label)}</i>.` : `Click the fact in your dossier that most influenced your decision.`}
        </div>
        <div class="actions"><button class="btn primary" id="lock" ${val && S.evidence ? "" : "disabled"}>Lock in decision</button></div>`;
    } else {
      const ev = evaluate(c, sit, done.value);
      const verdict = ev.dir === "fit" ? ["fit", "Strong fit"] :
        ev.dir === "central" ? ["central", ev.off >= 2 ? "Far too centralized" : "A bit too centralized"] :
          ["regional", ev.off >= 2 ? "Far too decentralized" : "A bit too decentralized"];
      const consequence = ev.dir === "fit" ? `Your setting matched ${esc(c.name)}'s size, makeup, and history. The response went smoothly and regions accepted it.` :
        ev.dir === "central" ? esc(sit.tooCentral) : esc(sit.tooRegional);
      const [lo, hi] = c.ideal[sit.id];
      right = `
        <div class="report">
          <div class="report-top">
            <div class="mini-dial">${dialSVG(done.value, false)}</div>
            <div>
              <p class="eyebrow">Advisor's report</p>
              <div class="verdict ${verdict[0]}">${verdict[1]}</div>
              <p class="fitzone">Best fit for ${esc(c.name)}: <b>${lo === hi ? lo : `${lo} to ${hi}`}</b> on the dial. You chose <b>${done.value}</b>.</p>
            </div>
          </div>
          <p class="consequence">${consequence}</p>
          ${meters(done.prevU, done.prevE)}
          <div class="realcheck"><p class="eyebrow">Real-world check: what ${esc(c.name)} actually does</p><p>${esc(c.real[sit.id])}</p></div>
          <div class="actions"><button class="btn primary" id="next">${S.idx < SITUATIONS.length - 1 ? "Next crisis" : "See my results"}</button></div>
        </div>`;
    }

    app.innerHTML = `
    <section class="sit-layout" style="--cc:${c.color}">
      <aside class="card side">
        <div class="banner side-banner" style="background-image:url(${IMG(c.id)})"><div class="banner-text"><p class="eyebrow">Your country</p><h2>${esc(c.name)}</h2></div></div>
        ${done ? "" : `<p class="side-hint">Click the fact that drives your decision.</p>`}
        ${done ? "" : meters()}
        ${factsList(c, !done)}
      </aside>
      <article class="card sit">
        <div class="banner sit-banner kenburns" style="background-image:url(${IMG(sit.id)})">
          <div class="sit-top">
            <span class="alert ${done ? "" : "live"}">${done ? "RESOLVED" : "CRISIS ALERT"}</span>
            <div class="pips">${SITUATIONS.map((_, i) => `<span class="${i < S.idx || (i === S.idx && done) ? "done" : i === S.idx ? "cur" : ""}"></span>`).join("")}</div>
          </div>
          <div class="banner-text"><p class="eyebrow">Crisis ${S.idx + 1} of ${SITUATIONS.length}</p><h2>${esc(sit.title)}</h2></div>
        </div>
        <div class="inner">
          <p class="bulletin">${esc(sit.bulletin)}</p>
          ${right}
        </div>
      </article>
    </section>`;

    if (!done) {
      wireDial(c);
      app.querySelectorAll(".fact-pick").forEach(el => {
        const pick = () => { S.evidence = el.dataset.fact; save(); screenSituation(); };
        el.onclick = pick; el.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } };
      });
      document.getElementById("lock").onclick = () => {
        const ev = evaluate(c, sit, S.pending);
        const prevU = S.unity, prevE = S.eff;
        if (ev.dir === "fit") { S.unity += 6; S.eff += 6; }
        else if (ev.dir === "central") { S.unity -= Math.round(9 * ev.off * c.diversity); S.eff += 2; }
        else { S.eff -= 9 * ev.off * (sit.id === "defense" ? 1.5 : 1); S.unity += 2; }
        S.unity = clamp(Math.round(S.unity)); S.eff = clamp(Math.round(S.eff));
        S.decisions[S.idx] = { sit: sit.id, value: S.pending, evidence: S.evidence, verdict: ev.dir, prevU, prevE };
        S.pending = null; S.evidence = null; save(); screenSituation();
      };
    } else {
      document.getElementById("next").onclick = () => {
        if (S.idx < SITUATIONS.length - 1) { S.idx++; save(); screenSituation(); window.scrollTo(0, 0); }
        else go("results");
      };
    }
  }

  function avgDial() {
    const v = S.decisions.map(d => d.value);
    return v.reduce((a, b) => a + b, 0) / v.length;
  }
  function placeLabel(a) {
    if (a < 1.8) return "Unitary";
    if (a < 2.35) return "Unitary, but decentralized";
    return "Federal";
  }
  const pct = v => ((v - 1) / 4) * 100;

  function spectrumHTML(you, showAll) {
    const c = country();
    const sorted = [...COUNTRIES].sort((x, y) => x.spectrum - y.spectrum);
    const pins = showAll ? sorted.map((k, i) => `
      <div class="pin ${k.id === c.id ? "mine" : ""}" style="left:${pct(k.spectrum)}%; top:${34 + (i % 3) * 32}px; --pc:${k.color}" title="${esc(k.name)}: ${esc(k.actual)}">
        <span class="pin-dot"></span><span class="pin-lbl">${esc(k.name)}</span></div>`).join("") : "";
    return `<div class="spectrum">
      <div class="spec-bar"><span style="left:0;width:${pct(1.8)}%">Unitary</span><span style="left:${pct(1.8)}%;width:${pct(2.35) - pct(1.8)}%" title="Unitary, but decentralized">Decentralized</span><span style="left:${pct(2.35)}%;width:${100 - pct(2.35)}%">Federal</span></div>
      <div class="spec-track">
        <div class="you" style="left:${pct(you)}%"><span>YOU ${you.toFixed(1)}</span></div>
        ${pins}
      </div>
      <div class="spec-scale"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div>
    </div>`;
  }

  function screenResults() {
    const c = country();
    const a = avgDial();
    const fits = S.decisions.filter(d => d.verdict === "fit").length;
    const warn = [];
    if (S.unity < 30) warn.push("Regions are openly talking about secession. Your choices made them feel ignored by the capital.");
    if (S.eff < 30) warn.push("The government is gridlocked. Regions keep working against each other instead of together.");
    if (!warn.length) warn.push(`${esc(c.name)} survived all six crises intact.`);
    app.innerHTML = `
    <section class="card results" style="--cc:${c.color}">
      <div class="banner" style="background-image:url(${IMG(c.id)})"><div class="banner-text">
        <p class="eyebrow">After-action report · ${esc(c.name)}</p>
        <h1>Your average dial setting: ${a.toFixed(1)}</h1></div></div>
      <div class="inner">
      <p class="lead">Based on your choices, you governed ${esc(c.name)} like a <b>${placeLabel(a)}</b> state. ${fits} of 6 decisions were a strong fit.</p>
      ${spectrumHTML(a, false)}
      ${meters()}
      <ul class="warns">${warn.map(w => `<li>${w}</li>`).join("")}</ul>
      <table class="recap"><thead><tr><th>Crisis</th><th>Your dial</th><th>Best fit</th><th>Evidence you cited</th></tr></thead><tbody>
        ${S.decisions.map((d, i) => { const [lo, hi] = c.ideal[d.sit]; return `<tr class="${d.verdict}"><td>${esc(SITUATIONS[i].title)}</td><td>${d.value}</td><td>${lo === hi ? lo : lo + " to " + hi}</td><td>${esc(c.facts.find(f => f.id === d.evidence).label)}</td></tr>`; }).join("")}
      </tbody></table>
      <div class="reveal" id="reveal" hidden>
        <p class="eyebrow">The reveal</p>
        <h2>In real life, ${esc(c.name)} is: <span class="actual">${esc(c.actual)}</span></h2>
        <p>${esc(c.actualNote)}</p>
        <p class="instruct">Here is where all eight lab countries sit. Notice that <b>no country lives at 5</b>, and even federal states keep defense national.</p>
        ${spectrumHTML(a, true)}
      </div>
      <div class="actions">
        <button class="btn" id="revealBtn">Reveal the real ${esc(c.name)}</button>
        <button class="btn primary" id="toCheck" hidden>Continue to check questions</button>
      </div>
      </div>
    </section>`;
    document.getElementById("revealBtn").onclick = e => {
      document.getElementById("reveal").hidden = false; e.target.hidden = true;
      document.getElementById("toCheck").hidden = false;
      document.getElementById("reveal").scrollIntoView({ behavior: "smooth", block: "start" });
    };
    document.getElementById("toCheck").onclick = () => go("check");
  }

  function screenCheck() {
    const c = country();
    const allAnswered = S.checks.every(x => x !== null) && S.explain.trim().split(/\s+/).length >= 15;
    app.innerHTML = `
    <section class="card check">
      <p class="eyebrow">Check for understanding</p>
      <h1>Three questions and one explanation</h1>
      ${CHECK_QUESTIONS.map((q, qi) => `
        <div class="mcq">
          <p class="q"><b>${qi + 1}.</b> ${esc(q.q)}</p>
          ${q.choices.map((ch, ci) => `<label class="choice ${S.checks[qi] === ci ? "sel" : ""}"><input type="radio" name="q${qi}" value="${ci}" ${S.checks[qi] === ci ? "checked" : ""}><span class="letter">${"ABCD"[ci]}</span> ${esc(ch)}</label>`).join("")}
        </div>`).join("")}
      <div class="mcq">
        <p class="q"><b>4. Explain.</b> Using one fact from your dossier, explain why ${esc(c.name)}'s real system (<b>${esc(c.actual)}</b>) fits its geography and population. (At least 2 sentences.)</p>
        <textarea id="explain" rows="4" placeholder="Because ${esc(c.name)} ...">${esc(S.explain)}</textarea>
        <small class="count" id="count"></small>
      </div>
      <div class="actions"><button class="btn primary" id="finish" ${allAnswered ? "" : "disabled"}>Finish and get my certificate</button></div>
    </section>`;
    app.querySelectorAll("input[type=radio]").forEach(r => r.onchange = () => {
      S.checks[+r.name.slice(1)] = +r.value; save();
      r.closest(".mcq").querySelectorAll(".choice").forEach(l => l.classList.toggle("sel", l.contains(r)));
      upd();
    });
    const ta = document.getElementById("explain");
    const upd = () => {
      const words = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
      document.getElementById("count").textContent = words < 15 ? `${words} words (15+ needed)` : `${words} words`;
      document.getElementById("finish").disabled = !(S.checks.every(x => x !== null) && words >= 15);
    };
    ta.oninput = () => { S.explain = ta.value; save(); upd(); };
    upd();
    document.getElementById("finish").onclick = () => { S.finishedAt = S.finishedAt || Date.now(); go("certificate"); };
  }

  function screenCert() {
    const c = country();
    const a = avgDial();
    const score = S.checks.filter((x, i) => x === CHECK_QUESTIONS[i].answer).length;
    const mins = Math.round((S.finishedAt - S.startedAt) / 60000);
    const date = new Date(S.finishedAt).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
    app.innerHTML = `
    <section class="cert" style="--cc:${c.color}">
      <div class="cert-inner">
        <div class="cert-banner" style="background-image:url(${IMG(c.id)})"></div>
        <div class="cert-body">
        <p class="eyebrow">AP Human Geography 4.7 · Certificate of Completion</p>
        <h1>The Centralization Dial</h1>
        <p class="cert-name">${esc(S.name)}</p>
        <p>served as chief advisor to <b>${esc(c.name)}</b> on ${date} (${mins} min).</p>
        <div class="cert-stats">
          <div><b>${a.toFixed(1)}</b><span>Average dial</span></div>
          <div><b>${placeLabel(a)}</b><span>How you governed</span></div>
          <div><b>${esc(c.actual)}</b><span>Real system</span></div>
          <div><b>${S.decisions.filter(d => d.verdict === "fit").length}/6</b><span>Strong-fit decisions</span></div>
          <div><b>${S.unity} / ${S.eff}</b><span>Unity / Effectiveness</span></div>
          <div><b>${score}/3</b><span>Check questions</span></div>
        </div>
        <table class="recap"><thead><tr><th>Crisis</th><th>Dial</th><th>Best fit</th><th>Evidence cited</th></tr></thead><tbody>
          ${S.decisions.map((d, i) => { const [lo, hi] = c.ideal[d.sit]; return `<tr class="${d.verdict}"><td>${esc(SITUATIONS[i].title)}</td><td>${d.value}</td><td>${lo === hi ? lo : lo + "-" + hi}</td><td>${esc(c.facts.find(f => f.id === d.evidence).label)}</td></tr>`; }).join("")}
        </tbody></table>
        <div class="cert-mc">${CHECK_QUESTIONS.map((q, i) => `<span class="${S.checks[i] === q.answer ? "right" : "wrong"}">Q${i + 1}: ${"ABCD"[S.checks[i]]} ${S.checks[i] === q.answer ? "✓" : "✗"}</span>`).join("")}</div>
        <div class="cert-explain"><b>Explanation:</b> ${esc(S.explain)}</div>
        </div>
      </div>
      <div class="actions noprint">
        <button class="btn primary" onclick="window.print()">Save as PDF / Print</button>
        <button class="btn ghost" id="restart">Start over (new country)</button>
      </div>
      <p class="noprint small">In the print window, choose <b>Save as PDF</b> as the destination, then submit the PDF to the dropbox.</p>
    </section>`;
    document.getElementById("restart").onclick = () => {
      if (confirm("This erases your progress and certificate. Start over?")) { clearStore(); S = fresh(); history.replaceState(null, "", location.pathname); render(); }
    };
  }

  render();
})();
