{
/* ================= Creative Interventions ================= */
const $ = (s, r = document) => r.querySelector(s);
const CARDS = window.CARDS, CATS = window.CATEGORIES;
const byId = Object.fromEntries(CARDS.map(c => [c.id, c]));
const cat = Object.fromEntries(CATS.map(c => [c.id, c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const KEY = "creative-interventions.session.v1";
const TABLE = "#1c1c1b";

/* ---------- colour helpers ---------- */
function lum(hex) {
  const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(x => x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4);
  return .2126 * v[0] + .7152 * v[1] + .0722 * v[2];
}
const inkFor = hex => lum(hex) > .18 ? "dark" : "light";
const inkHex = hex => inkFor(hex) === "dark" ? "#1b1b1a" : "#f3f2ee";
for (const c of CATS) c.ink = inkHex(c.color);

/* ---------- pictograms (from the deck's category system) ---------- */
function scallop() {
  let d = "";
  const n = 10;
  for (let i = 0; i <= n * 8; i++) {
    const a = (i / (n * 8)) * Math.PI * 2;
    const r = 8.2 + Math.cos(a * n) * 1.1;
    d += (i ? "L" : "M") + (12 + r * Math.cos(a)).toFixed(2) + " " + (12 + r * Math.sin(a)).toFixed(2);
  }
  return d + "Z";
}
const PIC = {
  Manipulation: '<path d="M12 2.8 15.6 9H8.4Z"/><circle cx="7.2" cy="16.6" r="3.6"/><rect x="13.6" y="13" width="7" height="7" rx=".6"/>',
  Process: '<path d="M5.5 3h13L12 11.4Z" fill="currentColor"/><path d="M12 12.6 18.5 21h-13Z"/>',
  Feeling: '<path d="M12 20.5s-8.5-5.1-8.5-11a4.6 4.6 0 0 1 8.5-2.5 4.6 4.6 0 0 1 8.5 2.5c0 5.9-8.5 11-8.5 11Z"/>',
  Perspective: '<path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/>',
  Intention: '<path d="M12 2.6 20.2 7.3v9.4L12 21.4 3.8 16.7V7.3Z"/><circle cx="12" cy="12" r="3"/>',
  Imagination: '<path d="' + scallop() + '"/>',
  Reflection: '<circle cx="12" cy="12" r="9.6" fill="currentColor" stroke="none"/><path d="M9.4 9.4a2.7 2.7 0 1 1 3.8 2.5c-.8.4-1.2 1-1.2 1.9v.6" stroke="var(--qm, #526B9E)" stroke-width="2.2"/><circle cx="12" cy="17.3" r="1.25" fill="var(--qm, #526B9E)" stroke="none"/>'
};
const pic = (c, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${PIC[c]}</svg>`;
const ICO = {
  draw: '<path d="M12 3 21 7.5 12 12 3 7.5Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>',
  reveal: '<rect x="8" y="3" width="13" height="13" rx="2.5"/><path d="M5 7.5v11A2.5 2.5 0 0 0 7.5 21h11"/><path d="m11.4 9.6 2 2 4-4"/>',
  apply: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4"/><path d="M14 3v5h5"/><path d="M19 8v3"/><path d="m13.5 21 1-3.5 5.2-5.2a1.8 1.8 0 0 1 2.5 2.5L17 20Z"/>',
  explore: '<circle cx="12" cy="12" r="9.5"/><path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1Z"/>',
  shuffle: '<path d="M3 7h3.5c4 0 6.5 10 11 10H21"/><path d="M3 17h3.5c1.6 0 2.9-1.6 4-3.6"/><path d="M13.5 10.6c1.1-2 2.4-3.6 4-3.6H21"/><path d="m18 4 3 3-3 3"/><path d="m18 14 3 3-3 3"/>',
  flip: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7"/><path d="M20 4v4.7h-4.7"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.3"/><path d="M4 20v-4.7h4.7"/>',
  link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
  play: '<path d="M7 4.5v15l12-7.5Z" fill="currentColor"/>'
};
const ico = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[n]}</svg>`;

/* ---------- faces ---------- */
const src = (c, side) => `cards/${c.id}-${side}.webp`;
function fallback(c, side) {
  const k = cat[c.category];
  const d = document.createElement("div");
  d.className = "fallback" + (side === "verso" ? " v" : "");
  d.style.setProperty("--c", k.color);
  d.style.color = k.ink;
  d.innerHTML = pic(c.category, "fp") + `<div class="big" aria-hidden="true">${c.title}</div>` +
    (side === "verso"
      ? `<p class="fc">${c.category}</p><p class="ft">${c.title}</p><p class="fd">${c.prompt}</p>`
      : `<p class="id">${c.title}</p>`);
  d.setAttribute("role", "img");
  d.setAttribute("aria-label", side === "verso" ? `${c.title}: ${c.prompt}` : `${c.title} card, expressive side`);
  return d;
}
function face(c, side) {
  const im = new Image();
  im.decoding = "async";
  im.alt = side === "verso" ? `${c.title}: ${c.prompt}` : `${c.title} card, expressive side`;
  im.addEventListener("error", () => im.replaceWith(fallback(c, side)), { once: true });
  im.src = src(c, side);
  return im;
}
let BACK_SVG = "";
function backFace() {
  if (!BACK_SVG) {
    const pos = CATS.map((k, i) => {
      const a = -Math.PI / 2 + i * Math.PI * 2 / 7;
      return `<g transform="translate(${(50 + Math.cos(a) * 31).toFixed(1)} ${(50 + Math.sin(a) * 31).toFixed(1)})"><circle r="11.5" fill="${k.color}"/><g transform="translate(-7 -7) scale(.583)" color="${k.ink}" style="--qm:${k.color}">${`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">${PIC[k.id]}</svg>`}</g></g>`;
    }).join("");
    BACK_SVG = `<svg viewBox="0 0 100 100" aria-hidden="true">${pos}<circle cx="50" cy="50" r="7" fill="none" stroke="#f3f2ee" stroke-opacity=".35" stroke-width="1"/></svg>`;
  }
  const d = document.createElement("div");
  d.className = "back";
  d.innerHTML = BACK_SVG + '<span class="bt">Creative Interventions</span>';
  return d;
}
function emptyFace() {
  const d = document.createElement("div");
  d.className = "slot-empty";
  d.textContent = "Tap here or press D to draw your first card";
  return d;
}

/* ---------- state ---------- */
let S = { seen: [], off: [], mode: "one", mins: {} };
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) {}
S.seen = (S.seen || []).filter(s => byId[s.id]);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const seenIds = () => new Set(S.seen.map(s => s.id));
const pool = () => CARDS.filter(c => !S.off.includes(c.category));
const available = () => { const seen = seenIds(); return pool().filter(c => !seen.has(c.id)); };

let current = null;     // card object on the table
let side = "empty";     // empty | back | recto | verso
let rot = 0;            // inner rotation in degrees
let busy = false;
let timer = null;       // { id, end, total, done }
let trioCards = [];

const table = $("#table"), inner = $("#inner"), fa = $("#fa"), fb = $("#fb"), cardBtn = $("#card"),
  tilt = $("#tilt"), panel = $("#panel"), pileEl = $("#pile"), flood = $("#flood"), burstEl = $("#burst"),
  trioEl = $("#trio"), logEl = $("#log"), slot = $("#slot");

const visibleFace = () => ((rot / 180) % 2 === 0 ? fa : fb);
const hiddenFace = () => ((rot / 180) % 2 === 0 ? fb : fa);
function setNow(node) { visibleFace().replaceChildren(node); }
function flipTo(node) {
  hiddenFace().replaceChildren(node);
  rot += 180;
  inner.style.transform = `rotateY(${rot}deg)`;
  return new Promise(r => setTimeout(r, reduce ? 0 : 420));
}
const wait = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));
function anim(el, frames, opts) {
  if (reduce || !el.animate) return Promise.resolve();
  return el.animate(frames, opts).finished.catch(() => {});
}

/* ---------- table colour ---------- */
let tableColor = TABLE;
function paint(color, from) {
  const ink = color === TABLE ? "light" : inkFor(color);
  const done = () => {
    tableColor = color;
    table.style.setProperty("--cat", color);
    table.style.setProperty("--cat-solid", color);
    flood.style.clipPath = "circle(0 at 50% 50%)";
  };
  if (color === tableColor) { table.dataset.ink = ink; document.documentElement.style.setProperty("--top-ink", ink === "dark" ? "#1b1b1a" : "#f3f2ee"); return Promise.resolve(); }
  const r = table.getBoundingClientRect();
  const f = (from || slot).getBoundingClientRect();
  const x = f.left + f.width / 2 - r.left, y = f.top + f.height / 2 - r.top;
  const far = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
  flood.style.setProperty("--next", color);
  setTimeout(() => { table.dataset.ink = ink; table.style.setProperty("--cat-solid", color); document.documentElement.style.setProperty("--top-ink", ink === "dark" ? "#1b1b1a" : "#f3f2ee"); }, reduce ? 0 : 220);
  if (reduce || !flood.animate) { done(); return Promise.resolve(); }
  return flood.animate(
    [{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${far}px at ${x}px ${y}px)` }],
    { duration: 760, easing: "cubic-bezier(.6,0,.2,1)", fill: "forwards" }
  ).finished.then(() => { done(); flood.getAnimations().forEach(a => a.cancel()); }).catch(done);
}
const markEl = $("#mark");
let markS = [62, 62];
function fitMark() {
  const box = markEl.clientWidth; if (!box) return;
  const stacked = innerWidth <= 700;
  const probe = document.createElement("span");
  probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;font:900 100px/1 var(--display);text-transform:uppercase;letter-spacing:-.01em";
  document.body.append(probe);
  const wOf = (t, s) => { probe.style.fontStretch = s + "%"; probe.textContent = t; return probe.getBoundingClientRect().width; };
  const a = wOf("Creative", markS[0]), b = wOf("Interventions", markS[1]);
  probe.remove();
  const need = stacked ? Math.max(a, b) : a + b + 18;
  const cap = stacked ? 110 : Math.min(150, innerHeight * .17);
  markEl.style.fontSize = Math.min(cap, (box - 2) * 100 / need).toFixed(1) + "px";
}
function warpMark(c) {
  const w1 = $("#mark .w1"), w2 = $("#mark .w2");
  if (!c) markS = [62, 62];
  else {
    const h = [...c.id].reduce((a, ch) => a + ch.charCodeAt(0), 0);
    markS = [62 + (h % 7) * 10, 62 + ((h >> 3) % 4) * 12];
  }
  w1.style.fontStretch = markS[0] + "%"; w2.style.fontStretch = markS[1] + "%";
  fitMark();
}
addEventListener("resize", () => { fitMark(); });
document.fonts && document.fonts.ready.then(fitMark);
function burst(c) {
  if (reduce) return;
  const r = table.getBoundingClientRect(), f = slot.getBoundingClientRect();
  const x = f.left + f.width / 2 - r.left, y = f.top + f.height / 2 - r.top;
  const ink = inkHex(cat[c.category].color);
  for (let i = 0; i < 16; i++) {
    const w = document.createElement("div");
    w.innerHTML = pic(c.category);
    const s = w.firstChild;
    s.style.color = ink;
    s.style.setProperty("--qm", cat[c.category].color);
    burstEl.append(s);
    const a = Math.random() * Math.PI * 2, d = 160 + Math.random() * 240, sc = .6 + Math.random() * 1.1, sp = (Math.random() - .5) * 540;
    s.animate([
      { transform: `translate(${x - 13}px, ${y - 13}px) scale(.2) rotate(0)`, opacity: 1 },
      { transform: `translate(${x - 13 + Math.cos(a) * d}px, ${y - 13 + Math.sin(a) * d}px) scale(${sc}) rotate(${sp}deg)`, opacity: 0 }
    ], { duration: 900 + Math.random() * 500, easing: "cubic-bezier(.1,.7,.3,1)" }).finished.then(() => s.remove()).catch(() => s.remove());
  }
}

/* ---------- pile ---------- */
function renderPile() {
  const n = available().length;
  const show = Math.min(n, 6);
  let h = "";
  for (let i = 0; i < show; i++) {
    const r = ((i * 37) % 7 - 3) * .9;
    h += `<div class="pc" style="transform:translate(${-i * 2}px, ${-i * 3}px) rotate(${r}deg)"></div>`;
  }
  pileEl.innerHTML = h + `<p class="count">${n ? `${n} card${n === 1 ? "" : "s"} left` : "Pile is empty"}</p>`;
  pileEl.querySelectorAll(".pc").forEach(p => p.append(backFace()));
}
function pileTop() { const pcs = pileEl.querySelectorAll(".pc"); return pcs.length && pileEl.offsetParent ? pcs[pcs.length - 1] : $("#drawBtn") || slot; }
function flyFrom(el, target) {
  const a = el.getBoundingClientRect(), b = target.getBoundingClientRect();
  const dx = a.left + a.width / 2 - (b.left + b.width / 2), dy = a.top + a.height / 2 - (b.top + b.height / 2);
  const s = Math.max(.25, a.width / b.width);
  return [`translate(${dx}px, ${dy}px) scale(${s}) rotate(-8deg)`, "none"];
}

/* ---------- drawing ---------- */
function pickRandom(list, n) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, n);
}
function bringSlotIntoView() {
  const r = slot.getBoundingClientRect();
  if (r.top < 60 || r.bottom > innerHeight) slot.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
}
async function discard() {
  if (!current) return;
  const lastThumb = logEl.querySelector("li:last-child button");
  const target = lastThumb || logEl;
  const a = slot.getBoundingClientRect(), b = target.getBoundingClientRect();
  await anim(tilt, [{ transform: "none", opacity: 1 },
    { transform: `translate(${b.left - a.left - a.width / 2 + 20}px, ${b.top - a.top - a.height / 2 + 30}px) scale(.14) rotate(14deg)`, opacity: 0 }],
    { duration: 420, easing: "cubic-bezier(.5,0,.75,0)" });
}
async function draw() {
  if (busy) return;
  const left = available();
  if (!left.length) { renderPanel("emptyPool"); return; }
  if (S.mode === "three" && left.length > 1) return deal3();
  busy = true;
  bringSlotIntoView();
  const c = pickRandom(left, 1)[0];
  await discard();
  stopTimerIfOther(c.id);
  current = c;
  rot = 0; inner.style.transition = "none"; inner.style.transform = "rotateY(0deg)"; inner.offsetWidth; inner.style.transition = "";
  setNow(backFace()); hiddenFace().replaceChildren();
  cardBtn.classList.remove("empty");
  side = "back";
  renderPanel("drawing");
  const frames = flyFrom(pileTop(), slot);
  tilt.style.opacity = 1;
  await anim(tilt, [{ transform: frames[0] }, { transform: frames[1] }], { duration: 620, easing: "cubic-bezier(.2,.9,.25,1.15)" });
  record(c);
  await revealRecto(c);
  busy = false;
}
async function revealRecto(c, from) {
  const p = flipTo(face(c, "recto"));
  side = "recto";
  setTimeout(() => { paint(cat[c.category].color, from); burst(c); warpMark(c); }, reduce ? 0 : 260);
  await p;
  renderPanel("recto");
  setHash(c.id);
  updateCardLabel();
}
async function toggleSide() {
  if (!current || busy || side === "back") return;
  if (side === "recto") { side = "verso"; await flipTo(face(current, "verso")); renderPanel("verso"); }
  else { side = "recto"; await flipTo(face(current, "recto")); renderPanel("recto"); }
  updateCardLabel();
}
function updateCardLabel() {
  cardBtn.classList.toggle("empty", !current);
  cardBtn.setAttribute("aria-label", !current ? "Draw a card"
    : side === "recto" ? `${current.title}. Flip to read the intervention` : `${current.title}: ${current.prompt} Flip to see the artwork`);
}

/* three-card pick, from the in-class play-test */
async function deal3() {
  busy = true;
  bringSlotIntoView();
  await discard();
  trioCards = pickRandom(available(), 3);
  tilt.style.visibility = "hidden";
  trioEl.hidden = false;
  const narrow = innerWidth < 700;
  const spots = [[-1, -11], [0, 0], [1, 11]].slice(0, trioCards.length);
  if (trioCards.length === 2) spots.splice(1, 1);
  trioEl.innerHTML = trioCards.map((c, i) => {
    const [dx, r] = spots[i];
    return `<button type="button" data-id="${c.id}" style="transform:translateX(${dx * (narrow ? 40 : 66)}%) translateY(${Math.abs(dx) * 6}%) rotate(${r}deg) scale(${narrow ? .66 : .86})" aria-label="Keep ${c.title}"><span class="face"></span></button>`;
  }).join("");
  trioEl.querySelectorAll("button").forEach((b, i) => {
    b.querySelector(".face").append(face(trioCards[i], "recto"));
    const fr = flyFrom(pileTop(), b);
    anim(b, [{ transform: fr[0], opacity: 0 }, { transform: b.style.transform, opacity: 1 }], { duration: 520, delay: i * 110, easing: "cubic-bezier(.2,.9,.25,1.15)", fill: "backwards" });
  });
  current = null; side = "empty";
  renderPanel("trio");
  await wait(600);
  busy = false;
  trioEl.querySelector("button")?.focus({ preventScroll: true });
}
async function keep(id) {
  const c = byId[id];
  const chosen = trioEl.querySelector(`[data-id="${id}"]`);
  trioEl.querySelectorAll("button").forEach(b => { if (b !== chosen) anim(b, [{ opacity: 1 }, { opacity: 0, transform: b.style.transform + " translateY(30%)" }], { duration: 300, fill: "forwards" }); });
  await anim(chosen, [{ transform: chosen.style.transform }, { transform: "none" }], { duration: 380, easing: "cubic-bezier(.2,.9,.25,1.1)", fill: "forwards" });
  trioEl.hidden = true; trioEl.innerHTML = "";
  stopTimerIfOther(c.id);
  current = c; rot = 0; inner.style.transition = "none"; inner.style.transform = "rotateY(0deg)"; inner.offsetWidth; inner.style.transition = "";
  setNow(face(c, "recto")); side = "recto";
  tilt.style.visibility = ""; tilt.style.opacity = 1;
  record(c);
  paint(cat[c.category].color); burst(c); warpMark(c);
  renderPanel("recto"); setHash(c.id); updateCardLabel();
  cardBtn.focus({ preventScroll: true });
}

/* put a specific card on the table (from log, deck, link) */
async function place(id, toSide = "verso") {
  const c = byId[id]; if (!c || busy) return;
  if (!trioEl.hidden) { trioEl.hidden = true; trioEl.innerHTML = ""; tilt.style.visibility = ""; }
  stopTimerIfOther(c.id);
  current = c; record(c);
  tilt.style.opacity = 1;
  if (side === "empty" || side === "back") {
    rot = 0; inner.style.transition = "none"; inner.style.transform = "rotateY(0deg)"; inner.offsetWidth; inner.style.transition = "";
    setNow(face(c, toSide));
  } else {
    flipTo(face(c, toSide));
  }
  side = toSide;
  paint(cat[c.category].color); warpMark(c);
  renderPanel(toSide); setHash(c.id); updateCardLabel();
}

function record(c) {
  if (!seenIds().has(c.id)) { S.seen.push({ id: c.id, t: Date.now(), note: "" }); save(); }
  renderLog(); renderPile(); markGrid();
}
function reshuffle() {
  S.seen = []; save();
  current = null; side = "empty"; timer = null;
  trioEl.hidden = true; trioEl.innerHTML = ""; tilt.style.visibility = "";
  rot = 0; inner.style.transition = "none"; inner.style.transform = "rotateY(0deg)"; inner.offsetWidth; inner.style.transition = "";
  setNow(emptyFace()); hiddenFace().replaceChildren();
  paint(TABLE); warpMark(null);
  setHash(""); renderPile(); renderLog(); markGrid(); renderPanel("idle"); updateCardLabel();
}
function setHash(id) {
  try { history.replaceState(null, "", id ? "#" + id : location.pathname + location.search); } catch (e) {}
}

/* ---------- timer ---------- */
function stopTimerIfOther(id) { if (timer && timer.id !== id) timer = null; }
function minsFor(c) { return S.mins[c.id] || c.minutes || 15; }
setInterval(() => {
  if (!timer || timer.done) return;
  const left = timer.end - Date.now();
  if (left <= 0) { timer.done = true; document.title = "Time's up · Creative Interventions"; if (current && current.id === timer.id && side === "verso") renderPanel("verso"); return; }
  const t = $("#tLeft"), ring = $("#tRing");
  if (t) t.textContent = fmt(left);
  if (ring) ring.style.strokeDashoffset = (138.2 * (1 - left / timer.total)).toFixed(1);
}, 250);
const fmt = ms => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

/* ---------- panel ---------- */
function chip(c) {
  const k = cat[c.category];
  return `<span class="chip" style="--qm:${k.color}">${pic(c.category)}${c.category} <span>${k.line}</span></span>`;
}
function renderPanel(state) {
  const c = current;
  const left = available().length;
  let h = "";
  if (state === "idle" || state === "emptyPool") {
    h = state === "emptyPool"
      ? `<p class="lead"><strong>You've drawn every card in this selection.</strong> Turn more categories back on below, or reshuffle to put every card back in the pile.</p>
         <div class="row"><button class="btn primary" type="button" data-act="reshuffle">${ico("shuffle")}Reshuffle the deck</button></div>`
      : `<p class="lead">Stuck inside a project? Draw a card, flip it, and try what it says. You don't have to keep the change. The point is to see where it takes you.</p>
         <div class="row"><button class="btn primary" id="drawBtn" type="button" data-act="draw" ${left ? "" : "disabled"}>${S.mode === "three" ? "Deal three cards" : "Draw a card"}</button>
         ${S.seen.length ? `<button class="btn ghost" type="button" data-act="reshuffle">${ico("shuffle")}Reshuffle</button>` : ""}</div>`;
    h += `<div class="opts">
      <div><p class="opt-label" id="modeL">How to draw</p>
        <div class="seg" role="group" aria-labelledby="modeL">
          <button type="button" data-mode="one" aria-pressed="${S.mode === "one"}">One card</button>
          <button type="button" data-mode="three" aria-pressed="${S.mode === "three"}">Draw three, keep one</button>
        </div></div>
      <div><p class="opt-label" id="poolL">Draw from</p>
        <div class="pool" role="group" aria-labelledby="poolL">${CATS.map(k => `<button type="button" data-cat="${k.id}" aria-pressed="${!S.off.includes(k.id)}" style="--c:${k.color};--qm:${k.color}">${pic(k.id)}${k.id}</button>`).join("")}</div></div>
    </div>`;
  } else if (state === "drawing") {
    h = `<p class="lead">Turning it over…</p>`;
  } else if (state === "trio") {
    h = `<h2>Keep one.</h2><p class="prompt">Three cards are on the table. Pick the one that pulls at you, without reading the backs.</p>
      <div class="row" style="margin-top:20px">${trioCards.map(t => `<button class="btn" type="button" data-keep="${t.id}">${t.title}</button>`).join("")}</div>`;
  } else if (state === "recto") {
    h = `${chip(c)}<h2>${c.title}</h2><p class="how">Take in the artwork, then flip the card to read your intervention.</p>
      <div class="row"><button class="btn primary" type="button" data-act="flip">${ico("flip")}Flip the card</button>
      <button class="btn ghost" type="button" data-act="draw" ${left ? "" : "disabled"}>${S.mode === "three" ? "Deal three more" : "Draw another"}</button></div>
      <p class="tiny">Press <kbd>F</kbd> to flip, <kbd>D</kbd> to draw.</p>`;
  } else if (state === "verso") {
    const entry = S.seen.find(s => s.id === c.id);
    const m = minsFor(c);
    let tb;
    if (timer && timer.id === c.id && !timer.done) {
      const leftMs = timer.end - Date.now();
      tb = `<div class="timer"><svg class="ring" viewBox="0 0 54 54" aria-hidden="true"><circle cx="27" cy="27" r="22" fill="none" stroke="currentColor" stroke-opacity=".2" stroke-width="5"/><circle id="tRing" cx="27" cy="27" r="22" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-dasharray="138.2" stroke-dashoffset="${(138.2 * (1 - leftMs / timer.total)).toFixed(1)}" transform="rotate(-90 27 27)"/></svg>
        <div><p class="t" id="tLeft" role="timer">${fmt(leftMs)}</p><p class="s">Stay with this card until the time runs out.</p></div>
        <div class="row"><button class="btn ghost" type="button" data-act="stop">Stop the timer</button></div></div>`;
    } else if (timer && timer.id === c.id && timer.done) {
      tb = `<div class="timer"><span>${ico("explore")}</span><div><p class="t">Time's up.</p><p class="s">Keep what worked, let go of the rest, or draw another card.</p></div>
        <div class="row"><button class="btn ghost" type="button" data-act="stop">Clear</button></div></div>`;
    } else {
      tb = `<div class="row" style="margin-bottom:18px"><button class="btn primary" type="button" data-act="start">${ico("play")}Try it for ${m} minutes</button>
        <div class="seg" role="group" aria-label="Length of the try">${[5, 15, 30].map(x => `<button type="button" data-mins="${x}" aria-pressed="${x === m}">${x} min</button>`).join("")}</div></div>`;
    }
    h = `${chip(c)}<h2 id="cardTitle">${c.title}</h2><p class="prompt">${c.prompt}</p><p class="how">${c.how}</p>${tb}
      <div class="row"><button class="btn" type="button" data-act="draw" ${left ? "" : "disabled"}>${S.mode === "three" ? "Deal three more" : "Draw another"}</button>
        <button class="btn ghost" type="button" data-act="flip">${ico("flip")}Flip back</button>
        <button class="btn ghost" type="button" data-act="copy">${ico("link")}<span>Copy link</span></button></div>
      <div class="notes"><label for="note">What did you try?</label><textarea id="note" placeholder="A few words for later. Saved in this browser only.">${entry ? escapeHtml(entry.note || "") : ""}</textarea></div>`;
  }
  panel.innerHTML = h;
  if (!left && state === "idle") panel.querySelector(".lead").insertAdjacentHTML("beforeend", " <strong>The pile is empty for this selection.</strong>");
}
const escapeHtml = s => s.replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

panel.addEventListener("click", async e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.act === "draw") draw();
  else if (b.dataset.act === "flip") toggleSide();
  else if (b.dataset.act === "reshuffle") reshuffle();
  else if (b.dataset.act === "start") { const m = minsFor(current); timer = { id: current.id, total: m * 60000, end: Date.now() + m * 60000 }; renderPanel("verso"); }
  else if (b.dataset.act === "stop") { timer = null; document.title = "Creative Interventions"; renderPanel("verso"); }
  else if (b.dataset.act === "copy") {
    const span = b.querySelector("span");
    try { await navigator.clipboard.writeText(location.href); span.textContent = "Link copied"; }
    catch (err) { span.textContent = "Copy the address bar instead"; }
    setTimeout(() => { if (span.isConnected) span.textContent = "Copy link"; }, 2200);
  }
  else if (b.dataset.mins) { S.mins[current.id] = +b.dataset.mins; save(); renderPanel("verso"); panel.querySelector(`[data-mins="${b.dataset.mins}"]`)?.focus(); }
  else if (b.dataset.mode) { S.mode = b.dataset.mode; save(); renderPanel(side === "empty" ? "idle" : side); panel.querySelector(`[data-mode="${S.mode}"]`)?.focus(); }
  else if (b.dataset.cat) {
    const k = b.dataset.cat;
    S.off = S.off.includes(k) ? S.off.filter(x => x !== k) : [...S.off, k];
    if (S.off.length === CATS.length) S.off = S.off.filter(x => x !== k);
    save(); renderPile(); renderPanel("idle"); panel.querySelector(`[data-cat="${k}"]`)?.focus();
  }
  else if (b.dataset.keep) keep(b.dataset.keep);
});
let noteT;
panel.addEventListener("input", e => {
  if (e.target.id !== "note" || !current) return;
  const entry = S.seen.find(s => s.id === current.id); if (!entry) return;
  entry.note = e.target.value; clearTimeout(noteT); noteT = setTimeout(save, 300);
});
trioEl.addEventListener("click", e => { const b = e.target.closest("[data-id]"); if (b && !busy) keep(b.dataset.id); });
cardBtn.addEventListener("click", () => { if (!current) draw(); else toggleSide(); });

/* pointer tilt */
if (matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce) {
  cardBtn.addEventListener("pointermove", e => {
    const r = cardBtn.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    tilt.style.transform = `rotateX(${(.5 - py) * 12}deg) rotateY(${(px - .5) * 14}deg)`;
    cardBtn.style.setProperty("--gx", px * 100 + "%"); cardBtn.style.setProperty("--gy", py * 100 + "%");
  });
  cardBtn.addEventListener("pointerleave", () => { tilt.style.transform = ""; });
}

/* ---------- session log ---------- */
let reshuffleArmed = false;
function renderLog() {
  logEl.innerHTML = `<h2>This session</h2>` + (S.seen.length
    ? `<ol>${S.seen.map(s => { const c = byId[s.id]; return `<li><button type="button" data-log="${c.id}" aria-label="Put ${c.title} back on the table" ${current && current.id === c.id ? 'aria-current="true"' : ""}></button></li>`; }).join("")}</ol>
       <button class="btn ghost" type="button" data-act="reshuffle">${reshuffleArmed ? "Tap again to reshuffle" : `${ico("shuffle")}Reshuffle`}</button>`
    : `<p class="empty-log">Cards you draw will collect here, with your notes.</p>`);
  logEl.querySelectorAll("[data-log]").forEach(b => b.append(face(byId[b.dataset.log], "recto")));
  const ol = logEl.querySelector("ol"); if (ol) ol.scrollLeft = ol.scrollWidth;
}
logEl.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.log) { place(b.dataset.log, "verso"); renderLog(); }
  else if (b.dataset.act === "reshuffle") {
    if (reshuffleArmed) { reshuffleArmed = false; reshuffle(); return; }
    reshuffleArmed = true; renderLog(); logEl.querySelector('[data-act="reshuffle"]')?.focus();
    setTimeout(() => { if (reshuffleArmed) { reshuffleArmed = false; renderLog(); } }, 3000);
  }
});

/* ---------- categories ---------- */
$("#bands").innerHTML = CATS.map(k => {
  const n = CARDS.filter(c => c.category === k.id).length;
  return `<button type="button" data-band="${k.id}" style="--c:${k.color};--k:${k.ink};--qm:${k.color}" aria-label="${k.id}: ${k.line} Show its ${n} cards">
    <span class="bi">${pic(k.id)}</span><span class="bn">${k.id}</span><span class="bl">${k.line}</span><span class="bc">${n} card${n > 1 ? "s" : ""}</span></button>`;
}).join("");
$("#bands").addEventListener("click", e => {
  const b = e.target.closest("[data-band]"); if (!b) return;
  setFilter(b.dataset.band);
  $("#deck").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
});

/* ---------- deck grid ---------- */
let filter = "";
$("#chips").innerHTML = `<button type="button" data-f="" aria-pressed="true">All cards</button>` +
  CATS.map(k => `<button type="button" data-f="${k.id}" aria-pressed="false" style="--c:${k.color};--k:${k.ink};--qm:${k.color}">${pic(k.id)}${k.id}</button>`).join("");
$("#chips").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (b) setFilter(b.dataset.f); });
function setFilter(f) {
  filter = f;
  $("#chips").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.f === f)));
  $("#grid").querySelectorAll(".dc").forEach(d => { d.hidden = !!f && d.dataset.cat !== f; });
}
$("#grid").innerHTML = CARDS.map(c => `<button class="dc" type="button" data-open="${c.id}" data-cat="${c.category}" style="--c:${cat[c.category].color};--qm:${cat[c.category].color}">
  <span class="cw"><span class="in"><span class="face fa"></span><span class="face fb"></span></span></span>
  <span class="lbl">${pic(c.category)}${c.title}</span></button>`).join("");
$("#grid").querySelectorAll(".dc").forEach(d => {
  const c = byId[d.dataset.open];
  const r = face(c, "recto"), v = face(c, "verso");
  r.loading = v.loading = "lazy";
  d.querySelector(".fa").append(r); d.querySelector(".fb").append(v);
  d.setAttribute("aria-label", `${c.title}, ${c.category}. Open card`);
});
function markGrid() { const s = seenIds(); $("#grid").querySelectorAll(".dc").forEach(d => d.classList.toggle("seen", s.has(d.dataset.open))); }
document.querySelectorAll(".ex-card").forEach(b => { const im = face(byId[b.dataset.open], "verso"); im.loading = "lazy"; b.append(im); });
document.querySelectorAll(".step-ico").forEach(s => { s.innerHTML = ico(s.dataset.ico); });
document.addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (b) openLb(b.dataset.open); });

/* ---------- lightbox ---------- */
const lb = $("#lb"), lbIn = $("#lb-in");
let lbId = null, lbReturn = null;
function openLb(id) {
  const c = byId[id], k = cat[c.category];
  if (!lb.open) lbReturn = document.activeElement;
  lbId = id;
  lbIn.style.setProperty("--c", k.color); lbIn.style.setProperty("--k", k.ink); lbIn.style.setProperty("--qm", k.color);
  lbIn.innerHTML = `<div class="lb-cards"><div><span class="face fa"></span><p>Expressive side</p></div><div><span class="face fb"></span><p>Informational side</p></div></div>
    <div>${chip(c)}<h2 id="lb-title">${c.title}</h2><p class="prompt">${c.prompt}</p><p class="how">${c.how}</p>
      <div class="row"><button class="btn primary" type="button" data-lb="place">Put it on the table</button></div>
      <div class="nav"><button class="btn ghost" type="button" data-lb="prev" aria-label="Previous card">← Previous</button><button class="btn ghost" type="button" data-lb="next" aria-label="Next card">Next →</button></div>
    </div>
    <button class="x" type="button" data-lb="close" aria-label="Close">×</button>`;
  lbIn.querySelector(".fa").append(face(c, "recto"));
  lbIn.querySelector(".fb").append(face(c, "verso"));
  if (!lb.open) lb.showModal();
  lbIn.querySelector('[data-lb="place"]').focus();
}
function stepLb(d) {
  const list = filter ? CARDS.filter(c => c.category === filter) : CARDS;
  const i = list.findIndex(c => c.id === lbId);
  openLb(list[(i + d + list.length) % list.length].id);
}
lb.addEventListener("click", e => {
  if (e.target === lb) return lb.close();
  const b = e.target.closest("[data-lb]"); if (!b) return;
  const a = b.dataset.lb;
  if (a === "close") lb.close();
  else if (a === "prev") stepLb(-1);
  else if (a === "next") stepLb(1);
  else if (a === "place") { const id = lbId; lbReturn = null; lb.close(); $("#table").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); setTimeout(() => place(id, "verso"), reduce ? 0 : 350); }
});
lb.addEventListener("close", () => { if (lbReturn && lbReturn.focus) lbReturn.focus({ preventScroll: true }); });

/* ---------- keyboard ---------- */
document.addEventListener("keydown", e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (lb.open) {
    if (e.key === "ArrowLeft") stepLb(-1);
    if (e.key === "ArrowRight") stepLb(1);
    return;
  }
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  const k = e.key.toLowerCase();
  if (k === "d") { e.preventDefault(); draw(); }
  else if (k === "f" && current) { e.preventDefault(); toggleSide(); }
});

/* ---------- header ---------- */
$(".logo-dots").innerHTML = CATS.map(k => `<i style="background:${k.color}"></i>`).join("");
const top = $(".top");
const io = new IntersectionObserver(([en]) => top.classList.toggle("solid", !en.isIntersecting), { rootMargin: "-64px 0px 0px 0px", threshold: 0 });
io.observe($("#stage"));

/* ---------- start ---------- */
setNow(emptyFace()); fitMark(); renderPile(); renderLog(); markGrid(); updateCardLabel();
const fromHash = decodeURIComponent(location.hash.slice(1));
if (byId[fromHash]) place(fromHash, "verso"); else renderPanel("idle");
addEventListener("hashchange", () => { const id = decodeURIComponent(location.hash.slice(1)); if (byId[id]) { $("#table").scrollIntoView(); place(id, "verso"); } });
}
