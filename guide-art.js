/* איורי ההסבר של המדריכים. איורים מקוריים, מצוירים בקוד.
   ב-guides.js כותבים art: "שם" (או רשימת שמות) כדי להציג איור. */
const GUIDE_ART = (() => {
  const svg = (w, h, label, body) =>
    `<svg class="art" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label.replace(/"/g, "&quot;")}">${body}</svg>`;
  const T = (x, y, s, c = "") => `<text class="${c}${/[א-ת]/.test(s) ? "" : " en"}" x="${x}" y="${y}">${s}</text>`;
  const N = (x, y, n) => `<circle class="badge" cx="${x}" cy="${y}" r="11"/><text class="badge-n" x="${x}" y="${y + 5}">${n}</text>`;
  const L = (x1, y1, x2, y2) => `<path class="lead" d="M${x1} ${y1}L${x2} ${y2}"/>`;
  /* חץ: קו עם ראש בכיוון נתון (מעלות) */
  const A = (d, x, y, deg) => `<path class="arrow" d="${d}"/><path class="arrow-h" d="M-9 -7L4 0L-9 7Z" transform="translate(${x} ${y}) rotate(${deg})"/>`;

  /* ידית עם סלסלה, במבט מהצד. x,y = מרכז השפה העליונה */
  const porta = (x, y) => `<g transform="translate(${x} ${y})">
    <path class="dark" d="M34 6L104 12Q112 14 112 20Q112 27 103 27L34 20Z"/>
    <path class="metal" d="M-36 0H36V8H32V24Q32 32 22 32H-22Q-32 32 -32 24V8H-36Z"/>
    <path class="metal" d="M-14 32H14L20 46H11L6 39H-6L-11 46H-20Z"/></g>`;
  const cup = (x, y) => `<path class="cupc" d="M${x - 20} ${y}H${x + 20}L${x + 15} ${y + 30}H${x - 15}Z"/><path class="line" d="M${x + 19} ${y + 6}q14 2 -3 15"/>`;
  const scale = (x, y, w, t) => `<rect class="metal" x="${x}" y="${y}" width="${w}" height="8" rx="3"/><rect class="dark" x="${x + 3}" y="${y + 8}" width="${w - 6}" height="22" rx="5"/>${T(x + w / 2, y + 25, t, "lcd")}`;

  const mat = (x, y, w) => `<rect class="mat" x="${x}" y="${y}" width="${w}" height="6" rx="2"/>`;

  /* שורת כפתורים. on = אילו מודגשים, ומה כתוב מעליהם */
  const buttons = (on, label) => {
    const all = ["POWER", "PROGRAM", "1 CUP", "2 CUP"];
    return svg(340, 128, label, all.map((b, i) => {
      const x = 46 + i * 83, hit = on[b];
      return `<circle class="${hit ? "hot" : "metal"}" cx="${x}" cy="66" r="26"/><circle class="line thin" cx="${x}" cy="66" r="19"/>`
        + (hit ? T(x, 24, hit, "accent") + T(x, 73, "●", "press") : "") + T(x, 116, b, "small" + (hit ? " accent" : ""));
    }).join(""));
  };

  const gauge = (x, name, deg, good) => {
    const p = (a, r) => { const t = (a - 90) * Math.PI / 180; return `${(x + r * Math.cos(t)).toFixed(1)} ${(58 + r * Math.sin(t)).toFixed(1)}`; };
    return `<circle class="${good ? "hot" : "metal"}" cx="${x}" cy="58" r="48"/><circle class="face" cx="${x}" cy="58" r="41"/>
      <path class="zone" d="M${p(-30, 33)}A33 33 0 0 1 ${p(40, 33)}"/><path class="line thin" d="M${p(-140, 33)}A33 33 0 0 1 ${p(-34, 33)}M${p(44, 33)}A33 33 0 0 1 ${p(80, 33)}"/>
      <path class="needle" d="M${x} 58L${p(deg, 30)}"/><circle class="needle-c" cx="${x}" cy="58" r="5"/>${T(x, 130, name, good ? "accent" : "")}`;
  };

  const basket = (x, dual) => {
    let holes = "";
    if (dual) holes = `<circle class="hole" cx="${x}" cy="62" r="4"/>`;
    else for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) {
      const dx = (c - 4) * 9 + (r % 2) * 4.5, dy = (r - 2) * 7;
      if ((dx / 42) ** 2 + (dy / 18) ** 2 < 1) holes += `<circle class="hole" cx="${x + dx}" cy="${62 + dy}" r="1.9"/>`;
    }
    return `<path class="metal" d="M${x - 68} 112Q${x - 68} 104 ${x - 58} 102L${x - 50} 62H${x + 50}L${x + 58} 102Q${x + 68} 104 ${x + 68} 112A68 18 0 0 1 ${x - 68} 112Z"/><ellipse class="metal" cx="${x}" cy="62" rx="50" ry="23"/>${holes}`;
  };

  const jug = (x, tipY, name, sub) => {
    const s = 84;
    return `<path class="milk" d="M${x - 47} ${s}H${x + 47}L${x + 50} 158Q${x + 50} 166 ${x + 42} 166H${x - 42}Q${x - 50} 166 ${x - 50} 158Z"/>
      <path class="line" d="M${x - 58} 44L${x - 46} 56V${s}L${x - 50} 158Q${x - 50} 166 ${x - 42} 166H${x + 42}Q${x + 50} 166 ${x + 50} 158L${x + 46} 56V48"/>
      <path class="wand" d="M${x + 36} 8L${x + 20} ${tipY}"/><circle class="tip" cx="${x + 20}" cy="${tipY}" r="5"/>
      <path class="lead dash" d="M${x - 46} ${s}H${x + 46}"/>${T(x, 192, name, "accent")}${T(x, 213, sub, "small")}`;
  };

  const machineBody = `
      <path class="glass-f" d="M58 24H176L166 58Q164 66 156 70H78Q70 66 68 58Z"/><path class="dark" d="M56 14Q117 4 178 14V25H56Z"/>
      <rect class="metal" x="56" y="146" width="232" height="146"/>
      <path class="metal" d="M52 72H290Q297 72 297 80V138Q280 150 262 150H82Q62 150 46 138V80Q46 72 52 72Z"/>
      <rect class="dark" x="37" y="84" width="9" height="34" rx="3"/><rect class="dark" x="297" y="88" width="14" height="32" rx="4"/>
      ${[78, 106, 131, 208, 234, 261].map(x => `<circle class="knob" cx="${x}" cy="102" r="10"/>`).join("")}
      <circle class="face" cx="171" cy="116" r="21"/><path class="needle" d="M171 116L176 100"/>
      <path class="dark" d="M66 150H80V160H96V168H50V160H66Z"/>
      <path class="metal" d="M104 150H152V166H104Z"/><path class="dark" d="M98 166H158V198Q128 212 98 198Z"/>
      <path class="metal" d="M178 150H244V170H178Z"/><path class="dark" d="M196 170H226V178H196Z"/><circle class="metal" cx="211" cy="192" r="18"/><circle class="line thin" cx="211" cy="192" r="13"/>
      <path class="line" d="M262 150V170"/><path class="wand" d="M274 150V166L318 246"/>
      <path class="metal" d="M42 292H302L308 344H36Z"/><path class="dark" d="M56 292H288L290 299H54Z"/>`;

  return {
    kit: { svg, T, N, L, A, machineBody },
    machine: () => svg(340, 356, "חזית המכונה עם מספרים לכל חלק", `${machineBody}
      ${N(117, 44, 1)}${N(20, 101, 2)}${N(73, 184, 3)}${N(128, 186, 4)}${N(231, 160, 5)}${N(211, 192, 6)}
      ${L(262, 172, 258, 196)}${N(257, 206, 7)}${N(312, 212, 8)}${N(326, 104, 9)}${N(172, 322, 10)}${L(236, 72, 236, 52)}${N(236, 42, 11)}`),

    panel: () => svg(340, 140, "לוח הכפתורים עם מספרים", `
      <rect class="metal" x="30" y="20" width="280" height="100" rx="12"/>
      <rect class="dark" x="17" y="44" width="13" height="46" rx="4"/><rect class="dark" x="310" y="44" width="16" height="46" rx="5"/>
      ${[56, 91, 126, 217, 252, 287].map(x => `<circle class="knob" cx="${x}" cy="58" r="15"/>`).join("")}
      <circle class="face" cx="171" cy="74" r="29"/><path class="needle" d="M171 74L178 50"/>
      ${[116, 136, 212, 232].map(x => `<circle class="led" cx="${x}" cy="96" r="3.5"/>`).join("")}
      ${N(13, 26, 1)}${L(17, 37, 22, 46)}${N(56, 58, 2)}${N(91, 58, 3)}${N(126, 58, 4)}${N(171, 82, 5)}${N(217, 58, 6)}${N(252, 58, 7)}${N(287, 58, 7)}${N(327, 26, 8)}${L(324, 37, 319, 46)}`),

    hold2: () => buttons({ "2 CUP": "החזק" }, "מחזיקים את הכפתור 2 CUP"),
    program: () => buttons({ "PROGRAM": "קודם", "1 CUP": "ואז", "2 CUP": "או" }, "לוחצים PROGRAM ואז 1 CUP או 2 CUP"),
    cleanCombo: () => buttons({ "POWER": "יחד", "1 CUP": "יחד", "2 CUP": "יחד" }, "מחזיקים יחד POWER, 1 CUP ו-2 CUP"),
    descaleCombo: () => buttons({ "2 CUP": "קודם", "POWER": "ואז" }, "מחזיקים 2 CUP ואז גם POWER"),

    gauges: () => svg(340, 142, "מד הלחץ: נמוך, אידיאלי וגבוה", gauge(58, "נמוך", -75) + gauge(170, "אידיאלי", 5, true) + gauge(282, "גבוה", 68)),

    baskets: () => svg(340, 180, "תחתית הסלסלות: דופן יחידה עם הרבה חורים, דופן כפולה עם חור אחד",
      basket(85, false) + basket(255, true) + T(85, 152, "דופן יחידה", "accent") + T(85, 173, "הרבה חורים, פולים טריים", "small") + T(255, 152, "דופן כפולה", "accent") + T(255, 173, "חור אחד, קפה טחון מראש", "small")),

    tamp: () => {
      const b = (x, r, ok) => `<path class="coffee" d="M${x - 38} ${74 - r}L${x + 38} ${74 + r}L${x + 34} 108H${x - 34}Z"/><path class="line" d="M${x - 46} 58H${x - 40}L${x - 35} 110H${x + 35}L${x + 40} 58H${x + 46}"/>
        <g transform="rotate(${r * 1.5} ${x} 74)"><rect class="metal" x="${x - 37}" y="62" width="74" height="11" rx="2"/><path class="dark" d="M${x - 8} 62V34Q${x - 17} 12 ${x} 12Q${x + 17} 12 ${x + 8} 34V62Z"/></g>${T(x, 138, ok ? "✓ ישר" : "✗ עקום", ok ? "accent" : "")}`;
      return svg(340, 148, "הידוק ישר לעומת הידוק עקום", b(250, 0, true) + b(90, 8, false));
    },

    insert: () => svg(340, 250, "מבט מלמעלה: מכניסים את הידית משמאל ומסובבים למרכז", `
      <g transform="rotate(42 170 90)" class="ghost"><path class="dark" d="M160 140H180L184 216Q170 226 156 216Z"/></g>
      <path class="dark" d="M160 140H180L184 222Q170 232 156 222Z"/>
      <circle class="metal" cx="170" cy="90" r="60"/><circle class="line thin" cx="170" cy="90" r="46"/>
      ${A("M100 196Q122 216 146 218", 148, 218, 4)}
      ${T(170, 86, "ראש החליטה", "small")}${T(170, 106, "מבט מלמעלה", "small")}${T(52, 176, "INSERT", "accent")}${T(52, 196, "מכניסים", "small")}${T(232, 200, "LOCK", "accent")}${T(232, 220, "ננעל", "small")}`),

    steam: () => svg(340, 222, "קצה הצינור בפני החלב להכנסת אוויר, ואז עמוק יותר לחימום",
      jug(255, 86, "1. מכניסים אוויר", "הקצה בפני החלב") + jug(85, 118, "2. מחממים", "הקצה עמוק יותר")
      + A("M62 140Q82 154 102 142", 104, 140, -38)),

    cleanStack: () => svg(340, 236, "מלמטה למעלה: ידית, סלסלה, דיסקית ניקוי, טבלית", `
      <rect class="tablet" x="102" y="16" width="36" height="14" rx="5"/>
      <ellipse class="dark" cx="120" cy="66" rx="42" ry="10"/>
      <path class="metal" d="M70 104H170V110H162L156 138H84L78 110H70Z"/>
      ${porta(120, 172)}
      ${[[40, 52], [80, 98], [142, 166]].map(([a, b]) => `<path class="lead dash" d="M120 ${a}V${b}"/>`).join("")}
      ${T(272, 29, "טבלית ניקוי", "accent")}${T(272, 72, "דיסקית ניקוי")}${T(272, 126, "סלסלה")}${T(272, 222, "ידית")}`),

    scaleWeigh: () => svg(340, 168, "ידית ריקה על המשקל מאופסת, ואחרי הטחינה 18 גרם", `
      ${porta(212, 52)}${mat(170, 98, 84)}${scale(166, 104, 92, "0.0")}${T(245, 156, "1. ידית ריקה, T", "accent")}
      ${porta(48, 52)}<path class="coffee" d="M18 52Q48 28 78 52Z"/>${mat(6, 98, 84)}${scale(2, 104, 92, "18.0")}${T(75, 156, "2. אחרי טחינה", "accent")}`),

    scaleBrew: () => svg(340, 214, "המשקל על מגש הטפטוף ועליו הכוס, מתחת לידית", `
      <path class="metal" d="M110 8H210V26H110Z"/>${porta(160, 28)}
      <path class="drip" d="M146 76V112M174 76V112"/>${cup(160, 100)}${scale(105, 131, 110, "34.0")}
      <path class="metal" d="M50 168H270L276 188H44Z"/><path class="dark" d="M62 162H258V169H62Z"/>
      ${T(292, 120, "כוס")}${L(268, 115, 192, 115)}${T(52, 150, "משקל")}${L(78, 145, 104, 145)}${T(160, 208, "מגש הטפטוף", "small")}`),

    scaleTop: () => svg(340, 262, "המשקל במבט מלמעלה: ארבעה כפתורי מגע בחזית, מתג ושקע טעינה בצד ימין", `
      <rect class="metal" x="70" y="10" width="200" height="242" rx="22"/><rect class="mat" x="66" y="34" width="208" height="150" rx="4"/>
      ${[50, 66, 82, 98, 114, 130, 146, 162].map(y => `<path class="rib" d="M76 ${y}H264"/>`).join("")}
      <rect class="dark" x="270" y="70" width="8" height="22" rx="3"/><rect class="dark" x="270" y="112" width="8" height="18" rx="3"/>
      ${T(98, 210, "‖▶")}${T(146, 210, "M")}${T(194, 210, "U")}${T(242, 210, "⏻/T")}
      ${N(98, 232, 1)}${N(146, 232, 2)}${N(194, 232, 3)}${N(242, 232, 4)}${L(280, 121, 296, 121)}${N(308, 121, 5)}${L(280, 81, 296, 81)}${N(308, 81, 6)}`),

    scaleDisplay: () => svg(340, 118, "התצוגה משמאל לימין: זמן, קצב זרימה, משקל", `
      <rect class="dark" x="10" y="8" width="320" height="62" rx="12"/>
      ${T(66, 48, "0:27", "lcd big")}${T(170, 48, "1.6", "lcd big")}${T(274, 48, "36.0", "lcd big")}
      ${T(66, 92, "זמן", "accent")}${T(170, 92, "קצב זרימה", "accent")}${T(274, 92, "משקל", "accent")}${T(170, 112, "g/s", "small")}${T(274, 112, "g", "small")}`),
  };
})();
