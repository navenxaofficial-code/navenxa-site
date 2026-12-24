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
      cls: b < 18.5 ? "Underweight" : b < 23 ? "Normal" : b < 25 ? "Overweight (India limit)" : "Obese (India limit)" };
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
    o.range.textContent = Math.round(lo) + " to " + Math.round(hi) + " kg";
    o.tip.textContent = kg > hi ? "You are about " + Math.round(kg - hi) + " kg above the healthy range. Losing ~2 kg per month is a safe pace." :
      kg < lo ? "You are about " + Math.round(lo - kg) + " kg below the healthy range. Increase protein-rich foods." :
      "Your weight is right in the healthy range for your height. Keep it up!";
  }

  function cal(f, o, sec) {
    var on = sec.querySelector('[data-sex][aria-pressed="true"]'), sex = on ? on.getAttribute("data-sex") : "m";
    var kg = num(f, "kg"), r = calOf(sex, num(f, "age"), kg, num(f, "cm"), parseFloat(f.elements.act.value));
    var bmr = r.bmr, tdee = r.tdee, floor = r.floor;
    function low(v) { return v < floor ? r10(floor) + " kcal (minimum safe floor)" : r10(v) + " kcal"; }
    o.keep.textContent = r10(tdee) + " kcal";
    o.lose1.textContent = low(tdee - 250);
    o.lose2.textContent = low(tdee - 500);
    o.gain1.textContent = r10(tdee + 250) + " kcal";
    o.gain2.textContent = r10(tdee + 500) + " kcal";
    o.prot.textContent = Math.round(r.protLo) + " to " + Math.round(r.protHi) + " g";
    o.tip.textContent = "Your body burns about " + r10(bmr) + " kcal/day at rest (BMR). For weight loss, combine modest calorie reduction with daily walking. Never drop below " + floor + " kcal/day without medical advice.";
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
