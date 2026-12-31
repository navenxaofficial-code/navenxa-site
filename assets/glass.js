/* NAVENXA glass switch: Tinted (default) or Clear. Load in <head> so the choice
   is applied before the page paints. Remembers the choice on this device. */
(function () {
  var KEY = "nx-glass", root = document.documentElement, mode = "tinted";
  try {
    if (localStorage.getItem(KEY) === "clear") mode = "clear";
  } catch (e) {}
  // The site has its own language choice, so the browser need not offer to translate each page
  if (!document.querySelector('meta[name="google"]')) {
    var gm = document.createElement("meta"); gm.name = "google"; gm.content = "notranslate"; document.head.appendChild(gm);
  }
  root.setAttribute("data-glass", mode);

  var ICON = {
    tinted: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" fill="currentColor" opacity=".55" stroke="currentColor" stroke-width="1.6"/></svg>',
    clear: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
  };

  function set(m) {
    mode = m; root.setAttribute("data-glass", m);
    try { localStorage.setItem(KEY, m); } catch (e) {}
    document.querySelectorAll(".nx-gs button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-g") === m ? "true" : "false"); });
  }

  function build() {
    if (!document.querySelector(".nx-bg") && !root.hasAttribute("data-own-glow")) {
      var bg = document.createElement("div"); bg.className = "nx-bg"; bg.setAttribute("aria-hidden", "true");
      document.body.insertBefore(bg, document.body.firstChild);
    }
    var head = document.querySelector("header");
    if (!head || head.querySelector(".nx-gs")) return;
    var host = head.querySelector(".wrap") || head;
    var g = document.createElement("span");
    g.className = "nx-gs notranslate"; g.setAttribute("translate", "no");
    g.setAttribute("role", "group"); g.setAttribute("aria-label", "గ్లాస్ స్టైల్");
    [["tinted", "Tinted", "టింటెడ్ గ్లాస్: చదవడానికి ఈజీ"], ["clear", "Clear", "క్లియర్ గ్లాస్: ఎక్కువ పారదర్శకం"]].forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.setAttribute("data-g", o[0]); b.title = o[2];
      b.setAttribute("aria-pressed", o[0] === mode ? "true" : "false");
      b.innerHTML = ICON[o[0]] + "<span>" + o[1] + "</span>";
      b.addEventListener("click", function () { set(o[0]); });
      g.appendChild(b);
    });
    var right = host.querySelector(".nx-head-right");
    if (!right) {
      right = document.createElement("div");
      right.className = "nx-head-right";
      host.appendChild(right);
    }
    right.appendChild(g);
    var existingLang = host.querySelector(".lang-tile");
    if (existingLang) right.appendChild(existingLang);
    if (!document.querySelector('script[src*="/assets/translate.js"]')) {
      var ts = document.createElement("script");
      ts.src = "/assets/translate.js";
      document.head.appendChild(ts);
    }
  }
  window.nxOpenAbout = function () { window.location.href = "/about/"; };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
  window.addEventListener("storage", function (e) { if (e.key === KEY) set(e.newValue === "clear" ? "clear" : "tinted"); });
})();
