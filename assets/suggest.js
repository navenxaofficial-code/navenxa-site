/* NAVENXA suggestion box. Sends to the "NAVENXA సజెషన్స్" Google Form
   (owner gets an email for every response). Any element with data-nx-suggest
   gets the form; the help chat calls NXSuggest.mount(el, true). */
(function () {
  if (window.NXSuggest) return;
  var URL = "https://docs.google.com/forms/d/e/1FAIpQLSc8PiYjtKlDzYYBN6w2ieytxFHM7cmzoJRY63j1AYeur_7tbQ/formResponse";
  var F = { text: "entry.629978984", name: "entry.2126059524", contact: "entry.28698547" };
  var WAIT_KEY = "nx-suggest-at", WAIT_MS = 30000;

  var css = document.createElement("style");
  css.textContent =
    ".nxs{display:flex;flex-direction:column;gap:10px;text-align:left;font-family:'Noto Sans Telugu','Inter',Arial,sans-serif}" +
    ".nxs label{display:flex;flex-direction:column;gap:5px;font-size:14px;color:rgba(255,255,255,.72);text-transform:none;letter-spacing:normal}" +
    ".nxs textarea,.nxs input{width:100%;box-sizing:border-box;padding:11px 13px;border-radius:12px;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.28);color:#fff;font:inherit;font-size:16px;line-height:1.5;margin:0}" +
    ".nxs textarea{min-height:110px;resize:vertical}" +
    ".nxs textarea:focus,.nxs input:focus{outline:none;border-color:#FF8C00}" +
    ".nxs .nxs-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}" +
    ".nxs .nxs-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}" +
    ".nxs button{align-self:flex-start;width:auto;border:0;border-radius:999px;background:#FF8C00;color:#000;font:700 15px/1 'Noto Sans Telugu','Inter',Arial,sans-serif;padding:13px 24px;cursor:pointer;text-transform:none;letter-spacing:normal;box-shadow:none;margin:0}" +
    ".nxs button[disabled]{opacity:.6;cursor:default}" +
    ".nxs button:focus-visible{outline:2px solid #fff;outline-offset:2px}" +
    ".nxs small{font-size:12.5px;color:rgba(255,255,255,.58);line-height:1.5}" +
    ".nxs .nxs-msg{font-size:14px;padding:9px 12px;border-radius:10px;background:rgba(255,140,0,.12);border-left:3px solid #FF8C00;color:#fff}" +
    ".nxs .nxs-msg:empty{display:none}" +
    ".nxs-done{padding:16px;border-radius:14px;background:rgba(47,191,113,.12);border:1px solid rgba(47,191,113,.45);color:#fff;font-family:'Noto Sans Telugu','Inter',Arial,sans-serif}" +
    ".nxs-done b{display:block;font-size:17px;margin-bottom:4px}" +
    ".nxs-done button{margin-top:10px;background:none;border:1px solid rgba(255,255,255,.3);color:#fff;border-radius:999px;padding:7px 14px;font:inherit;font-size:13px;cursor:pointer;width:auto}" +
    ".nxs.nxs-compact textarea{min-height:80px}.nxs.nxs-compact .nxs-row{grid-template-columns:1fr}" +
    "@media (max-width:520px){.nxs .nxs-row{grid-template-columns:1fr}}" +
    /* inside the help chat: undo the chat box's own form/input/button rules */
    "#nxb form.nxs{display:flex;flex-direction:column;gap:9px;padding:0;border:0;margin:0}" +
    "#nxb .nxs label{display:flex;flex-direction:column;gap:4px;font-size:13px;width:100%}" +
    "#nxb .nxs input,#nxb .nxs textarea{flex:none;width:100%;padding:9px 11px;border-radius:10px;font-size:15px;background:rgba(0,0,0,.3)}" +
    "#nxb .nxs textarea{min-height:76px}" +
    "#nxb .nxs .nxs-row{display:flex;flex-direction:column;gap:9px}" +
    "#nxb .nxs button{align-self:flex-start;padding:11px 20px;border-radius:999px;font-size:14px}" +
    "#nxb .nxs small{font-size:11.5px}";
  document.head.appendChild(css);

  var n = 0;
  function mount(el, compact) {
    n++;
    var id = "nxs" + n;
    el.innerHTML =
      '<form class="nxs' + (compact ? " nxs-compact" : "") + '" novalidate>' +
      '<label for="' + id + 't">మీ సజెషన్ / ఏ టాపిక్ మీద వీడియో కావాలి?<textarea id="' + id + 't" maxlength="2000" required placeholder="ఉదా: బంగారం లోన్ గురించి వీడియో చేయండి"></textarea></label>' +
      '<div class="nxs-row">' +
      '<label for="' + id + 'n">పేరు (ఆప్షనల్)<input id="' + id + 'n" maxlength="80" autocomplete="name"></label>' +
      '<label for="' + id + 'c">ఈమెయిల్ / ఫోన్ (ఆప్షనల్)<input id="' + id + 'c" maxlength="120" autocomplete="email"></label>' +
      '</div>' +
      '<div class="nxs-hp" aria-hidden="true"><label>Website<input tabindex="-1" autocomplete="off" name="website"></label></div>' +
      '<p class="nxs-msg" role="status"></p>' +
      '<button type="submit">పంపండి</button>' +
      '<small>మీరు రాసింది మాకు ఈమెయిల్‌గా వస్తుంది (Google Forms ద్వారా). పేరు, ఫోన్ ఇవ్వకపోయినా పర్లేదు. జవాబు కావాలంటే మాత్రమే ఇవ్వండి.</small>' +
      '</form>';
    var f = el.querySelector("form"), t = f.querySelector("textarea"), nm = f.querySelector("#" + id + "n"),
      ct = f.querySelector("#" + id + "c"), hp = f.querySelector('[name="website"]'), msg = f.querySelector(".nxs-msg"), b = f.querySelector("button");

    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var text = t.value.trim();
      msg.textContent = "";
      if (text.length < 5) { msg.textContent = "దయచేసి మీ సజెషన్ కొంచెం రాయండి (కనీసం 5 అక్షరాలు)."; t.focus(); return; }
      if (hp.value) { done(el, compact); return; } // spam bot: pretend it worked
      var last = 0; try { last = +localStorage.getItem(WAIT_KEY) || 0; } catch (x) {}
      if (Date.now() - last < WAIT_MS) { msg.textContent = "ఇప్పుడే ఒకటి పంపారు. కొన్ని సెకన్లు ఆగి మళ్ళీ పంపండి."; return; }
      var body = new URLSearchParams();
      body.append(F.text, text + "\n\n(పేజీ: " + location.pathname + ")");
      if (nm.value.trim()) body.append(F.name, nm.value.trim());
      if (ct.value.trim()) body.append(F.contact, ct.value.trim());
      b.disabled = true; b.textContent = "పంపుతున్నా...";
      fetch(URL, { method: "POST", mode: "no-cors", body: body }).then(function () {
        try { localStorage.setItem(WAIT_KEY, String(Date.now())); } catch (x) {}
        done(el, compact);
      }).catch(function () {
        b.disabled = false; b.textContent = "పంపండి";
        msg.innerHTML = 'పంపలేకపోయాం. ఇంటర్నెట్ చెక్ చేసి మళ్ళీ ప్రయత్నించండి, లేదా <a href="https://www.instagram.com/navenxaofficial/" target="_blank" rel="noopener" style="color:#FF8C00">Instagram లో DM చేయండి</a>.';
      });
    });
  }
  function done(el, compact) {
    el.innerHTML = '<div class="nxs-done" role="status"><b>థ్యాంక్స్! మీ సజెషన్ మాకు చేరింది.</b>ప్రతి సజెషన్ చదువుతాం. మీ టాపిక్ మీద వీడియో వస్తే YouTube లో చూస్తారు.<br><button type="button">ఇంకొకటి పంపండి</button></div>';
    el.querySelector("button").addEventListener("click", function () { mount(el, compact); });
  }

  window.NXSuggest = { mount: mount };
  function auto() { document.querySelectorAll("[data-nx-suggest]").forEach(function (el) { mount(el, el.hasAttribute("data-compact")); }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", auto); else auto();
})();
