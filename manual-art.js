/* איורים להוראות ההפעלה (manual.js). איורים מקוריים, מצוירים בקוד לפי השלבים שבחוברת.
   GUIDE_FRAME = איורי שלבים קטנים. "tank fill" מפעיל את tank עם "fill". */
const GUIDE_FRAME = (() => {
  const { svg, T, N, L, A } = GUIDE_ART.kit;
  const W = 160, H = 130;
  const g = (t, b) => `<g transform="${t}">${b}</g>`;
  const at = (x, y, b, s = 1, r = 0) => g(`translate(${x} ${y}) scale(${s}) rotate(${r})`, b);
  const S = (d, w = 1) => `<path class="spark" d="${d}" stroke-width="${w * 2}"/>`;

  /* חצים */
  const down = (x, y, l = 26) => A(`M${x} ${y}V${y + l}`, x, y + l, 90);
  const up = (x, y, l = 26) => A(`M${x} ${y}V${y - l}`, x, y - l, -90);
  const left = (x, y, l = 24) => A(`M${x} ${y}H${x - l}`, x - l, y, 180);
  const right = (x, y, l = 24) => A(`M${x} ${y}H${x + l}`, x + l, y, 0);
  /* קשת: זוויות מלמעלה, עם כיוון השעון */
  const arc = (x, y, r, a, b) => {
    const p = d => [(x + r * Math.sin(d * Math.PI / 180)).toFixed(1), (y - r * Math.cos(d * Math.PI / 180)).toFixed(1)];
    const cw = b > a, [x2, y2] = p(b);
    return A(`M${p(a).join(" ")}A${r} ${r} 0 ${Math.abs(b - a) > 180 ? 1 : 0} ${cw ? 1 : 0} ${x2} ${y2}`, x2, y2, cw ? b : b + 180);
  };

  /* חלקים קבועים */
  const PORTA = `<path class="dark" d="M-32 6L-74 10Q-80 12 -80 17Q-80 23 -74 23L-32 20Z"/><path class="metal" d="M-36 0H36V7H32V24Q32 31 23 31H-23Q-32 31 -32 24V7H-36Z"/><path class="metal" d="M-13 31H13L19 45H10L5 38H-5L-10 45H-19Z"/>`;
  const FRONT = `<path class="metal" d="M-30 0H30V7H26V24Q26 30 18 30H-18Q-26 30 -26 24V7H-30Z"/><path class="metal" d="M-13 34H13L20 48H11L6 40H-6L-11 48H-20Z"/><circle class="dark" cx="0" cy="20" r="14"/>`;
  const BASKET = `<path class="metal" d="M-36 0H36V5H31L26 24H-26L-31 5H-36Z"/>`;
  const FUNNEL = `<path class="dark" d="M-30 -24H30V-18H27L34 0V7H-34V0L-27 -18H-30Z"/>`;
  const TAMPER = `<rect class="metal" x="-26" y="-9" width="52" height="9" rx="2"/><path class="dark" d="M-7 -9V-32Q-15 -50 0 -50Q15 -50 7 -32V-9Z"/>`;
  const RAZOR = `<path class="metal" d="M-36 -36H36V0H26V9H-26V0H-36Z"/>`;
  const FAUCET = `<path class="metal" d="M70 14V6Q70 2 76 2H112Q134 2 140 24H130Q126 14 112 14H88V20H70Z"/>`;
  const drop = (x, y) => `<path class="water" d="M${x} ${y - 6}Q${x + 5} ${y + 1} ${x} ${y + 4}Q${x - 5} ${y + 1} ${x} ${y - 6}Z"/>`;
  const drops = l => l.map(([x, y]) => drop(x, y)).join("");
  const HOPPER = `<path class="dark" d="M-44 -26H44V-19H-44Z"/><path class="glass-f" d="M-42 -19H42L34 4Q32 10 24 10H-24Q-32 10 -34 4Z"/><path class="dark" d="M-16 10H16V17H-16ZM-5 -14H5V6H-5Z"/>`;
  const TOP = `<path class="metal" d="M12 96H148V130H12Z"/><path class="dark" d="M62 90H98V96H62Z"/>${[40, 80, 120].map(x => `<circle class="knob" cx="${x}" cy="114" r="10"/>`).join("")}`;
  const bean = (x, y, r = 30) => g(`translate(${x} ${y}) rotate(${r})`, `<ellipse class="bean" rx="7" ry="5"/><path class="beanl" d="M-6 0Q0 3 6 0"/>`);
  const beans = l => l.map(([x, y], i) => bean(x, y, i * 47)).join("");
  const FILTER = `<path class="water" d="M-15 -11H15L11 11H-11Z"/>`;
  const GLASS = `<path class="water-l" d="M37 58H123L115 112H45Z"/><path class="line" d="M30 20L43 116H117L130 20"/><ellipse class="line" cx="80" cy="20" rx="50" ry="7"/>`;
  const finger = (x, y) => at(x, y, `<path class="hand" d="M-6 2Q-7 -7 0 -7Q7 -7 7 2L9 19L23 24Q30 27 29 35L27 52H-3L-15 34Q-19 27 -12 26L-5 31Z"/>`);
  const mug = (x, y, s = 1) => at(x, y, `<path class="ink" d="M-9 -7H8V3Q8 7 4 7H-5Q-9 7 -9 3Z"/><path class="line thin" d="M8 -5q8 0 0 8M-11 10H10"/>`, s);
  const mark = (w, x, y) => w === "1" ? mug(x, y) : w === "2" ? mug(x - 12, y) + mug(x + 13, y) : T(x, y + 5, { power: "POWER", program: "PROGRAM", filter: "FILTER SIZE" }[w], "small");
  const btn = (x, y, r, on) => `<circle class="${on ? "hot" : "metal"}" cx="${x}" cy="${y}" r="${r}"/><circle class="line thin" cx="${x}" cy="${y}" r="${r * .72}"/>`;
  const rays = (x, y, r1, r2, n = 12) => S([...Array(n)].map((_, i) => { const a = i * 2 * Math.PI / n; return `M${(x + r1 * Math.cos(a)).toFixed(1)} ${(y + r1 * Math.sin(a)).toFixed(1)}L${(x + r2 * Math.cos(a)).toFixed(1)} ${(y + r2 * Math.sin(a)).toFixed(1)}`; }).join(""));
  const steamI = (x, y, s = 1) => at(x, y, `<path class="line" d="M-7 8Q-12 2 -7 -3T-7 -10M0 8Q-5 0 0 -5T0 -14M7 8Q2 2 7 -3T7 -10"/>`, s);
  const waterI = (x, y, s = 1) => at(x, y, drop(-6, 3) + drop(5, 0), s);
  const puff = (x, y) => `<path class="puff" d="M${x - 18} ${y + 8}q-8 -10 4 -13q2 -11 13 -7q10 -7 15 4q12 3 5 14q-3 9 -14 6q-9 6 -13 0q-8 3 -10 -4Z"/>`;
  const STRIP = `<path class="metal" d="M18 6H142V30H18Z"/>` + T(48, 23, "INSERT", "small") + T(116, 23, "LOCK", "small") + `<path class="lead" d="M78 18H92M88 14L92 18L88 22"/>`;

  /* חוגת קיטור: קיטור משמאל, המתנה למעלה, מים מימין */
  const knob = (x, y, r, to) => {
    const deg = { steam: -45, water: 45, standby: 0 }[to];
    return `<circle class="metal" cx="${x}" cy="${y}" r="${r}"/>${g(`translate(${x} ${y}) rotate(${deg})`, `<rect class="knob" x="${-r * .24}" y="${-r}" width="${r * .48}" height="${r * 2}" rx="3"/><path class="mk" d="M0 ${-r + 3}V${-r * .55}"/>`)}`
      + steamI(x - r - 13, y - r * .72, .85) + waterI(x + r + 13, y - r * .72, .95)
      + (to === "water" ? arc(x, y, r * .62, -80, 25) : to === "steam" ? arc(x, y, r * .62, 80, -25) : arc(x, y, r * .62, -100, -22));
  };

  /* סכינים */
  const BURR = `<path class="line" d="M-24 -8Q0 -36 24 -8"/><ellipse class="metal" rx="34" ry="15"/><path class="metal" d="M-34 0Q-30 22 0 24Q30 22 34 0A34 15 0 0 1 -34 0Z"/><ellipse class="dark" rx="22" ry="9"/>${[-18, -9, 0, 9, 18].map(x => `<path class="line thin" d="M${x} -7L${x * 1.5} -12M${x} 7L${x * 1.5} 13"/>`).join("")}`;
  const CONE = `<path class="metal" d="M-7 -22H7L24 16H-24Z"/><path class="line thin" d="M-5 -20Q2 -2 -14 16M2 -21Q12 -2 2 16M8 -18Q20 0 17 16"/>`;
  const WELL = `<ellipse class="metal" cx="80" cy="92" rx="56" ry="26"/><ellipse class="dark" cx="80" cy="92" rx="42" ry="18"/>` + at(80, 90, CONE, .75);
  const BRUSH = `<path class="mk" d="M-5 0V9M0 0V11M5 0V9"/><path class="hand" d="M-8 0H8L6 -14Q12 -58 0 -60Q-12 -58 -6 -14Z"/>`;
  const RINGW = inner => `<circle class="metal" cx="80" cy="66" r="50"/><circle class="dark" cx="80" cy="66" r="33"/>${[...Array(16)].map((_, i) => `<path class="line thin" d="M80 33L88 47" transform="rotate(${i * 22.5} 80 66)"/>`).join("")}<circle class="metal" cx="80" cy="66" r="13"/>${inner}`;
  const lockTop = to => T(80, 14, to === "lock" ? "LOCK" : "UNLOCK", "small");
  const CRADLE = `<path class="metal" d="M42 4H118V24H42Z"/><path class="dark" d="M36 24H46V58L52 66H40L36 58ZM124 24H114V58L108 66H120L124 58Z"/><path class="dark" d="M70 24H90V34H70Z"/>`;
  const wand = (x, y) => at(x, y, `<path class="wand" d="M0 0V26L-10 84"/><path class="dark" d="M-6 18H6L4 46H-8Z"/><circle class="dark" cx="10" cy="26" r="7"/><circle class="tip" cx="-10" cy="84" r="4"/>`);
  const JUG = `<path class="milk" d="M-32 -4H32L34 34Q34 40 28 40H-28Q-34 40 -34 34Z"/><path class="line" d="M-44 -32L-32 -22L-34 34Q-34 40 -28 40H28Q34 40 34 34L32 -26M33 -16H46Q52 -16 50 -6L46 18Q44 24 34 24"/>`;
  const CLOTH = `<path class="cloth" d="M-22 -14L16 -20L24 12L-14 22Z"/><path class="hand" d="M44 -8L10 -8Q0 -8 0 -2Q-8 -2 -6 4Q-10 8 -2 12H44Z"/>`;
  const two = (level, stream) => `<path class="metal" d="M52 2H108V16H52Z"/>${at(80, 16, FRONT, .72)}${stream}${[48, 112].map(x => `<path class="cupc" d="M${x - 25} 80H${x + 25}L${x + 19} 122H${x - 19}Z"/>${level(x)}`).join("")}`;
  const TANK = `<path class="glass-f" d="M-30 -50H30L24 46H-24Z"/><path class="line" d="M-30 -50H30L24 46H-24Z"/>`;
  const FSTICK = `<path class="line" d="M0 -20V10"/><path class="water" d="M-9 10H9V30H-9Z"/>`;
  const clock = (x, y, s) => `<circle class="line" cx="${x}" cy="${y}" r="9"/><path class="line" d="M${x} ${y - 5}V${y}H${x + 4}"/>` + T(x + 46, y + 5, s, "small");

  const grind = (n, w = 1) => {
    let s = `<path class="metal" d="M14 34H146Q132 78 80 80Q28 78 14 34Z"/>`;
    for (let i = -3; i <= 3; i++) {
      const v = n - i, x = 80 + i * 20, y = 68 - Math.abs(i) ** 1.7 * 3.2;
      if (v >= 1 && v <= 16) s += T(x, y, String(v), i ? "small" : "accent");
    }
    return T(80, 22, "GRIND SIZE", "small") + s + `<rect class="line thin sel" x="68" y="52" width="24" height="22" rx="3"/>`
      + left(64, 98, 26) + right(96, 98, 26) + T(38, 124, "דק", "small") + T(122, 124, "גס", "small");
  };
  const amount = () => {
    const tick = [...Array(9)].map((_, i) => `<path class="line${i < 4 ? " thin" : ""}" d="M80 8V${i < 4 ? 14 : 18}" transform="rotate(${-40 + i * 32} 80 60)"/>`).join("");
    return tick + btn(80, 60, 38, true) + `<circle class="metal" cx="80" cy="60" r="24"/><path class="mk" d="M88 60H104"/>` + T(24, 26, "LESS", "small") + T(24, 104, "MORE", "small") + T(80, 126, "GRIND AMOUNT", "small");
  };
  const filterSize = () => btn(80, 34, 25, true) + finger(84, 34) + T(38, 74, "FILTER", "small") + T(38, 90, "SIZE", "small")
    + `<circle class="line" cx="44" cy="106" r="5"/><circle class="led" cx="118" cy="106" r="6"/>` + T(44, 127, "SINGLE", "small") + T(116, 127, "DOUBLE", "small");
  const buttonRow = (names, on, hold) => names.map((n, i) => {
    const x = 28 + i * 52, hit = n === on;
    return (hit && hold ? rays(x, 40, 23, 29) : "") + btn(x, 40, 21, hit) + (hit ? finger(x + 2, 40) : "") + (hit && names.length ? `<path class="lead" d="M${x} 94V100"/>` : "") + label(n, x, 112);
  }).join("");
  const label = (n, x, y) => n === "program" ? T(x, y + 4, "PROG", "small") : n === "filter" ? T(x, y + 4, "FILTER", "small") : n === "power" ? T(x, y + 4, "POWER", "small") : n === "1" ? mug(x, y - 2, .9) : mug(x - 11, y - 2, .85) + mug(x + 12, y - 2, .85);

  const F = {
    wash: () => `<path class="water-l" d="M0 78Q20 72 40 78T80 78T120 78T160 78V130H0Z"/>${at(76, 62, TANK, .95, -24)}<path class="cloth" d="M94 34L116 26L124 50L102 58Z"/><path class="hand" d="M160 40L118 34Q106 34 110 42Q104 46 110 52L160 66Z"/>${[[112, 14, 8], [128, 20, 6], [96, 20, 5]].map(([x, y, r]) => `<circle class="puff" cx="${x}" cy="${y}" r="${r}"/>`).join("")}${T(28, 118, "40°", "")}`,
    tap: w => FAUCET + drops([[79, 34], [74, 46], [84, 50], [78, 62], [82, 122], [74, 116]]) + (w === "porta" ? at(80, 50, BASKET, .8, -8) + at(84, 82, PORTA, .85, -5) : at(80, 78, w === "filter" ? FILTER : BASKET, w === "filter" ? 1.6 : 1.1, -10)) + drops([[70, 74], [90, 70]]),
    rinsePorta: () => STRIP.replace(/d="M18 6H142V30H18Z"/, `d="M18 2H142V28H18Z"`) + at(80, 34, FRONT, 1.1) + drops([[64, 100], [96, 100], [62, 118], [98, 118]]),
    hopperLock: () => TOP + at(80, 48, HOPPER, .8) + down(136, 40, 34) + `<circle class="metal" cx="26" cy="34" r="20"/><rect class="knob" x="8" y="29" width="36" height="10" rx="3"/>` + arc(26, 34, 25, 40, 150),
    hopper: d => TOP + at(80, d === "up" ? 58 : 58, HOPPER, .85) + (d === "up" ? up(138, 74, 40) : down(138, 26, 44)),
    hopperDial: to => {
      const lock = to === "lock";
      return `<circle class="metal" cx="80" cy="72" r="46"/><rect class="knob" x="${lock ? 70 : 38}" y="${lock ? 30 : 62}" width="${lock ? 20 : 84}" height="${lock ? 84 : 20}" rx="4"/>` + lockTop(to) + (lock ? arc(80, 72, 36, 30, 140) : arc(80, 72, 36, 150, 30) );
    },
    beans: w => w === "in" ? `<path class="cloth" d="M4 8L74 22L62 66L4 56Z"/>${T(34, 44, "פולים", "bagt")}${beans([[84, 38], [96, 48], [86, 58], [102, 66], [92, 74], [80, 84], [98, 88]])}${at(92, 112, HOPPER.replace(/<path class="dark" d="M-44[^>]*>/, ""), 1)}`
      : w === "out" ? at(56, 46, HOPPER, 1, 125) + beans([[82, 70], [94, 78], [84, 86], [104, 90], [94, 98], [114, 102], [102, 112], [122, 116], [86, 108]])
        : at(80, 34, HOPPER, .95) + beans([[80, 58], [74, 68], [86, 72], [78, 80]]) + `<path class="dark" d="M36 84H124V126H36Z"/>` + T(80, 111, "כלי אטום", "small") + arc(80, 20, 58, 75, 118),
    soak: w => GLASS + (w === "filter" ? at(80, 86, FILTER, 1.7, 20) + T(80, 48, "5 דקות", "accent") : `<g transform="translate(80 92) rotate(65)"><rect class="hand" x="-9" y="-16" width="18" height="32" rx="7"/><circle class="hole" cx="0" cy="-10" r="2"/></g>` + T(80, 48, "לילה", "accent")),
    filterParts: () => at(48, 26, `<path class="metal" d="M-18 -10H18V0H8V10H-8V0H-18Z"/>`) + at(48, 56, FILTER, .95) + `<path class="metal" d="M32 76H64L58 124H38Z"/><circle class="face" cx="48" cy="108" r="8"/>` + down(16, 30, 54) + `<rect class="line" x="92" y="22" width="52" height="42" rx="4"/><path class="line" d="M92 34H144M104 16V26M132 16V26"/>` + T(118, 55, "60 יום", "small") + `<circle class="face" cx="118" cy="94" r="20"/><path class="zone2" d="M118 94L118 114A20 20 0 0 0 136 102Z"/><path class="arrow-h" d="M110 128L118 118L126 128Z"/>`,
    date: () => `<circle class="face" cx="80" cy="54" r="48"/><path class="zone2" d="M80 54L80 102A48 48 0 0 0 121.500 78Z"/><circle class="metal" cx="80" cy="54" r="22"/>${[...Array(12)].map((_, i) => { const a = (180 - i * 30) * Math.PI / 180; return T((80 + 36 * Math.sin(a)).toFixed(1), (59 - 36 * Math.cos(a)).toFixed(1), String(i ? 12 - i : 12), "dk"); }).join("")}<path class="arrow-h" d="M70 118L80 106L90 118Z"/>` + T(128, 122, "החלפה", "small"),
    tank: w => w === "filter" ? at(80, 72, TANK + FSTICK, 1.05) + down(80, 6, 32) + S("M42 96L50 100M42 110L50 108M118 96L110 100M118 110L110 108")
      : w === "fill" ? `<path class="metal" d="M0 40H36V130H0Z"/>` + at(82, 72, `<path class="glass-f" d="M-30 -50H30L24 46H-24Z"/><path class="water" d="M-28 -26H28L24 46H-24Z"/><path class="line" d="M-30 -50H30L24 46H-24ZM-28 -26H-10"/>` + FSTICK) + T(94, 42, "MAX", "small") + down(136, 44, 44)
        : `<path class="metal" d="M10 34H70V130H10Z"/><circle class="knob" cx="40" cy="60" r="12"/>` + at(104, 76, `<path class="water" d="M-28 -26H28L24 46H-24Z"/><path class="line" d="M-30 -50H30L24 46H-24Z"/><path class="line" d="M-10 -50V-64H10V-50"/>`, .95) + down(148, 34, 50),
    press: (w, hold) => (hold ? rays(80, 42, 35, 44, 16) : "") + btn(80, 42, 32, true) + finger(84, 44) + (w === "power" || w === "program" ? T(w === "power" ? 32 : 40, 118, w.toUpperCase(), "small") : w === "1" ? mug(34, 112, 1.2) : mug(24, 112, 1.1) + mug(51, 112, 1.1)) + (hold ? T(128, 118, "החזקה", "accent small") : ""),
    groupWater: () => btn(36, 34, 22, true) + finger(39, 35) + mug(26, 114, .9) + mug(48, 114, .9) + `<path class="metal" d="M84 20H156V48H84Z"/><path class="dark" d="M92 48H148V56H92Z"/>` + drops([[98, 72], [112, 68], [128, 74], [142, 68], [104, 90], [120, 88], [136, 92], [112, 108], [130, 110]]),
    dial: (to, s) => knob(80, 60, 36, to) + (s ? clock(56, 116, `${s} שניות`) : T(80, 120, { steam: "קיטור", water: "מים חמים", standby: "מצב המתנה" }[to], "small")),
    basketIn: () => at(84, 14, BASKET) + down(84, 42, 22) + at(84, 78, PORTA),
    discIn: () => `<ellipse class="dark" cx="84" cy="12" rx="26" ry="7"/>` + down(84, 20, 8) + at(84, 44, BASKET, .9) + down(84, 68, 8) + at(84, 86, PORTA, .9),
    tabletIn: () => `<rect class="tablet" x="66" y="8" width="36" height="14" rx="5"/>` + down(84, 28, 22) + `<ellipse class="dark" cx="84" cy="68" rx="28" ry="6"/>` + at(84, 70, PORTA),
    grindSize: n => grind(+n),
    amount, filterSize,
    funnel: () => at(84, 50, FUNNEL) + at(84, 62, PORTA) + A("M34 30Q50 14 66 16", 68, 16, 10) + A("M134 30Q118 14 104 16", 102, 16, 170),
    cradle: () => CRADLE + at(80, 52, FUNNEL, .6) + at(80, 56, FRONT, .9) + S("M22 40L32 44M22 56H31M138 40L128 44M138 56H129") + finger(84, 82) + T(136, 108, "דחיפה", "small"),
    tamp: () => `<path class="coffee" d="M52 74Q80 52 108 74V80H52Z"/>` + at(80, 80, PORTA, .9) + at(80, 58, TAMPER, .95) + down(30, 14, 34) + T(124, 24, "10-15", "small") + T(124, 42, 'ק"ג', "small"),
    tamped: () => at(80, 72, PORTA) + at(80, 72, TAMPER) + `<path class="lead dash accentl" d="M18 64H144"/><path class="arrow-h" d="M20 46H36L28 60ZM20 82H36L28 68Z"/>`,
    razor: () => at(70, 58, `<g>${at(0, 0, PORTA, .75)}${at(0, -1, RAZOR, .8)}</g>`, 1, 28) + arc(88, 32, 30, -40, 80) + `<path class="dark" d="M84 104H150V130H84ZM80 98H154V104H80Z"/>` + [[100, 74], [108, 82], [102, 88], [112, 92], [106, 80]].map(([x, y]) => `<circle class="coffee" cx="${x}" cy="${y}" r="2.500"/>`).join(""),
    insert: () => STRIP + at(92, 74, PORTA) + A("M42 74V52Q42 44 50 44H104", 106, 44, 0),
    pour: w => (w ? btn(26, 26, 18, true) + at(28, 27, finger(0, 0), .8) + mug(14, 90, .8) + mug(34, 90, .8) : "") + g("translate(22 0)", `<path class="metal" d="M52 2H108V16H52Z"/>${at(80, 16, FRONT, .85)}<path class="drip" d="M67 58V84M93 58V84"/>${[60, 100].map(x => `<path class="cupc" d="M${x - 17} 84H${x + 17}L${x + 13} 112H${x - 13}Z"/><path class="coffee" d="M${x - 14.500} 98H${x + 14.500}L${x + 13} 112H${x - 13}Z"/>`).join("")}<path class="metal" d="M34 116H126V126H34Z"/>`),
    jugUp: () => at(76, 74, JUG, .95) + wand(94, 4) + up(140, 112, 32),
    jugSteam: () => at(76, 80, JUG, .95) + wand(94, 10) + `<path class="line thin" d="M56 98Q70 88 80 98M62 108Q74 100 84 108M52 88Q58 82 66 88"/>` + steamI(30, 32),
    wipe: () => `<path class="metal" d="M6 0H150V12H6Z"/>` + wand(66, 12) + at(66, 84, CLOTH, 1.05),
    wandOut: () => `<path class="metal" d="M6 0H150V12H6Z"/>` + wand(90, 8) + puff(80, 106) + `<path class="metal" d="M20 122H140V130H20Z"/>`,
    pin: () => at(76, 4, `<path class="wand" d="M8 0L0 54"/><circle class="tip" cx="0" cy="54" r="5"/>`) + `<path class="mk2" d="M76 64V84"/><path class="hand" d="M64 84H88V122Q76 132 64 122Z"/>` + up(118, 104, 40),
    tipOff: () => `<path class="wand" d="M86 0L80 62"/><rect class="tip" x="70" y="58" width="20" height="22" rx="6"/><path class="hand" d="M66 72L62 60Q46 66 34 86Q26 104 40 108Q56 108 78 92L98 78Q100 68 94 60L92 76Q80 84 66 72Z"/>` + arc(80, 74, 46, 100, 170),
    knock: () => at(58, 26, PORTA, .9, 145) + `<path class="coffee" d="M58 58L104 46L108 62L64 74Z"/>` + down(132, 20, 36) + `<path class="dark" d="M34 88H132L126 130H40Z"/><path class="metal" d="M30 82H136V90H30Z"/>`,
    pinFilter: () => `<circle class="metal" cx="80" cy="74" r="52"/><circle class="dark" cx="80" cy="74" r="42"/>${[...Array(49)].map((_, i) => { const x = (i % 7 - 3) * 11, y = ((i / 7 | 0) - 3) * 11; return x * x + y * y < 1500 ? `<circle class="led" cx="${80 + x}" cy="${74 + y}" r="2"/>` : ""; }).join("")}<path class="mk2" d="M91 74L104 50"/><path class="hand" d="M98 52L110 58L136 14Q132 2 120 4Z"/>`,
    light: w => (w === "flash" ? rays(80, 48, 28, 42, 14) : "") + `<circle class="led" cx="80" cy="48" r="20"/>` + T(80, 114, "CLEAN / DESCALE", "small"),
    drainFill: () => `<path class="metal" d="M38 34H112V50H60V104H112V112H38Z"/><path class="dark" d="M30 112H92V124H30Z"/><path class="glass-f" d="M50 14H84L78 34H56Z"/><path class="water" d="M114 40H132V108H114Z"/>` + left(24, 118, 14) + up(123, 34, 22),
    hold3: () => T(80, 18, "יחד 3 שניות", "accent") + [[28, "power"], [82, "1"], [132, "2"]].map(([x, n]) => btn(x, 52, 21, true) + `<circle class="dark" cx="${x}" cy="52" r="7"/>` + label(n, x, 96)).join(""),
    hourglass: () => `<path class="metal" d="M48 6H112V14H48ZM48 92H112V100H48Z"/><path class="line" d="M54 14Q54 40 76 53Q54 66 54 92M106 14Q106 40 84 53Q106 66 106 92"/><path class="coffee" d="M64 34H96L80 51ZM60 90Q80 66 100 90Z"/>` + T(80, 124, "5 דקות", "accent"),
    askCup: () => `<path class="metal" d="M40 2H120V14H40Z"/>` + at(80, 14, FRONT, .95) + T(56, 82, "?", "accent") + T(104, 82, "?", "accent") + [54, 106].map(x => `<path class="cupc" d="M${x - 20} 90H${x + 20}L${x + 15} 122H${x - 15}Z"/>`).join(""),
    retry: () => at(48, 20, BASKET, .8) + at(48, 58, PORTA, .55) + right(76, 40, 14) + at(128, 34, PORTA, .55) + btn(80, 100, 18, true) + at(82, 101, finger(0, 0), .55),
    phone: () => `<rect class="dark" x="54" y="4" width="52" height="96" rx="9"/><rect class="cupc" x="60" y="14" width="40" height="66" rx="2"/>` + T(80, 52, "עזרה", "dk") + `<circle class="line thin" cx="80" cy="90" r="5"/>` + T(80, 122, "שירות לקוחות", "small"),
    burr: d => WELL + at(80, d === "up" ? 34 : 36, BURR, .85) + (d === "up" ? up(142, 60, 36) : down(142, 18, 38)),
    burrLock: to => g("translate(0 8)", RINGW("")) + lockTop(to) + (to === "lock" ? arc(80, 74, 57, 40, 115) : arc(80, 74, 57, 115, 40)),
    burrBrush: () => at(68, 66, BURR, 1.35) + at(86, 70, BRUSH, .95, 40) + arc(68, 62, 58, 215, 150),
    lowerBrush: () => WELL + at(94, 74, BRUSH, .95, 25) + A("M40 118Q80 134 118 118", 120, 117, -25),
    chute: () => CRADLE + at(80, 62, `<path class="mk" d="M-5 0V-22M0 0V-24M5 0V-22"/><path class="hand" d="M-8 0H8L6 14Q13 58 0 62Q-13 58 -6 14Z"/>`),
    wire: d => at(64, 70, BURR, 1.4) + `<circle class="hole" cx="${d === "out" ? 112 : 112}" cy="72" r="4"/>` + `<path class="mk2" d="M122 72Q146 60 142 26"/>` + (d === "out" ? right(122, 98, 24) : left(150, 98, 24)),
    ring: w => `<path class="metal" d="M10 118A70 70 0 0 1 150 118H112A32 32 0 0 0 48 118Z"/>${[-3, -2, -1, 0, 1, 2, 3].map(i => T((80 + 50 * Math.sin(i * .38)).toFixed(1), (121 - 50 * Math.cos(i * .38)).toFixed(1), String(6 + i), "small")).join("")}<rect class="hot" x="73" y="44" width="14" height="12" rx="2"/>` + (w === "move" ? left(68, 28, 24) + right(92, 28, 24) + T(24, 20, "FINE", "small") + T(128, 14, "COARSE", "small") : down(80, 8, 24)),
    nut: w => RINGW("").replace(/<circle class="metal" cx="80" cy="66" r="13"\/>/, "") + `<path class="hot" d="M80 50L94 58V74L80 82L66 74V58Z"/><circle class="dark" cx="80" cy="66" r="6"/>` + (w === "loosen" ? arc(80, 66, 25, -120, 120) : arc(80, 66, 25, 120, -120)),
    lowerBurr: d => `<path class="hot" d="M52 6H72V18H52Z"/><path class="metal" d="M48 24H76V28H48ZM46 34H78V38H46Z"/>` + at(62, 74, CONE, 1.25) + `<path class="metal" d="M24 98H100V106H24Z"/>` + (d === "up" ? up(18, 66, 42) : down(18, 26, 42)) + T(124, 17, "אום", "small") + T(124, 31, "קפיצית", "small") + T(124, 46, "שטוחה", "small") + T(128, 84, "סכין", "small"),
    fan: d => { const n = d === "up" ? [1, 2, 3] : [3, 2, 1]; return `<path class="metal" d="M38 26H98L92 38H44ZM52 12L62 26M74 26L84 12"/><path class="metal" d="M42 28L30 16L46 12L56 24L64 8L74 24L88 12L104 16L94 28Z"/><ellipse class="metal" cx="68" cy="60" rx="24" ry="7"/><ellipse class="cloth" cx="68" cy="82" rx="24" ry="7"/><path class="metal" d="M60 96H76V130H60Z"/>` + N(120, 24, n[0]) + N(120, 60, n[1]) + N(120, 88, n[2]) + (d === "up" ? up(20, 96, 56) : down(20, 40, 56)); },
    row: w => w === "filter" || w === "power" ? buttonRow(["power", "filter", "program"], w) : buttonRow(["program", "1", "2"], w),
    drink: w => {
      const big = { cappuccino: 1, latte: 1, long: 1 }[w], glass = w === "latte" || w === "macchiato";
      const tw = big ? 36 : 25, h = big ? 66 : 44, y = 104 - h, bw = tw * .78;
      const lay = { cappuccino: [["coffee", .34], ["milk", .3], ["puff", .22]], espresso: [["coffee", .45], ["crema", .1]], latte: [["coffee", .28], ["milk", .48], ["puff", .12]], macchiato: [["coffee", .5], ["puff", .2]], long: [["water-l", 0], ["coffee", .7], ["crema", .06]], ristretto: [["coffee", .22], ["crema", .08]] }[w];
      let b = 0, s = "";
      const X = f => bw + (tw - bw) * f;
      for (const [c, k] of lay) { if (!k) continue; const y1 = 104 - b * h, y2 = 104 - (b + k) * h; s += `<path class="${c}" d="M${80 - X(b)} ${y1}H${80 + X(b)}L${80 + X(b + k)} ${y2}H${80 - X(b + k)}Z"/>`; b += k; }
      return `<ellipse class="dark" cx="80" cy="110" rx="58" ry="12"/>${s}<path class="line" d="M${80 - tw} ${y}L${80 - bw} 104H${80 + bw}L${80 + tw} ${y}"/><ellipse class="line" cx="80" cy="${y}" rx="${tw}" ry="5"/>` + (glass ? "" : `<path class="line" d="M${80 + tw - 1} ${y + 9}q20 2 -4 24"/>`) + (w === "cappuccino" ? [64, 74, 84, 94, 80].map((x, i) => `<circle class="coffee" cx="${x}" cy="${y + 11 + i % 2 * 5}" r="1.800"/>`).join("") : "");
    },
  };

  /* איורים לשלבים הכתובים (check ו-list) */
  const MINI = GUIDE_ART.kit.machineBody;
  const mini = (x, y, s) => g(`translate(${x} ${y}) scale(${s})`, MINI);
  const NO = '<path class="no" d="M18 14L142 116M142 14L18 116"/>';
  const OK = (x, y) => `<path class="arrow" d="M${x - 9} ${y}L${x - 2} ${y + 8}L${x + 11} ${y - 9}"/>`;
  const PLUG = '<path class="mk2" d="M-6 -16V-6M6 -16V-6"/><path class="dark" d="M-13 -6H13V8Q13 16 0 16Q-13 16 -13 8Z"/><path class="line" d="M0 16V34"/>';
  const TRAY = '<path class="metal" d="M24 66H136L148 84V112H12V84Z"/><path class="dark" d="M31 69H129L139 83H21Z"/>';
  const GRID = '<path class="metal" d="M24 0H136L146 14H14Z"/><path class="mk" d="M46 3L42 11M64 3L62 11M80 3V11M96 3L98 11M114 3L118 11"/>';
  const cupB = (x, y) => `<path class="cupc" d="M${x - 20} ${y}H${x + 20}L${x + 15} ${y + 30}H${x - 15}Z"/>`;
  const jugIn = (d, tip) => at(70, 80, JUG, .95) + `<path class="wand" d="M118 4L${84} ${tip}"/><circle class="tip" cx="84" cy="${tip}" r="5"/>` + (d === "down" ? down(140, 50, 44) : d === "up" ? up(140, 104, 44) : "");
  Object.assign(F, {
    insertUnder: () => STRIP + at(66, 76, PORTA, .9) + up(66, 66, 26),
    storeWipe: () => '<path class="metal" d="M10 40H150V66H10Z"/><path class="dark" d="M26 66H134L146 104H14Z"/><path class="metal" d="M14 104H146V122H14Z"/>' + at(76, 82, CLOTH, 1),
    unpack: () => mini(38, 2, .25) + '<path class="cloth" d="M20 74H140V126H20Z"/><path class="line" d="M20 74L6 60M140 74L154 60"/>' + up(142, 50, 34) + T(80, 106, "אריזה", "dk"),
    washParts: () => FAUCET + drops([[79, 34], [74, 48], [84, 56]]) + at(84, 66, PORTA, .8) + at(40, 40, BASKET, .6) + `${[[30, 100, 8], [48, 112, 10], [112, 114, 9], [130, 102, 6]].map(([x, y, r]) => `<circle class="puff" cx="${x}" cy="${y}" r="${r}"/>`).join("")}`,
    wipeBody: () => mini(4, 4, .34) + at(100, 88, CLOTH, 1.05),
    noDunk: () => '<path class="water-l" d="M0 74Q20 68 40 74T80 74T120 74T160 74V130H0Z"/>' + mini(6, 18, .27) + at(126, 66, PLUG) + NO,
    tankFilterOut: () => at(70, 74, TANK, 1) + at(70, 58, FSTICK) + up(124, 98, 56),
    filterIn: () => at(80, 22, FILTER, 1.2) + down(80, 40, 18) + '<path class="metal" d="M52 74H108L98 126H62Z"/><circle class="face" cx="80" cy="104" r="10"/>',
    maxFilter: () => at(80, 72, TANK + FSTICK, 1.05) + OK(134, 70),
    plug: () => '<rect class="cupc" x="50" y="6" width="60" height="50" rx="7"/><circle class="hole" cx="74" cy="30" r="3.5"/><circle class="hole" cx="86" cy="30" r="3.5"/>' + at(80, 88, PLUG, 1.15) + up(128, 108, 40),
    ready: () => rays(80, 42, 35, 44, 16) + btn(80, 42, 32, true) + T(80, 108, "POWER", "small"),
    pumpReady: () => btn(80, 54, 32, true) + T(80, 114, "POWER", "small") + '<path class="line" d="M34 38Q22 54 34 70M22 30Q6 54 22 78M126 38Q138 54 126 70M138 30Q154 54 138 78"/>',
    water: n => '<path class="metal" d="M40 4H120V32H40Z"/><path class="dark" d="M48 32H112V40H48Z"/>' + drops([[58, 54], [72, 50], [88, 56], [102, 50], [64, 72], [80, 70], [96, 74]]) + (n ? clock(56, 108, `${n} שניות`) : mug(80, 108, 1.1)),
    emptyTank: () => at(80, 66, TANK, .85) + '<path class="water" d="M61 98H99L98 105H62Z"/>' + arc(80, 64, 54, 40, 140) + arc(80, 64, 54, 220, 320),
    halfTank: () => at(80, 66, '<path class="water" d="M-27 0H27L24 46H-24Z"/>' + TANK.replace(/<path class="glass-f"[^>]*>/, ""), .85) + arc(80, 64, 54, 40, 140) + arc(80, 64, 54, 220, 320),
    trayGrid: d => TRAY.replace(/<path class="dark"[^>]*>/, '<path class="dark" d="M31 69H129L139 83H21Z"/>') + at(0, 14, GRID) + (d === "up" ? up(80, 60, 20) : down(80, 36, 20)),
    trayGuardS: () => TRAY + '<path class="hot" d="M22 88H138V110H22Z"/>' + T(80, 104, "מגן", "dk") + down(80, 20, 34),
    trayMove: d => mini(46, 0, .3) + '<path class="hot" d="M58 98H148L152 114H54Z"/>' + (d === "in" ? right(12, 106, 24) : left(40, 106, 24)),
    trayFloat: () => TRAY + '<path class="hot" d="M68 38H92V74H68Z"/>' + up(120, 58, 34),
    trayWash: () => FAUCET + drops([[79, 32], [74, 44], [84, 48]]) + g("translate(0 6)", TRAY) + at(46, 70, CLOTH, .8),
    trayStore: () => '<path class="metal" d="M10 14H150V44H10Z"/><path class="dark" d="M26 44H134L144 84H16Z"/><path class="metal" d="M16 84H144V104H16Z"/>' + at(58, 58, BASKET, .5) + '<path class="mk2" d="M92 62L118 72"/>' + down(80, 100, 16),
    cradleIn: () => CRADLE + at(80, 62, FUNNEL, .55) + at(80, 66, FRONT, .85) + up(142, 112, 32),
    cradleOut: () => CRADLE + at(80, 62, FUNNEL, .55) + at(80, 66, FRONT, .85) + down(142, 76, 36),
    cradleHold: () => CRADLE + at(80, 52, FUNNEL, .6) + at(80, 56, FRONT, .9) + finger(84, 82) + T(134, 108, "החזקה", "small"),
    grindTo: w => T(80, 26, "GRIND SIZE", "small") + '<path class="metal" d="M14 40H146Q132 84 80 86Q28 84 14 40Z"/>' + (w === "fine" ? T(80, 66, "דק", "press2") + left(104, 108, 46) : T(80, 66, "גס", "press2") + right(56, 108, 46)),
    amountTo: w => btn(80, 58, 36, true) + '<circle class="metal" cx="80" cy="58" r="22"/>' + (w === "less" ? arc(80, 58, 46, 70, -40) + T(80, 124, "פחות: LESS", "small") : arc(80, 58, 46, 40, 150) + T(80, 124, "יותר: MORE", "small")),
    settle: () => at(84, 62, PORTA) + '<path class="coffee" d="M52 62Q84 36 116 62Z"/>' + at(22, 30, '<path class="hand" d="M-14 -10H20Q28 -10 28 -3L34 12Q30 20 24 14L16 8H-14Z"/>') + S("M58 30L64 38M72 24L74 34M46 40L54 45"),
    funnelOff: () => at(84, 36, FUNNEL) + at(84, 78, PORTA) + up(142, 62, 44),
    razorIn: () => at(84, 48, RAZOR) + down(142, 14, 40) + at(84, 78, PORTA),
    dosed: () => at(84, 52, PORTA) + '<path class="coffee" d="M50 52H118V47H50Z"/>' + OK(80, 24),
    cupsUnder: () => '<path class="metal" d="M40 2H120V14H40Z"/>' + at(80, 14, FRONT, .9) + cupB(56, 74) + cupB(104, 74) + '<path class="metal" d="M24 106H136V118H24Z"/>' + right(8, 90, 18),
    cupWarm: () => '<path class="metal" d="M14 92H146V118H14Z"/><path class="dark" d="M22 84H138V92H22Z"/>' + cupB(56, 54) + cupB(106, 54) + steamI(56, 36) + steamI(106, 36),
    portaWarm: () => FAUCET + drops([[79, 34], [74, 46], [84, 50]]) + at(84, 66, PORTA) + steamI(38, 40) + steamI(130, 52),
    choose: () => btn(44, 42, 26, true) + btn(116, 42, 26, true) + mug(44, 94, 1.1) + mug(104, 94) + mug(129, 94) + T(80, 47, "או", "accent"),
    release: () => btn(80, 72, 32, false) + at(84, 34, finger(0, 0), .9) + up(136, 64, 36) + T(80, 124, "לשחרר", "small"),
    program: n => btn(38, 34, 24, false) + T(38, 74, "PROG", "small") + btn(116, 34, 24, true) + finger(118, 36) + (n === "1" ? mug(116, 112) : mug(104, 112) + mug(129, 112)) + '<path class="lead" d="M68 34H86M81 29L86 34L81 39"/>' + T(38, 114, "נשמר", "accent"),
    pick: () => btn(80, 40, 30, true) + finger(84, 42) + clock(56, 116, "5 שניות"),
    whiteLight: w => (w === "flash" ? rays(80, 46, 26, 40, 14) : "") + '<circle class="puff" cx="80" cy="46" r="18"/>' + (w === "flash" ? T(80, 112, "מתחמם", "small") : T(80, 112, "מוכן", "accent")),
    milkFill: () => '<path class="milk" d="M58 -2H72L68 46H62Z"/>' + at(76, 82, JUG) + '<path class="lead dash" d="M34 78H124"/>' + '<path class="arrow-h" d="M20 70L32 78L20 86Z"/>',
    milkCold: () => '<path class="milk" d="M56 40L68 18V6H92V18L104 40V122H56Z"/><path class="water" d="M56 66H104V94H56Z"/>' + T(80, 85, "חלב", "dk") + '<path class="line" d="M130 28V60M116 36L144 52M144 36L116 52"/>',
    tipIn: () => jugIn("", 86) + T(136, 84, '1-2', "small") + T(136, 100, 'ס"מ', "small") + '<path class="lead" d="M88 76H120M88 86H120"/>',
    jugLower: () => jugIn("down", 77),
    tipSurface: () => jugIn("", 78) + '<circle class="puff" cx="66" cy="76" r="4"/><circle class="puff" cx="56" cy="79" r="3"/><circle class="puff" cx="74" cy="72" r="3"/>' + '<path class="swirl" d="M50 96Q70 84 90 96"/>',
    jugDeep: () => jugIn("up", 104) + T(30, 24, "60-65°", "accent"),
    jugTap: () => at(76, 58, JUG, .95) + '<path class="metal" d="M8 100H152V112H8Z"/>' + down(142, 40, 40) + S("M34 92L26 86M118 92L126 86"),
    jugSwirl: () => at(76, 74, JUG, .95) + '<path class="swirl" d="M50 84Q76 100 102 84"/>' + arc(76, 60, 48, -60, 60),
    pourMilk: () => g("translate(52 46) scale(-.8 .8) rotate(-52)", JUG) + '<path class="milk" d="M88 46Q104 60 104 92H98Q98 66 84 54Z"/>' + '<path class="cupc" d="M66 88H136L126 124H76Z"/><path class="coffee" d="M69 98H133L130 108H72Z"/>',
    hotWater: () => '<path class="metal" d="M40 4H120V20H40Z"/><path class="wand" d="M80 20V34"/><path class="water" d="M77 38H83V90H77Z"/><path class="cupc" d="M48 80H112L104 122H56Z"/>' + steamI(36, 62) + steamI(126, 62),
    discBasket: () => '<ellipse class="dark" cx="80" cy="22" rx="28" ry="8"/>' + down(80, 38, 28) + at(80, 88, BASKET, 1.3),
    basketRun: () => STRIP + at(80, 34, FRONT, 1.1) + drops([[64, 100], [96, 100], [62, 118], [98, 118]]),
    cool: () => mini(4, 6, .33) + '<path class="line" d="M136 30V66M120 39L152 57M152 39L120 57"/>',
    tipWash: () => GLASS + '<g transform="translate(80 92) rotate(65)"><rect class="hand" x="-9" y="-16" width="18" height="32" rx="7"/><circle class="hole" cx="0" cy="-10" r="2"/></g>' + steamI(80, 44),
    unplug: () => '<rect class="cupc" x="50" y="4" width="60" height="44" rx="7"/><circle class="hole" cx="74" cy="26" r="3.5"/><circle class="hole" cx="86" cy="26" r="3.5"/>' + at(80, 90, PLUG, 1.1) + down(128, 60, 40),
    clean: () => mini(4, 6, .33) + OK(136, 56),
    upright: () => mini(28, 18, .3) + '<path class="metal" d="M8 124H152V130H8Z"/>' + up(146, 100, 56),
    sachet: () => '<path class="cloth" d="M44 4L86 16L74 48L34 34Z"/><path class="puff" d="M80 46L74 72H88Z"/>' + GLASS.replace("M37 58", "M37 74").replace("H123L", "H121L") + T(80, 98, "1 ליטר", ""),
    tankRinse: () => FAUCET + drops([[79, 32], [76, 44]]) + at(80, 86, '<path class="water" d="M-28 -26H28L24 46H-24Z"/><path class="line" d="M-30 -50H30L24 46H-24Z"/>', .8) + T(134, 92, "2 ליטר", "small"),
  });

  const frame = (spec, label) => {
    const [n, ...a] = spec.split(" ");
    return svg(W, H, label.replace(/<[^>]+>/g, ""), F[n](...a)).replace('class="art"', 'class="art frame"');
  };

  /* איורים גדולים */
  const big = (name, spec, label) => GUIDE_ART[name] = () => { const [n, ...a] = spec.split(" "); return svg(340, 236, label, g("translate(34 8) scale(1.7)", F[n](...a))); };
  big("tankOut", "tank slide", "מחזירים את מיכל המים לגב המכונה");
  big("grindBig", "grindSize 5", "חוגת גודל הטחינה על 5. שמאלה דק יותר, ימינה גס יותר");
  big("funnelBig", "funnel", "משפך המינון מורכב על הידית בסיבוב");
  big("filterBig", "filterSize", "לחיצה על כפתור גודל הסלסלה: יחידה או כפולה");
  big("amountBig", "amount", "חוגת כמות הטחינה בכיוון השעה 3");
  big("insertBig", "insert", "מכניסים את הידית מול הסימון ומסובבים לנעילה");

  const flow = (name, label, level, stream) => GUIDE_ART[name] = () => svg(340, 236, label, g("translate(34 8) scale(1.7)", two(level, stream)));
  const fill = (c, top, c2, h2) => x => { const X = y => 25 - 6 * (y - 80) / 42; const q = (cl, a, b) => `<path class="${cl}" d="M${x - X(a)} ${a}H${x + X(a)}L${x + X(b)} ${b}H${x - X(b)}Z"/>`; return q(c, top, 122) + (c2 ? q(c2, top - h2, top) : ""); };
  flow("flowGood", "חליטה טובה: זרם דק ואיטי, קרמה עבה", fill("coffee", 104, "crema", 9), `<path class="drip" d="M69 52Q60 62 56 98M91 52Q100 62 104 98"/>`);
  flow("flowUnder", "חליטת חסר: זרם מהיר ומתיז, קפה בהיר עם מעט קרמה", fill("pale", 94, "crema", 3), `<path class="fast" d="M69 52Q58 60 54 96M91 52Q102 60 106 96"/>` + S("M44 72L38 68M116 72L122 68M46 64L42 58M114 64L118 58"));
  flow("flowOver", "חליטת יתר: טיפות בודדות, קפה כהה כמעט בלי קרמה", fill("burnt", 112, "crema", 1.5), `<circle class="burnt" cx="64" cy="60" r="3"/><circle class="burnt" cx="106" cy="86" r="3"/>`);

  GUIDE_ART.tampBig = () => svg(340, 200, "לפני ההידוק המהדק מעל הסלסלה, אחרי ההידוק מכסה המהדק בגובה השפה", `
    ${at(92, 116, FUNNEL, .95)}<path class="coffee" d="M66 114Q92 84 118 114Z"/>${at(92, 122, PORTA, .95)}${at(92, 66, TAMPER, .95)}${down(40, 30, 40)}
    ${at(258, 116, FUNNEL, .95)}${at(258, 122, TAMPER, .95)}${at(258, 122, PORTA, .95)}<path class="lead dash" d="M196 113H324"/>
    ${T(92, 192, "לפני", "small")}${T(258, 192, "אחרי: בגובה השפה", "accent")}`);
  GUIDE_ART.razorBig = () => svg(340, 220, "כלי היישור נשען על שפת הסלסלה, ואז מסובבים הלוך ושוב מעל תיבת הפסולת", `
    ${at(92, 100, RAZOR, 1.1)}${at(92, 100, PORTA)}${T(92, 80, "כלי היישור", "small")}${T(92, 192, "1. נשען על השפה", "accent")}
    ${g("translate(180 28)", F.razor())}${T(262, 192, "2. לסובב הלוך ושוב", "accent")}`);
  GUIDE_ART.dialBig = () => svg(340, 210, "חוגת הקיטור: קיטור משמאל, מצב המתנה למעלה, מים חמים מימין", `
    <circle class="metal" cx="170" cy="124" r="70"/><rect class="knob" x="154" y="54" width="32" height="140" rx="5"/><path class="mk" d="M170 60V82"/>
    ${arc(170, 124, 84, -12, -52)}${arc(170, 124, 84, 12, 52)}${steamI(70, 62, 1.6)}${waterI(270, 62, 1.8)}
    ${T(170, 24, "מצב המתנה", "accent")}${T(48, 104, "קיטור", "accent")}${T(292, 104, "מים חמים", "accent")}`);
  GUIDE_ART.whirl = () => svg(340, 220, "מבט מלמעלה: הצינור ליד הדופן הימנית והחלב מסתובב עם כיוון השעון", `
    <path class="line" d="M156 190V212H184V190"/><circle class="milk" cx="170" cy="112" r="80"/><circle class="line" cx="170" cy="112" r="80"/>
    <path class="swirl" d="M170 62A50 50 0 1 0 220 112M170 86A26 26 0 1 0 196 112"/>${arc(170, 112, 62, -110, 30)}
    <path class="wand" d="M322 26L232 108"/><circle class="tip" cx="230" cy="110" r="7"/>${T(294, 128, "שעה 3", "small")}`);
  GUIDE_ART.trayGuard = () => svg(340, 150, "המגן מורכב על חזית מגש הטפטוף", `
    <path class="metal" d="M40 40H300L322 74V120Q322 130 312 130H28Q18 130 18 120V74Z"/><path class="dark" d="M52 46H288L306 72H34Z"/>
    ${[70, 100, 130, 160, 190, 220, 250].map(x => `<path class="line thin" d="M${x + 5} 48L${x} 70"/>`).join("")}<path class="hot" d="M44 78H296V118H44Z"/>${T(170, 104, "מגן", "press")}`);
  const seq = (label, a, b, c, d) => () => svg(340, 128, label, ["POWER", "PROGRAM", "1 CUP", "2 CUP"].map((n, i) => {
    const x = 46 + i * 83, hit = n === a ? b : n === c ? d : "";
    return btn(x, 60, 26, hit) + (hit ? T(x, 22, hit, "accent") : "") + (i > 1 ? label2(i, x) : T(x, 114, n, "small"));
  }).join(""));
  const label2 = (i, x) => i === 2 ? mug(x, 108) : mug(x - 12, 108) + mug(x + 13, 108);
  GUIDE_ART.tempEnter = seq("מחזיקים את כפתור התכנות ואז לוחצים על כפתור ההפעלה", "PROGRAM", "1. להחזיק", "POWER", "2. ללחוץ");
  GUIDE_ART.descaleEnter = seq("מחזיקים את כפתור שתי כוסות ואז גם את כפתור ההפעלה", "2 CUP", "1. להחזיק", "POWER", "2. להחזיק");

  /* חזית המכונה עם מספרים בצדדים, כמו בחוברת */
  const machine = (label, list) => svg(420, 356, label, g("translate(40 0)", GUIDE_ART.kit.machineBody
    + [199, 219].map(x => `<circle class="led" cx="${x}" cy="126" r="4"/>`).join("") + [122, 140].map(x => `<circle class="led" cx="${x}" cy="126" r="3"/>`).join(""))
    + list.map(([n, x, y, tx, ty]) => L(x, y, tx, ty) + `<circle class="tip" cx="${tx}" cy="${ty}" r="2.500"/>` + N(x, y, n)).join(""));
  GUIDE_ART.machineA = () => machine("חזית המכונה עם המספרים 1 עד 14", [
    [1, 20, 20, 171, 94], [2, 20, 54, 118, 82], [3, 20, 88, 80, 96], [4, 20, 122, 110, 106], [5, 20, 156, 144, 110], [6, 20, 192, 106, 166], [7, 20, 228, 150, 194],
    [8, 400, 40, 290, 73], [9, 400, 74, 239, 126], [10, 400, 108, 259, 126], [11, 400, 146, 272, 160], [12, 400, 250, 251, 250], [13, 400, 290, 320, 308], [14, 400, 326, 220, 298]]);
  GUIDE_ART.machineB = () => machine("חזית המכונה עם המספרים 15 עד 23", [
    [15, 20, 60, 115, 50], [16, 20, 24, 150, 40], [17, 400, 24, 218, 108], [18, 400, 56, 248, 98], [19, 400, 90, 344, 104], [20, 400, 122, 278, 104],
    [21, 400, 158, 302, 162], [22, 400, 226, 262, 200], [23, 400, 262, 350, 232]]);
  return frame;
})();
