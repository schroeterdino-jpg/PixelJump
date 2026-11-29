// Gemeinsame Zeichen-Funktionen für Squishies & Dumplings (Vorschau)
const OL = "#4a2a3a";
function rrp(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function lin(c, x0, y0, x1, y1, stops) { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); return g; }

// Gesicht: kind = happy | wink | cute | sleepy | o
function face(c, x, y, r, kind, cheek) {
  cheek = cheek || "#ff7a9a";
  c.save(); c.translate(x, y); const s = r / 40;
  c.strokeStyle = "#3a2030"; c.fillStyle = "#3a2030"; c.lineWidth = 3.2 * s; c.lineCap = "round"; c.lineJoin = "round";
  const ex = 14 * s, ey = -2 * s;
  if (kind === "happy") { // > <
    c.beginPath(); c.moveTo(-ex - 5 * s, ey - 5 * s); c.lineTo(-ex + 3 * s, ey); c.lineTo(-ex - 5 * s, ey + 5 * s);
    c.moveTo(ex + 5 * s, ey - 5 * s); c.lineTo(ex - 3 * s, ey); c.lineTo(ex + 5 * s, ey + 5 * s); c.stroke();
  } else if (kind === "sleepy") {
    c.beginPath(); c.arc(-ex, ey - 1 * s, 5 * s, .15 * Math.PI, .85 * Math.PI); c.moveTo(ex + 5 * s, ey); c.arc(ex, ey - 1 * s, 5 * s, .15 * Math.PI, .85 * Math.PI); c.stroke();
  } else if (kind === "wink") {
    c.beginPath(); c.arc(-ex, ey, 4.5 * s, 0, 7); c.fill();
    c.fillStyle = "#fff"; c.beginPath(); c.arc(-ex - 1.5 * s, ey - 1.8 * s, 1.6 * s, 0, 7); c.fill();
    c.beginPath(); c.arc(ex, ey + 2 * s, 5 * s, 1.15 * Math.PI, 1.85 * Math.PI); c.stroke();
  } else { // cute: runde Glanzaugen
    for (const sx of [-1, 1]) { c.fillStyle = "#3a2030"; c.beginPath(); c.ellipse(sx * ex, ey, 4.6 * s, 5.6 * s, 0, 0, 7); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(sx * ex - 1.5 * s, ey - 2.2 * s, 1.8 * s, 0, 7); c.fill(); }
  }
  // Mund
  c.strokeStyle = "#3a2030"; c.beginPath();
  if (kind === "o") { c.fillStyle = "#c2405a"; c.ellipse(0, 9 * s, 3 * s, 3.6 * s, 0, 0, 7); c.fill(); }
  else { c.moveTo(-5 * s, 7 * s); c.quadraticCurveTo(-2.5 * s, 11 * s, 0, 7.5 * s); c.quadraticCurveTo(2.5 * s, 11 * s, 5 * s, 7 * s); c.stroke(); }
  // Bäckchen
  c.fillStyle = cheek; c.globalAlpha = .55;
  for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(sx * 24 * s, 6 * s, 6 * s, 3.6 * s, 0, 0, 7); c.fill(); }
  c.globalAlpha = 1; c.strokeStyle = "#e0506e"; c.lineWidth = 1.6 * s;
  for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(sx * (20 + i * 3.5) * s, 4.5 * s); c.lineTo(sx * (21.5 + i * 3.5) * s, 7.5 * s); c.stroke(); }
  c.restore();
}

function glitter(c, x, y, r, seed, cols, spin = 0, shape = "mix", n = 26) {
  let s = seed; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const k = r / 40;
  for (let i = 0; i < n; i++) {
    const a = rnd() * 7, dd = Math.sqrt(rnd()), d = dd * r * .85, aa = a + spin * (1.4 - dd), gx = x + Math.cos(aa) * d, gy = y + Math.sin(aa) * d * .8, sz = (1 + rnd() * 2.6) * Math.max(.6, k);
    c.fillStyle = cols[i % cols.length]; c.globalAlpha = .92;
    const sh = shape === "mix" ? (i % 4 === 0 ? "star" : "dot") : shape;
    if (sh === "star") star(c, gx, gy, sz * 1.8);
    else if (sh === "heart") heart(c, gx, gy, sz * 1.5);
    else if (sh === "pearl") { const g = c.createRadialGradient(gx - sz * .4, gy - sz * .4, .2, gx, gy, sz * 1.3); g.addColorStop(0, "#fff"); g.addColorStop(1, cols[i % cols.length]); c.fillStyle = g; c.beginPath(); c.arc(gx, gy, sz * 1.3, 0, 7); c.fill(); }
    else { c.beginPath(); c.arc(gx, gy, sz * .8, 0, 7); c.fill(); }
  }
  c.globalAlpha = 1;
}
function heart(c, x, y, r) { c.beginPath(); c.moveTo(x, y + r * .9); c.bezierCurveTo(x - r * 1.4, y - r * .1, x - r * .7, y - r * 1.1, x, y - r * .35); c.bezierCurveTo(x + r * .7, y - r * 1.1, x + r * 1.4, y - r * .1, x, y + r * .9); c.fill(); }
function star(c, x, y, r) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); c.fill(); }

