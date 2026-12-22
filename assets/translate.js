/* NAVENXA cross-page Google Translate widget.
   Defaults to English (en) across the entire site until the user picks
   another language in the top-right selector. */
(function () {
  if (window.__nxTranslateLoaded) return;
  window.__nxTranslateLoaded = true;

  var css = [
    ".lang-tile{display:inline-flex;align-items:center;gap:8px;padding:5px 12px;border-radius:14px;margin-left:0!important;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14)}",
    ".lang-label{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted,rgba(255,255,255,.68))}",
    "#google_translate_element{min-width:120px}",
    ".goog-te-gadget{font-family:Inter,Arial,sans-serif!important;font-size:0!important;color:transparent!important}",
    ".goog-te-gadget select.goog-te-combo{background:#1d2027!important;color:#fff!important;border:1px solid rgba(255,255,255,.18)!important;border-radius:10px!important;padding:5px 10px!important;font-family:Inter,Arial,sans-serif!important;font-size:13px!important;margin:0!important;cursor:pointer}",
    ".goog-te-gadget-icon,.goog-logo-link,.goog-te-gadget span{display:none!important}",
    ".goog-te-banner-frame.skiptranslate,iframe.goog-te-banner-frame,.skiptranslate>iframe{display:none!important}",
    "body{top:0!important;position:static!important}",
    "@media(max-width:760px){.lang-label{display:none}#google_translate_element{min-width:105px}}"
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
      if (tile) host.appendChild(tile);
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

  function forceDefaultEnglish() {
    try { if (localStorage.getItem("nx-lang-picked")) return; } catch (e) {}
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      var sel = document.querySelector("select.goog-te-combo");
      if (sel) {
        if (!sel.dataset.nxWired) {
          sel.dataset.nxWired = "1";
          sel.addEventListener("change", function () {
            try { localStorage.setItem("nx-lang-picked", "1"); } catch (e) {}
          });
        }
        if (sel.value !== "en") {
          sel.value = "en";
          sel.dispatchEvent(new Event("change"));
        }
        clearInterval(timer);
      } else if (tries > 40) {
        clearInterval(timer);
      }
    }, 100);
  }

  function initWidget() {
    try {
      if (!localStorage.getItem("nx-lang-picked")) {
        document.cookie = "googtrans=/te/en; path=/";
      }
    } catch (e) {}
    ensureTile();
    window.googleTranslateElementInit = function () {
      var el = document.getElementById("google_translate_element");
      if (!el || el.hasChildNodes()) return;
      new google.translate.TranslateElement({
        pageLanguage: "te",
        includedLanguages: "en,te,ta,hi,ml,kn",
        autoDisplay: false
      }, "google_translate_element");
      forceDefaultEnglish();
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
