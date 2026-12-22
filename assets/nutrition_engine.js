/* NAVENXA Centralized Nutrition State & Ingredient-Level Calculation Engine
   References: IFCT 2017 (ICMR-NIN Hyderabad) & USDA FoodData Central.
   All 23 nutrients are per 100 g (or 100 ml) of raw/base ingredient. */
(function (root) {
  "use strict";

  var STORE_KEY = "nx-nutrition-state-v1";
  var WEEK_KEY = "nx-weekly-plan-v2";

  // 23-nutrient profile per 100g: kcal, p, c, f, sf, uf, fib, sug, asug, na, ca, fe, k, mg, zn, va, b1, b2, b6, b12, vc, vd, fol
  var ING = {
    moong_whole:  { name:"Whole green moong dal", cat:"Dal & Pulses", u:"g", kcal:347, p:23.86, c:62.62, f:1.15, sf:0.35, uf:0.55, fib:16.3, sug:6.6, asug:0, na:15, ca:132, fe:6.74, k:1246, mg:189, zn:2.68, va:6, b1:0.62, b2:0.23, b6:0.38, b12:0, vc:4.8, vd:0, fol:625 },
    moong_split:  { name:"Yellow moong dal", cat:"Dal & Pulses", u:"g", kcal:348, p:24.5, c:59.9, f:1.2, sf:0.3, uf:0.6, fib:8.2, sug:2.0, asug:0, na:16, ca:75, fe:3.9, k:1150, mg:155, zn:2.4, va:4, b1:0.48, b2:0.21, b6:0.32, b12:0, vc:0, vd:0, fol:460 },
    toor_dal:     { name:"Toor dal (red gram)", cat:"Dal & Pulses", u:"g", kcal:343, p:22.3, c:62.8, f:1.5, sf:0.3, uf:0.8, fib:15.0, sug:2.8, asug:0, na:17, ca:73, fe:2.7, k:1392, mg:183, zn:2.8, va:3, b1:0.64, b2:0.19, b6:0.28, b12:0, vc:0, vd:0, fol:456 },
    rajma:        { name:"Rajma (kidney beans)", cat:"Dal & Pulses", u:"g", kcal:333, p:23.6, c:60.0, f:0.8, sf:0.12, uf:0.5, fib:24.9, sug:2.2, asug:0, na:24, ca:143, fe:8.2, k:1406, mg:140, zn:2.8, va:0, b1:0.53, b2:0.22, b6:0.4, b12:0, vc:4.5, vd:0, fol:394 },
    chana_kabuli: { name:"Kabuli chana (chickpeas)", cat:"Dal & Pulses", u:"g", kcal:364, p:19.3, c:60.6, f:6.0, sf:0.6, uf:4.1, fib:17.4, sug:10.7, asug:0, na:24, ca:105, fe:6.2, k:875, mg:115, zn:3.4, va:3, b1:0.48, b2:0.21, b6:0.54, b12:0, vc:4.0, vd:0, fol:557 },
    chana_roasted:{ name:"Roasted Bengal gram (chana)", cat:"Dal & Pulses", u:"g", kcal:369, p:22.5, c:58.1, f:5.2, sf:0.5, uf:3.6, fib:16.8, sug:4.0, asug:0, na:35, ca:58, fe:9.5, k:840, mg:130, zn:2.9, va:12, b1:0.35, b2:0.18, b6:0.45, b12:0, vc:0, vd:0, fol:180 },
    besan:        { name:"Besan (chickpea flour)", cat:"Dal & Pulses", u:"g", kcal:387, p:22.4, c:57.8, f:6.7, sf:0.7, uf:4.5, fib:10.8, sug:10.8, asug:0, na:64, ca:45, fe:4.9, k:846, mg:166, zn:2.8, va:2, b1:0.49, b2:0.11, b6:0.49, b12:0, vc:0, vd:0, fol:437 },
    moong_sprouts:{ name:"Moong sprouts (raw/steamed)", cat:"Dal & Pulses", u:"g", kcal:30, p:3.04, c:5.94, f:0.18, sf:0.05, uf:0.08, fib:1.8, sug:4.1, asug:0, na:6, ca:13, fe:0.91, k:149, mg:21, zn:0.41, va:1, b1:0.08, b2:0.12, b6:0.09, b12:0, vc:13.2, vd:0, fol:61 },
    rice_white:   { name:"Raw white rice", cat:"Grains & Millets", u:"g", kcal:365, p:7.1, c:80.0, f:0.66, sf:0.18, uf:0.38, fib:1.3, sug:0.12, asug:0, na:5, ca:28, fe:0.8, k:115, mg:25, zn:1.09, va:0, b1:0.07, b2:0.05, b6:0.16, b12:0, vc:0, vd:0, fol:8 },
    rice_brown:   { name:"Raw brown rice", cat:"Grains & Millets", u:"g", kcal:362, p:7.5, c:76.2, f:2.68, sf:0.54, uf:1.9, fib:3.4, sug:0.66, asug:0, na:4, ca:33, fe:1.8, k:268, mg:143, zn:2.02, va:0, b1:0.41, b2:0.04, b6:0.51, b12:0, vc:0, vd:0, fol:20 },
    wheat_atta:   { name:"Whole wheat flour (atta)", cat:"Grains & Millets", u:"g", kcal:340, p:13.2, c:72.0, f:2.5, sf:0.43, uf:1.5, fib:10.7, sug:0.41, asug:0, na:2, ca:34, fe:3.6, k:363, mg:137, zn:2.6, va:0, b1:0.5, b2:0.17, b6:0.41, b12:0, vc:0, vd:0, fol:44 },
    ragi_flour:   { name:"Ragi (finger millet) flour", cat:"Grains & Millets", u:"g", kcal:320, p:7.16, c:66.82, f:1.92, sf:0.4, uf:1.2, fib:11.18, sug:0.6, asug:0, na:4.8, ca:364, fe:4.62, k:443, mg:146, zn:2.53, va:1, b1:0.37, b2:0.17, b6:0.05, b12:0, vc:0, vd:0, fol:34.7 },
    jowar_flour:  { name:"Jowar (sorghum) flour", cat:"Grains & Millets", u:"g", kcal:329, p:10.6, c:72.1, f:3.46, sf:0.61, uf:2.4, fib:6.7, sug:2.5, asug:0, na:2, ca:13, fe:3.36, k:363, mg:165, zn:1.67, va:0, b1:0.33, b2:0.1, b6:0.44, b12:0, vc:0, vd:0, fol:20 },
    foxtail_millet:{ name:"Foxtail millet (korralu)", cat:"Grains & Millets", u:"g", kcal:331, p:12.3, c:60.9, f:4.3, sf:0.7, uf:2.8, fib:8.0, sug:0.5, asug:0, na:4.6, ca:31, fe:2.8, k:250, mg:81, zn:2.4, va:0, b1:0.59, b2:0.11, b6:0.32, b12:0, vc:0, vd:0, fol:15 },
    oats:         { name:"Rolled oats", cat:"Grains & Millets", u:"g", kcal:379, p:13.2, c:67.7, f:6.52, sf:1.11, uf:4.7, fib:10.1, sug:0.99, asug:0, na:6, ca:52, fe:4.25, k:362, mg:138, zn:3.64, va:0, b1:0.46, b2:0.15, b6:0.1, b12:0, vc:0, vd:0, fol:32 },
    poha:         { name:"Thick poha (flattened rice)", cat:"Grains & Millets", u:"g", kcal:346, p:6.6, c:77.3, f:1.2, sf:0.3, uf:0.7, fib:1.5, sug:0.2, asug:0, na:10, ca:20, fe:2.0, k:130, mg:35, zn:1.1, va:0, b1:0.21, b2:0.05, b6:0.18, b12:0, vc:0, vd:0, fol:10 },
    idli_batter:  { name:"Fermented idli/dosa batter", cat:"Grains & Millets", u:"g", kcal:155, p:4.8, c:31.5, f:0.7, sf:0.15, uf:0.4, fib:1.6, sug:0.5, asug:0, na:180, ca:18, fe:0.8, k:95, mg:22, zn:0.5, va:0, b1:0.12, b2:0.08, b6:0.09, b12:0, vc:0, vd:0, fol:28 },
    paneer:       { name:"Paneer (cottage cheese)", cat:"Dairy & Proteins", u:"g", kcal:265, p:18.3, c:1.2, f:20.8, sf:13.0, uf:6.2, fib:0, sug:1.2, asug:0, na:18, ca:208, fe:0.1, k:100, mg:24, zn:2.1, va:180, b1:0.04, b2:0.22, b6:0.06, b12:0.4, vc:0, vd:0.3, fol:12 },
    curd:         { name:"Curd / plain yogurt", cat:"Dairy & Proteins", u:"g", kcal:61, p:3.47, c:4.66, f:3.25, sf:2.1, uf:1.0, fib:0, sug:4.66, asug:0, na:46, ca:121, fe:0.05, k:155, mg:12, zn:0.59, va:27, b1:0.03, b2:0.14, b6:0.03, b12:0.37, vc:0.5, vd:0.1, fol:7 },
    buttermilk:   { name:"Spiced buttermilk (chaas)", cat:"Dairy & Proteins", u:"ml", kcal:22, p:1.3, c:1.8, f:1.0, sf:0.65, uf:0.3, fib:0, sug:1.8, asug:0, na:65, ca:45, fe:0.05, k:65, mg:5, zn:0.2, va:10, b1:0.01, b2:0.05, b6:0.01, b12:0.15, vc:0.5, vd:0, fol:3 },
    egg_whole:    { name:"Whole egg (poultry)", cat:"Dairy & Proteins", u:"g", kcal:173, p:13.3, c:0.7, f:13.3, sf:3.6, uf:7.2, fib:0, sug:0.4, asug:0, na:124, ca:60, fe:2.1, k:126, mg:12, zn:1.29, va:160, b1:0.04, b2:0.46, b6:0.17, b12:1.1, vc:0, vd:2.0, fol:47 },
    chicken:      { name:"Skinless chicken", cat:"Dairy & Proteins", u:"g", kcal:120, p:22.5, c:0, f:2.62, sf:0.7, uf:1.5, fib:0, sug:0, asug:0, na:65, ca:11, fe:0.7, k:256, mg:27, zn:1.0, va:12, b1:0.07, b2:0.12, b6:0.55, b12:0.34, vc:0, vd:0.1, fol:4 },
    fish_rohu:    { name:"Freshwater fish (rohu/katla)", cat:"Dairy & Proteins", u:"g", kcal:97, p:16.6, c:0, f:1.4, sf:0.4, uf:0.8, fib:0, sug:0, asug:0, na:55, ca:65, fe:1.0, k:288, mg:32, zn:0.8, va:22, b1:0.05, b2:0.11, b6:0.25, b12:2.1, vc:0, vd:3.5, fol:14 },
    onion:        { name:"Onion", cat:"Vegetables & Greens", u:"g", kcal:40, p:1.1, c:9.34, f:0.1, sf:0.04, uf:0.03, fib:1.7, sug:4.24, asug:0, na:4, ca:23, fe:0.21, k:146, mg:10, zn:0.17, va:0, b1:0.05, b2:0.03, b6:0.12, b12:0, vc:7.4, vd:0, fol:19 },
    tomato:       { name:"Tomato", cat:"Vegetables & Greens", u:"g", kcal:18, p:0.88, c:3.89, f:0.2, sf:0.03, uf:0.11, fib:1.2, sug:2.63, asug:0, na:5, ca:10, fe:0.27, k:237, mg:11, zn:0.17, va:42, b1:0.04, b2:0.02, b6:0.08, b12:0, vc:13.7, vd:0, fol:15 },
    spinach:      { name:"Spinach / palak", cat:"Vegetables & Greens", u:"g", kcal:23, p:2.86, c:3.63, f:0.39, sf:0.06, uf:0.18, fib:2.2, sug:0.42, asug:0, na:79, ca:99, fe:2.71, k:558, mg:79, zn:0.53, va:469, b1:0.08, b2:0.19, b6:0.2, b12:0, vc:28.1, vd:0, fol:194 },
    gongura:      { name:"Gongura (sorrel leaves)", cat:"Vegetables & Greens", u:"g", kcal:26, p:2.0, c:4.2, f:0.4, sf:0.06, uf:0.2, fib:2.8, sug:0.5, asug:0, na:12, ca:172, fe:2.4, k:390, mg:103, zn:0.4, va:290, b1:0.04, b2:0.12, b6:0.15, b12:0, vc:42, vd:0, fol:95 },
    okra:         { name:"Bendakaya (okra / bhindi)", cat:"Vegetables & Greens", u:"g", kcal:33, p:1.93, c:7.45, f:0.19, sf:0.05, uf:0.08, fib:3.2, sug:1.48, asug:0, na:7, ca:82, fe:0.62, k:299, mg:57, zn:0.58, va:36, b1:0.2, b2:0.06, b6:0.22, b12:0, vc:23, vd:0, fol:60 },
    brinjal:      { name:"Vankaya (brinjal / eggplant)", cat:"Vegetables & Greens", u:"g", kcal:25, p:0.98, c:5.88, f:0.18, sf:0.03, uf:0.09, fib:3.0, sug:3.53, asug:0, na:2, ca:9, fe:0.23, k:229, mg:14, zn:0.16, va:1, b1:0.04, b2:0.04, b6:0.08, b12:0, vc:2.2, vd:0, fol:22 },
    beans:        { name:"French beans / green beans", cat:"Vegetables & Greens", u:"g", kcal:31, p:1.83, c:6.97, f:0.22, sf:0.05, uf:0.12, fib:2.7, sug:3.26, asug:0, na:6, ca:37, fe:1.03, k:211, mg:25, zn:0.24, va:35, b1:0.08, b2:0.1, b6:0.14, b12:0, vc:12.2, vd:0, fol:33 },
    carrot:       { name:"Carrot", cat:"Vegetables & Greens", u:"g", kcal:41, p:0.93, c:9.58, f:0.24, sf:0.04, uf:0.13, fib:2.8, sug:4.74, asug:0, na:69, ca:33, fe:0.3, k:320, mg:12, zn:0.24, va:835, b1:0.07, b2:0.06, b6:0.14, b12:0, vc:5.9, vd:0, fol:19 },
    cabbage:      { name:"Cabbage", cat:"Vegetables & Greens", u:"g", kcal:25, p:1.28, c:5.8, f:0.1, sf:0.03, uf:0.04, fib:2.5, sug:3.2, asug:0, na:18, ca:40, fe:0.47, k:170, mg:12, zn:0.18, va:5, b1:0.06, b2:0.04, b6:0.12, b12:0, vc:36.6, vd:0, fol:43 },
    cucumber:     { name:"Cucumber", cat:"Vegetables & Greens", u:"g", kcal:15, p:0.65, c:3.63, f:0.11, sf:0.04, uf:0.04, fib:0.5, sug:1.67, asug:0, na:2, ca:16, fe:0.28, k:147, mg:13, zn:0.2, va:5, b1:0.03, b2:0.03, b6:0.04, b12:0, vc:2.8, vd:0, fol:7 },
    drumstick:    { name:"Drumstick / ridge gourd mix", cat:"Vegetables & Greens", u:"g", kcal:26, p:1.8, c:5.1, f:0.2, sf:0.04, uf:0.1, fib:2.8, sug:1.2, asug:0, na:20, ca:30, fe:0.4, k:220, mg:24, zn:0.3, va:45, b1:0.05, b2:0.06, b6:0.12, b12:0, vc:80, vd:0, fol:40 },
    banana:       { name:"Banana", cat:"Fruits & Nuts", u:"g", kcal:89, p:1.09, c:22.84, f:0.33, sf:0.11, uf:0.1, fib:2.6, sug:12.23, asug:0, na:1, ca:5, fe:0.26, k:358, mg:27, zn:0.15, va:3, b1:0.03, b2:0.07, b6:0.37, b12:0, vc:8.7, vd:0, fol:20 },
    papaya:       { name:"Papaya", cat:"Fruits & Nuts", u:"g", kcal:43, p:0.47, c:10.82, f:0.26, sf:0.08, uf:0.1, fib:1.7, sug:7.82, asug:0, na:8, ca:20, fe:0.25, k:182, mg:21, zn:0.08, va:47, b1:0.02, b2:0.03, b6:0.04, b12:0, vc:60.9, vd:0, fol:37 },
    apple:        { name:"Apple", cat:"Fruits & Nuts", u:"g", kcal:52, p:0.26, c:13.81, f:0.17, sf:0.03, uf:0.06, fib:2.4, sug:10.39, asug:0, na:1, ca:6, fe:0.12, k:107, mg:5, zn:0.04, va:3, b1:0.02, b2:0.03, b6:0.04, b12:0, vc:4.6, vd:0, fol:3 },
    guava:        { name:"Guava", cat:"Fruits & Nuts", u:"g", kcal:68, p:2.55, c:14.32, f:0.95, sf:0.27, uf:0.49, fib:5.4, sug:8.92, asug:0, na:2, ca:18, fe:0.26, k:417, mg:22, zn:0.23, va:31, b1:0.07, b2:0.04, b6:0.11, b12:0, vc:228.3, vd:0, fol:49 },
    pomegranate:  { name:"Pomegranate", cat:"Fruits & Nuts", u:"g", kcal:83, p:1.67, c:18.7, f:1.17, sf:0.12, uf:0.7, fib:4.0, sug:13.67, asug:0, na:3, ca:10, fe:0.3, k:236, mg:12, zn:0.35, va:0, b1:0.07, b2:0.05, b6:0.08, b12:0, vc:10.2, vd:0, fol:38 },
    almonds:      { name:"Almonds", cat:"Fruits & Nuts", u:"g", kcal:579, p:21.15, c:21.55, f:49.93, sf:3.8, uf:43.8, fib:12.5, sug:4.35, asug:0, na:1, ca:269, fe:3.71, k:733, mg:270, zn:3.12, va:0, b1:0.21, b2:1.14, b6:0.14, b12:0, vc:0, vd:0, fol:44 },
    walnuts:      { name:"Walnuts", cat:"Fruits & Nuts", u:"g", kcal:654, p:15.23, c:13.71, f:65.21, sf:6.13, uf:56.1, fib:6.7, sug:2.61, asug:0, na:2, ca:98, fe:2.91, k:441, mg:158, zn:3.09, va:1, b1:0.34, b2:0.15, b6:0.54, b12:0, vc:1.3, vd:0, fol:98 },
    peanuts:      { name:"Peanuts", cat:"Fruits & Nuts", u:"g", kcal:567, p:25.8, c:16.13, f:49.24, sf:6.28, uf:40.0, fib:8.5, sug:4.72, asug:0, na:18, ca:92, fe:4.58, k:705, mg:168, zn:3.27, va:0, b1:0.64, b2:0.14, b6:0.35, b12:0, vc:0, vd:0, fol:240 },
    coconut:      { name:"Fresh coconut", cat:"Fruits & Nuts", u:"g", kcal:354, p:3.33, c:15.23, f:33.49, sf:29.7, uf:1.8, fib:9.0, sug:6.23, asug:0, na:20, ca:14, fe:2.43, k:356, mg:32, zn:1.1, va:0, b1:0.07, b2:0.02, b6:0.05, b12:0, vc:3.3, vd:0, fol:26 },
    oil:          { name:"Cooking oil (vegetable)", cat:"Oils, Spices & Condiments", u:"ml", kcal:884, p:0, c:0, f:100, sf:14.0, uf:82.0, fib:0, sug:0, asug:0, na:0, ca:0, fe:0, k:0, mg:0, zn:0, va:0, b1:0, b2:0, b6:0, b12:0, vc:0, vd:0, fol:0 },
    ghee:         { name:"Desi ghee", cat:"Oils, Spices & Condiments", u:"ml", kcal:900, p:0, c:0, f:100, sf:62.0, uf:33.0, fib:0, sug:0, asug:0, na:0, ca:0, fe:0, k:0, mg:0, zn:0, va:840, b1:0, b2:0, b6:0, b12:0, vc:0, vd:1.5, fol:0 },
    salt_spices:  { name:"Salt, ginger, chilli & spices", cat:"Oils, Spices & Condiments", u:"g", kcal:40, p:1.2, c:7.5, f:0.5, sf:0.1, uf:0.3, fib:2.0, sug:0.5, asug:0, na:8000, ca:45, fe:1.8, k:180, mg:20, zn:0.3, va:15, b1:0.02, b2:0.03, b6:0.08, b12:0, vc:8, vd:0, fol:8 }
  };

  var NUT_KEYS = ["kcal","p","c","f","sf","uf","fib","sug","asug","na","ca","fe","k","mg","zn","va","b1","b2","b6","b12","vc","vd","fol"];

  function defaultState() {
    return {
      dailyCalorieTarget: 2000,
      macros: { proteinPercentage: 25, carbsPercentage: 45, fatPercentage: 30 },
      mealDistribution: { breakfast: 25, mid_morning: 10, lunch: 30, evening: 10, dinner: 25 }
    };
  }

  function validateState(s) {
    var errs = [];
    var cal = Number(s.dailyCalorieTarget);
    if (!isFinite(cal) || cal < 800 || cal > 6000) errs.push("Daily calorie target must be between 800 and 6,000 kcal.");
    var mp = Number(s.macros.proteinPercentage), mc = Number(s.macros.carbsPercentage), mf = Number(s.macros.fatPercentage);
    if (!isFinite(mp) || !isFinite(mc) || !isFinite(mf) || mp < 5 || mc < 5 || mf < 5) errs.push("Each macro percentage must be at least 5%.");
    if (Math.round((mp + mc + mf) * 10) / 10 !== 100) errs.push("Macro percentages (Protein + Carbs + Fat) must total exactly 100% (currently " + (mp + mc + mf) + "%).");
    var md = s.mealDistribution;
    var mSum = Number(md.breakfast) + Number(md.mid_morning) + Number(md.lunch) + Number(md.evening) + Number(md.dinner);
    if (Math.round(mSum * 10) / 10 !== 100) errs.push("Meal distribution percentages must total exactly 100% (currently " + mSum + "%).");
    return errs;
  }

  function loadState() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (raw && !validateState(raw).length) return raw;
    } catch (e) {}
    return defaultState();
  }

  function saveState(s) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) {}
  }

  function macroTargets(s) {
    var cal = Number(s.dailyCalorieTarget);
    return {
      proteinG: (cal * Number(s.macros.proteinPercentage) / 100) / 4,
      carbsG: (cal * Number(s.macros.carbsPercentage) / 100) / 4,
      fatG: (cal * Number(s.macros.fatPercentage) / 100) / 9
    };
  }

  function mealAllocations(s) {
    var cal = Number(s.dailyCalorieTarget), md = s.mealDistribution;
    return {
      breakfast: cal * Number(md.breakfast) / 100,
      mid_morning: cal * Number(md.mid_morning) / 100,
      lunch: cal * Number(md.lunch) / 100,
      evening: cal * Number(md.evening) / 100,
      dinner: cal * Number(md.dinner) / 100
    };
  }

  function calcIngredients(ingList) {
    var tot = {};
    NUT_KEYS.forEach(function (k) { tot[k] = 0; });
    var rawG = 0;
    (ingList || []).forEach(function (item) {
      var ref = ING[item.id];
      if (!ref) return;
      var g = Math.max(0, Number(item.g) || 0);
      rawG += g;
      NUT_KEYS.forEach(function (k) { tot[k] += (ref[k] || 0) * (g / 100); });
    });
    tot.rawG = rawG;
    return tot;
  }

  // Scale only staple & protein ingredients within realistic culinary caps; keep veg, fat & spice authentic
  var MAX_CAP = { chicken:240, fish_rohu:240, paneer:160, curd:250, buttermilk:250, idli_batter:280, apple:240, papaya:250, banana:200, egg_whole:150 };
  function scaleIngredientsForTarget(ingList, targetSlotKcal) {
    var base = calcIngredients(ingList);
    if (!base.kcal || targetSlotKcal <= 0) return ingList.map(function (x) { return { id: x.id, g: x.g, role: x.role }; });
    var fixedKcal = 0, flexKcal = 0;
    ingList.forEach(function (item) {
      var ref = ING[item.id]; if (!ref) return;
      var k = (ref.kcal || 0) * (item.g / 100);
      if (item.role === "fat" || item.role === "spice" || item.role === "veg") fixedKcal += k; else flexKcal += k;
    });
    var factor = flexKcal > 0 ? Math.max(0.65, Math.min(1.75, (targetSlotKcal - fixedKcal) / flexKcal)) : 1;
    var scaledList = ingList.map(function (item) {
      if (item.role === "fat" || item.role === "spice" || item.role === "veg") return { id: item.id, g: item.g, role: item.role };
      var rawScaled = Math.max(5, Math.round((item.g * factor) / 5) * 5);
      var cap = MAX_CAP[item.id] || 300;
      return { id: item.id, g: Math.min(cap, rawScaled), role: item.role };
    });
    // If high calorie target still has >90 kcal gap after realistic caps, add a healthy nut/ghee boost
    var after = calcIngredients(scaledList);
    var gap = targetSlotKcal - after.kcal;
    if (gap > 90) {
      var nutOrFat = scaledList.find(function (x) { return x.id === "almonds" || x.id === "walnuts" || x.id === "peanuts" || x.id === "ghee" || x.id === "oil"; });
      if (nutOrFat) {
        var refNF = ING[nutOrFat.id];
        var addG = Math.min(nutOrFat.role === "fat" ? 10 : 25, Math.round((gap / (refNF.kcal / 100)) / 5) * 5);
        if (addG > 0) nutOrFat.g += addG;
      }
    }
    return scaledList;
  }

  root.NX_NUTRITION = {
    ING: ING,
    NUT_KEYS: NUT_KEYS,
    STORE_KEY: STORE_KEY,
    WEEK_KEY: WEEK_KEY,
    defaultState: defaultState,
    validateState: validateState,
    loadState: loadState,
    saveState: saveState,
    macroTargets: macroTargets,
    mealAllocations: mealAllocations,
    calcIngredients: calcIngredients,
    scaleIngredientsForTarget: scaleIngredientsForTarget
  };
})(window);