const DOUGH = {
  rainbow: ["#ff5a5a", "#ffa63d", "#ffe14d", "#6fdc6a", "#4fb4ff", "#9a6bff", "#ff6ad5"],
  rosa: ["#ffd3e2", "#ff9ec0"], mint: ["#d6fff0", "#7fe0c0"], weiss: ["#ffffff", "#f1e3cf"], pastell: ["#ffe0f0", "#d9e4ff", "#d8ffe6"], beige: ["#fff3dc", "#f0d2a0"],
  lila: ["#f1e4ff", "#b48cff"], gelb: ["#fff8cc", "#ffcf3a"], himmel: ["#e2f5ff", "#86cdfa"], pfirsich: ["#ffe6d6", "#ffaa85"]
};

// Dumpling (Bao) – x,y = Mitte unten, r = Radius
function dumpling(c, x, y, r, o = {}) {
  const col = DOUGH[o.dough || "rainbow"], sq = o.squash || 0;
  c.save(); c.translate(x, y); c.scale(1 + sq * .35, 1 - sq * .4);
  const h = r * 1.55;
  // Schatten
  c.fillStyle = "rgba(0,0,0,.18)"; c.beginPath(); c.ellipse(0, 0, r * 1.05, r * .2, 0, 0, 7); c.fill();
  // Körper
  c.beginPath(); c.moveTo(-r, -r * .15);
  c.bezierCurveTo(-r * 1.08, -h * .75, -r * .45, -h * 1.02, 0, -h * 1.02);
  c.bezierCurveTo(r * .45, -h * 1.02, r * 1.08, -h * .75, r, -r * .15);
  c.quadraticCurveTo(r * .95, 0, 0, 0); c.quadraticCurveTo(-r * .95, 0, -r, -r * .15); c.closePath();
  c.fillStyle = col.length > 2 ? lin(c, -r, 0, r, 0, col) : lin(c, 0, -h, 0, 0, col); c.fill();
  c.save(); c.clip();
  // Weiche Schattierung
  const sh = c.createRadialGradient(-r * .35, -h * .7, r * .1, 0, -h * .45, r * 1.3); sh.addColorStop(0, "rgba(255,255,255,.55)"); sh.addColorStop(.5, "rgba(255,255,255,0)"); sh.addColorStop(1, "rgba(80,30,60,.22)"); c.fillStyle = sh; c.fillRect(-r * 1.5, -h * 1.2, r * 3, h * 1.3);
  if (o.fill) { const fg = c.createRadialGradient(0, -h * .45, r * .1, 0, -h * .45, r * .85); fg.addColorStop(0, o.fill); fg.addColorStop(1, "rgba(255,255,255,0)"); c.globalAlpha = .45; c.fillStyle = fg; c.fillRect(-r * 1.2, -h * 1.1, r * 2.4, h * 1.2); c.globalAlpha = 1; }
  if (o.glitter && !(o.open > .05)) glitter(c, 0, -h * .5, r, o.seed || 7, o.glitterCols || ["#fff", "#fff6a0", "#ffd1f0", "#c9f3ff"], o.spin || 0, o.shape || "mix");
  c.restore();
  if (o.open > .05) { // offene Teigtasche: oben sieht man die Füllung
    const ox = r * .62 * o.open, oy = r * .2 * o.open, cy = -h * .82;
    c.save(); c.beginPath(); c.ellipse(0, cy, ox, oy, 0, 0, 7); c.fillStyle = "rgba(90,40,60,.35)"; c.fill(); c.clip();
    c.fillStyle = o.fill || "#ddeeff"; c.globalAlpha = o.fillAmt == null ? 1 : o.fillAmt; c.beginPath(); c.ellipse(0, cy + oy * .25, ox * .95, oy * .85, 0, 0, 7); c.fill(); c.globalAlpha = 1;
    c.fillStyle = "rgba(255,255,255,.5)"; c.beginPath(); c.ellipse(-ox * .35, cy - oy * .1, ox * .3, oy * .25, 0, 0, 7); c.fill();
    if (o.glitter) glitter(c, 0, cy, ox * 1.1, o.seed || 7, o.glitterCols || ["#fff", "#fff6a0", "#ffd1f0", "#c9f3ff"], o.spin || 0, o.shape || "mix", 18);
    c.restore();
    c.beginPath(); c.ellipse(0, cy, ox, oy, 0, 0, 7); c.lineWidth = r * .04; c.strokeStyle = "rgba(90,40,60,.45)"; c.stroke();
  }
  // Falten oben
  if (!(o.open > .3)) {
  const pl = o.pleats == null ? 3 : o.pleats;
  c.strokeStyle = "rgba(90,40,60,.32)"; c.lineWidth = r * .045; c.lineCap = "round";
  for (let i = -pl; i <= pl; i++) { c.beginPath(); c.moveTo(i * r * .05, -h * .99); c.quadraticCurveTo(i * r * .1, -h * .93, i * r * .16, -h * .86); c.stroke(); }
  // Zipfel
  c.fillStyle = col.length > 2 ? "#fff3a8" : col[0]; c.beginPath(); c.ellipse(0, -h * 1.0, r * .09, r * .06, 0, 0, 7); c.fill();
  }
  // Umriss
  c.beginPath(); c.moveTo(-r, -r * .15);
  c.bezierCurveTo(-r * 1.08, -h * .75, -r * .45, -h * 1.02, 0, -h * 1.02);
  c.bezierCurveTo(r * .45, -h * 1.02, r * 1.08, -h * .75, r, -r * .15);
  c.quadraticCurveTo(r * .95, 0, 0, 0); c.quadraticCurveTo(-r * .95, 0, -r, -r * .15); c.closePath();
  c.lineWidth = r * .05; c.strokeStyle = "rgba(74,42,58,.55)"; c.stroke();
  // Glanz
  c.fillStyle = "rgba(255,255,255,.6)"; c.beginPath(); c.ellipse(-r * .45, -h * .68, r * .16, r * .08, -.6, 0, 7); c.fill();
  if (o.face !== false) face(c, 0, -h * .38, r * .95, o.face || "happy", o.cheek);
  c.restore();
}

