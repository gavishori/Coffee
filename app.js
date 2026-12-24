/* הלוגיקה של הדף. את המתכונים עורכים ב-menu.js */
const $ = (s, r = document) => r.querySelector(s);
const KEY = "coffee18-base";
const round5 = n => Math.round(n / 5) * 5;

let base = loadBase();
let milk = "regular", decaf = false, done = new Set(), current = null;

function loadBase() {
  try { return { ...BASE, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; }
  catch { return { ...BASE }; }
}

/* ---------- חישוב מתכון ---------- */
function compute(d) {
  const k = d.scale ? (base.bigCup - base.yield) / (300 - 36) : 1;
  const r = { d, cupMl: d.scale ? base.bigCup : d.cupMl };
  if (d.shot) {
    r.dose = base.dose;
    r.total = base.yield;
    r.time = `${base.timeMin}-${base.timeMax}`;
    r.yield = base.yield;
    if (d.shot === "half") r.yield = Math.round(base.yield / 2);
    if (d.shot === "ristretto") {
      r.yield = Math.round(base.yield * .6);
      r.time = `${Math.round(base.timeMin * .72)}-${Math.round(base.timeMax * .73)}`;
    }
  }
  if (d.milk) {
    r.milk = d.scale ? round5(d.milk * k) : d.milk;
    r.pitcher = d.pitcherMin ? Math.max(80, r.milk) : r.milk;
    const m = MILKS.find(m => m.id === milk);
    r.temp = m.maxTemp || d.temp;
  }
  if (d.choc) r.choc = Math.round(d.choc * k);
  Object.assign(r, { water: d.water, ice: d.ice, icecream: d.icecream, foam: d.foam, air: AIR[d.id] || AIR.default });
  return r;
}

const fill = (s, r) => s.replace(/\{(\w+)\}/g, (_, k) => /^(time|temp)$/.test(k) ? `<b dir="ltr">${r[k]}</b>` : `<b>${r[k]}</b>`);

function stepsOf(r) {
  const out = [];
  for (const s of r.d.steps) {
    if (s === "@shot" || s === "@shot2") {
      const list = [...SHOT_STEPS[r.d.shot === "half" ? "half" : "double"]];
      if (decaf) { list[0] = DECAF_GRIND; list[3] += " " + DECAF_NOTE; }
      out.push(...list.map(t => ({ t, k: "אספרסו" })));
    } else if (s === "@steam") out.push(...STEAM_STEPS.map(t => ({ t, k: "חלב" })));
    else out.push({ t: s, k: "הרכבה" });
  }
  return out.map(x => ({ ...x, t: fill(x.t, r) }));
}

/* ---------- איור הכוס: השכבות בגובה יחסי לכמות ---------- */
function layersOf(r) {
  const L = [];
  if (r.choc) L.push(["choc", "שוקולד", r.choc, r.choc]);
  if (r.icecream) L.push(["cream", "גלידה", r.icecream, r.icecream]);
  if (r.ice) L.push(["ice", "קרח", r.ice, r.ice]);
  if (r.water) L.push(["water", "מים", r.water, r.water]);
  const coffee = r.yield && ["coffee", "אספרסו", r.yield, r.yield];
  if (r.d.cold) { L.push(["milk", "חלב", r.milk, r.milk], coffee); return L; }
  if (coffee) L.push(coffee);
  if (r.milk) {
    const vol = r.milk * 1.2, f = r.d.foamPart;
    L.push(["milk", "חלב", vol * (1 - f), r.milk], ["foam", "קצף", vol * f, r.foam]);
  }
  return L;
}

function cupSvg(r) {
  const L = layersOf(r), sum = L.reduce((a, l) => a + l[2], 0);
  const cap = Math.max(r.cupMl, sum * 1.06);
  const W = 320, top = 14, H = 60 + Math.min(130, cap * .4), bot = top + H;
  const wT = 60, wB = 46, cx = 236;
  let y = bot, shapes = "", labels = "", prevLy = 1e9;
  for (const [cls, name, ml, amount] of L) {
    const h = ml / cap * H; y -= h;
    shapes += `<rect class="l-${cls}" x="${cx - 70}" y="${y.toFixed(1)}" width="140" height="${(h + .6).toFixed(1)}"/>`;
    const mid = y + h / 2, ly = Math.min(mid, prevLy - 22); prevLy = ly;
    const txt = typeof amount === "number" ? `${name} ${amount} גרם` : `${name} ${amount}`;
    labels += `<path class="lead" d="M${cx - 54} ${mid.toFixed(1)}L${cx - 78} ${ly.toFixed(1)}H${cx - 88}"/><text x="${cx - 94}" y="${(ly + 5).toFixed(1)}">${txt}</text>`;
  }
  const minY = Math.min(0, prevLy - 14);
  const p = `M${cx - wT} ${top}L${cx - wB} ${bot - 10}Q${cx - wB} ${bot} ${cx - wB + 10} ${bot}H${cx + wB - 10}Q${cx + wB} ${bot} ${cx + wB} ${bot - 10}L${cx + wT} ${top}`;
  return `<svg class="cup" viewBox="0 ${minY.toFixed(0)} ${W} ${(bot + 8 - minY).toFixed(0)}" role="img" aria-label="שכבות המשקה בכוס">
    <clipPath id="cupclip"><path d="${p}Z"/></clipPath><g clip-path="url(#cupclip)">${shapes}</g><path class="glass" d="${p}"/>${labels}</svg>`;
}

/* ---------- תפריט ---------- */
function summary(d) {
  const r = compute(d), p = [];
  if (r.yield) p.push(`${r.yield} גרם אספרסו`);
  if (r.milk) p.push(`${r.milk} גרם חלב`);
  if (!r.milk && r.water) p.push(`${r.water} גרם מים`);
  if (r.icecream) p.push("כדור גלידה");
  return p.join(" · ");
}

function renderMenu() {
  $("#menu").innerHTML = GROUPS.map(g => `
    <section aria-labelledby="g-${g.id}">
      <h2 id="g-${g.id}">${g.name}</h2>
      <div class="grid">${DRINKS.filter(d => d.group === g.id).map(d => `
        <a class="card" href="#${d.id}">
          <img src="img/${d.photo}" alt="${d.name}" width="600" height="600" loading="lazy" onerror="this.classList.add('missing')">
          <div class="card-text"><h3>${d.name}</h3><p>${d.taste}</p><small>${summary(d)}</small></div>
        </a>`).join("")}</div>
    </section>`).join("");
}

/* ---------- מסך הכנה ---------- */
function renderDrink() {
  const d = current, r = compute(d), m = MILKS.find(x => x.id === milk);
  const facts = [];
  if (r.dose) facts.push(["קפה טחון", r.dose, "גרם"], ["בכוס", r.yield, "גרם"], ["חליטה", r.time, "שניות"]);
  if (r.milk) facts.push(["חלב", r.milk, "גרם"]);
  if (r.milk && !d.cold) facts.push(["חום החלב", r.temp, "מעלות"], ["קצף", r.foam, ""]);
  if (r.choc) facts.push(["שוקולד", r.choc, "גרם"]);
  if (r.water) facts.push([d.ice ? "מים קרים" : "מים חמים", r.water, "גרם"]);
  if (r.ice) facts.push(["קרח", r.ice, "גרם"]);
  facts.push(["כוס", d.cup, `${r.cupMl} מ"ל`]);
  const isNum = v => /^[\d-]+$/.test(v);

  $("#drink").innerHTML = `
    <header class="d-head">
      <img src="img/${d.photo}" alt="${d.name}" onerror="this.classList.add('missing')">
      <a class="back" href="#">חזרה לתפריט</a>
      <div class="d-title"><h1 tabindex="-1">${d.name}</h1><p>${d.taste}</p></div>
    </header>
    <div class="d-body">
      <div class="d-side">
        ${cupSvg(r)}
        <dl class="facts">${facts.map(([k, v, u]) => `<div><dt>${k}</dt><dd><span class="${isNum(v) ? "num" : "word"}" ${isNum(v) ? 'dir="ltr"' : ""}>${v}</span> ${u}</dd></div>`).join("")}</dl>
        ${r.milk ? `<fieldset class="opts"><legend>סוג חלב</legend>${MILKS.map(x => `<label><input type="radio" name="milk" value="${x.id}" ${x.id === milk ? "checked" : ""}><span>${x.name}</span></label>`).join("")}</fieldset>` : ""}
        ${m.note && r.milk ? `<p class="note">${m.note}</p>` : ""}
        ${d.shot ? `<label class="switch"><input type="checkbox" id="decaf" ${decaf ? "checked" : ""}><span>נטול קפאין</span></label>` : ""}
      </div>
      <div class="d-main">
        <h2>הכנה</h2>
        <ol class="steps">${stepsOf(r).map((s, i) => `<li><button type="button" data-i="${i}" aria-pressed="${done.has(i)}"><span class="n">${i + 1}</span><span><em>${s.k}</em>${s.t}</span></button></li>`).join("")}</ol>
        <p class="tip"><b>טיפ</b> ${d.tip}</p>
        ${d.shot ? `<h2>אם האספרסו לא יצא טוב</h2><dl class="fixes">${FIXES.map(f => `<div><dt>${f.when}</dt><dd>${f.then}</dd></div>`).join("")}</dl>` : ""}
      </div>
    </div>`;
}

/* ---------- ניווט ---------- */
let menuScroll = 0, lock = null;
async function keepAwake(on) {
  try {
    if (on && !lock) lock = await navigator.wakeLock.request("screen");
    if (!on && lock) { await lock.release(); }
  } catch { /* לא נתמך, לא נורא */ }
  if (!on || lock?.released) lock = null;
}
function route() {
  const d = DRINKS.find(x => x.id === location.hash.slice(1));
  if (d && !current) menuScroll = scrollY;
  const was = current;
  current = d || null;
  $("#home").hidden = !!d; $("#drink").hidden = !d;
  document.title = d ? `${d.name} | 18 גרם` : "18 גרם";
  if (d) { done.clear(); renderDrink(); scrollTo(0, 0); $("#drink h1").focus({ preventScroll: true }); }
  else if (was) { scrollTo(0, menuScroll); $(`.card[href="#${was.id}"]`)?.focus({ preventScroll: true }); }
  keepAwake(!!d);
}
addEventListener("hashchange", route);
document.addEventListener("visibilitychange", () => { if (!document.hidden && current) { lock = null; keepAwake(true); } });

$("#drink").addEventListener("click", e => {
  const b = e.target.closest(".steps button"); if (!b) return;
  const i = +b.dataset.i, on = !done.has(i);
  on ? done.add(i) : done.delete(i);
  b.setAttribute("aria-pressed", on);
});
$("#drink").addEventListener("change", e => {
  const y = scrollY, isMilk = e.target.name === "milk";
  if (isMilk) milk = e.target.value; else decaf = e.target.checked;
  renderDrink(); scrollTo(0, y);
  $(isMilk ? `input[value="${milk}"]` : "#decaf").focus({ preventScroll: true });
});

/* ---------- עריכת מתכון הבסיס ---------- */
const form = $("#base");
const LIMITS = { dose: [7, 25], yield: [15, 80], timeMin: [10, 60], timeMax: [10, 60], bigCup: [180, 600] };
function showBase() {
  for (const k in LIMITS) form.elements[k].value = base[k];
  $("#base-line").textContent = `${base.dose} גרם קפה, ${base.yield} גרם בכוס, ${base.timeMin} עד ${base.timeMax} שניות`;
}
form.addEventListener("input", () => {
  const next = {};
  for (const k in LIMITS) {
    const el = form.elements[k], v = +el.value, [a, b] = LIMITS[k];
    if (!el.value || v < a || v > b) { $("#base-msg").textContent = `ערך לא תקין: ${el.dataset.name} צריך להיות בין ${a} ל-${b}.`; return; }
    next[k] = v;
  }
  if (next.timeMin > next.timeMax) { $("#base-msg").textContent = "הזמן הקצר צריך להיות קטן מהזמן הארוך."; return; }
  base = next;
  try { localStorage.setItem(KEY, JSON.stringify(base)); $("#base-msg").textContent = "נשמר במכשיר הזה. כל המתכונים עודכנו."; }
  catch { $("#base-msg").textContent = "המתכונים עודכנו, אבל הדפדפן לא מאפשר לשמור."; }
  $("#base-line").textContent = `${base.dose} גרם קפה, ${base.yield} גרם בכוס, ${base.timeMin} עד ${base.timeMax} שניות`;
  renderMenu();
});
$("#base-reset").addEventListener("click", () => {
  try { localStorage.removeItem(KEY); } catch {}
  base = { ...BASE }; showBase(); renderMenu();
  $("#base-msg").textContent = "חזרנו למתכון המקורי.";
});

showBase(); renderMenu(); route();
