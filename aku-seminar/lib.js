/* Seminar „PROPISI POSTA“ (Akademija Ibn Usejmin): shared texts, colours and drawings for every format.
 * Texts are copied exactly from the brief. Nothing here may be paraphrased. */
const TXT = {
  seminar: 'Seminar',
  title: '„PROPISI POSTA“',
  sub: 'Pripremimo se za ramazan uz korisno znanje!',
  work: 'prema djelu Ed-Durus el-fikhijje šejha Muhammeda b. Saliha el-Usejmina, Allah mu se smilovao',
  steps: ['Poslušate audio-predavanje', 'Pročitate PDF', 'Odgovorite na tri pitanja'],
  short: 'Svakog radnog dana · online · u vrijeme koje vama odgovara',
  d1: ['Početak', '23. 11. 2026.'],
  d2: ['Prijave do', '21. 11. 2026.'],
  ctaLead: 'Prijavite se:',
  link: 'akademijaibnusejmin.ba/seminar',
  sign: 'Akademija Ibn Usejmin',
  howTitle: 'Kako se odvija nastava?',
  howText: 'Predavanje slušate kad vama odgovara; obaveza je u roku od 24 sata preslušati predavanje i odgovoriti na pitanja.',
  condTitle: 'Uvjeti učešća',
  condText: ['Redovnost, disciplina i dosljednost.', 'Redovno izvršavanje obaveza je uvjet za završni ispit nakon seminara.'],
  dovaCarousel: 'Molimo Uzvišenog Allaha da nam podari korisno znanje i omogući da mubarek ramazan dočekamo i provedemo u Njegovom zadovoljstvu.',
  dovaVideo: 'Molimo Uzvišenog Allaha da nam podari korisno znanje i omogući da ramazan dočekamo i provedemo u Njegovom zadovoljstvu.',
};
const C = { bordo: '#5C2738', bordoD: '#431C2A', bordoL: '#6E3048', gold: '#C49A4C', goldL: '#E6CC8A', goldD: '#9A7833', cream: '#FBF0E6', cream2: '#FFF2E9', ink: '#2A2422' };

/* ---------- background: radial gradient, girih lattice, emblem watermark ---------- */
function girihTile(id, s = 150, op = 0.07) {
  const c = s / 2, R = s * 0.30, r = R * 0.62, pts = [];
  for (let i = 0; i < 16; i++) { const a = Math.PI / 8 * i - Math.PI / 2, rr = i % 2 ? r : R; pts.push([c + rr * Math.cos(a), c + rr * Math.sin(a)]); }
  const star = pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ');
  const oct = []; for (let i = 0; i < 8; i++) { const a = Math.PI / 4 * i - Math.PI / 2 + Math.PI / 8, rr = R * 1.18; oct.push([c + rr * Math.cos(a), c + rr * Math.sin(a)]); }
  const lines = [];
  for (let i = 0; i < 16; i += 2) { const [x, y] = pts[i]; const a = Math.PI / 8 * i - Math.PI / 2; lines.push(`M${x.toFixed(1)},${y.toFixed(1)} L${(c + s * 0.72 * Math.cos(a)).toFixed(1)},${(c + s * 0.72 * Math.sin(a)).toFixed(1)}`); }
  return `<pattern id="${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse"><g fill="none" stroke="${C.gold}" stroke-width="1.4" opacity="${op}">
    <polygon points="${star}"/><polygon points="${oct.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}"/><path d="${lines.join(' ')}"/>
    <circle cx="${c}" cy="${c}" r="${(r * 0.45).toFixed(1)}"/></g></pattern>`;
}
function background(w, h, { pattern = 0.07, watermark = 0.06, corner = 'br' } = {}) {
  const wm = Math.round(Math.min(w, h) * 0.62);
  const pos = corner === 'br' ? `right:${-wm * 0.16}px;bottom:${-wm * 0.12}px` : `left:${-wm * 0.16}px;bottom:${-wm * 0.12}px`;
  return `<div class="bg" style="position:absolute;inset:0;background:
      radial-gradient(ellipse 85% 70% at 82% 8%, ${C.bordoL} 0%, rgba(110,48,72,0) 70%),
      radial-gradient(ellipse 120% 90% at 50% 45%, ${C.bordo} 0%, ${C.bordo} 45%, ${C.bordoD} 100%)"></div>
    <svg class="girih" width="${w}" height="${h}" style="position:absolute;left:0;top:0"><defs>${girihTile('gp', 150, 1)}</defs>
      <rect width="${w}" height="${h}" fill="url(#gp)" opacity="${pattern}"/></svg>
    <img class="wm" src="${ASSET.emblem}" style="position:absolute;${pos};height:${wm}px;opacity:${watermark}">`;
}

