// Spielfiguren (Tiere) für Mensch ärgere dich nicht
const TEAM = [["#ff8a9a", "#ff3d5e"], ["#8fd0ff", "#2f8fe6"], ["#a8f0a0", "#3cbf4a"], ["#ffe68a", "#ffbf1a"]];
function eyes(c, x, y, s, gap = 4.2) { for (const k of [-1, 1]) { c.fillStyle = "#2a1a20"; c.beginPath(); c.ellipse(x + k * gap * s, y, 1.7 * s, 2 * s, 0, 0, 7); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(x + k * gap * s - .5 * s, y - .8 * s, .7 * s, 0, 7); c.fill(); } }
function smile(c, x, y, s) { c.strokeStyle = "#2a1a20"; c.lineWidth = 1.1 * s; c.lineCap = "round"; c.beginPath(); c.moveTo(x - 2 * s, y); c.quadraticCurveTo(x - 1 * s, y + 1.6 * s, x, y + .3 * s); c.quadraticCurveTo(x + 1 * s, y + 1.6 * s, x + 2 * s, y); c.stroke(); }
function blush(c, x, y, s, gap = 6.5) { c.fillStyle = "rgba(255,110,140,.45)"; for (const k of [-1, 1]) { c.beginPath(); c.ellipse(x + k * gap * s, y, 1.9 * s, 1.1 * s, 0, 0, 7); c.fill(); } }
function ol(c, s) { c.lineWidth = 1 * s; c.strokeStyle = "rgba(60,30,40,.55)"; c.stroke(); }
// team 0 Fuchs, 1 Maus, 2 Pferd, 3 Affe – x,y = Fußpunkt, s = Größe (1 = ca. 24px)
function animal(c, team, x, y, s, lift = 0) {
  const tc = TEAM[team];
  c.save(); c.translate(x, y);
  // Sockel
  c.fillStyle = "rgba(0,0,0,.18)"; c.beginPath(); c.ellipse(0, 1 * s, 10 * s, 3.5 * s, 0, 0, 7); c.fill();
  c.translate(0, -lift);
  c.fillStyle = tc[1]; c.beginPath(); c.ellipse(0, -1 * s, 9 * s, 3.6 * s, 0, 0, 7); c.fill();
  c.fillStyle = lin(c, 0, -6 * s, 0, 0, [tc[0], tc[1]]); rrp(c, -9 * s, -6 * s, 18 * s, 5 * s, 2 * s); c.fill();
  c.fillStyle = tc[0]; c.beginPath(); c.ellipse(0, -6 * s, 9 * s, 3.4 * s, 0, 0, 7); c.fill(); ol(c, s);
  const hy = -15 * s; // Kopfmitte
  if (team === 0) { // Fuchs
    for (const k of [-1, 1]) { c.fillStyle = "#f07a2a"; c.beginPath(); c.moveTo(k * 3 * s, hy - 7 * s); c.lineTo(k * 8.5 * s, hy - 13 * s); c.lineTo(k * 8.8 * s, hy - 3 * s); c.closePath(); c.fill(); ol(c, s); c.fillStyle = "#3a2420"; c.beginPath(); c.moveTo(k * 7.6 * s, hy - 11.4 * s); c.lineTo(k * 8.5 * s, hy - 13 * s); c.lineTo(k * 8.7 * s, hy - 9.5 * s); c.fill(); }
    c.fillStyle = lin(c, 0, hy - 8 * s, 0, hy + 8 * s, ["#ff9a45", "#e8661c"]); c.beginPath(); c.ellipse(0, hy, 9 * s, 8 * s, 0, 0, 7); c.fill(); ol(c, s);
    c.fillStyle = "#fff4ea"; c.beginPath(); c.moveTo(-8.6 * s, hy + 1 * s); c.quadraticCurveTo(-4 * s, hy + 1 * s, 0, hy + 3.5 * s); c.quadraticCurveTo(4 * s, hy + 1 * s, 8.6 * s, hy + 1 * s); c.quadraticCurveTo(6 * s, hy + 8 * s, 0, hy + 8 * s); c.quadraticCurveTo(-6 * s, hy + 8 * s, -8.6 * s, hy + 1 * s); c.fill();
    eyes(c, 0, hy - 1.5 * s, s); c.fillStyle = "#2a1a20"; c.beginPath(); c.ellipse(0, hy + 3.3 * s, 1.5 * s, 1 * s, 0, 0, 7); c.fill(); smile(c, 0, hy + 4.6 * s, s * .8); blush(c, 0, hy + 2 * s, s);
  } else if (team === 1) { // Maus
    for (const k of [-1, 1]) { c.fillStyle = "#b9c3d6"; c.beginPath(); c.arc(k * 7.5 * s, hy - 7 * s, 5.2 * s, 0, 7); c.fill(); ol(c, s); c.fillStyle = "#ffb3c8"; c.beginPath(); c.arc(k * 7.5 * s, hy - 7 * s, 3.2 * s, 0, 7); c.fill(); }
    c.fillStyle = lin(c, 0, hy - 8 * s, 0, hy + 8 * s, ["#e6ebf5", "#aeb9cf"]); c.beginPath(); c.ellipse(0, hy, 8.5 * s, 7.8 * s, 0, 0, 7); c.fill(); ol(c, s);
    eyes(c, 0, hy - 1 * s, s, 3.6); c.fillStyle = "#ff7aa0"; c.beginPath(); c.arc(0, hy + 2.6 * s, 1.5 * s, 0, 7); c.fill();
    c.strokeStyle = "rgba(60,40,60,.5)"; c.lineWidth = .6 * s; for (const k of [-1, 1]) for (const d of [-1, 1]) { c.beginPath(); c.moveTo(k * 2.5 * s, hy + 3 * s); c.lineTo(k * 8.5 * s, hy + 3 * s + d * 1.6 * s); c.stroke(); }
    smile(c, 0, hy + 4.2 * s, s * .7); blush(c, 0, hy + 1.6 * s, s, 5.6);
  } else if (team === 2) { // Pferd
    for (const k of [-1, 1]) { c.fillStyle = "#c98a4a"; c.beginPath(); c.ellipse(k * 4.5 * s, hy - 10 * s, 2.2 * s, 4 * s, k * .35, 0, 7); c.fill(); ol(c, s); }
    c.fillStyle = lin(c, 0, hy - 9 * s, 0, hy + 9 * s, ["#e0a464", "#b9773a"]); c.beginPath(); c.ellipse(0, hy - 1 * s, 7.5 * s, 9 * s, 0, 0, 7); c.fill(); ol(c, s);
    c.fillStyle = "#f2d2a8"; c.beginPath(); c.ellipse(0, hy + 5 * s, 6.8 * s, 4.4 * s, 0, 0, 7); c.fill(); ol(c, s);
    c.fillStyle = "#6b3b1c"; for (const k of [-1, 1]) { c.beginPath(); c.ellipse(k * 2.6 * s, hy + 4.6 * s, .9 * s, 1.3 * s, 0, 0, 7); c.fill(); }
    c.fillStyle = "#5a2e14"; c.beginPath(); c.moveTo(-3 * s, hy - 9.5 * s); c.quadraticCurveTo(0, hy - 14 * s, 3.5 * s, hy - 9.5 * s); c.quadraticCurveTo(2 * s, hy - 5 * s, -1 * s, hy - 5.5 * s); c.quadraticCurveTo(-3.5 * s, hy - 6 * s, -3 * s, hy - 9.5 * s); c.fill();
    eyes(c, 0, hy - 2.5 * s, s, 3.8); smile(c, 0, hy + 6.8 * s, s * .7); blush(c, 0, hy + .5 * s, s, 5.5);
  } else { // Affe
    for (const k of [-1, 1]) { c.fillStyle = "#8a5530"; c.beginPath(); c.arc(k * 8.6 * s, hy, 3.6 * s, 0, 7); c.fill(); ol(c, s); c.fillStyle = "#f2c79a"; c.beginPath(); c.arc(k * 8.6 * s, hy, 2 * s, 0, 7); c.fill(); }
    c.fillStyle = lin(c, 0, hy - 8 * s, 0, hy + 8 * s, ["#a36a3c", "#7a4724"]); c.beginPath(); c.ellipse(0, hy, 8.2 * s, 8 * s, 0, 0, 7); c.fill(); ol(c, s);
    c.fillStyle = "#f6d3a8"; c.beginPath(); c.ellipse(-2.6 * s, hy - 1.5 * s, 3.4 * s, 3.6 * s, 0, 0, 7); c.ellipse(2.6 * s, hy - 1.5 * s, 3.4 * s, 3.6 * s, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(0, hy + 3.4 * s, 5.6 * s, 3.8 * s, 0, 0, 7); c.fill();
    c.fillStyle = "#7a4724"; c.beginPath(); c.moveTo(-2 * s, hy - 8 * s); c.quadraticCurveTo(0, hy - 12 * s, 1 * s, hy - 7.6 * s); c.fill();
    eyes(c, 0, hy - 1.6 * s, s, 2.7); c.fillStyle = "#5a3018"; for (const k of [-1, 1]) { c.beginPath(); c.arc(k * 1 * s, hy + 2.2 * s, .6 * s, 0, 7); c.fill(); }
    smile(c, 0, hy + 4 * s, s * .9); blush(c, 0, hy + 2.4 * s, s, 5.2);
  }
  c.restore();
}

