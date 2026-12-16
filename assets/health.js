/* NAVENXA BMI and daily-calorie calculators. One copy of the maths, used by
   /calculators/ (#bmi, #cal) and /food/. A section with data-hc="bmi" or data-hc="cal"
   is wired up automatically; outputs are elements with data-o="...". */
(function () {
  function num(f, n) { var v = parseFloat(f.elements[n].value); return isFinite(v) && v >= 0 ? v : 0; }
  function r10(v) { return Math.round(v / 10) * 10; }

  // Pure maths, shared with the help chat (nx-bot.js)
  function bmiOf(kg, cm) {
    var m = cm / 100, b = m > 0 ? kg / (m * m) : 0;
    // India / WHO Asia-Pacific cut-offs: 23 overweight, 25 obese
    return { bmi: b, lo: 18.5 * m * m, hi: 22.9 * m * m,
      cls: b < 18.5 ? "తక్కువ బరువు" : b < 23 ? "నార్మల్" : b < 25 ? "అధిక బరువు (ఇండియా లిమిట్)" : "ఊబకాయం (ఇండియా లిమిట్)" };
  }
  function calOf(sex, age, kg, cm, act) {
    // Mifflin-St Jeor BMR x activity factor; floors 1500 (men) / 1200 (women)
    var bmr = 10 * kg + 6.25 * cm - 5 * age + (sex === "f" ? -161 : 5), tdee = bmr * act;
    // ICMR-NIN 2020: 0.83 g/kg; 1 g/kg for cereal-based diets
    return { bmr: bmr, tdee: tdee, floor: sex === "f" ? 1200 : 1500, protLo: kg * 0.83, protHi: kg };
  }

  function bmi(f, o) {
    var kg = num(f, "kg"), r = bmiOf(kg, num(f, "cm")), b = r.bmi, c = r.cls, lo = r.lo, hi = r.hi;
    o.bmi.textContent = b.toFixed(1);
    o.cls.textContent = c;
    o.range.textContent = Math.round(lo) + " నుంచి " + Math.round(hi) + " కిలోలు";
    o.tip.textContent = kg > hi ? "నార్మల్ రేంజ్‌కి దాదాపు " + Math.round(kg - hi) + " కిలోలు తగ్గాలి. నెలకి 2 కిలోలు తగ్గడం సేఫ్ వేగం." :
      kg < lo ? "నార్మల్ రేంజ్‌కి దాదాపు " + Math.round(lo - kg) + " కిలోలు పెరగాలి. ప్రోటీన్ ఉన్న ఆహారం పెంచండి." :
      "మీ బరువు మీ ఎత్తుకి సరిగ్గా ఉంది. ఇలాగే కొనసాగించండి.";
  }

  function cal(f, o, sec) {
    var on = sec.querySelector('[data-sex][aria-pressed="true"]'), sex = on ? on.getAttribute("data-sex") : "m";
    var kg = num(f, "kg"), r = calOf(sex, num(f, "age"), kg, num(f, "cm"), parseFloat(f.elements.act.value));
    var bmr = r.bmr, tdee = r.tdee, floor = r.floor;
    function low(v) { return v < floor ? r10(floor) + " (ఇంతకంటే తగ్గించకండి)" : r10(v) + " కేలరీలు"; }
    o.keep.textContent = r10(tdee) + " కేలరీలు";
    o.lose1.textContent = low(tdee - 250);
    o.lose2.textContent = low(tdee - 500);
    o.gain1.textContent = r10(tdee + 250) + " కేలరీలు";
    o.gain2.textContent = r10(tdee + 500) + " కేలరీలు";
    o.prot.textContent = Math.round(r.protLo) + " నుంచి " + Math.round(r.protHi) + " గ్రాములు";
    o.tip.textContent = "మీ శరీరం విశ్రాంతిలోనే రోజుకు దాదాపు " + r10(bmr) + " కేలరీలు వాడుతుంది (BMR). బరువు తగ్గాలంటే తినడం తగ్గించడంతో పాటు నడక పెంచడం మేలు. రోజుకు " + floor + " కేలరీల కంటే తక్కువ తినడం డాక్టర్ సలహా లేకుండా చేయకండి.";
  }

  function bind(sec, kind) {
    var f = sec.querySelector("form"), o = {};
    sec.querySelectorAll("[data-o]").forEach(function (el) { o[el.getAttribute("data-o")] = el; });
    function run() { if (kind === "bmi") bmi(f, o); else cal(f, o, sec); }
    f.addEventListener("input", run); f.addEventListener("change", run);
    f.addEventListener("submit", function (e) { e.preventDefault(); });
    sec.querySelectorAll("[data-sex]").forEach(function (b) {
      b.addEventListener("click", function () {
        sec.querySelectorAll("[data-sex]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        run();
      });
    });
    run();
  }

  window.NXHealth = { bmi: bmi, cal: cal, bind: bind, bmiOf: bmiOf, calOf: calOf };
  function auto() { document.querySelectorAll("[data-hc]").forEach(function (s) { bind(s, s.getAttribute("data-hc")); }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", auto); else auto();
})();
