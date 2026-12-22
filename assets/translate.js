/* NAVENXA cross-page Google Translate widget.
   Loaded on all pages so the Language selector sits at the extreme top right
   and the user's chosen language (googtrans cookie) persists across all pages. */
(function () {
  if (window.__nxTranslateLoaded) return;
  window.__nxTranslateLoaded = true;

  var css = [
    ".lang-tile{display:inline-flex;align-items:center;gap:8px;padding:5px 12px;border-radius:14px;margin-left:0!important;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14)}",
    ".lang-label{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted,rgba(255,255,255,.68))}",
    "#google_translate_element{min-width:130px}",
    ".goog-te-gadget{font-family:Inter,Arial,sans-serif!important;font-size:13px!important;color:var(--muted,rgba(255,255,255,.68))!important}",
    ".goog-te-gadget-simple{background:rgba(0,0,0,.5)!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:10px!important;padding:5px 10px!important}",
    ".goog-te-gadget-simple .goog-te-menu-value span{color:var(--text,#fff)!important}",
    ".goog-te-gadget-simple .goog-te-menu-value span:last-child{display:none!important}",
    ".goog-te-gadget-icon,.goog-logo-link,.goog-te-gadget span{display:none!important}",
    ".goog-te-banner-frame.skiptranslate,iframe.goog-te-banner-frame{display:none!important}",
    "body{top:0!important;position:static!important}",
    ".goog-te-menu-frame,.goog-te-menu-frame *{font-family:Inter,Arial,sans-serif!important}",
    "@media(max-width:760px){.lang-label{display:none}#google_translate_element{min-width:110px}}"
  ].join("");

  if (!document.getElementById("nx-translate-css")) {
    var st = document.createElement("style");
    st.id = "nx-translate-css";
    st.textContent = css;
    document.head.appendChild(st);
  }

  function ensureTile() {
    var host = document.querySelector("header .nx-head-right") || document.querySelector("header .wrap") || document.querySelector("header");
    if (!host) return;
    var existing = document.getElementById("google_translate_element");
    if (existing) {
      var tile = existing.closest(".lang-tile");
      if (tile && tile.parentNode !== host) host.appendChild(tile);
      else if (tile) host.appendChild(tile);
      return;
    }
    var tile = document.createElement("div");
    tile.className = "lang-tile glass notranslate";
    tile.setAttribute("translate", "no");
    tile.setAttribute("role", "region");
    tile.setAttribute("aria-label", "Language");
    tile.innerHTML = '<span class="lang-label">Language</span><div id="google_translate_element"></div>';
    host.appendChild(tile);
  }

  function initWidget() {
    try {
      if (!localStorage.getItem("nx-lang-picked")) {
        document.cookie = "googtrans=/te/en; path=/";
        if (location.hostname.indexOf(".") !== -1) document.cookie = "googtrans=/te/en; path=/; domain=." + location.hostname;
      }
    } catch (e) {}
    ensureTile();
    var hostEl = document.getElementById("google_translate_element");
    if (hostEl) {
      hostEl.addEventListener("change", function () {
        try { localStorage.setItem("nx-lang-picked", "1"); } catch (e) {}
      });
    }
    window.googleTranslateElementInit = function () {
      var el = document.getElementById("google_translate_element");
      if (!el || el.hasChildNodes()) return;
      new google.translate.TranslateElement({
        pageLanguage: "te",
        includedLanguages: "en,te,ta,hi,ml,kn",
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
        autoDisplay: false
      }, "google_translate_element");
    };
    if (window.google && window.google.translate && window.google.translate.TranslateElement) {
      window.googleTranslateElementInit();
      return;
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
