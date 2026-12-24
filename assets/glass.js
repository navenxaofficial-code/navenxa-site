/* NAVENXA glass switch: Tinted (default) or Clear. Load in <head> so the choice
   is applied before the page paints. Remembers the choice on this device. */
(function () {
  var KEY = "nx-glass", root = document.documentElement, mode = "tinted";
  try {
    if (localStorage.getItem(KEY) === "clear") mode = "clear";
    if (!localStorage.getItem("nx-lang-picked")) {
      document.cookie = "googtrans=/te/en; path=/";
    }
  } catch (e) {}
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

  function bindAbout() {
    if (document.getElementById("nx-about-dlg")) return;
    if (!document.body) return;
    var st = document.createElement("style");
    st.textContent = "#nx-about-dlg::backdrop{background:rgba(0,0,0,.7);backdrop-filter:blur(4px);}";
    document.head.appendChild(st);
    var dlg = document.createElement("dialog");
    dlg.id = "nx-about-dlg";
    dlg.setAttribute("aria-labelledby", "nx-about-h");
    dlg.style.cssText = "margin:auto;max-width:560px;width:calc(100% - 32px);border:1px solid rgba(255,140,0,.45);border-radius:20px;background:#191c23;color:#fff;padding:24px 24px 22px;box-shadow:0 24px 60px rgba(0,0,0,.65);font-family:Inter,'Noto Sans Telugu',Arial,sans-serif;";
    dlg.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:10px;">' +
      '<h2 id="nx-about-h" style="font-size:22px;margin:0;color:#FFD23F;">About NAVENXA</h2>' +
      '<button type="button" id="nx-about-x" aria-label="Close" style="background:rgba(255,255,255,.1);color:#fff;border:0;width:32px;height:32px;border-radius:50%;font-size:18px;cursor:pointer;line-height:1;">×</button>' +
      '</div>' +
      '<p style="color:rgba(255,255,255,.82);font-size:15px;line-height:1.6;margin:0 0 12px;">NAVENXA is an educational platform by Venkat Narla delivering science-backed nutrition, personal finance, tech, and everyday facts in simple language with verified sources.</p>' +
      '<ul style="margin:0 0 16px 18px;color:rgba(255,255,255,.78);font-size:14px;line-height:1.6;">' +
      '<li>Nutrition values sourced from IFCT 2017 (NIN), ICMR-NIN &amp; USDA FoodData Central.</li>' +
      '<li>Weekly Shorts &amp; deep-dive YouTube videos with source links in every description.</li>' +
      '</ul>' +
      '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
      '<a href="https://www.youtube.com/@navenxa?sub_confirmation=1" target="_blank" rel="noopener" style="padding:10px 16px;border-radius:12px;background:#FF0000;color:#fff;font-weight:700;font-size:14px;text-decoration:none;">Subscribe @navenxa</a>' +
      '<a href="https://www.youtube.com/@NavenxaStories?sub_confirmation=1" target="_blank" rel="noopener" style="padding:10px 16px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:#fff;font-weight:700;font-size:14px;text-decoration:none;">Subscribe @NavenxaStories</a>' +
      '<a href="https://www.instagram.com/navenxaofficial/" target="_blank" rel="noopener" style="padding:10px 16px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:#fff;font-weight:700;font-size:14px;text-decoration:none;">Instagram</a>' +
      '<a href="/home/#send" style="padding:10px 16px;border-radius:12px;border:1px solid rgba(255,140,0,.5);background:rgba(255,140,0,.14);color:#FFD23F;font-weight:700;font-size:14px;text-decoration:none;">Suggest a Topic →</a>' +
      '</div>';
    document.body.appendChild(dlg);
    dlg.querySelector("#nx-about-x").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  }

  window.nxOpenAbout = function () {
    bindAbout();
    var dlg = document.getElementById("nx-about-dlg");
    if (!dlg) return;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  };

  document.addEventListener("click", function (e) {
    var el = e.target && e.target.nodeType === 1 ? e.target : e.target && e.target.parentElement;
    var a = el && el.closest ? el.closest('a[href$="#about-subscribe"], a[href="#about"], a[data-nx-about]') : null;
    if (!a) return;
    e.preventDefault();
    window.nxOpenAbout();
  });

  function initAll() { build(); bindAbout(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initAll); else initAll();
  window.addEventListener("storage", function (e) { if (e.key === KEY) set(e.newValue === "clear" ? "clear" : "tinted"); });
})();
