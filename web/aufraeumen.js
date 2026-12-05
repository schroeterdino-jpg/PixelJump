// Aufräumen: Spiele in diesem Menü ausblenden (gemerkt) – gilt für Untermenüs
(function () {
  var KEY = "ds_hidden_" + location.pathname.split("/").slice(-2, -1)[0];
  var hid = []; try { hid = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { }
  var edit = false;
  var st = document.createElement("style");
  st.textContent = ".ax{position:absolute;right:6px;top:6px;width:34px;height:34px;border-radius:50%;background:#e03030;color:#fff;font:bold 20px Arial;display:none;align-items:center;justify-content:center;border:2px solid #fff;z-index:9}" +
    "body.axedit .ax{display:flex}body.axedit .tile{animation:axwk .35s infinite alternate}@keyframes axwk{from{transform:rotate(-1deg)}to{transform:rotate(1deg)}}" +
    "#axb,#axb2{position:fixed;bottom:8px;z-index:50;font:bold 14px Arial;padding:7px 14px;border-radius:14px;border:2px solid #fff;background:rgba(0,0,0,.6);color:#fff}#axb{left:8px}#axb2{left:130px;display:none}";
  document.head.appendChild(st);
  function save() { try { localStorage.setItem(KEY, JSON.stringify(hid)); } catch (e) { } }
  function tiles() { return document.querySelectorAll(".tile[data-go]"); }
  function apply() { tiles().forEach(function (t) { t.style.display = hid.indexOf(t.dataset.go) >= 0 ? "none" : ""; }); b2.style.display = edit && hid.length ? "block" : "none"; }
  var b = document.createElement("button"); b.id = "axb"; b.textContent = "Aufräumen";
  var b2 = document.createElement("button"); b2.id = "axb2"; b2.textContent = "Alle zurück";
  document.body.appendChild(b); document.body.appendChild(b2);
  tiles().forEach(function (t) { var x = document.createElement("span"); x.className = "ax"; x.textContent = "✕"; if (getComputedStyle(t).position === "static") t.style.position = "relative"; t.appendChild(x); });
  b.onclick = function () { edit = !edit; document.body.classList.toggle("axedit", edit); b.textContent = edit ? "Fertig" : "Aufräumen"; apply(); };
  b2.onclick = function () { hid = []; save(); apply(); };
  document.addEventListener("click", function (e) {
    if (!edit) return; var t = e.target.closest && e.target.closest(".tile[data-go]"); if (!t) return;
    e.stopPropagation(); e.preventDefault(); hid.push(t.dataset.go); save(); apply();
  }, true);
  apply();
})();
