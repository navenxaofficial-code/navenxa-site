/* NAVENXA language choice for every page. English until the visitor picks another language.
   Google Translate is loaded only when the page is not already in the chosen language
   (each page names its own language in <html lang>), and its bar, spinner and pop-ups stay hidden. */
(function () {
  if (window.__nxTranslateLoaded) return;
  window.__nxTranslateLoaded = true;

  var LANGS = [["en", "English"], ["te", "తెలుగు"], ["ta", "தமிழ்"], ["hi", "हिन्दी"], ["ml", "മലയാളം"], ["kn", "ಕನ್ನಡ"]];
  var KEY = "nx-lang", own = (document.documentElement.getAttribute("lang") || "en").slice(0, 2), lang = "en";
  function known(l) { return LANGS.some(function (x) { return x[0] === l; }); }
  try {
    var saved = localStorage.getItem(KEY), old = document.cookie.match(/googtrans=\/\w+\/(\w+)/);
    if (!saved && old && localStorage.getItem("nx-lang-picked")) saved = old[1]; // chosen before this version
    if (known(saved)) lang = saved;
  } catch (e) {}

  var css = [
    ".lang-tile{display:inline-flex;align-items:center;gap:8px;padding:5px 12px;border-radius:14px;margin-left:0!important;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14)}",
    ".lang-label{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted,rgba(255,255,255,.68))}",
    ".nx-lang{background:#1d2027;color:#fff;border:1px solid rgba(255,255,255,.18);border-radius:10px;padding:5px 10px;font-family:Inter,'Noto Sans Telugu',Arial,sans-serif;font-size:13px;line-height:1.4;margin:0;min-width:108px;cursor:pointer}",
    "#nx-gt,body>.skiptranslate,iframe.skiptranslate,#goog-gt-tt,[class*='VIpgJd-ZVi9od-ORHb'],[class*='VIpgJd-ZVi9od-aZ2wEe'],[class*='VIpgJd-ZVi9od-xl07Ob']{display:none!important}",
    "[class*='VIpgJd-yAWNEb']{background:none!important;box-shadow:none!important}",
    "body{top:0!important;position:static!important}",
    "@media(max-width:760px){.lang-label{display:none}}"
  ].join("");
  var st = document.createElement("style");
  st.id = "nx-translate-css"; st.textContent = css;
  document.head.appendChild(st);

  // Google reads the wanted language from this cookie; clear every copy first
  function cookie(value) {
    var host = location.hostname, root = host.split(".").slice(-2).join(".");
    ["", host, "." + host, "." + root].forEach(function (d) {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + (d ? "; domain=" + d : "");
    });
    if (value) document.cookie = "googtrans=" + value + "; path=/";
  }

  function tile() {
    var host = document.querySelector("header .nx-head-right") || document.querySelector("header .wrap") || document.querySelector("header");
    if (!host) return;
    var t = document.createElement("div"), s = document.createElement("select");
    t.className = "lang-tile glass notranslate"; t.setAttribute("translate", "no");
    t.setAttribute("role", "region"); t.setAttribute("aria-label", "Language");
    t.innerHTML = '<span class="lang-label">Language</span>';
    s.className = "nx-lang"; s.setAttribute("aria-label", "Language"); s.title = "Translated by Google Translate";
    LANGS.forEach(function (x) { s.add(new Option(x[1], x[0], false, x[0] === lang)); });
    s.onchange = function () {
      try { localStorage.setItem(KEY, s.value); } catch (e) {}
      cookie(s.value === own ? "" : "/" + own + "/" + s.value);
      location.reload();
    };
    t.appendChild(s); host.appendChild(t);
  }

  // English pages can still hold a few Telugu words (serving sizes, the help chat)
  function telugu() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) if (/[\u0C00-\u0C7F]/.test(n.data) && !n.parentElement.closest("script,style,.notranslate,[translate=no]")) return true;
    return false;
  }

  var loaded = false;
  function load(from) {
    if (loaded) return;
    loaded = true;
    cookie("/" + from + "/" + lang);
    var box = document.createElement("div"); box.id = "nx-gt"; document.body.appendChild(box);
    window.googleTranslateElementInit = function () {
      new google.translate.TranslateElement({ pageLanguage: from, includedLanguages: "en,te,ta,hi,ml,kn", autoDisplay: false }, "nx-gt");
    };
    var s = document.createElement("script");
    s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"; s.async = true;
    document.head.appendChild(s);
  }

  function start() {
    tile();
    if (lang !== "te" && telugu()) return load("te");
    if (lang !== own) return load(own);
    cookie("");
    if (own === "te") return;
    var wait, watch = new MutationObserver(function () { // Telugu words added later
      clearTimeout(wait);
      wait = setTimeout(function () { if (telugu()) { watch.disconnect(); load("te"); } }, 250);
    });
    watch.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
