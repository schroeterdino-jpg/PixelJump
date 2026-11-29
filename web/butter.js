// Quetsch-Squishies im Produkt-Look (Butter, Erdbeere, Melone ...)
function rgba(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; }
function shade(hex, f) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255; const m = v => Math.max(0, Math.min(255, Math.round(f > 0 ? v + (255 - v) * f : v * (1 + f)))); return `rgb(${m(r)},${m(g)},${m(b)})`; }
const BUTTERS = [
  { k: "butter", n: "Butter", col: "#ffd83a", label: "butter" },
  { k: "rolle", n: "Butterrolle", col: "#ffd23a", label: "butter", shape: "roll" },
  { k: "gelee", n: "Gelee-Butter", col: "#ffd400", label: "butter", jelly: true },
  { k: "erdbeere", n: "Erdbeere", col: "#ffa9c4", label: "erdbeere" },
  { k: "melone", n: "Wassermelone", col: "#ff4f7a", label: "melone" },
  { k: "regenbogen", n: "Regenbogen", col: "#b98cff", label: null, shape: "cube", rainbow: true },
  { k: "galaxie", n: "Galaxie", col: "#4b2fa8", label: "galaxie", galaxy: true },
  { k: "blaubeere", n: "Blaubeere", col: "#8fa8ff", label: "blaubeere" },
  { k: "mango", n: "Mango", col: "#ffa23a", label: "mango" },
  { k: "schoko", n: "Schoko", col: "#8a5a3a", label: "schoko" },
  { k: "minze", n: "Minze", col: "#9fe8cf", label: "minze" },
  { k: "kaugummi", n: "Kaugummi", col: "#ff9be0", label: "kaugummi", jelly: true }];