/* ---------- the still life: crescent, open book, dates, lantern, tespih (no people, no letters) ---------- */
function stillLife({ id = 'sl', parts = true, moon = true, lantern = false, tespih = false } = {}) {
  const P = id;
  // without the lantern the group is book + dates; the hilal moves to the upper right and the warm light sits behind the table
  const MX = lantern ? 210 : 676, MY = lantern ? 168 : 342, GX = lantern ? 790 : 440, GY = lantern ? 420 : 540, VB = lantern ? '80 80 860 640' : '110 250 640 480';
  // dates in the bowl: [cx, cy, rx, ry, rot]
  const DATES = [[560, 588, 30, 15, -18], [600, 580, 31, 15, 12], [640, 586, 30, 14, -6], [676, 592, 28, 14, 20], [585, 600, 30, 15, 4],
                 [622, 602, 31, 15, -14], [660, 604, 29, 14, 8], [606, 566, 29, 14, -26], [645, 568, 28, 14, 18], [532, 600, 26, 13, 26], [700, 604, 25, 13, -20]];
  const dates = DATES.map(([x, y, rx, ry, r], i) => `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${P}date)"/>
     <ellipse cx="${x - rx * 0.25}" cy="${y - ry * 0.45}" rx="${rx * 0.45}" ry="${ry * 0.22}" fill="#F3C9A0" opacity="0.28"/>
     <path d="M${x - rx * 0.6},${y + ry * 0.15} Q${x},${y + ry * 0.45} ${x + rx * 0.6},${y + ry * 0.1}" stroke="#2A120A" stroke-width="1.4" fill="none" opacity="0.5"/></g>`).join('');
  // page lines (no letters): curved rules on both pages
  const rules = side => Array.from({ length: 7 }, (_, k) => {
    const y = 535 + k * 11, s = side;
    return `<path d="M${400 + s * 26},${y + 6} C${400 + s * 90},${y - 14} ${400 + s * 170},${y - 16} ${400 + s * 205},${y - 8}" stroke="#B89A7E" stroke-width="2" fill="none" opacity="${k === 0 ? 0 : 0.55}" stroke-linecap="round"/>`;
  }).join('');
  // tespih beads along a curve
  const beads = []; for (let i = 0; i <= 26; i++) { const t = i / 26; const x = 120 + t * 250, y = 662 + Math.sin(t * Math.PI) * 22 - t * 6; beads.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i === 13 ? 9 : 7}" fill="url(#${P}bead)"/>`); }
  return `<svg class="still" viewBox="${VB}" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">
  <defs>
    <radialGradient id="${P}glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFD58A" stop-opacity="0.55"/><stop offset="0.45" stop-color="#E6A84E" stop-opacity="0.18"/><stop offset="1" stop-color="#E6A84E" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}glass" cx="0.5" cy="0.62" r="0.6"><stop offset="0" stop-color="#FFF6DA"/><stop offset="0.35" stop-color="#FFD98C"/><stop offset="0.8" stop-color="#E09A43"/><stop offset="1" stop-color="#A9612A"/></radialGradient>
    <linearGradient id="${P}metal" x1="0" x2="1"><stop offset="0" stop-color="${C.goldD}"/><stop offset="0.45" stop-color="${C.goldL}"/><stop offset="1" stop-color="${C.goldD}"/></linearGradient>
    <linearGradient id="${P}metalV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.goldL}"/><stop offset="1" stop-color="${C.goldD}"/></linearGradient>
    <linearGradient id="${P}pageL" x1="0" x2="1"><stop offset="0" stop-color="#E9D3BC"/><stop offset="0.7" stop-color="${C.cream2}"/><stop offset="1" stop-color="#E3CBB2"/></linearGradient>
    <linearGradient id="${P}pageR" x1="1" x2="0"><stop offset="0" stop-color="#EBD6C0"/><stop offset="0.7" stop-color="${C.cream2}"/><stop offset="1" stop-color="#E3CBB2"/></linearGradient>
    <radialGradient id="${P}date" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stop-color="#8E4A25"/><stop offset="0.6" stop-color="#5A2812"/><stop offset="1" stop-color="#341407"/></radialGradient>
    <linearGradient id="${P}bowl" x1="0" x2="1"><stop offset="0" stop-color="#7A5A26"/><stop offset="0.35" stop-color="${C.goldL}"/><stop offset="0.6" stop-color="${C.gold}"/><stop offset="1" stop-color="#6B4E1F"/></linearGradient>
    <radialGradient id="${P}bead" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stop-color="#E9C58A"/><stop offset="0.5" stop-color="#A06B30"/><stop offset="1" stop-color="#5B3713"/></radialGradient>
    <radialGradient id="${P}table" cx="0.5" cy="0.32" r="0.6"><stop offset="0" stop-color="#2E1019" stop-opacity="0.9"/><stop offset="0.6" stop-color="#2E1019" stop-opacity="0.45"/><stop offset="1" stop-color="#2E1019" stop-opacity="0"/></radialGradient>
    <linearGradient id="${P}edge" x1="0" x2="1"><stop offset="0" stop-color="${C.gold}" stop-opacity="0"/><stop offset="0.5" stop-color="${C.gold}" stop-opacity="0.22"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></linearGradient>
    <filter id="${P}soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
    <filter id="${P}soft2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
    <mask id="${P}moonm"><rect x="0" y="0" width="1000" height="800" fill="#fff"/><circle cx="${MX + 28}" cy="${MY - 18}" r="58" fill="#000"/></mask>
  </defs>
  <!-- crescent -->
  <g class="moon" style="display:${moon ? 'inline' : 'none'}"><circle cx="${MX}" cy="${MY}" r="96" fill="url(#${P}glow)" opacity="0.55"/>
    <circle cx="${MX}" cy="${MY}" r="62" fill="${C.goldL}" mask="url(#${P}moonm)"/></g>
  <!-- lantern glow (behind everything on the table) -->
  <circle class="lglow" cx="${GX}" cy="${GY}" r="${lantern ? 330 : 360}" fill="url(#${P}glow)" opacity="${lantern ? 1 : 0.8}"/>
  <!-- table -->
  <ellipse cx="500" cy="660" rx="470" ry="110" fill="url(#${P}table)"/>
  <path d="M90 598 L910 598" stroke="url(#${P}edge)" stroke-width="2"/>
  <!-- shadows -->
  <ellipse cx="400" cy="640" rx="250" ry="28" fill="#12050A" opacity="0.55" filter="url(#${P}soft)"/>
  <ellipse cx="615" cy="690" rx="120" ry="16" fill="#12050A" opacity="0.6" filter="url(#${P}soft)"/>
  ${lantern ? `<ellipse cx="790" cy="596" rx="96" ry="14" fill="#12050A" opacity="0.6" filter="url(#${P}soft)"/>` : ''}
  <!-- book: cover, page edges, pages -->
  <g class="book">
    <path d="M400 560 C330 528 240 524 150 540 L136 632 C232 616 330 622 400 650 C470 622 568 616 664 632 L650 540 C560 524 470 528 400 560 Z" fill="${C.bordoD}" stroke="${C.goldD}" stroke-width="2"/>
    <path d="M400 548 C330 516 248 512 160 528 L150 618 C240 604 330 610 400 636 C470 610 560 604 650 618 L640 528 C552 512 470 516 400 548 Z" fill="#D9C2A8"/>
    <path d="M400 540 C334 508 254 504 168 520 L158 610 C246 596 334 602 400 628 Z" fill="url(#${P}pageL)"/>
    <path d="M400 540 C466 508 546 504 632 520 L642 610 C554 596 466 602 400 628 Z" fill="url(#${P}pageR)"/>
    <path d="M400 540 L400 628" stroke="#9C7F64" stroke-width="2" opacity="0.6"/>
    <path d="M400 540 C396 570 396 600 400 628" stroke="#6E553F" stroke-width="5" opacity="0.18" filter="url(#${P}soft2)"/>
    ${rules(-1)}${rules(1)}
    <!-- an ornamental head-piece instead of text -->
    <g opacity="0.85"><path d="M456 530 C500 515 560 512 600 518" stroke="${C.gold}" stroke-width="3" fill="none"/>
      <circle cx="528" cy="517" r="5" fill="${C.gold}"/><path d="M200 528 C240 518 300 515 344 528" stroke="${C.gold}" stroke-width="3" fill="none"/><circle cx="272" cy="518" r="5" fill="${C.gold}"/></g>
    <path d="M520 524 L520 612" stroke="${C.gold}" stroke-width="0"/>
    <!-- ribbon -->
    <path d="M404 626 C410 650 402 668 412 690 L420 684 L424 694 C418 668 424 650 414 628 Z" fill="${C.gold}" opacity="0.9"/>
  </g>
  <!-- tespih -->
  ${tespih ? '' : '<!--'}<g class="tespih">${beads.join('')}<path d="M245 683 L238 712 M245 683 L246 714 M245 683 L253 711" stroke="${C.goldD}" stroke-width="3"/><circle cx="245" cy="683" r="6" fill="${C.gold}"/></g>${tespih ? '' : '-->'}
  <!-- bowl with dates -->
  <g class="bowl">
    <ellipse cx="615" cy="600" rx="112" ry="26" fill="#2E1A0C"/>
    ${dates}
    <path d="M503 600 A112 26 0 0 0 727 600 C716 660 672 692 615 692 C558 692 514 660 503 600 Z" fill="url(#${P}bowl)"/>
    <path d="M503 600 A112 26 0 0 0 727 600" stroke="${C.goldL}" stroke-width="3" fill="none"/>
    <path d="M520 628 C560 650 670 650 710 628" stroke="#FFF2C8" stroke-width="2" fill="none" opacity="0.35"/>
    <ellipse cx="615" cy="694" rx="40" ry="7" fill="${C.goldD}"/>
  </g>
  ${lantern ? '' : '<!--'}<g class="lantern">
    <circle cx="790" cy="166" r="15" fill="none" stroke="url(#${P}metal)" stroke-width="5"/>
    <circle cx="790" cy="190" r="9" fill="url(#${P}metal)"/>
    <path d="M790 198 C770 214 744 232 740 268 L840 268 C836 232 810 214 790 198 Z" fill="url(#${P}metal)"/>
    <path d="M752 252 C770 240 810 240 828 252" stroke="#FFF2C8" stroke-width="2" fill="none" opacity="0.5"/>
    <rect x="728" y="266" width="124" height="18" rx="4" fill="url(#${P}metalV)"/>
    <path class="glass" d="M734 284 L846 284 L826 486 L754 486 Z" fill="url(#${P}glass)"/>
    <path class="flame" d="M790 396 C778 414 776 432 790 446 C804 432 802 414 790 396 Z" fill="#FFFBEA"/>
    <g stroke="url(#${P}metal)" stroke-width="5" fill="none"><path d="M734 284 L754 486 M762 284 L772 486 M790 284 L790 486 M818 284 L808 486 M846 284 L826 486"/></g>
    <g stroke="${C.goldD}" stroke-width="2.4" fill="none" opacity="0.9">
      <path d="M738 318 Q748 296 762 318 Q776 296 790 318 Q804 296 818 318 Q832 296 842 318"/>
      <path d="M744 360 L836 360"/><path d="M750 430 L830 430"/></g>
    <rect x="746" y="484" width="88" height="20" rx="4" fill="url(#${P}metalV)"/>
    <path d="M754 504 L826 504 L846 572 L734 572 Z" fill="url(#${P}metal)"/>
    <path d="M760 520 C780 532 800 532 820 520" stroke="#FFF2C8" stroke-width="2" fill="none" opacity="0.4"/>
    <rect x="720" y="570" width="140" height="22" rx="6" fill="url(#${P}metalV)"/>
  </g>
  <circle class="lcore" cx="790" cy="420" r="70" fill="#FFE6A8" opacity="0.28" filter="url(#${P}soft)"/>${lantern ? '' : '-->'}
</svg>`;
}

function moonSvg(size) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 200 200"><defs><radialGradient id="mg${size}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFD58A" stop-opacity=".5"/><stop offset="1" stop-color="#FFD58A" stop-opacity="0"/></radialGradient>
    <mask id="mm${size}"><rect width="200" height="200" fill="#fff"/><circle cx="128" cy="82" r="58" fill="#000"/></mask></defs>
    <circle cx="100" cy="100" r="98" fill="url(#mg${size})" opacity=".55"/><circle cx="100" cy="100" r="62" fill="${C.goldL}" mask="url(#mm${size})"/></svg>`;
}
/* ---------- icons (stroke drawings, 120x120) ---------- */
const ICON = {
  audio: (s = 110, c = C.gold) => `<svg class="ic-audio" width="${s}" height="${s}" viewBox="0 0 120 120" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round">
    <path d="M22 66 V58 A38 38 0 0 1 98 58 V66"/><rect x="14" y="62" width="20" height="34" rx="8" fill="${c}" fill-opacity="0.18"/><rect x="86" y="62" width="20" height="34" rx="8" fill="${c}" fill-opacity="0.18"/>
    <g class="bars"><path d="M46 79 V85"/><path d="M53 72 V92"/><path d="M60 66 V98"/><path d="M67 72 V92"/><path d="M74 79 V85"/></g></svg>`,
  pdf: (s = 110, c = C.gold) => `<svg class="ic-pdf" width="${s}" height="${s}" viewBox="0 0 120 120" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M30 12 H74 L94 32 V108 H30 Z" fill="${c}" fill-opacity="0.12"/><path d="M74 12 V32 H94"/>
    <g class="lines"><path d="M42 50 H82"/><path d="M42 62 H82"/><path d="M42 74 H70"/></g>
    <rect x="38" y="84" width="48" height="18" rx="4" fill="${c}" stroke="none"/><text x="62" y="98" text-anchor="middle" font-family="Inter" font-weight="800" font-size="14" fill="${C.bordoD}" stroke="none" letter-spacing="1">PDF</text></svg>`,
  checks: (s = 110, c = C.gold) => `<svg class="ic-checks" width="${s}" height="${s}" viewBox="0 0 120 120" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    ${[30, 60, 90].map((y, i) => `<g class="ck ck${i}"><path d="M16 ${y} L25 ${y + 9} L42 ${y - 9}"/><path d="M56 ${y} H104" stroke-opacity="0.6"/></g>`).join('')}</svg>`,
  cal: (s = 46, c = C.gold) => `<svg width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"><rect x="6" y="10" width="36" height="32" rx="5"/><path d="M6 20 H42 M16 5 V14 M32 5 V14"/></svg>`,
};

