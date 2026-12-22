/* Structured Indian Dish Library with Ingredient-Level Recipes.
   All nutritional values are computed dynamically by NX_NUTRITION.calcIngredients(ing). */
window.NX_DISHES = [
  {
    id:"pesarattu", name:"Pesarattu with Ginger Chutney", te:"పెసరట్టు + అల్లం పచ్చడి",
    cuisine:"Andhra Pradesh", slot:["breakfast"], cat:"veg",
    tags:["high_protein","weight_loss","diabetes","gluten_free","low_oil"],
    prep:"20 min", diff:"Easy", servingLabel:"2 crepes", cookedFactor:1.15,
    pic:"🥞", bg:"rgba(47,191,113,.16)",
    ing:[{id:"moong_whole",g:70,role:"protein"},{id:"rice_white",g:15,role:"staple"},{id:"onion",g:30,role:"veg"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:5,role:"spice"}],
    steps:["Soak whole green moong and rice 4h, grind with ginger and chilli.","Spread thin on hot tawa with 1 tsp oil until crisp; serve with ginger chutney."],
    allergens:["None"], alt:["moong_chilla","ragi_dosa"], storage:"Batter keeps 2 days refrigerated.", src:"IFCT 2017 + USDA"
  },
  {
    id:"oats_upma", name:"Vegetable Oats Upma", te:"వెజిటబుల్ ఓట్స్ ఉప్మా",
    cuisine:"Healthy Indian", slot:["breakfast"], cat:"veg",
    tags:["weight_loss","diabetes","heart","low_oil"],
    prep:"15 min", diff:"Easy", servingLabel:"1 bowl", cookedFactor:2.0,
    pic:"🥣", bg:"rgba(255,210,63,.16)",
    ing:[{id:"oats",g:55,role:"staple"},{id:"carrot",g:40,role:"veg"},{id:"beans",g:40,role:"veg"},{id:"onion",g:30,role:"veg"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],
    steps:["Dry roast oats 3 min.","Temper mustard, curry leaves, onion & veggies; add water and simmer oats 3 min."],
    allergens:["Oats (trace gluten)"], alt:["millet_upma","poha"], storage:"Eat fresh within 4h.", src:"USDA + IFCT 2017"
  },
  {
    id:"idli_sambar", name:"Idli, Sambar & Coconut Chutney", te:"ఇడ్లీ, సాంబార్ & చట్నీ",
    cuisine:"Tamil Nadu", slot:["breakfast"], cat:"veg",
    tags:["weight_loss","heart","gluten_free","low_oil"],
    prep:"15 min", diff:"Easy", servingLabel:"3 idlis + sambar", cookedFactor:1.25,
    pic:"⚪", bg:"rgba(91,192,235,.15)",
    ing:[{id:"idli_batter",g:180,role:"staple"},{id:"toor_dal",g:30,role:"protein"},{id:"drumstick",g:45,role:"veg"},{id:"tomato",g:35,role:"veg"},{id:"coconut",g:15,role:"fat"},{id:"oil",g:3,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],
    steps:["Steam idlis 10 min.","Simmer cooked toor dal with sambar spices and veggies; serve with coconut chutney."],
    allergens:["None"], alt:["ragi_dosa","veg_uthappam"], storage:"Idlis 12h; sambar 2 days refrigerated.", src:"IFCT 2017"
  },
  {
    id:"ragi_dosa", name:"Crispy Ragi Dosa", te:"రాగి దోస",
    cuisine:"Karnataka", slot:["breakfast"], cat:"veg",
    tags:["diabetes","heart","gluten_free","low_oil"],
    prep:"15 min", diff:"Easy", servingLabel:"2 dosas", cookedFactor:1.2,
    pic:"🫓", bg:"rgba(255,140,0,.16)",
    ing:[{id:"ragi_flour",g:55,role:"staple"},{id:"rice_white",g:15,role:"staple"},{id:"curd",g:30,role:"protein"},{id:"onion",g:25,role:"veg"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],
    steps:["Whisk ragi flour, rice flour, curd, onion and water into thin batter.","Roast crisp on hot tawa with 1 tsp oil."],
    allergens:["Dairy"], alt:["pesarattu","ragi_malt"], storage:"Best eaten hot.", src:"IFCT 2017 (NIN)"
  },
  {
    id:"veg_uthappam", name:"Vegetable Uthappam", te:"వెజిటబుల్ ఊతప్పం",
    cuisine:"Tamil Nadu", slot:["breakfast"], cat:"veg",
    tags:["heart","gluten_free"],
    prep:"15 min", diff:"Easy", servingLabel:"2 uthappams", cookedFactor:1.05,
    pic:"🍕", bg:"rgba(255,140,0,.15)",
    ing:[{id:"idli_batter",g:160,role:"staple"},{id:"onion",g:35,role:"veg"},{id:"tomato",g:35,role:"veg"},{id:"carrot",g:25,role:"veg"},{id:"oil",g:7,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],
    steps:["Pour thick batter on tawa, top with chopped veggies, cover and cook 3 min per side."],
    allergens:["None"], alt:["idli_sambar","pesarattu"], storage:"Consume same day.", src:"IFCT 2017"
  },
  {
    id:"moong_chilla", name:"Paneer Stuffed Moong Dal Chilla", te:"పనీర్ స్టఫ్డ్ పెసర చిల్లా",
    cuisine:"North Indian", slot:["breakfast","dinner"], cat:"veg",
    tags:["high_protein","weight_loss","diabetes","gluten_free"],
    prep:"20 min", diff:"Easy", servingLabel:"2 chillas", cookedFactor:1.15,
    pic:"🌯", bg:"rgba(47,191,113,.16)",
    ing:[{id:"moong_split",g:60,role:"protein"},{id:"paneer",g:45,role:"protein"},{id:"onion",g:25,role:"veg"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],
    steps:["Soak yellow moong dal 2h, blend smooth.","Cook crepes on tawa, stuff with spiced grated paneer and fold."],
    allergens:["Dairy"], alt:["pesarattu","paneer_bhurji"], storage:"Best served warm.", src:"IFCT 2017"
  },
  {
    id:"poha", name:"Kanda Batata Poha with Peanuts", te:"కాందా పోహా (అటుకుల ఉప్మా)",
    cuisine:"Maharashtrian", slot:["breakfast","evening"], cat:"veg",
    tags:["heart","gluten_free","low_oil"],
    prep:"15 min", diff:"Easy", servingLabel:"1 plate", cookedFactor:1.6,
    pic:"🍚", bg:"rgba(255,210,63,.16)",
    ing:[{id:"poha",g:65,role:"staple"},{id:"peanuts",g:15,role:"protein"},{id:"onion",g:40,role:"veg"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],
    steps:["Rinse poha and drain.","Temper mustard, peanuts and onion; toss poha with turmeric and lemon."],
    allergens:["Peanuts"], alt:["oats_upma","millet_upma"], storage:"Best eaten fresh.", src:"IFCT 2017"
  },
  {
    id:"dhokla", name:"Steamed Khaman Dhokla", te:"ఖమన్ ధోక్లా",
    cuisine:"Gujarati", slot:["breakfast","evening"], cat:"veg",
    tags:["weight_loss","gluten_free","low_oil"],
    prep:"25 min", diff:"Medium", servingLabel:"4 pieces", cookedFactor:1.5,
    pic:"🟨", bg:"rgba(255,210,63,.18)",
    ing:[{id:"besan",g:60,role:"protein"},{id:"curd",g:35,role:"protein"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],
    steps:["Whisk besan, curd, ginger and steam 15 min.","Pour mustard-curry leaf tempering over cut squares."],
    allergens:["Dairy"], alt:["idli_sambar","moong_chilla"], storage:"Refrigerate up to 2 days.", src:"IFCT 2017"
  },
  {
    id:"millet_upma", name:"Foxtail Millet Vegetable Upma", te:"కొర్రల వెజిటబుల్ ఉప్మా",
    cuisine:"Telangana", slot:["breakfast"], cat:"veg",
    tags:["diabetes","weight_loss","heart","gluten_free","low_oil"],
    prep:"20 min", diff:"Easy", servingLabel:"1 bowl", cookedFactor:2.1,
    pic:"🌾", bg:"rgba(255,210,63,.16)",
    ing:[{id:"foxtail_millet",g:55,role:"staple"},{id:"carrot",g:35,role:"veg"},{id:"beans",g:35,role:"veg"},{id:"onion",g:25,role:"veg"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],
    steps:["Roast foxtail millet 2 min.","Temper spices, saute veggies, add 2.5x water and simmer covered 10 min."],
    allergens:["None"], alt:["oats_upma","ragi_dosa"], storage:"Keeps 24h refrigerated.", src:"IFCT 2017"
  },
  {
    id:"banana_almonds", name:"Banana & Soaked Almonds", te:"అరటిపండు + బాదం",
    cuisine:"Healthy Indian", slot:["mid_morning"], cat:"veg",
    tags:["weight_gain","heart","gluten_free","low_oil"],
    prep:"2 min", diff:"Easy", servingLabel:"1 banana + 10 almonds", cookedFactor:1.0,
    pic:"🍌", bg:"rgba(255,210,63,.18)",
    ing:[{id:"banana",g:120,role:"staple"},{id:"almonds",g:15,role:"protein"}],
    steps:["Soak almonds overnight, peel and pair with 1 ripe banana."],
    allergens:["Tree nuts (almonds)"], alt:["apple_walnuts","papaya_bowl"], storage:"Eat fresh.", src:"USDA FDC"
  },
  {
    id:"papaya_bowl", name:"Fresh Papaya Bowl", te:"బొప్పాయి ముక్కలు",
    cuisine:"Healthy Indian", slot:["mid_morning"], cat:"veg",
    tags:["weight_loss","diabetes","heart","gluten_free","low_oil"],
    prep:"3 min", diff:"Easy", servingLabel:"1 cup cubes", cookedFactor:1.0,
    pic:"🍈", bg:"rgba(255,140,0,.15)",
    ing:[{id:"papaya",g:165,role:"staple"},{id:"almonds",g:8,role:"protein"}],
    steps:["Cube fresh papaya and pair with a few almonds."],
    allergens:["Tree nuts"], alt:["guava_bowl","apple_walnuts"], storage:"Consume fresh.", src:"USDA FDC"
  },
  {
    id:"apple_walnuts", name:"Apple & Walnuts", te:"ఆపిల్ + వాల్‌నట్స్",
    cuisine:"Healthy Indian", slot:["mid_morning"], cat:"veg",
    tags:["heart","diabetes","weight_loss","gluten_free","low_oil"],
    prep:"2 min", diff:"Easy", servingLabel:"1 apple + 4 walnuts", cookedFactor:1.0,
    pic:"🍎", bg:"rgba(229,50,45,.14)",
    ing:[{id:"apple",g:180,role:"staple"},{id:"walnuts",g:15,role:"protein"}],
    steps:["Slice fresh apple and pair with walnut halves."],
    allergens:["Tree nuts (walnuts)"], alt:["banana_almonds","guava_bowl"], storage:"Eat fresh.", src:"USDA FDC"
  },
  {
    id:"guava_bowl", name:"Guava & Peanuts", te:"జామపండు + వేరుశనగ",
    cuisine:"Healthy Indian", slot:["mid_morning","evening"], cat:"veg",
    tags:["diabetes","weight_loss","heart","gluten_free","low_oil"],
    prep:"3 min", diff:"Easy", servingLabel:"2 guavas + 15g peanuts", cookedFactor:1.0,
    pic:"🍐", bg:"rgba(47,191,113,.15)",
    ing:[{id:"guava",g:120,role:"staple"},{id:"peanuts",g:15,role:"protein"}],
    steps:["Slice fresh guava and pair with roasted peanuts."],
    allergens:["Peanuts"], alt:["papaya_bowl","apple_walnuts"], storage:"Eat fresh.", src:"USDA FDC"
  },
  {
    id:"ragi_malt", name:"Buttermilk Ragi Malt (Ambali)", te:"రాగి జావ (మజ్జిగతో)",
    cuisine:"Andhra Pradesh", slot:["mid_morning"], cat:"veg",
    tags:["diabetes","heart","weight_loss","gluten_free","low_oil"],
    prep:"10 min", diff:"Easy", servingLabel:"1 tall glass", cookedFactor:2.2,
    pic:"🥛", bg:"rgba(91,192,235,.16)",
    ing:[{id:"ragi_flour",g:30,role:"staple"},{id:"curd",g:100,role:"protein"},{id:"onion",g:10,role:"veg"},{id:"salt_spices",g:2,role:"spice"}],
    steps:["Simmer ragi slurry in water 6 min, cool and whisk with curd, cumin and onion."],
    allergens:["Dairy"], alt:["papaya_bowl","roasted_chana"], storage:"Consume same day.", src:"IFCT 2017 (NIN)"
  },
  {
    id:"roasted_chana", name:"Roasted Chana & Spiced Buttermilk", te:"వేయించిన శనగలు + మజ్జిగ",
    cuisine:"North Indian", slot:["evening","mid_morning"], cat:"veg",
    tags:["high_protein","weight_loss","diabetes","heart","gluten_free","low_oil"],
    prep:"3 min", diff:"Easy", servingLabel:"40g chana + 200ml chaas", cookedFactor:1.0,
    pic:"🫘", bg:"rgba(255,140,0,.15)",
    ing:[{id:"chana_roasted",g:40,role:"protein"},{id:"buttermilk",g:200,role:"veg"},{id:"salt_spices",g:2,role:"spice"}],
    steps:["Season buttermilk with cumin and curry leaves; serve with crunchy roasted chana."],
    allergens:["Dairy"], alt:["sprouts_salad","boiled_eggs"], storage:"Chana keeps airtight for weeks.", src:"IFCT 2017"
  },
  {
    id:"boiled_eggs", name:"Boiled Eggs & Seasonal Fruit", te:"ఉడికించిన కోడిగుడ్లు + పండు",
    cuisine:"Healthy Indian", slot:["evening","mid_morning","breakfast"], cat:"nonveg",
    tags:["high_protein","weight_loss","diabetes","gluten_free","low_oil"],
    prep:"10 min", diff:"Easy", servingLabel:"2 boiled eggs + apple", cookedFactor:0.98,
    pic:"🥚", bg:"rgba(255,210,63,.18)",
    ing:[{id:"egg_whole",g:100,role:"protein"},{id:"apple",g:120,role:"staple"},{id:"salt_spices",g:1,role:"spice"}],
    steps:["Hard-boil eggs 9 min, peel, season with pepper; serve with sliced fruit."],
    allergens:["Egg"], alt:["sprouts_salad","tandoori_dinner"], storage:"Boiled eggs keep 2 days refrigerated.", src:"IFCT 2017 + USDA"
  },
  {
    id:"sprouts_salad", name:"Moong Sprouts Kachumber Salad", te:"మొలకెత్తిన పెసల సలాడ్",
    cuisine:"Healthy Indian", slot:["evening","mid_morning"], cat:"veg",
    tags:["high_protein","weight_loss","diabetes","heart","gluten_free","low_oil"],
    prep:"10 min", diff:"Easy", servingLabel:"1 bowl", cookedFactor:1.0,
    pic:"🥗", bg:"rgba(47,191,113,.18)",
    ing:[{id:"moong_sprouts",g:120,role:"protein"},{id:"cucumber",g:50,role:"veg"},{id:"tomato",g:40,role:"veg"},{id:"onion",g:25,role:"veg"},{id:"peanuts",g:10,role:"staple"},{id:"salt_spices",g:2,role:"spice"}],
    steps:["Lightly steam sprouts 4 min, toss with chopped veggies, peanuts and lemon."],
    allergens:["Peanuts"], alt:["roasted_chana","dhokla"], storage:"Consume same day.", src:"IFCT 2017 + USDA"
  },
  {
    id:"tomato_pappu_lunch", name:"Rice, Andhra Tomato Pappu, Beans Curry & Curd", te:"అన్నం, ఆంధ్రా టమాటా పప్పు, బీన్స్ కూర, పెరుగు",
    cuisine:"Andhra Pradesh", slot:["lunch"], cat:"veg",
    tags:["heart","gluten_free"],
    prep:"35 min", diff:"Easy", servingLabel:"1 full thali", cookedFactor:1.6,
    pic:"🍛", bg:"rgba(255,140,0,.16)",
    ing:[{id:"rice_white",g:70,role:"staple"},{id:"toor_dal",g:45,role:"protein"},{id:"tomato",g:80,role:"veg"},{id:"beans",g:85,role:"veg"},{id:"curd",g:100,role:"protein"},{id:"oil",g:5,role:"fat"},{id:"ghee",g:3,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],
    steps:["Pressure cook toor dal with tomato; temper with garlic & mustard.","Stir-fry French beans; serve with steamed rice, ghee and curd."],
    allergens:["Dairy"], alt:["gongura_pappu_lunch","sambar_lunch"], storage:"Refrigerate curries up to 24h.", src:"IFCT 2017 + USDA"
  },
  {
    id:"gongura_pappu_lunch", name:"Rice, Gongura Pappu, Bendakaya Curry & Curd", te:"అన్నం, గోంగూర పప్పు, బెండకాయ కూర, పెరుగు",
    cuisine:"Andhra Pradesh", slot:["lunch"], cat:"veg",
    tags:["heart","gluten_free"],
    prep:"35 min", diff:"Easy", servingLabel:"1 full thali", cookedFactor:1.6,
    pic:"🥬", bg:"rgba(47,191,113,.16)",
    ing:[{id:"rice_white",g:70,role:"staple"},{id:"toor_dal",g:45,role:"protein"},{id:"gongura",g:65,role:"veg"},{id:"okra",g:100,role:"veg"},{id:"curd",g:100,role:"protein"},{id:"oil",g:8,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],
    steps:["Cook toor dal with gongura leaves and mash; temper.","Stir-fry okra crisp; serve with rice and curd."],
    allergens:["Dairy"], alt:["tomato_pappu_lunch","sambar_lunch"], storage:"Eat same day.", src:"IFCT 2017"
  },
  {
    id:"chicken_curry_lunch", name:"Rice, Andhra Chicken Curry, Sambar & Cucumber", te:"అన్నం, చికెన్ కర్రీ, సాంబార్, కీర దోస",
    cuisine:"Telangana", slot:["lunch"], cat:"nonveg",
    tags:["high_protein","weight_gain","gluten_free"],
    prep:"40 min", diff:"Medium", servingLabel:"1 full thali", cookedFactor:1.45,
    pic:"🍗", bg:"rgba(229,50,45,.16)",
    ing:[{id:"rice_white",g:70,role:"staple"},{id:"chicken",g:140,role:"protein"},{id:"toor_dal",g:20,role:"protein"},{id:"onion",g:50,role:"veg"},{id:"tomato",g:45,role:"veg"},{id:"cucumber",g:80,role:"veg"},{id:"oil",g:10,role:"fat"},{id:"salt_spices",g:5,role:"spice"}],
    steps:["Cook marinated chicken in onion-tomato masala until tender.","Serve with steamed rice, warm sambar and cucumber salad."],
    allergens:["None"], alt:["fish_pulusu_lunch","tandoori_dinner"], storage:"Refrigerate curry up to 2 days.", src:"IFCT 2017 + USDA"
  },
  {
    id:"fish_pulusu_lunch", name:"Rice, Andhra Fish Pulusu, Ridge Gourd & Buttermilk", te:"అన్నం, చేపల పులుసు, బీరకాయ కూర, మజ్జిగ",
    cuisine:"Andhra Pradesh", slot:["lunch"], cat:"nonveg",
    tags:["high_protein","heart","diabetes","gluten_free"],
    prep:"40 min", diff:"Medium", servingLabel:"1 full thali", cookedFactor:1.45,
    pic:"🐟", bg:"rgba(91,192,235,.18)",
    ing:[{id:"rice_white",g:65,role:"staple"},{id:"fish_rohu",g:140,role:"protein"},{id:"drumstick",g:90,role:"veg"},{id:"onion",g:40,role:"veg"},{id:"tomato",g:40,role:"veg"},{id:"buttermilk",g:150,role:"veg"},{id:"oil",g:9,role:"fat"},{id:"salt_spices",g:5,role:"spice"}],
    steps:["Simmer fish steaks in tangy tamarind-fenugreek gravy 12 min.","Serve with rice, ridge gourd curry and buttermilk."],
    allergens:["Fish","Dairy"], alt:["chicken_curry_lunch","steamed_fish_dinner"], storage:"Refrigerate up to 24h.", src:"IFCT 2017 + USDA"
  },
  {
    id:"sambar_lunch", name:"Millet Rice, Drumstick Sambar, Cabbage & Curd", te:"కొర్రల అన్నం, మునక్కాయ సాంబార్, క్యాబేజీ, పెరుగు",
    cuisine:"Tamil Nadu", slot:["lunch"], cat:"veg",
    tags:["diabetes","weight_loss","heart","gluten_free","low_oil"],
    prep:"35 min", diff:"Easy", servingLabel:"1 full thali", cookedFactor:1.65,
    pic:"🍲", bg:"rgba(47,191,113,.15)",
    ing:[{id:"foxtail_millet",g:65,role:"staple"},{id:"toor_dal",g:35,role:"protein"},{id:"drumstick",g:75,role:"veg"},{id:"cabbage",g:100,role:"veg"},{id:"curd",g:100,role:"protein"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],
    steps:["Cook foxtail millet fluffy.","Prepare drumstick sambar and light cabbage poriyal; serve with curd."],
    allergens:["Dairy"], alt:["tomato_pappu_lunch","rajma_lunch"], storage:"Refrigerate up to 24h.", src:"IFCT 2017"
  },
  {
    id:"rajma_lunch", name:"Jeera Rice, Punjabi Rajma Masala & Curd", te:"జీరా రైస్, రాజ్మా మసాలా, పెరుగు",
    cuisine:"Punjabi", slot:["lunch"], cat:"veg",
    tags:["high_protein","weight_gain","heart","gluten_free"],
    prep:"45 min", diff:"Medium", servingLabel:"1 bowl + rice", cookedFactor:1.7,
    pic:"🍛", bg:"rgba(229,50,45,.14)",
    ing:[{id:"rice_white",g:65,role:"staple"},{id:"rajma",g:60,role:"protein"},{id:"onion",g:45,role:"veg"},{id:"tomato",g:55,role:"veg"},{id:"curd",g:100,role:"protein"},{id:"ghee",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],
    steps:["Soak rajma overnight, pressure cook soft and simmer in onion-tomato masala.","Serve with jeera rice and curd."],
    allergens:["Dairy"], alt:["chole_lunch","tomato_pappu_lunch"], storage:"Keeps 2 days refrigerated.", src:"IFCT 2017 + USDA"
  },
  {
    id:"chole_lunch", name:"Phulka, Amritsari Chole & Salad", te:"ఫుల్కా, చోలే మసాలా, సలాడ్",
    cuisine:"Punjabi", slot:["lunch","dinner"], cat:"veg",
    tags:["high_protein","heart"],
    prep:"40 min", diff:"Medium", servingLabel:"2 phulkas + chole", cookedFactor:1.4,
    pic:"🫓", bg:"rgba(255,140,0,.15)",
    ing:[{id:"wheat_atta",g:65,role:"staple"},{id:"chana_kabuli",g:60,role:"protein"},{id:"onion",g:45,role:"veg"},{id:"tomato",g:50,role:"veg"},{id:"cucumber",g:70,role:"veg"},{id:"oil",g:7,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],
    steps:["Pressure cook soaked kabuli chana and simmer in spiced gravy.","Serve with 2 puffed phulkas and cucumber salad."],
    allergens:["Gluten (wheat)"], alt:["rajma_lunch","palak_paneer_dinner"], storage:"Chole keeps 2 days refrigerated.", src:"IFCT 2017 + USDA"
  },
  {
    id:"palak_paneer_dinner", name:"Chapati, Palak Paneer & Salad", te:"చపాతీ, పాలక్ పనీర్, సలాడ్",
    cuisine:"North Indian", slot:["dinner","lunch"], cat:"veg",
    tags:["high_protein","diabetes"],
    prep:"30 min", diff:"Easy", servingLabel:"2 chapatis + palak paneer", cookedFactor:1.1,
    pic:"🧀", bg:"rgba(47,191,113,.16)",
    ing:[{id:"wheat_atta",g:65,role:"staple"},{id:"paneer",g:85,role:"protein"},{id:"spinach",g:150,role:"veg"},{id:"tomato",g:45,role:"veg"},{id:"cucumber",g:60,role:"veg"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],
    steps:["Blanch spinach and puree smooth; simmer with paneer cubes 5 min.","Serve with 2 whole wheat chapatis and fresh salad."],
    allergens:["Gluten (wheat)","Dairy"], alt:["dal_tadka_dinner","paneer_bhurji"], storage:"Refrigerate up to 24h.", src:"IFCT 2017"
  },
  {
    id:"dal_tadka_dinner", name:"Roti, Dal Tadka & Mixed Veg Curry", te:"రోటీ, దాల్ తడ్కా, మిక్స్ వెజ్ కూర",
    cuisine:"North Indian", slot:["dinner"], cat:"veg",
    tags:["weight_loss","heart","low_oil"],
    prep:"30 min", diff:"Easy", servingLabel:"2 rotis + dal + veg", cookedFactor:1.4,
    pic:"🍲", bg:"rgba(255,210,63,.15)",
    ing:[{id:"wheat_atta",g:65,role:"staple"},{id:"toor_dal",g:45,role:"protein"},{id:"carrot",g:50,role:"veg"},{id:"beans",g:50,role:"veg"},{id:"tomato",g:40,role:"veg"},{id:"ghee",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],
    steps:["Cook dal soft and finish with cumin-garlic ghee tadka.","Serve with mixed veg curry and 2 rotis."],
    allergens:["Gluten (wheat)","Dairy"], alt:["palak_paneer_dinner","khichdi_dinner"], storage:"Refrigerate up to 2 days.", src:"IFCT 2017"
  },
  {
    id:"khichdi_dinner", name:"Moong Dal Vegetable Khichdi & Curd", te:"వెజిటబుల్ కిచిడీ + పెరుగు",
    cuisine:"Gujarati", slot:["dinner"], cat:"veg",
    tags:["weight_loss","heart","gluten_free","low_oil"],
    prep:"25 min", diff:"Easy", servingLabel:"1 bowl + curd", cookedFactor:1.8,
    pic:"🥣", bg:"rgba(255,210,63,.16)",
    ing:[{id:"rice_white",g:50,role:"staple"},{id:"moong_split",g:45,role:"protein"},{id:"carrot",g:45,role:"veg"},{id:"beans",g:40,role:"veg"},{id:"curd",g:100,role:"protein"},{id:"ghee",g:5,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],
    steps:["Pressure cook rice, moong dal and veggies with turmeric and cumin.","Top with 1 tsp ghee and serve with curd."],
    allergens:["Dairy"], alt:["dal_tadka_dinner","curd_rice_dinner"], storage:"Keeps 24h refrigerated.", src:"IFCT 2017"
  },
  {
    id:"tandoori_dinner", name:"Tandoori Chicken, Phulka & Mint Salad", te:"తందూరీ చికెన్, ఫుల్కా, సలాడ్",
    cuisine:"Punjabi", slot:["dinner","lunch"], cat:"nonveg",
    tags:["high_protein","weight_loss","diabetes","low_oil"],
    prep:"30 min", diff:"Easy", servingLabel:"180g chicken + 1 phulka", cookedFactor:0.9,
    pic:"🍗", bg:"rgba(229,50,45,.18)",
    ing:[{id:"chicken",g:180,role:"protein"},{id:"curd",g:35,role:"protein"},{id:"wheat_atta",g:35,role:"staple"},{id:"onion",g:40,role:"veg"},{id:"cucumber",g:50,role:"veg"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],
    steps:["Marinate chicken in spiced curd 30 min and oven-grill/air-fry 18 min.","Serve with 1 phulka and mint-cucumber salad."],
    allergens:["Dairy","Gluten (phulka)"], alt:["steamed_fish_dinner","chicken_curry_lunch"], storage:"Refrigerate up to 2 days.", src:"IFCT 2017 + USDA"
  },
  {
    id:"steamed_fish_dinner", name:"Bengali Steamed Fish (Bhapa) & Brown Rice", te:"బెంగాలీ స్టీమ్డ్ ఫిష్ + బ్రౌన్ రైస్",
    cuisine:"Bengali", slot:["dinner","lunch"], cat:"nonveg",
    tags:["high_protein","heart","diabetes","weight_loss","gluten_free","low_oil"],
    prep:"25 min", diff:"Medium", servingLabel:"150g fish + brown rice", cookedFactor:1.25,
    pic:"🐟", bg:"rgba(91,192,235,.18)",
    ing:[{id:"fish_rohu",g:150,role:"protein"},{id:"rice_brown",g:55,role:"staple"},{id:"curd",g:25,role:"protein"},{id:"beans",g:80,role:"veg"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],
    steps:["Coat fish in curd-mustard paste and steam 12 min.","Serve with steamed brown rice and green beans."],
    allergens:["Fish","Dairy"], alt:["fish_pulusu_lunch","tandoori_dinner"], storage:"Eat fresh.", src:"IFCT 2017 + USDA"
  },
  {
    id:"gutti_vankaya_dinner", name:"Jowar Roti, Gutti Vankaya & Curd", te:"జొన్న రొట్టె, గుత్తి వంకాయ కూర, పెరుగు",
    cuisine:"Telangana", slot:["dinner","lunch"], cat:"veg",
    tags:["diabetes","heart","gluten_free"],
    prep:"35 min", diff:"Medium", servingLabel:"2 jowar rotis + curry", cookedFactor:1.15,
    pic:"🍆", bg:"rgba(167,139,250,.16)",
    ing:[{id:"jowar_flour",g:65,role:"staple"},{id:"brinjal",g:150,role:"veg"},{id:"peanuts",g:15,role:"protein"},{id:"curd",g:100,role:"protein"},{id:"oil",g:7,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],
    steps:["Stuff slit brinjals with roasted peanut-spice paste and slow-cook covered.","Serve with 2 hot jowar rotis and curd."],
    allergens:["Peanuts","Dairy"], alt:["dal_tadka_dinner","palak_paneer_dinner"], storage:"Curry keeps 2 days refrigerated.", src:"IFCT 2017"
  },
  {
    id:"paneer_bhurji", name:"Phulka, Paneer Bhurji & Salad", te:"ఫుల్కా, పనీర్ భుర్జీ, సలాడ్",
    cuisine:"North Indian", slot:["dinner","breakfast"], cat:"veg",
    tags:["high_protein","weight_gain"],
    prep:"20 min", diff:"Easy", servingLabel:"2 phulkas + bhurji", cookedFactor:1.05,
    pic:"🧀", bg:"rgba(91,192,235,.16)",
    ing:[{id:"wheat_atta",g:65,role:"staple"},{id:"paneer",g:100,role:"protein"},{id:"tomato",g:45,role:"veg"},{id:"onion",g:35,role:"veg"},{id:"cucumber",g:60,role:"veg"},{id:"oil",g:7,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],
    steps:["Saute onion and tomato with cumin; toss in crumbled paneer 3 min.","Serve with 2 phulkas and salad."],
    allergens:["Dairy","Gluten (wheat)"], alt:["palak_paneer_dinner","moong_chilla"], storage:"Best eaten fresh.", src:"IFCT 2017"
  },
  {
    id:"curd_rice_dinner", name:"Tempered Curd Rice & Pomegranate", te:"తాలింపు పెరుగన్నం + దానిమ్మ",
    cuisine:"Kerala", slot:["dinner"], cat:"veg",
    tags:["heart","gluten_free","low_oil"],
    prep:"15 min", diff:"Easy", servingLabel:"1 bowl", cookedFactor:1.6,
    pic:"🍚", bg:"rgba(91,192,235,.16)",
    ing:[{id:"rice_white",g:60,role:"staple"},{id:"curd",g:150,role:"protein"},{id:"pomegranate",g:45,role:"veg"},{id:"carrot",g:25,role:"veg"},{id:"oil",g:4,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],
    steps:["Mash cooked rice lightly, cool and mix with curd.","Top with mustard-curry leaf tempering, grated carrot and pomegranate."],
    allergens:["Dairy"], alt:["khichdi_dinner","dal_tadka_dinner"], storage:"Best eaten fresh.", src:"IFCT 2017 + USDA"
  }
];