// Bambuskorb (Dampfgarer) – x,y Mitte unten
function basket(c, x, y, r, front = true) {
  c.save(); c.translate(x, y);
  const h = r * .55;
  if (!front) { // Rückseite + Boden
    c.fillStyle = lin(c, 0, -h, 0, 0, ["#d9a960", "#b07c38"]); c.beginPath(); c.ellipse(0, -h, r, r * .3, 0, Math.PI, 0); c.lineTo(r, 0); c.ellipse(0, 0, r, r * .3, 0, 0, Math.PI); c.closePath(); c.fill();
    c.fillStyle = "#8a5a22"; c.beginPath(); c.ellipse(0, -h, r * .92, r * .26, 0, 0, 7); c.fill();
    c.strokeStyle = "rgba(255,230,170,.35)"; c.lineWidth = r * .02; for (let i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(i * r * .2, -h - r * .24); c.lineTo(i * r * .2, -h + r * .24); c.stroke(); }
  } else { // Vorderwand
    c.beginPath(); c.moveTo(-r, -h); c.ellipse(0, -h, r, r * .3, 0, Math.PI, 0, true); c.lineTo(r, 0); c.ellipse(0, 0, r, r * .3, 0, 0, Math.PI); c.closePath();
    c.fillStyle = lin(c, 0, -h, 0, r * .3, ["#f0c57a", "#c8913f"]); c.fill(); c.strokeStyle = "rgba(110,70,20,.6)"; c.lineWidth = r * .03; c.stroke();
    c.strokeStyle = "rgba(140,90,30,.45)"; c.lineWidth = r * .025;
    for (const t of [.35, .7]) { c.beginPath(); c.ellipse(0, -h + h * t, r, r * .3, 0, 0, Math.PI); c.stroke(); }
    c.strokeStyle = "rgba(255,240,200,.6)"; c.lineWidth = r * .03; c.beginPath(); c.ellipse(0, -h, r, r * .3, 0, 0, Math.PI); c.stroke();
  }
  c.restore();
}
function lid(c, x, y, r, tilt = 0) {
  c.save(); c.translate(x, y); c.rotate(tilt);
  c.fillStyle = lin(c, 0, -r * .5, 0, 0, ["#f5d08c", "#c8913f"]);
  c.beginPath(); c.ellipse(0, 0, r, r * .3, 0, 0, Math.PI); c.lineTo(-r, -r * .12); c.ellipse(0, -r * .12, r, r * .3, 0, Math.PI, 0); c.closePath(); c.fill();
  c.fillStyle = "#f7d996"; c.beginPath(); c.ellipse(0, -r * .12, r, r * .3, 0, 0, 7); c.fill(); c.strokeStyle = "rgba(110,70,20,.5)"; c.lineWidth = r * .025; c.stroke();
  c.strokeStyle = "rgba(160,110,40,.45)"; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * r * .25 - r * .1, -r * .3); c.lineTo(i * r * .25 + r * .1, r * .08); c.stroke(); }
  c.fillStyle = "#d9a55a"; rrp(c, -r * .18, -r * .26, r * .36, r * .12, r * .06); c.fill();
  c.restore();
}