/* ---------- small components ---------- */
// keep hyphenated words (Ed-Durus, el-fikhijje, el-Usejmina, audio-predavanje) on one line
const nb = t => t.replace('Muhammeda b. Saliha', 'Muhammeda&nbsp;b.&nbsp;Saliha').replace(/(\S*-\S+)/g, '<span style="white-space:nowrap">$1</span>');
const logoImg = h => `<img class="logo" src="${ASSET.logo}" style="height:${h}px;width:auto;display:block">`;
function divider(w, op = 1) {
  return `<div class="divider" style="display:flex;align-items:center;justify-content:center;gap:16px;width:${w}px;opacity:${op}">
    <span style="flex:1;height:1.5px;background:linear-gradient(90deg,rgba(196,154,76,0),${C.gold})"></span>
    <span style="width:9px;height:9px;transform:rotate(45deg);border:1.5px solid ${C.gold}"></span>
    <img src="${ASSET.emblem}" style="height:30px;width:auto">
    <span style="width:9px;height:9px;transform:rotate(45deg);border:1.5px solid ${C.gold}"></span>
    <span style="flex:1;height:1.5px;background:linear-gradient(90deg,${C.gold},rgba(196,154,76,0))"></span></div>`;
}
function dateCard(label, date, w, { big = 54, small = 28 } = {}) {
  return `<div class="dcard" style="width:${w}px;box-sizing:border-box;padding:16px 18px 14px;border:1.5px solid ${C.gold};border-radius:18px;
      background:linear-gradient(180deg,rgba(110,48,72,0.55),rgba(67,28,42,0.75));text-align:center">
    <div style="display:flex;align-items:center;justify-content:center;gap:10px;font:500 ${small}px Inter;color:${C.cream}">${ICON.cal(Math.round(small * 1.2))}${label}</div>
    <div style="font:700 ${big}px 'Cormorant Garamond';font-variant-numeric:lining-nums;font-feature-settings:'lnum' 1;color:${C.goldL};margin-top:4px;letter-spacing:0.01em;white-space:nowrap">${date}</div></div>`;
}
function ctaBar(w, fs = 32, h = 0) {
  return `<div class="cta" style="width:${w}px;box-sizing:border-box;${h ? `height:${h}px;` : 'padding:18px 24px;'}border-radius:999px;display:flex;align-items:center;justify-content:center;gap:10px;
      background:linear-gradient(180deg,${C.goldL},${C.gold} 55%,${C.goldD});box-shadow:0 14px 40px rgba(20,4,10,0.45), inset 0 1px 0 rgba(255,255,255,0.45);
      font:600 ${fs}px Inter;color:${C.bordoD};white-space:nowrap">${TXT.ctaLead}&nbsp;<b style="font-weight:800">${TXT.link}</b></div>`;
}
function titleBlock(fsTitle, fsSem, { align = 'center', shadow = true } = {}) {
  return `<div class="tblock" style="text-align:${align}">
    <div style="font:italic 600 ${fsSem}px 'Cormorant Garamond';color:${C.cream};letter-spacing:0.02em">${TXT.seminar}</div>
    <div class="title" style="font:700 ${fsTitle}px/1.0 'Cormorant Garamond';color:${C.gold};letter-spacing:0.01em;margin-top:2px;
      background:linear-gradient(180deg,${C.goldL},${C.gold} 60%,${C.goldD});-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
      ${shadow ? 'filter:drop-shadow(0 4px 14px rgba(20,4,10,0.45));' : ''}white-space:nowrap">${TXT.title}</div></div>`;
}
function steps(w, { icon = 96, fs = 28, gap = 18, numbered = true } = {}) {
  const ics = [ICON.audio, ICON.pdf, ICON.checks];
  const col = (w - gap * 2) / 3;
  return `<div class="steps" style="display:flex;gap:${gap}px;width:${w}px">${TXT.steps.map((s, i) => `
    <div class="step step${i}" style="width:${col}px;text-align:center">
      <div style="position:relative;width:${icon + 36}px;height:${icon + 36}px;margin:0 auto;border-radius:50%;border:1.5px solid rgba(196,154,76,0.55);
        background:radial-gradient(circle,rgba(196,154,76,0.16),rgba(196,154,76,0) 70%);display:flex;align-items:center;justify-content:center">${ics[i](icon)}
        ${numbered ? `<span style="position:absolute;left:-4px;top:-4px;width:40px;height:40px;border-radius:50%;background:${C.gold};color:${C.bordoD};font:700 22px Inter;display:flex;align-items:center;justify-content:center">${i + 1}</span>` : ''}</div>
      <div style="font:500 ${fs}px/1.25 Inter;color:${C.cream};margin-top:14px">${s.replace('audio-predavanje', '<span style="white-space:nowrap">audio-predavanje</span>')}</div></div>`).join('')}</div>`;
}
