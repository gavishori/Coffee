/* חלון המדריכים. את התוכן עורכים ב-guides.js */
(() => {
  const bar = document.getElementById("guide-bar");
  const dlg = document.getElementById("guide");
  const ticks = new Set();      // נשמר גם אחרי סגירה, כדי לחזור לאותו שלב
  let g = null, tab = 0;

  bar.innerHTML = GUIDES.map(x => `<button type="button" data-guide="${x.id}">${x.button}</button>`).join("");

  /* מילים באנגלית בתוך משפט עברי נשארות בסדר הנכון (1 CUP ולא CUP 1) */
  const ltr = s => s.replace(/‖▶|5V\/1A|(?:⏻\/)?(?:[12] )?[A-Z][A-Za-z!-]*(?: ?\/? ?(?:[12] )?[A-Z][A-Za-z!-]*)*/g, m => `<bdi dir="ltr">${m}</bdi>`);
  const arts = a => `<div class="arts">${[].concat(a).map(n => GUIDE_ART[n]()).join("")}</div>`;
  const partHtml = (p, pi) => {
    let h = p.title ? `<h3>${p.title}</h3>` : "";
    if (p.intro) h += `<p class="g-intro">${ltr(p.intro)}</p>`;
    if (p.art) h += arts(p.art);
    if (p.legend) h += `<ol class="g-legend">${p.legend.map((t, i) => `<li><span class="num-b">${i + 1}</span>${t}</li>`).join("")}</ol>`;
    if (p.check) {
      h += `<ol class="steps">${p.check.map((x, i) => {
        const [t, art] = [].concat(x);
        const k = `${g.id}-${tab}-${pi}-${i}`;
        return `<li><button type="button" data-tick="${k}" aria-pressed="${ticks.has(k)}"><span class="n">${i + 1}</span><span>${ltr(t)}</span></button>${art ? arts(art) : ""}</li>`;
      }).join("")}</ol><button type="button" class="g-reset" data-reset="${g.id}-${tab}-${pi}-">התחל מחדש</button>`;
    }
    if (p.list) h += `<ul class="g-list">${p.list.map(t => `<li>${ltr(t)}</li>`).join("")}</ul>`;
    if (p.pairs) h += `<dl class="g-pairs">${p.pairs.map(([a, b], i) => `<div><dt>${p.numbered ? `<span class="num-b">${i + 1}</span>` : ""}<bdi>${a}</bdi></dt><dd>${ltr(b)}</dd></div>`).join("")}</dl>`;
    return `<section>${h}</section>`;
  };

  function render() {
    const t = g.tabs[tab];
    dlg.innerHTML = `
      <header class="g-head">
        <h2 id="guide-title">${g.title}</h2>
        <button type="button" class="g-close">סגירה</button>
        <div class="g-tabs" role="tablist">${g.tabs.map((x, i) => `<button type="button" role="tab" id="gt-${i}" aria-controls="g-panel" aria-selected="${i === tab}" tabindex="${i === tab ? 0 : -1}" data-tab="${i}">${x.name}</button>`).join("")}</div>
      </header>
      <div class="g-body" id="g-panel" role="tabpanel" aria-labelledby="gt-${tab}">
        ${t.note ? `<p class="g-note">${t.note}</p>` : ""}${t.parts.map(partHtml).join("")}
      </div>`;
    dlg.scrollTop = 0;
  }
  function setTab(i) { tab = i; render(); dlg.querySelector(`[data-tab="${i}"]`).focus({ preventScroll: true }); }

  /* פתיחה מוסיפה צעד להיסטוריה, כך שכפתור "חזור" בטלפון סוגר את החלון ולא את המשקה */
  function open(id) {
    g = GUIDES.find(x => x.id === id); tab = 0;
    render();
    dlg.showModal();
    document.documentElement.classList.add("guide-open");
    history.pushState({ guide: id }, "");
  }
  function hide() {
    if (!dlg.open) return;
    dlg.close();
    document.documentElement.classList.remove("guide-open");
  }
  const close = () => history.state?.guide ? history.back() : hide();
  addEventListener("popstate", hide);

  bar.addEventListener("click", e => { const b = e.target.closest("[data-guide]"); if (b) open(b.dataset.guide); });
  dlg.addEventListener("cancel", e => { e.preventDefault(); close(); });
  dlg.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.classList.contains("g-close")) return close();
    if (b.dataset.tab) return setTab(+b.dataset.tab);
    if (b.dataset.tick) {
      const k = b.dataset.tick, on = !ticks.has(k);
      on ? ticks.add(k) : ticks.delete(k);
      b.setAttribute("aria-pressed", on);
    }
    if (b.dataset.reset) {
      for (const k of [...ticks]) if (k.startsWith(b.dataset.reset)) ticks.delete(k);
      b.parentElement.querySelectorAll("[data-tick]").forEach(x => x.setAttribute("aria-pressed", false));
    }
  });
  dlg.addEventListener("keydown", e => {
    if (!e.target.dataset.tab) return;
    const n = g.tabs.length, d = { ArrowLeft: 1, ArrowRight: -1 }[e.key];
    if (d) { e.preventDefault(); setTab((tab + d + n) % n); }
  });
})();