// Squishy-Kette fürs Glas-Spiel
const CHAIN = [
  { n: "Mochi", col: ["#ffffff", "#ffd6e6"], f: "cute" },
  { n: "Erdbeere", col: ["#ff8a9a", "#ff3d5e"], f: "happy", deco: "berry" },
  { n: "Orange", col: ["#ffd27a", "#ff9a1f"], f: "cute", deco: "leaf" },
  { n: "Kätzchen", col: ["#fff1d6", "#ffc98a"], f: "wink", deco: "cat" },
  { n: "Pfirsich", col: ["#ffd9c2", "#ff9f8a"], f: "sleepy", deco: "leaf" },
  { n: "Panda", col: ["#ffffff", "#e8e8f0"], f: "cute", deco: "panda" },
  { n: "Häschen", col: ["#fff6fb", "#ffd0e8"], f: "happy", deco: "bunny" },
  { n: "Dumpling", dough: "beige", f: "happy" },
  { n: "Regenbogen-Dumpling", dough: "rainbow", f: "happy", glitter: true },
];
const RAD = [11, 15, 20, 25, 30, 36, 42, 49, 57];
function squishy(c, x, y, i, r, sq = 0) { // x,y = Mitte
  const d = CHAIN[i]; r = r || RAD[i];
  if (d.dough) { dumpling(c, x, y + r * .78, r * 1.0, { dough: d.dough, face: d.f, glitter: d.glitter, squash: sq }); return; }
  c.save(); c.translate(x, y); c.scale(1 + sq * .2, 1 - sq * .2);
  // Ohren
  if (d.deco === "cat") { c.fillStyle = d.col[1]; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * r * .85, -r * .3); c.lineTo(s * r * .7, -r * 1.12); c.lineTo(s * r * .2, -r * .8); c.fill(); c.fillStyle = "#ff9ab4"; c.beginPath(); c.moveTo(s * r * .72, -r * .5); c.lineTo(s * r * .66, -r * .92); c.lineTo(s * r * .38, -r * .74); c.fill(); c.fillStyle = d.col[1]; } }
  if (d.deco === "panda") { c.fillStyle = "#3a3440"; for (const s of [-1, 1]) { c.beginPath(); c.arc(s * r * .68, -r * .72, r * .3, 0, 7); c.fill(); } }
  if (d.deco === "bunny") { for (const s of [-1, 1]) { c.fillStyle = d.col[1]; c.beginPath(); c.ellipse(s * r * .38, -r * 1.15, r * .2, r * .52, s * .15, 0, 7); c.fill(); c.fillStyle = "#ff9ec4"; c.beginPath(); c.ellipse(s * r * .38, -r * 1.12, r * .09, r * .36, s * .15, 0, 7); c.fill(); } }
  // Körper
  const g = c.createRadialGradient(-r * .35, -r * .4, r * .1, 0, 0, r * 1.05); g.addColorStop(0, d.col[0]); g.addColorStop(1, d.col[1]);
  c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, r, r * .93, 0, 0, 7); c.fill();
  c.lineWidth = Math.max(1.2, r * .06); c.strokeStyle = "rgba(74,42,58,.5)"; c.stroke();
  if (d.deco === "panda") { c.fillStyle = "#3a3440"; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * r * .3, -r * .08, r * .2, r * .25, s * -.5, 0, 7); c.fill(); } }
  if (d.deco === "berry") { c.fillStyle = "#ffe9a0"; for (let k = 0; k < 9; k++) { const a = k * 2.4, dd = r * (.35 + (k % 3) * .17); c.beginPath(); c.ellipse(Math.cos(a) * dd, Math.sin(a) * dd * .9 + r * .1, r * .04, r * .07, 0, 0, 7); c.fill(); } c.fillStyle = "#4cc45a"; for (let k = -2; k <= 2; k++) { c.beginPath(); c.ellipse(k * r * .18, -r * .88, r * .14, r * .3, k * .5, 0, 7); c.fill(); } }
  if (d.deco === "leaf") { c.fillStyle = "#58c45a"; c.beginPath(); c.ellipse(r * .22, -r * .95, r * .28, r * .13, -.5, 0, 7); c.fill(); c.fillStyle = "#7a4a22"; c.fillRect(-r * .04, -r * 1.05, r * .08, r * .2); }
  c.fillStyle = "rgba(255,255,255,.65)"; c.beginPath(); c.ellipse(-r * .45, -r * .5, r * .18, r * .09, -.6, 0, 7); c.fill();
  face(c, 0, r * .12, r * .82, d.f, d.deco === "panda" ? "#ff9ab4" : "#ff6f8f");
  c.restore();
}
