/* NAVENXA cross-page Google Translate widget.
   Loaded on all pages so the user's chosen language (googtrans cookie)
   persists seamlessly across /, /calculators/, /food/, /calendar/, and /ott/. */
(function () {
  if (window.__nxTranslateLoaded) return;
  window.__nxTranslateLoaded = true;

  var css = [
    ".lang-tile{display:flex;align-items:center;gap:10px;padding:6px 14px;border-radius:14px;margin-left:auto;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14)}",
    ".lang-label{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--muted,rgba(255,255,255,.68))}",
    "#google_translate_element{min-width:150px}",
    ".goog-te-gadget{font-family:Inter,Arial,sans-serif!important;font-size:13px!important;color:var(--muted,rgba(255,255,255,.68))!important}",
    ".goog-te-gadget-simple{background:rgba(0,0,0,.5)!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:10px!important;padding:6px 10px!important}",
    ".goog-te-gadget-simple .goog-te-menu-value span{color:var(--text,#fff)!important}",
    ".goog-te-gadget-simple .goog-te-menu-value span:last-child{display:none!important}",
    ".goog-te-gadget-icon,.goog-logo-link,.goog-te-gadget span{display:none!important}",
    ".goog-te-banner-frame.skiptranslate,iframe.goog-te-banner-frame{display:none!important}",
    "body{top:0!important;position:static!important}",
    ".goog-te-menu-frame,.goog-te-menu-frame *{font-family:Inter,Arial,sans-serif!important}"
  ].join("");

  if (!document.getElementById("nx-translate-css")) {
    var st = document.createElement("style");
    st.id = "nx-translate-css";
    st.textContent = css;
    document.head.appendChild(st);
  }

  function ensureTile() {
    if (document.getElementById("google_translate_element")) return;
    var host = document.querySelector("header .wrap") || document.querySelector("header");
    if (!host) return;
    var tile = document.createElement("div");
    tile.className = "lang-tile glass notranslate";
    tile.setAttribute("translate", "no");
    tile.setAttribute("role", "region");
    tile.setAttribute("aria-label", "Language");
    tile.innerHTML = '<span class="lang-label">Language</span><div id="google_translate_element"></div>';
    var nav = host.querySelector("nav");
    if (nav) host.insertBefore(tile, nav); else host.appendChild(tile);
  }

  function initWidget() {
    ensureTile();
    if (!window.googleTranslateElementInit) {
      window.googleTranslateElementInit = function () {
        if (!document.getElementById("google_translate_element")) return;
        new google.translate.TranslateElement({
          pageLanguage: "te",
          includedLanguages: "en,te,ta,hi,ml",
          layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false
        }, "google_translate_element");
      };
    }
    if (!document.querySelector('script[src*="translate_a/element.js"]')) {
      var s = document.createElement("script");
      s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      s.async = true;
      document.head.appendChild(s);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWidget);
  } else {
    initWidget();
  }
})();