function fruitIcon(c, kind, x, y, r) {
  c.save(); c.translate(x, y);
  if (kind === "erdbeere") { c.fillStyle = "#e8283c"; c.beginPath(); c.moveTo(0, r); c.bezierCurveTo(-r * 1.2, r * .2, -r, -r * .8, 0, -r * .6); c.bezierCurveTo(r, -r * .8, r * 1.2, r * .2, 0, r); c.fill(); c.fillStyle = "#ffe9a0"; for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(((i * 37) % 10 - 5) * r / 7, ((i * 23) % 10 - 4) * r / 8, r * .07, 0, 7); c.fill(); } c.fillStyle = "#2e9e3e"; for (let i = -2; i <= 2; i++) { c.beginPath(); c.ellipse(i * r * .22, -r * .65, r * .14, r * .32, i * .5, 0, 7); c.fill(); } }
  else if (kind === "melone") { c.beginPath(); c.arc(0, -r * .2, r, 0, Math.PI); c.fillStyle = "#2f8f3a"; c.fill(); c.beginPath(); c.arc(0, -r * .2, r * .86, 0, Math.PI); c.fillStyle = "#e9ffd6"; c.fill(); c.beginPath(); c.arc(0, -r * .2, r * .76, 0, Math.PI); c.fillStyle = "#ff3d5e"; c.fill(); c.fillStyle = "#222"; for (const a of [.6, 1.2, 1.9, 2.5]) { c.beginPath(); c.ellipse(Math.cos(a) * r * .45, -r * .2 + Math.sin(a) * r * .45, r * .05, r * .09, a, 0, 7); c.fill(); } }
  else if (kind === "blaubeere") { for (const [a, b] of [[-.4, .2], [.4, .2], [0, -.35]]) { c.fillStyle = "#3a4fc8"; c.beginPath(); c.arc(a * r, b * r, r * .45, 0, 7); c.fill(); c.fillStyle = "rgba(255,255,255,.4)"; c.beginPath(); c.arc(a * r - r * .12, b * r - r * .12, r * .12, 0, 7); c.fill(); } }
  else if (kind === "mango") { c.fillStyle = "#ff9a1a"; c.beginPath(); c.ellipse(0, 0, r * .7, r, .5, 0, 7); c.fill(); c.fillStyle = "#3fa64a"; c.beginPath(); c.ellipse(r * .45, -r * .85, r * .35, r * .14, -.4, 0, 7); c.fill(); }
  else if (kind === "schoko") { c.fillStyle = "#5a321c"; rrp(c, -r, -r * .7, r * 2, r * 1.4, r * .2); c.fill(); c.strokeStyle = "#3a1e0e"; c.lineWidth = r * .1; for (const v of [-.33, .33]) { c.beginPath(); c.moveTo(v * r * 2 / 2 * 1.5, -r * .7); c.lineTo(v * r * 1.5, r * .7); c.stroke(); } c.beginPath(); c.moveTo(-r, 0); c.lineTo(r, 0); c.stroke(); }
  else if (kind === "minze") { c.fillStyle = "#2fae6a"; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * r * .38, 0, r * .42, r * .8, s * .5, 0, 7); c.fill(); } }
  else if (kind === "kaugummi") { c.fillStyle = "#ff5fc0"; c.beginPath(); c.arc(0, 0, r * .85, 0, 7); c.fill(); c.fillStyle = "rgba(255,255,255,.5)"; c.beginPath(); c.arc(-r * .3, -r * .3, r * .25, 0, 7); c.fill(); }
  else if (kind === "galaxie") { c.fillStyle = "#ffe46a"; star(c, 0, 0, r); }
  c.restore();
}
function label(c, b, w, h) { // auf der Vorderseite, Mitte 0,-h/2
  const L = b.label; if (!L) return;
  c.save(); c.textAlign = "center"; c.textBaseline = "middle";
  const big = Math.min(h * .55, w * .14);
  if (L === "butter") {
    c.fillStyle = "#1f4fc4"; c.font = `900 ${big * .32}px Arial Black, Arial`; c.fillText("GESALZEN", w * .1, -h * .8);
    c.font = `900 ${big}px Arial Black, Impact, Arial`; c.fillText("BUTTER", w * .1, -h * .45);
    c.font = `bold ${big * .5}px Arial`; c.textAlign = "left"; c.fillText("250 g", -w * .44, -h * .42);
  } else {
    const txt = { erdbeere: "ERDBEERE", melone: "Wassermelone", galaxie: "GALAXIE", blaubeere: "BLAUBEERE", mango: "MANGO", schoko: "SCHOKO", minze: "MINZE", kaugummi: "KAUGUMMI" }[L];
    const dark = L === "melone" || L === "minze" || L === "mango";
    const fs = L === "melone" ? big * .62 : big * .62;
    c.font = `${L === "melone" ? "600" : "900"} ${fs}px Arial Black, Arial`;
    const tw = c.measureText(txt).width, ix = -tw / 2 - fs * .3;
    fruitIcon(c, L, ix + w * .04, -h * .5, fs * .55);
    c.fillStyle = dark ? "#222" : "rgba(255,255,255,.95)"; c.fillText(txt, fs * .55 + w * .04, -h * .5);
  }
  c.restore();
}
// x,y = Mitte unten (vorne), s = Größe (1 = 200px breit)
function butterSquishy(c, b, x, y, s, noShadow) {
  const isCube = b.shape === "cube", isRoll = b.shape === "roll";
  const w = (isCube ? 110 : 200) * s, h = (isCube ? 95 : 62) * s, d = (isCube ? 70 : 52) * s, r = (isCube ? 22 : 16) * s;
  const kx = .55, ky = .5, col = b.col;
  c.save(); c.translate(x, y);
  // Schatten
  const sg = c.createRadialGradient(d * kx * .5, -d * ky * .2, 4 * s, d * kx * .5, -d * ky * .2, w * .62);
  sg.addColorStop(0, "rgba(60,30,40,.28)"); sg.addColorStop(1, "rgba(60,30,40,0)");
  if (!noShadow) { c.fillStyle = sg; c.beginPath(); c.ellipse(d * kx * .5, -d * ky * .25, w * .62, d * .55, 0, 0, 7); c.fill(); }
  const alpha = b.jelly ? .82 : 1;
  if (isRoll) {
    // Kapsel/Rolle
    const rh = h * .55;
    c.globalAlpha = alpha;
    const g = c.createLinearGradient(0, -h * 1.15, 0, 0); g.addColorStop(0, shade(col, .55)); g.addColorStop(.35, col); g.addColorStop(.8, shade(col, -.12)); g.addColorStop(1, shade(col, -.3));
    rrp(c, -w / 2, -h * 1.1, w, h * 1.1, rh); c.fillStyle = g; c.fill();
    c.globalAlpha = 1;
    c.fillStyle = "rgba(255,255,255,.55)"; rrp(c, -w / 2 + rh * .5, -h * 1.0, w - rh, h * .16, h * .08); c.fill();
    c.fillStyle = "rgba(255,255,255,.18)"; rrp(c, -w / 2 + rh * .3, -h * .78, w - rh * .6, h * .3, h * .15); c.fill();
    c.translate(0, -h * .05); label(c, b, w, h); c.restore(); return;
  }
  const fill = (g) => { c.globalAlpha = alpha; c.fillStyle = g; c.fill(); c.globalAlpha = 1; };
  // rechte Seite
  c.save(); c.transform(kx, -ky, 0, -1, w / 2 - r * .3, 0);
  rrp(c, -r * .5, 0, d + r * .5, h, r); const gs = c.createLinearGradient(0, 0, d, 0); gs.addColorStop(0, shade(col, -.22)); gs.addColorStop(1, shade(col, -.32)); fill(gs);
  c.restore();
  // Oberseite
  c.save(); c.transform(1, 0, kx, -ky, 0, -h + r * .3);
  rrp(c, -w / 2, -r * .5, w, d + r * .5, r); const gt = c.createLinearGradient(0, 0, 0, d); gt.addColorStop(0, shade(col, .35)); gt.addColorStop(1, shade(col, .55)); fill(gt);
  c.restore();
  // Vorderseite
  rrp(c, -w / 2, -h, w, h, r);
  let gf;
  if (b.rainbow) { gf = c.createLinearGradient(-w / 2, -h, w / 2, 0); ["#ff4d6d", "#ff9f3a", "#ffe23a", "#5fd96a", "#3fb6ff", "#9a6bff", "#ff5fc8"].forEach((q, i) => gf.addColorStop(i / 6, q)); }
  else if (b.galaxy) { gf = c.createLinearGradient(-w / 2, -h, w / 2, 0); gf.addColorStop(0, "#2a1a7a"); gf.addColorStop(.5, "#7a2fbf"); gf.addColorStop(1, "#16104a"); }
  else { gf = c.createLinearGradient(0, -h, 0, 0); gf.addColorStop(0, shade(col, .2)); gf.addColorStop(.25, col); gf.addColorStop(1, shade(col, -.14)); }
  fill(gf);
  if (b.rainbow) { // Batik-Flecken
    c.save(); rrp(c, -w / 2, -h, w, h, r); c.clip();
    for (const [a, q, cc] of [[-.3, -.6, "#ff5fc8"], [.25, -.3, "#3fb6ff"], [-.05, -.85, "#ffe23a"], [.35, -.8, "#5fd96a"]]) { const rg = c.createRadialGradient(a * w, q * h, 2, a * w, q * h, w * .35); rg.addColorStop(0, rgba(cc, .7)); rg.addColorStop(1, rgba(cc, 0)); c.fillStyle = rg; c.fillRect(-w, -h * 2, w * 2, h * 3); }
    c.restore();
  }
  if (b.galaxy) { c.save(); rrp(c, -w / 2, -h, w, h, r); c.clip(); for (let i = 0; i < 40; i++) { c.fillStyle = i % 4 ? "#fff" : "#ffe46a"; c.globalAlpha = .5 + (i % 3) * .2; c.beginPath(); c.arc(-w / 2 + (i * 53 % 100) / 100 * w, -h + (i * 37 % 100) / 100 * h, (.6 + i % 3 * .5) * s, 0, 7); c.fill(); } c.globalAlpha = 1; c.restore(); }
  // Lichtkanten
  c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 2.2 * s; c.beginPath(); c.moveTo(-w / 2 + r, -h + 1.5 * s); c.lineTo(w / 2 - r, -h + 1.5 * s); c.stroke();
  c.fillStyle = b.jelly ? "rgba(255,255,255,.6)" : "rgba(255,255,255,.28)"; rrp(c, -w / 2 + r * .8, -h + h * .1, w * .5, h * .12, h * .06); c.fill();
  if (b.jelly) { c.fillStyle = "rgba(255,255,255,.35)"; rrp(c, w * .1, -h * .3, w * .3, h * .08, h * .04); c.fill(); }
  const ed = c.createLinearGradient(0, -h * .2, 0, 0); ed.addColorStop(0, "rgba(0,0,0,0)"); ed.addColorStop(1, "rgba(80,40,10,.12)"); rrp(c, -w / 2, -h, w, h, r); c.fillStyle = ed; c.fill();
  label(c, b, w, h);
  c.restore();
}
