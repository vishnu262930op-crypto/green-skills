/* =========================================================
   PROJECT NEO-TERRA // COMPLETE 16-PHASE & 24-STUDENT ENGINE
   ========================================================= */

const studentNames = [
  "Akshith", "Danistan", "Durjay", "Goutham", "Gurudharani", "Hanshika",
  "saai sundar", "Mukesh shakti", "Naghul varshan", "sanjeev", "prajna", "uthrashree",
  "vedhika", "kavya", "kaviyazhilini", "sanjushree", "rakshita", "Dhanvanthrika",
  "Theja", "Yugadhithiyan", "Harishpandian", "lakshan Dev", "Vigneshwaren", "sarvesh"
];

const studentAvatars = [
  "hero1.png",  // #1 Akshit
  "hero2.png",  // #2 Danistan
  "hero3.png",  // #3 Durjay
  "hero4.png",  // #4 Goutham
  "hero5.png",  // #5 Gurudharani
  "hero6.png",  // #6 Hanshika
  "hero7.png",  // #7 saai sundar
  "hero8.png",  // #8 Mukesh shakti
  "hero9.png",  // #9 Naghul varshan
  "hero10.png", // #10 sanjeev
  "hero11.png", // #11 prajna
  "hero12.png", // #12 uthrashree
  "hero13.png", // #13 vedhika
  "hero14.png", // #14 kavya
  "hero15.png", // #15 kaviyazhilini
  "hero16.png", // #16 sanjushree
  "hero17.png", // #17 rakshita
  "hero18.png", // #18 Dhanvanthrika
  "hero19.png", // #19 Theja
  "hero20.png", // #20 Yugadhithiyan
  "hero21.png", // #21 Harishpandian
  "hero22.png", // #22 lakshan Dev
  "hero23.png", // #23 Vigneshwaren
  "hero24.png"  // #24 sarvesh
];

const chapters = [
  /* ===================== ACT I ===================== */
  {
    name: "ACT I",
    bgmMode: "boss1",
    introCutscene: {
      tag: "[ ACT I // OPENING CINEMATIC ]",
      title: "THE SKY OVER NEO-TERRA TURNS BLACK",
      dialogue: "Year 2045. Centuries of burning coal and oil have awakened the Level 99 SMOG HYDRA. Choking ash covers the sun—only Class 9's Green Energy Squadron can pierce its 4 toxic shields!"
    },
    slides: [
      {
        badge: "SLIDE 1 OF 4 // THE THREAT",
        title: "FOSSIL FUELS & THE SMOG HYDRA",
        bullets: [
          "Burning coal, petrol, and diesel releases CO2, sulfur dioxide, and toxic smog.",
          "Greenhouse gases trap heat, triggering global warming, acid rain, and respiratory diseases.",
          "Defeating the Smog Hydra requires replacing fossil fuels with clean, renewable energy."
        ],
        script: "Hunters! Look at the sky—fossil fuels have spawned the 4-Phase Smog Hydra. Let's master clean energy so all 24 of you can strike it down!"
      },
      {
        badge: "SLIDE 2 OF 4 // WEAPON 1",
        title: "GREEN ECONOMY & CLEAN ENERGY",
        bullets: [
          "A Green Economy improves human well-being while cutting carbon emissions and pollution.",
          "Solar Photovoltaic (PV) panels turn sunlight directly into electricity with zero smoke.",
          "Wind turbines, hydro power, and biogas generate clean, renewable energy."
        ],
        script: "Weapon 1 is Clean Energy: solar panels, wind turbines, and biogas produce electricity without releasing greenhouse gases."
      },
      {
        badge: "SLIDE 3 OF 4 // WEAPON 2",
        title: "ENERGY CONSERVATION HABITS",
        bullets: [
          "LED bulbs consume up to 75% less power than traditional incandescent bulbs.",
          "5-Star BEE rated appliances and unplugging idle devices prevent phantom power waste.",
          "Public transport, cycling, and Electric Vehicles (EVs) slash city air pollution."
        ],
        script: "Weapon 2 is Energy Conservation—switching to LEDs, 5-star appliances, and EVs cuts power demand immediately."
      },
      {
        badge: "SLIDE 4 OF 4 // WEAPON 3",
        title: "GREEN JOBS IN ENERGY",
        bullets: [
          "Solar PV Technicians install and maintain rooftop and utility solar grids.",
          "Energy Auditors inspect schools and factories to eliminate electricity waste.",
          "Wind Turbine Engineers and EV Battery Specialists lead the clean tech revolution."
        ],
        script: "Weapon 3 is Green Careers. All 24 strikers—prepare your blades! Boss 1 has 4 Phases. Students 1 to 6, step up for Phase 1!"
      }
    ],
    boss: "[BOSS 1/4] SMOG HYDRA",
    img: "boss1.png",
    phases: [
      {
        title: "PHASE 1: COAL SMOKE BARRIER",
        cutsceneTitle: "PHASE 1 SHATTERED! HYDRA ROARS!",
        cutsceneText: "The coal shield cracks! Enraged, the Smog Hydra absorbs factory exhaust and mutates into PHASE 2: ACID RAIN VORTEX! Students #7 to #12, prepare to attack!",
        questions: [
          { q: "Which energy source produces zero direct greenhouse gas emissions?", opts: ["Coal thermal power", "Solar photovoltaic panels", "Diesel generators", "Crude oil"], ans: 1 },
          { q: "What is the main goal of a Green Economy?", opts: ["Burning more coal", "Improving well-being while reducing carbon emissions", "Cutting forests", "Increasing plastic"], ans: 1 },
          { q: "Which gas is the primary driver of human-caused global warming?", opts: ["Oxygen", "Nitrogen", "Carbon dioxide (CO2)", "Helium"], ans: 2 },
          { q: "Why are coal and petroleum called non-renewable resources?", opts: ["They never run out", "They take millions of years to form", "They grow on trees", "They are made of water"], ans: 1 },
          { q: "What device converts sunlight directly into electricity?", opts: ["Steam boiler", "Solar photovoltaic (PV) cell", "Diesel engine", "Coal furnace"], ans: 1 },
          { q: "Which sector is the largest source of greenhouse gas emissions globally?", opts: ["Fossil fuel energy & electricity", "Cycling", "Tree planting", "Rainwater harvesting"], ans: 0 }
        ]
      },
      {
        title: "PHASE 2: ACID RAIN VORTEX",
        cutsceneTitle: "PHASE 2 BROKEN! CORE EXPOSED!",
        cutsceneText: "The Acid Rain storm clears! The Hydra sheds its armor and enters PHASE 3: BLACKOUT OVERDRIVE! Students #13 to #18, hold the line!",
        questions: [
          { q: "How much less electricity do LED bulbs use than old incandescent bulbs?", opts: ["10% less", "25% less", "Up to 75% less", "More power"], ans: 2 },
          { q: "What does a 5-Star BEE label on an appliance indicate?", opts: ["Highest electricity consumption", "Maximum energy efficiency", "Made of plastic", "No warranty"], ans: 1 },
          { q: "Which fuel is produced cleanly from organic animal and plant waste?", opts: ["Biogas", "Petrol", "Kerosene", "Coal tar"], ans: 0 },
          { q: "How do wind turbines generate electricity?", opts: ["Burning natural gas", "Kinetic energy of moving air", "Nuclear fission", "Coal steam"], ans: 1 },
          { q: "Which transport choice produces zero tailpipe emissions?", opts: ["Diesel bus", "Petrol scooter", "Electric Vehicle (EV) or bicycle", "Cargo truck"], ans: 2 },
          { q: "What is 'phantom load' in household electricity?", opts: ["Solar power", "Power wasted by plugged-in idle devices", "Wind energy", "LED lighting"], ans: 1 }
        ]
      },
      {
        title: "PHASE 3: BLACKOUT OVERDRIVE",
        cutsceneTitle: "PHASE 3 COLLAPSES! FINAL AWAKENING!",
        cutsceneText: "Two heads fall! With one final roar, the Smog Hydra unleashes PHASE 4: INFERNO APOCALYPSE! Students #19 to #24, deliver the finishing blows!",
        questions: [
          { q: "Who inspects buildings and factories to reduce energy waste?", opts: ["Energy Auditor", "Coal Miner", "Plastic Manufacturer", "Logger"], ans: 0 },
          { q: "What is solar thermal energy used for?", opts: ["Heating water and cooking", "Mining coal", "Making diesel", "Freezing rivers"], ans: 0 },
          { q: "Which country group benefits most from decentralized solar microgrids?", opts: ["Remote rural villages", "Deep ocean trenches", "Underground caves", "Coal mines"], ans: 0 },
          { q: "What causes acid rain when fossil fuels burn?", opts: ["Water vapor only", "Sulfur dioxide and nitrogen oxides", "Pure oxygen", "Neon gas"], ans: 1 },
          { q: "Which practice saves electricity in classrooms during daytime?", opts: ["Keeping all lights on", "Using natural daylight and turning off empty room fans", "Leaving projectors on overnight", "Opening AC doors"], ans: 1 },
          { q: "What is a carbon footprint?", opts: ["A shoe print in mud", "Total greenhouse gases caused by an individual or activity", "A solar panel brand", "A type of tree"], ans: 1 }
        ]
      },
      {
        title: "PHASE 4: INFERNO APOCALYPSE",
        cutsceneTitle: "SMOG HYDRA VANQUISHED!",
        cutsceneText: "With Student #24's final slash, the Smog Hydra shatters into pure light! Sunlight pierces the clouds over Neo-Terra—Chapter I Badge Unlocked!",
        questions: [
          { q: "Which renewable source uses heat from inside the Earth?", opts: ["Geothermal energy", "Coal power", "Diesel", "Natural gas"], ans: 0 },
          { q: "Why is public transport greener than single-occupancy cars?", opts: ["It burns more fuel per person", "It reduces per-person emissions and traffic", "It uses coal", "It has no wheels"], ans: 1 },
          { q: "What are 'Green Jobs'?", opts: ["Jobs that increase pollution", "Decent jobs that preserve or restore the environment", "Jobs only in parks", "Unpaid chores"], ans: 1 },
          { q: "How does carpooling help the environment?", opts: ["Increases fuel use", "Cuts the number of vehicles and emissions on the road", "Creates more smog", "Wastes petrol"], ans: 1 },
          { q: "Which solar device is commonly used on rooftops for hot water?", opts: ["Solar water heater", "Diesel boiler", "Coal stove", "Gas turbine"], ans: 0 },
          { q: "What happens when we replace fossil fuels with renewables?", opts: ["Air pollution drops and climate stabilizes", "Smog increases", "Oceans boil faster", "Forests vanish"], ans: 0 }
        ]
      }
    ]
  },

  /* ===================== ACT II ===================== */
  {
    name: "ACT II",
    bgmMode: "boss2",
    introCutscene: {
      tag: "[ ACT II // TOXIC WASTELAND ]",
      title: "THE E-WASTE GOLEM RISES FROM LANDFILLS",
dialogue: "Mountains of discarded plastic and toxic electronics have fused into the TOXIC E-WASTE GOLEM! Deploy the 5Rs and Circular Economy to dismantle its armor!"
},
slides: [
{
badge: "SLIDE 1 OF 4 // THE THREAT",
title: "LANDFILLS & TOXIC E-WASTE",
bullets: [
"Single-use plastics take hundreds of years to decompose and choke rivers and oceans.",
"Discarded phones and batteries leak lead, mercury, and cadmium into soil and groundwater.",
"Open burning of garbage releases deadly dioxins into the air."
],
script: "Boss 2 is the Toxic E-Waste Golem, built from unrecycled plastics and broken electronics!"
},
{
badge: "SLIDE 2 OF 4 // WEAPON 1",
title: "THE 5Rs OF WASTE MANAGEMENT",
bullets: [
"Refuse single-use plastics; Reduce consumption; Reuse bottles and bags.",
"Repurpose old jars and fabrics into useful everyday items.",
"Recycle paper, glass, metals, and plastics at authorized centers."
],
script: "Our primary weapon is the 5Rs: Refuse, Reduce, Reuse, Repurpose, and Recycle!"
},
{
badge: "SLIDE 3 OF 4 // WEAPON 2",
title: "SOURCE SEGREGATION & COMPOSTING",
bullets: [
"Green Bin: Wet biodegradable kitchen and garden waste for nutrient-rich compost.",
"Blue Bin: Dry recyclable waste like clean paper, cardboard, metal cans, and plastic.",
"Red/Hazardous Bin: E-waste, batteries, and medical waste for safe disposal."
],
script: "Segregating waste at home into Green, Blue, and Hazardous bins stops landfills from growing."
},
{
badge: "SLIDE 4 OF 4 // WEAPON 3",
title: "CIRCULAR ECONOMY & GREEN JOBS",
bullets: [
"A Circular Economy designs products to be repaired, reused, and recycled endlessly.",
"E-Waste Recyclers safely recover gold, copper, and lithium from old electronics.",
"Upcycling Designers turn discarded waste into high-value sustainable products."
],
script: "All 24 Hunters—lock onto the E-Waste Golem! Students #1 to #6, attack Phase 1!"
}
],
boss: "[BOSS 2/4] TOXIC E-WASTE GOLEM",
img: "boss2.png",
phases: [
{
title: "PHASE 1: PLASTIC ARMOR",
cutsceneTitle: "PLASTIC SHELL SHATTERED!",
cutsceneText: "The single-use plastic armor melts away! The Golem vents toxic fumes into PHASE 2: ACID BATTERY SURGE! Students #7 to #12, step up!",
questions: [
{ q: "What is the first and most effective 'R' in waste management?", opts: ["Recycle", "Refuse single-use items", "Burn", "Bury"], ans: 1 },
{ q: "Which color bin is used for wet biodegradable kitchen waste?", opts: ["Blue bin", "Green bin", "Black bin", "Yellow bin"], ans: 1 },
{ q: "What is converting kitchen peels and leaves into fertilizer called?", opts: ["Incineration", "Composting", "Landfilling", "Smelting"], ans: 1 },
{ q: "Which item belongs in the Blue dry-waste bin?", opts: ["Banana peel", "Clean cardboard and plastic bottles", "Leftover curry", "Used syringe"], ans: 1 },
{ q: "What are microplastics?", opts: ["Giant plastic boats", "Tiny plastic fragments under 5mm polluting water and food", "Biodegradable leaves", "Glass beads"], ans: 1 },
{ q: "How does carrying a cloth bag help the environment?", opts: ["Increases plastic waste", "Prevents single-use plastic bags from entering landfills", "Uses more oil", "Pollutes rivers"], ans: 1 }
]
},
{
title: "PHASE 2: ACID BATTERY SURGE",
cutsceneTitle: "BATTERY CORE DESTABILIZED!",
cutsceneText: "The toxic battery cells are neutralized! The Golem enters PHASE 3: LANDFILL AVALANCHE! Students #13 to #18, attack!",
questions: [
{ q: "What does 'E-Waste' stand for?", opts: ["Energy Waste", "Electronic Waste (old phones, laptops, batteries)", "Earth Waste", "Edible Waste"], ans: 1 },
{ q: "Which toxic heavy metals are found inside discarded electronics?", opts: ["Oxygen and Helium", "Lead, mercury, and cadmium", "Vitamin C", "Calcium"], ans: 1 },
{ q: "Where should old smartphones and batteries be handed over?", opts: ["Thrown in open drains", "Authorized E-Waste collection centers", "Burned in backyards", "Dumped in rivers"], ans: 1 },
{ q: "What is 'Upcycling'?", opts: ["Throwing things away", "Transforming waste materials into higher-value products", "Burning plastic", "Mining coal"], ans: 1 },
{ q: "Why is open burning of plastic garbage dangerous?", opts: ["It cleans the air", "It releases cancer-causing dioxins and toxic smoke", "It creates oxygen", "It cools the Earth"], ans: 1 },
{ q: "Which material can be recycled endlessly without losing quality?", opts: ["Glass and aluminum", "Styrofoam", "Dirty tissues", "Cigarette butts"], ans: 0 }
]
},
{
title: "PHASE 3: LANDFILL AVALANCHE",
cutsceneTitle: "LANDFILL WALL CRUMBLES!",
cutsceneText: "The garbage mountain collapses! The Golem's core exposes PHASE 4: CIRCULAR MELTDOWN! Students #19 to #24, finish it!",
questions: [
{ q: "What is a 'Circular Economy'?", opts: ["Make, use, and throw away", "Designing products to be repaired, reused, and recycled", "Buying more plastic", "Dumping waste in oceans"], ans: 1 },
{ q: "Which gas is released from rotting food in unsegregated landfills?", opts: ["Methane (a potent greenhouse gas)", "Pure oxygen", "Neon", "Helium"], ans: 0 },
{ q: "What does 'biodegradable' mean?", opts: ["Lasts 1,000 years", "Naturally broken down by microorganisms", "Made of metal", "Radioactive"], ans: 1 },
{ q: "How long does a standard plastic bottle take to decompose?", opts: ["2 weeks", "Up to 450 years", "1 month", "1 year"], ans: 1 },
{ q: "What is 'Vermicomposting'?", opts: ["Burning trash", "Using earthworms to turn organic waste into rich compost", "Melting plastic", "Filtering oil"], ans: 1 },
{ q: "Which habit reduces paper waste in schools?", opts: ["Printing single-sided", "Using both sides of paper and digital notes", "Tearing notebooks", "Throwing away books"], ans: 1 }
]
},
{
title: "PHASE 4: CIRCULAR MELTDOWN",
cutsceneTitle: "TOXIC E-WASTE GOLEM DEFEATED!",
cutsceneText: "Student #24 strikes the core! The Toxic Golem dissolves into clean recycled alloys and fertile soil—Chapter II Badge Unlocked!",
questions: [
{ q: "Which green job recovers valuable metals from discarded circuit boards?", opts: ["E-Waste Recycling Technician", "Coal Miner", "Plastic Litterer", "Timber Smuggler"], ans: 0 },
{ q: "Why should hazardous waste be separated from wet waste?", opts: ["To prevent toxic chemicals from contaminating compost and soil", "To make bins heavier", "No reason", "To burn faster"], ans: 0 },
{ q: "What is 'Zero-Waste' living?", opts: ["Sending zero trash to landfills through reuse and composting", "Buying new items daily", "Dumping trash at night", "Using disposable plates"], ans: 0 },
{ q: "Which container is best for school lunches to avoid waste?", opts: ["Disposable styrofoam box", "Reusable stainless steel tiffin box", "Single-use plastic wrap", "Paper plates daily"], ans: 1 },
{ q: "How does recycling aluminum cans save energy?", opts: ["It uses 95% less energy than mining new bauxite ore", "It uses more coal", "It wastes water", "It doesn't save energy"], ans: 0 },
{ q: "What happens when communities segregate waste properly?", opts: ["Landfills shrink and recycling rates skyrocket", "Pollution doubles", "Rivers get blocked", "Soil turns toxic"], ans: 0 }
]
}
]
},
/* ===================== ACT III ===================== */
{
name: "ACT III",
bgmMode: "boss3",
introCutscene: {
tag: "[ ACT III // SCORCHED BASIN ]",
title: "THE DROUGHT LEVIATHAN DRAINS THE RIVERS",
dialogue: "Deforestation and water waste have summoned the DROUGHT LEVIATHAN! Restore the forests and harvest every drop of rain to defeat it!"
},
slides: [
{
badge: "SLIDE 1 OF 4 // THE THREAT",
title: "DEFORESTATION & WATER CRISIS",
bullets: [
"Cutting forests destroys wildlife habitats, causes soil erosion, and worsens floods and droughts.",
"Less than 1% of Earth's water is easily accessible freshwater for human use.",
"Over-pumping groundwater and polluting rivers threaten food and drinking water security."
],
script: "Boss 3 is the Drought Leviathan, feeding on dried rivers and cleared forests!"
},
{
badge: "SLIDE 2 OF 4 // WEAPON 1",
title: "RAINWATER HARVESTING & WATER SAVING",
bullets: [
"Rooftop rainwater harvesting directs rain into storage tanks and underground recharge wells.",
"Drip irrigation delivers water directly to plant roots, saving up to 60% water in farming.",
"Fixing leaky taps and closing taps while brushing saves thousands of liters yearly."
],
script: "Weapon 1 is Water Conservation: rainwater harvesting and drip irrigation replenish our aquifers!"
},
{
badge: "SLIDE 3 OF 4 // WEAPON 2",
title: "AFFORESTATION & BIODIVERSITY",
bullets: [
"Trees absorb CO2, release oxygen, cool cities, and hold fertile topsoil together.",
"Afforestation (planting new forests) and Reforestation restore damaged ecosystems.",
"Protecting wetlands and mangroves shields coasts from storms and filters water."
],
script: "Weapon 2 is Reforestation and Biodiversity—every native tree planted weakens the Leviathan!"
},
{
badge: "SLIDE 4 OF 4 // WEAPON 3",
title: "GREEN JOBS IN NATURE & AGRICULTURE",
bullets: [
"Organic Farmers grow healthy crops without toxic chemical pesticides.",
"Watershed Managers and Forestry Officers restore rivers, lakes, and forest cover.",
"Urban Gardeners design green roofs and vertical gardens in cities."
],
script: "All 24 Hunters—summon the rain! Students #1 to #6, attack Phase 1!"
}
],
boss: "[BOSS 3/4] DROUGHT LEVIATHAN",
img: "boss3.png",
phases: [
{
title: "PHASE 1: PARCHED SCALES",
cutsceneTitle: "PARCHED ARMOR CRACKED!",
cutsceneText: "Fresh rainwater pierces the Leviathan's scales! It dives into PHASE 2: TOXIC RIVER TIDE! Students #7 to #12, strike now!",
questions: [
{ q: "What is collecting rain from rooftops to recharge groundwater called?", opts: ["Rainwater harvesting", "Deforestation", "Fracking", "Desalination"], ans: 0 },
{ q: "Which farming method delivers water drop-by-drop directly to plant roots?", opts: ["Flood irrigation", "Drip irrigation", "Spraying in air", "Draining ponds"], ans: 1 },
{ q: "Roughly how much of Earth's water is accessible freshwater?", opts: ["50%", "Less than 1%", "25%", "80%"], ans: 1 },
{ q: "How much water can a single dripping tap waste in a day?", opts: ["Zero drops", "Dozens of liters per day", "1 milliliter", "Only 2 drops"], ans: 1 },
{ q: "What is an 'aquifer'?", opts: ["A type of fish", "An underground layer of rock holding groundwater", "A plastic pipe", "A cloud"], ans: 1 },
{ q: "Which household action saves the most water?", opts: ["Leaving taps running", "Using a bucket instead of a running hose to wash vehicles", "Long hot showers", "Overwatering concrete"], ans: 1 }
]
},
{
title: "PHASE 2: TOXIC RIVER TIDE",
cutsceneTitle: "RIVERS PURIFIED!",
cutsceneText: "Clean currents surge back! Enraged, the Leviathan triggers PHASE 3: DEFORESTATION STORM! Students #13 to #18, step up!",
questions: [
{ q: "What is 'Afforestation'?", opts: ["Cutting down forests", "Planting trees to create a forest on barren land", "Burning grasslands", "Building highways"], ans: 1 },
{ q: "How do tree roots prevent soil erosion?", opts: ["By breaking rocks into dust", "By binding soil tightly and slowing rainwater runoff", "By drying the soil", "By blocking sunlight"], ans: 1 },
{ q: "What is 'Biodiversity'?", opts: ["Only one species of tree", "The variety of all living plants, animals, and microorganisms", "Plastic factories", "Desert sand"], ans: 1 },
{ q: "Why are mangrove forests vital for coastal areas?", opts: ["They cause tsunamis", "They protect coasts from storm surges and nurture marine life", "They pollute oceans", "They block rivers"], ans: 1 },
{ q: "Which gas do trees absorb during photosynthesis to fight climate change?", opts: ["Carbon dioxide (CO2)", "Methane", "Sulfur dioxide", "Carbon monoxide"], ans: 0 },
{ q: "What happens when wetlands and lakes are encroached upon?", opts: ["Cities suffer severe urban flooding and water shortages", "Groundwater increases", "Air gets cleaner", "Forests grow faster"], ans: 0 }
]
},
{
title: "PHASE 3: DEFORESTATION STORM",
cutsceneTitle: "GREEN CANOPY RESTORED!",
cutsceneText: "A massive forest blooms around the arena! The Leviathan enters PHASE 4: DESERT MIRAGE! Students #19 to #24, end this!",
questions: [
{ q: "What is 'Organic Farming'?", opts: ["Using heavy chemical fertilizers", "Farming with natural compost and bio-pesticides", "Growing plastic plants", "Burning fields"], ans: 1 },
{ q: "How does chemical fertilizer runoff harm rivers and lakes?", opts: ["It feeds fish", "It causes algal blooms that deplete oxygen and kill aquatic life", "It cleans the water", "It freezes rivers"], ans: 1 },
{ q: "What is 'Crop Rotation'?", opts: ["Spinning plants in pots", "Growing different crops in sequence to keep soil fertile", "Cutting all crops", "Flooding fields"], ans: 1 },
{ q: "Which green career focuses on restoring rivers and groundwater tables?", opts: ["Watershed & Water Resource Manager", "Coal Miner", "Timber Logger", "Plastic Maker"], ans: 0 },
{ q: "Why are native tree species better than exotic invasive trees?", opts: ["They support local birds, bees, and adapt to local rainfall", "They need more chemicals", "They kill local plants", "They never grow"], ans: 0 },
{ q: "What are 'Urban Heat Islands'?", opts: ["Tropical islands", "Cities that are hotter than rural areas due to concrete and lack of trees", "Volcanoes", "Solar farms"], ans: 1 }
]
},
{
title: "PHASE 4: DESERT MIRAGE",
cutsceneTitle: "DROUGHT LEVIATHAN VANQUISHED!",
cutsceneText: "Student #24's strike unleashes a monsoon of pure life! Rivers overflow with crystal water—Chapter III Badge Unlocked!",
questions: [
{ q: "How do green roofs and vertical gardens help buildings?", opts: ["They increase AC bills", "They cool buildings naturally and absorb rainwater", "They attract smog", "They weaken roofs"], ans: 1 },
{ q: "What is 'Greywater'?", opts: ["Toxic factory acid", "Used water from sinks and showers that can be reused for gardening", "Ocean water", "Muddy floodwater"], ans: 1 },
{ q: "Why are bees and pollinators essential for human survival?", opts: ["They make plastic", "They pollinate over 75% of the world's food crops", "They eat trees", "They cause droughts"], ans: 1 },
{ q: "What is 'Agroforestry'?", opts: ["Clearing forests for malls", "Integrating trees and shrubs into crop and livestock farms", "Mining in forests", "Paving farmland"], ans: 1 },
{ q: "Which international day celebrates forests and tree planting?", opts: ["International Day of Forests (March 21)", "Plastic Day", "Coal Day", "Smog Day"], ans: 0 },
{ q: "What is the key result of watershed restoration?", opts: ["Year-round water availability and thriving farms", "Dried wells", "Soil erosion", "Loss of wildlife"], ans: 0 }
]
}
]
},
/* ===================== ACT IV ===================== */
{
name: "ACT IV",
bgmMode: "boss4",
introCutscene: {
tag: "[ FINAL ACT IV // CLIMATE SINGULARITY ]",
title: "THE VOID MELTDOWN TITAN AWAKENS",
dialogue: "All climate tipping points converge into the FINAL BOSS: VOID MELTDOWN TITAN! Unite the 17 UN SDGs and all 24 Class 9 Hunters to save Neo-Terra forever!"
},
slides: [
{
badge: "SLIDE 1 OF 4 // FINAL THREAT",
title: "CLIMATE CHANGE & TIPPING POINTS",
bullets: [
"Melting polar ice caps and rising sea levels threaten coastal cities worldwide.",
"Extreme heatwaves, cyclones, and erratic monsoons disrupt food and health.",
"Limiting global warming to 1.5°C requires urgent collective action today."
],
script: "Final Boss: The Void Meltdown Titan! If we don't stop climate change, Neo-Terra faces irreversible collapse."
},
{
badge: "SLIDE 2 OF 4 // ULTIMATE WEAPON 1",
title: "UN SUSTAINABLE DEVELOPMENT GOALS (SDGs)",
bullets: [
"17 Global Goals adopted by the United Nations to end poverty and protect the planet by 2030.",
"SDG 7 (Clean Energy), SDG 12 (Responsible Consumption), and SDG 13 (Climate Action).",
"SDG 6 (Clean Water), SDG 14 (Life Below Water), and SDG 15 (Life on Land)."
],
script: "Our Ultimate Weapon is the 17 UN Sustainable Development Goals—a blueprint for a thriving planet!"
},
{
badge: "SLIDE 3 OF 4 // ULTIMATE WEAPON 2",
title: "GREEN SKILLS & SUSTAINABLE LIFESTYLE",
bullets: [
"Green Skills are the knowledge, abilities, and values needed to live and work sustainably.",
"Mission LiFE (Lifestyle for Environment) empowers youth to make daily eco-friendly choices.",
"Green Buildings use natural ventilation, solar roofs, and recycled materials."
],
script: "Green Skills turn every student into an Eco-Guardian in school, at home, and in future careers!"
},
{
badge: "SLIDE 4 OF 4 // FINAL ASSAULT",
title: "ALL 24 HUNTERS: FINAL RAID!",
bullets: [
"Every question answered correctly deals a direct blow to the Void Meltdown Titan.",
"Phase 1: Students #1–6 | Phase 2: Students #7–12.",
"Phase 3: Students #13–18 | Phase 4: Students #19–24."
],
script: "This is it, Class 9! Four Phases stand between Neo-Terra and victory. Students #1 to #6, charge Phase 1!"
}
],
boss: "[FINAL BOSS 4/4] VOID MELTDOWN TITAN",
img: "boss4.png",
phases: [
{
title: "PHASE 1: MELTDOWN REACTOR SHIELD",
cutsceneTitle: "REACTOR SHIELD BREACHED!",
cutsceneText: "The SDG barrier pierces the Titan's chest! It overloads into PHASE 2: GLACIER COLLAPSE! Students #7 to #12, hold the line!",
questions: [
{ q: "How many Sustainable Development Goals (SDGs) were adopted by the United Nations?", opts: ["5", "10", "17", "50"], ans: 2 },
{ q: "Which UN SDG specifically focuses on 'Climate Action'?", opts: ["SDG 1", "SDG 13", "SDG 4", "SDG 9"], ans: 1 },
{ q: "What is the target year for achieving the UN Sustainable Development Goals?", opts: ["2020", "2030", "2099", "2010"], ans: 1 },
{ q: "What does 'Sustainable Development' mean?", opts: ["Using all resources today", "Meeting present needs without compromising future generations", "Stopping all technology", "Cutting all forests"], ans: 1 },
{ q: "Which UN SDG focuses on 'Affordable and Clean Energy'?", opts: ["SDG 7", "SDG 2", "SDG 16", "SDG 5"], ans: 0 },
{ q: "What are 'Green Skills'?", opts: ["Skills to increase pollution", "Knowledge, abilities, and attitudes needed to support a sustainable society", "Painting walls green", "Gaming skills"], ans: 1 }
]
},
{
title: "PHASE 2: GLACIER COLLAPSE",
cutsceneTitle: "POLAR ICE STABILIZED!",
cutsceneText: "The glaciers stop melting! Furious, the Titan unleashes PHASE 3: CARBON SINGULARITY! Students #13 to #18, attack!",
questions: [
{ q: "What causes global sea levels to rise?", opts: ["More fish in oceans", "Melting glaciers/ice sheets and thermal expansion of warming water", "Rainwater harvesting", "Planting mangroves"], ans: 1 },
{ q: "What is 'Carbon Neutrality' (Net Zero)?", opts: ["Emitting unlimited CO2", "Balancing carbon emissions by removing an equal amount from the atmosphere", "Banning trees", "Burning more coal"], ans: 1 },
{ q: "What does the Paris Climate Agreement aim to limit global warming to?", opts: ["5°C", "Well below 2°C, ideally 1.5°C", "10°C", "0°C"], ans: 1 },
{ q: "Which UN SDG covers 'Responsible Consumption and Production'?", opts: ["SDG 12", "SDG 3", "SDG 8", "SDG 10"], ans: 0 },
{ q: "What is a 'Green Building'?", opts: ["A building painted green", "A structure designed to save energy, water, and use eco-friendly materials", "A plastic tent", "A coal plant"], ans: 1 },
{ q: "How does 'Eco-Tourism' help local communities?", opts: ["Destroys wildlife", "Conserves nature while providing sustainable income to locals", "Litters mountains", "Builds noisy factories"], ans: 1 }
]
},
{
title: "PHASE 3: CARBON SINGULARITY",
cutsceneTitle: "SINGULARITY SHATTERED!",
cutsceneText: "The dark core cracks open! With all remaining energy, the Titan enters PHASE 4: OMEGA APOCALYPSE! Students #19 to #24, deliver the final strikes!",
questions: [
{ q: "What is India's global initiative encouraging eco-friendly daily habits?", opts: ["Mission LiFE (Lifestyle for Environment)", "Mission Coal", "Project Plastic", "Operation Smog"], ans: 0 },
{ q: "Which UN SDG protects 'Life Below Water' (oceans and marine life)?", opts: ["SDG 14", "SDG 1", "SDG 7", "SDG 11"], ans: 0 },
{ q: "Which UN SDG protects 'Life on Land' (forests and biodiversity)?", opts: ["SDG 15", "SDG 6", "SDG 9", "SDG 17"], ans: 0 },
{ q: "Why are youth and students crucial to the Green Transition?", opts: ["They drive innovation, awareness, and sustainable habits for the future", "They shouldn't care", "Only adults can save water", "Youth create all pollution"], ans: 0 },
{ q: "What is 'Greenwashing'?", opts: ["Washing clothes with eco-soap", "Making false or exaggerated claims that a product is eco-friendly", "Planting trees", "Cleaning rivers"], ans: 1 },
{ q: "How do smart grids improve city electricity?", opts: ["By wasting power", "By balancing renewable energy supply and reducing power losses", "By burning more diesel", "By turning off hospitals"], ans: 1 }
]
},
{
title: "PHASE 4: OMEGA APOCALYPSE",
cutsceneTitle: "S-RANK VICTORY! NEO-TERRA IS SAVED!",
cutsceneText: "STUDENT #24 LANDS THE FINAL BLOW! The Void Meltdown Titan disintegrates into a brilliant aurora! All 4 Victory Badges Unlocked—Congratulations, Class 9 Hunters!",
questions: [
{ q: "Which three pillars form the foundation of Sustainability?", opts: ["Coal, Oil, and Gas", "Environmental, Social, and Economic balance", "Plastic, Metal, and Glass", "Noise, Smog, and Waste"], ans: 1 },
{ q: "What is 'Circular Fashion'?", opts: ["Throwing clothes away after one wear", "Designing, repairing, and recycling clothes to cut textile waste", "Buying fast fashion daily", "Burning old clothes"], ans: 1 },
{ q: "How does eating locally grown seasonal food help the planet?", opts: ["Increases transport fuel", "Reduces food miles, refrigeration energy, and carbon emissions", "Wastes water", "Uses more plastic"], ans: 1 },
{ q: "Which career designs eco-friendly cities with parks, bike lanes, and clean transit?", opts: ["Sustainable Urban Planner", "Coal Excavator", "Billboard Printer", "Oil Driller"], ans: 0 },
{ q: "What is the most powerful daily action a student can take for Neo-Terra?", opts: ["Save energy/water, segregate waste, plant trees, and inspire others", "Ignore pollution", "Use disposable plastics", "Leave lights on"], ans: 0 },
{ q: "When all 24 Class 9 Hunters unite with Green Skills, what is the result?", opts: ["A cleaner, greener, sustainable future for everyone!", "More landfills", "Higher emissions", "Game over"], ans: 0 }
]
}
]
}
];
/* =========================================================
   GLOBAL STATE & SCREEN / SLIDE / AUDIO CONTROLLERS
   ========================================================= */
let currentChapter = 0;
let currentSlide = 0;
let currentPhase = 0;
let qIndex = 0;
let bossHp = 100;
let activeStriker = 1;
let completedActs = [false, false, false, false];
let heroHp = 100;
let heroXp = 5;

let bgmEnabled = true;
let audioCtx = null;

function hideAllScreens() {
  document.querySelectorAll(".screen").forEach(function (s) {
    s.classList.remove("active");
  });
}

function playBgm(mode) {
  if (!bgmEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
  } catch (e) {}
}

function toggleBgm() {
  bgmEnabled = !bgmEnabled;
  const btn = document.getElementById("bgmToggle");
  if (btn) btn.textContent = bgmEnabled ? "🔊 BGM: ON" : "🔇 BGM: OFF";
}

function renderSlide() {
  const data = chapters[currentChapter];
  const slide = data.slides[currentSlide];
  if (!slide) return;

  document.getElementById("theoryTag").textContent = "[ " + data.name + " // SLIDE " + (currentSlide + 1) + " OF " + data.slides.length + " ]";
  document.getElementById("slideSubtitle").textContent = slide.badge;
  document.getElementById("slideTitle").textContent = slide.title;
  document.getElementById("speakerScript").textContent = slide.script;

  const ul = document.getElementById("slideBullets");
  ul.innerHTML = "";
  slide.bullets.forEach(function (text) {
    const li = document.createElement("li");
    li.textContent = text;
    ul.appendChild(li);
  });

  const dots = document.getElementById("slideDots");
  if (dots) {
    dots.innerHTML = "";
    data.slides.forEach(function (_, idx) {
      const dot = document.createElement("span");
      dot.className = "dot" + (idx === currentSlide ? " active" : "");
      dots.appendChild(dot);
    });
  }

  const nextBtn = document.getElementById("nextSlideBtn");
  if (nextBtn) {
    nextBtn.textContent = currentSlide === data.slides.length - 1 ? "⚔️ START BOSS RAID >>" : "NEXT SLIDE >";
  }
}

function changeSlide(dir) {
  const data = chapters[currentChapter];
  const next = currentSlide + dir;
  if (next < 0) return;
  if (next >= data.slides.length) {
    startBattle();
  } else {
    currentSlide = next;
    renderSlide();
  }
}

/* =========================================================
   4-PHASE (100% -> 0% EACH) & 24-STUDENT COMBAT SYSTEM
   ========================================================= */
function showMovieModal(tag, title, dialogue, btnLabel, onDone) {
  const modal = document.getElementById("cutsceneModal");
  const continueBtn = document.getElementById("cutsceneContinueBtn");

  if (!modal) {
    if (onDone) onDone();
    return;
  }

  document.getElementById("sceneTag").textContent = tag;
  document.getElementById("sceneTitle").textContent = title;
  document.getElementById("sceneDialogue").textContent = dialogue;
  if (continueBtn) continueBtn.textContent = btnLabel || "[ CONTINUE >> ]";

  modal.classList.add("active");
  modal.style.display = "flex";

  continueBtn.onclick = function () {
    modal.classList.remove("active");
    modal.style.display = "none";
    if (onDone) onDone();
  };
}

function openAct(chapIdx, showMovie) {
  currentChapter = chapIdx;
  currentSlide = 0;
  const data = chapters[chapIdx];
  playBgm(data.bgmMode || "briefing");

  const enterSlides = function () {
    hideAllScreens();
    document.getElementById("theoryScreen").classList.add("active");
    renderSlide();
  };

  if (showMovie && data.introCutscene) {
    showMovieModal(
      data.introCutscene.tag,
      data.introCutscene.title,
      data.introCutscene.dialogue,
      "[ ENTER BRIEFING >> ]",
      enterSlides
    );
  } else {
    enterSlides();
  }
}
function setBossPhaseImage() {
  const bossImg = document.getElementById("bossImg");
  if (!bossImg) return;

  const chapNum = currentChapter + 1;
  const phaseNum = currentPhase + 1;
  const baseName = "boss" + chapNum + "_p" + phaseNum;
  const candidates = [
    baseName + ".png?v=12",
    baseName + ".jpg?v=12",
    baseName + ".jpeg?v=12",
    "boss" + chapNum + ".png?v=12",
    "boss" + chapNum + ".jpg?v=12"
  ];

  let tryIdx = 0;
  bossImg.onerror = function () {
    tryIdx++;
    if (tryIdx < candidates.length) {
      bossImg.src = candidates[tryIdx];
    } else {
      bossImg.onerror = null;
    }
  };
  bossImg.src = candidates[0];
  bossImg.className = "boss-sprite phase-" + phaseNum;

  const phaseAuras = [
    { border: "2px solid #ff9f1c", shadow: "0 0 22px rgba(255, 159, 28, 0.55)", filter: "none" },
    { border: "3px solid #00f5d4", shadow: "0 0 30px rgba(0, 245, 212, 0.85)", filter: "none" },
    { border: "3px solid #c77dff", shadow: "0 0 35px rgba(199, 125, 255, 0.9)", filter: "none" },
    { border: "3px solid #ff003c", shadow: "0 0 42px rgba(255, 0, 60, 1)", filter: "none" }
  ];
  const aura = phaseAuras[currentPhase] || phaseAuras[0];
  bossImg.style.border = aura.border;
  bossImg.style.boxShadow = aura.shadow;
  bossImg.style.filter = aura.filter;
}

function startBattle() {
  currentPhase = 0;
  qIndex = 0;
  bossHp = 100;
  activeStriker = 1;

  const data = chapters[currentChapter];
  playBgm(data.bgmMode || "boss1");

  document.body.classList.add("in-battle");
  hideAllScreens();
  document.getElementById("battleScreen").classList.add("active");

  document.getElementById("bossName").textContent = data.boss || "[BOSS " + (currentChapter + 1) + "/4]";
  setBossPhaseImage();

  const bar = document.getElementById("rosterBar");
  if (bar) {
    bar.innerHTML = "";
    bar.style.display = "none";
  }

  updateBattleUI();
  loadQuestion();
}

function updateBattleUI() {
  const data = chapters[currentChapter];
  const phaseObj = data.phases[currentPhase];
  const overallPhase = currentChapter * 4 + currentPhase + 1;
  const studentName = studentNames[activeStriker - 1]
    ? studentNames[activeStriker - 1].toUpperCase()
    : "STUDENT #" + activeStriker;

  document.getElementById("phaseIndicator").textContent = "PHASE " + (currentPhase + 1) + " / 4 (OVERALL " + overallPhase + " / 16)";
  document.getElementById("bossName").textContent = data.boss || "[BOSS " + (currentChapter + 1) + "/4]";
  document.getElementById("phaseTitleText").textContent = phaseObj ? phaseObj.title : "PHASE " + (currentPhase + 1);
  document.getElementById("bossHpText").textContent = Math.max(0, Math.round(bossHp)) + "%";
  document.getElementById("bossHpBar").style.width = Math.max(0, bossHp) + "%";
   setBossPhaseImage(); 
;

  const heroFighter = document.getElementById("heroFighter");
  if (heroFighter) {
    const customImg = studentAvatars[activeStriker - 1] || "hero.png";
    heroFighter.onerror = function () {
      heroFighter.src = "hero.png";
    };
    heroFighter.src = customImg;
    heroFighter.style.width = "420px";
    heroFighter.style.height = "236px";
    heroFighter.style.maxWidth = "46vw";
    heroFighter.style.maxHeight = "none";
    heroFighter.style.objectFit = "contain";
    heroFighter.style.borderRadius = "14px";
    heroFighter.style.border = "2px solid #00f5d4";
    heroFighter.style.boxShadow = "0 0 28px rgba(0, 245, 212, 0.55)";
    heroFighter.style.background = "rgba(5, 12, 24, 0.85)";
  }
  const fighterLabel = document.querySelector(".fighter-label");
  if (fighterLabel) {
    fighterLabel.textContent = studentName;
    fighterLabel.style.fontSize = "1.2rem";
  }

  document.getElementById("studentCallout").textContent = "⚔️ ACTIVE STRIKER #" + activeStriker + ": " + studentName + " — STEP UP TO ATTACK!";
  document.getElementById("rosterCount").textContent = "STRIKER " + activeStriker + " / 24";
}

function loadQuestion() {
  const data = chapters[currentChapter];
  const phaseObj = data.phases[currentPhase];
  if (!phaseObj || !phaseObj.questions[qIndex]) {
    finishAct();
    return;
  }

  const studentName = studentNames[activeStriker - 1]
    ? studentNames[activeStriker - 1].toUpperCase()
    : "STUDENT #" + activeStriker;

  const qObj = phaseObj.questions[qIndex];
  const qBox = document.getElementById("questionText");
  qBox.innerHTML =
    '<div style="color: #00f5d4; font-size: 0.95rem; letter-spacing: 1px; margin-bottom: 6px;">⚔️ STRIKER #' +
    activeStriker +
    ": <strong>" +
    studentName +
    "</strong>'S QUESTION</div><div>" +
    qObj.q +
    "</div>";

  const grid = document.getElementById("optionsGrid");
  grid.innerHTML = "";

  qObj.opts.forEach(function (optText, idx) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = optText;
    btn.onclick = function () {
      handleAttack(idx, qObj.ans, btn);
    };
    grid.appendChild(btn);
  });
}

function handleAttack(selectedIdx, correctIdx, btnEl) {
  const allBtns = document.querySelectorAll("#optionsGrid .option-btn");
  allBtns.forEach(function (b) {
    b.disabled = true;
  });

  const data = chapters[currentChapter];
  const phaseObj = data.phases[currentPhase];
  const totalInPhase = phaseObj.questions.length;
  const studentName = studentNames[activeStriker - 1] || "Student #" + activeStriker;
  const log = document.getElementById("combatLog");

  if (selectedIdx === correctIdx) {
    btnEl.classList.add("correct");
    const isLastInPhase = qIndex >= totalInPhase - 1;
    const dmg = isLastInPhase ? bossHp : Math.floor(100 / totalInPhase);
    bossHp = Math.max(0, bossHp - dmg);

    const slash = document.getElementById("slashFx");
    const popup = document.getElementById("dmgPopup");
    if (slash) {
      slash.classList.add("active");
      setTimeout(function () {
        slash.classList.remove("active");
      }, 400);
    }
    if (popup) {
      popup.textContent = "-" + dmg + "% CRITICAL!";
      popup.classList.add("show");
      setTimeout(function () {
        popup.classList.remove("show");
      }, 700);
    }

    log.textContent = "💥 " + studentName + " (#" + activeStriker + ") unleashed a CRITICAL SLASH for -" + dmg + "% HP!";

    heroXp = Math.min(100, heroXp + 4);
    document.getElementById("heroXpBar").style.width = heroXp + "%";
    document.getElementById("playerLvl").textContent = Math.floor(heroXp / 25) + 1;

    updateBattleUI();

    setTimeout(function () {
      if (isLastInPhase) {
        showMovieModal(
          "[ " + data.name + " // PHASE " + (currentPhase + 1) + " CLEARED ]",
          phaseObj.cutsceneTitle || "PHASE CLEARED!",
          phaseObj.cutsceneText || "The boss mutates into its next form!",
          currentPhase < 3 ? "[ NEXT PHASE >> ]" : "[ CLAIM VICTORY BADGE >> ]",
          function () {
            if (currentPhase < 3) {
              currentPhase++;
              qIndex = 0;
              bossHp = 100;
              activeStriker++;
              setBossPhaseImage();
              updateBattleUI();
              loadQuestion();
            } else {
              finishAct();
            }
          }
        );
      } else {
        qIndex++;
        activeStriker++;
        updateBattleUI();
        loadQuestion();
      }
    }, 850);
  } else {
    btnEl.classList.add("wrong");
    heroHp = Math.max(20, heroHp - 10);
    document.getElementById("heroHpBar").style.width = heroHp + "%";
    log.textContent = "⚠️ Boss Counter-Attack! " + studentName + " (#" + activeStriker + "), pick another strike!";

    setTimeout(function () {
      allBtns.forEach(function (b) {
        b.disabled = false;
        b.classList.remove("wrong");
      });
    }, 650);
  }
}

function startBattle() {
  currentPhase = 0;
  qIndex = 0;
  bossHp = 100;
  activeStriker = 1;

  const data = chapters[currentChapter];
  playBgm(data.bgmMode || "boss1");

  document.body.classList.add("in-battle");
  hideAllScreens();
  document.getElementById("battleScreen").classList.add("active");

  document.getElementById("bossName").textContent = data.boss || "[BOSS " + (currentChapter + 1) + "/4]";
  const bossImg = document.getElementById("bossImg");
  if (bossImg) {
    bossImg.src = data.img || "boss" + (currentChapter + 1) + ".png";
    bossImg.className = "boss-sprite phase-1";
  }

  const bar = document.getElementById("rosterBar");
  if (bar) {
    bar.innerHTML = "";
    bar.style.display = "none";
  }

  updateBattleUI();
  loadQuestion();
}

function updateBattleUI() {
  const data = chapters[currentChapter];
  const phaseObj = data.phases[currentPhase];
  const overallPhase = currentChapter * 4 + currentPhase + 1;
  const studentName = studentNames[activeStriker - 1]
    ? studentNames[activeStriker - 1].toUpperCase()
    : "STUDENT #" + activeStriker;

  document.getElementById("phaseIndicator").textContent = "PHASE " + (currentPhase + 1) + " / 4 (OVERALL " + overallPhase + " / 16)";
  document.getElementById("bossName").textContent = data.boss || "[BOSS " + (currentChapter + 1) + "/4]";
  document.getElementById("phaseTitleText").textContent = phaseObj ? phaseObj.title : "PHASE " + (currentPhase + 1);
  document.getElementById("bossHpText").textContent = Math.max(0, Math.round(bossHp)) + "%";
  document.getElementById("bossHpBar").style.width = Math.max(0, bossHp) + "%";

     const heroFighter = document.getElementById("heroFighter");
  if (heroFighter) {
    const customImg = studentAvatars[activeStriker - 1] || "hero.png";
    heroFighter.onerror = function () {
      heroFighter.src = "hero.png";
    };
    heroFighter.src = customImg;
    heroFighter.style.width = "420px";
    heroFighter.style.height = "236px";
    heroFighter.style.maxWidth = "46vw";
    heroFighter.style.maxHeight = "none";
    heroFighter.style.objectFit = "contain";
    heroFighter.style.borderRadius = "14px";
    heroFighter.style.border = "2px solid #00f5d4";
    heroFighter.style.boxShadow = "0 0 28px rgba(0, 245, 212, 0.55)";
    heroFighter.style.background = "rgba(5, 12, 24, 0.85)";
  }

  const fighterLabel = document.querySelector(".fighter-label");
  if (fighterLabel) {
    fighterLabel.textContent = studentName;
    fighterLabel.style.fontSize = "1.2rem";
  }

  document.getElementById("studentCallout").textContent = "⚔️ ACTIVE STRIKER #" + activeStriker + ": " + studentName + " — STEP UP TO ATTACK!";
  document.getElementById("rosterCount").textContent = "STRIKER " + activeStriker + " / 24";
}

function loadQuestion() {
  const data = chapters[currentChapter];
  const phaseObj = data.phases[currentPhase];
  if (!phaseObj || !phaseObj.questions[qIndex]) {
    finishAct();
    return;
  }

  const studentName = studentNames[activeStriker - 1]
    ? studentNames[activeStriker - 1].toUpperCase()
    : "STUDENT #" + activeStriker;

  const qObj = phaseObj.questions[qIndex];
  const qBox = document.getElementById("questionText");
  qBox.innerHTML =
    '<div style="color: #00f5d4; font-size: 0.95rem; letter-spacing: 1px; margin-bottom: 6px;">⚔️ STRIKER #' +
    activeStriker +
    ": <strong>" +
    studentName +
    "</strong>'S QUESTION</div><div>" +
    qObj.q +
    "</div>";

  const grid = document.getElementById("optionsGrid");
  grid.innerHTML = "";

  qObj.opts.forEach(function (optText, idx) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = optText;
    btn.onclick = function () {
      handleAttack(idx, qObj.ans, btn);
    };
    grid.appendChild(btn);
  });
}

function handleAttack(selectedIdx, correctIdx, btnEl) {
  const allBtns = document.querySelectorAll("#optionsGrid .option-btn");
  allBtns.forEach(function (b) {
    b.disabled = true;
  });

  const data = chapters[currentChapter];
  const phaseObj = data.phases[currentPhase];
  const totalInPhase = phaseObj.questions.length;
  const studentName = studentNames[activeStriker - 1] || "Student #" + activeStriker;
  const log = document.getElementById("combatLog");

  if (selectedIdx === correctIdx) {
    btnEl.classList.add("correct");
    const isLastInPhase = qIndex >= totalInPhase - 1;
    const dmg = isLastInPhase ? bossHp : Math.floor(100 / totalInPhase);
    bossHp = Math.max(0, bossHp - dmg);

    const slash = document.getElementById("slashFx");
    const popup = document.getElementById("dmgPopup");
    if (slash) {
      slash.classList.add("active");
      setTimeout(function () {
        slash.classList.remove("active");
      }, 400);
    }
    if (popup) {
      popup.textContent = "-" + dmg + "% CRITICAL!";
      popup.classList.add("show");
      setTimeout(function () {
        popup.classList.remove("show");
      }, 700);
    }

    log.textContent = "💥 " + studentName + " (#" + activeStriker + ") unleashed a CRITICAL SLASH for -" + dmg + "% HP!";

    heroXp = Math.min(100, heroXp + 4);
    document.getElementById("heroXpBar").style.width = heroXp + "%";
    document.getElementById("playerLvl").textContent = Math.floor(heroXp / 25) + 1;

    updateBattleUI();

    setTimeout(function () {
      if (isLastInPhase) {
        showMovieModal(
          "[ " + data.name + " // PHASE " + (currentPhase + 1) + " CLEARED ]",
          phaseObj.cutsceneTitle || "PHASE CLEARED!",
          phaseObj.cutsceneText || "The boss mutates into its next form!",
          currentPhase < 3 ? "[ NEXT PHASE >> ]" : "[ CLAIM VICTORY BADGE >> ]",
          function () {
            if (currentPhase < 3) {
              currentPhase++;
              qIndex = 0;
              bossHp = 100;
              activeStriker++;
              const bossImg = document.getElementById("bossImg");
              if (bossImg) bossImg.className = "boss-sprite phase-" + (currentPhase + 1);
              updateBattleUI();
              loadQuestion();
            } else {
              finishAct();
            }
          }
        );
      } else {
        qIndex++;
        activeStriker++;
        updateBattleUI();
        loadQuestion();
      }
    }, 850);
  } else {
    btnEl.classList.add("wrong");
    heroHp = Math.max(20, heroHp - 10);
    document.getElementById("heroHpBar").style.width = heroHp + "%";
    log.textContent = "⚠️ Boss Counter-Attack! " + studentName + " (#" + activeStriker + "), pick another strike!";
setTimeout(function () {
allBtns.forEach(function (b) {
b.disabled = false;
b.classList.remove("wrong");
});
}, 650);
}
}
function finishAct() {
completedActs[currentChapter] = true;
const slot = document.getElementById("slot" + currentChapter);
if (slot) {
slot.classList.remove("locked");
slot.classList.add("unlocked");
const label = slot.querySelector("span");
if (label) label.textContent = "CLEARED";
}
document.body.classList.remove("in-battle");
hideAllScreens();
document.getElementById("hubScreen").classList.add("active");
}
/* =========================================================
WIRE UP ALL BUTTONS IN INDEX.HTML
========================================================= */
document.addEventListener("DOMContentLoaded", function () {
const megaBtn = document.getElementById("megaStartBtn");
if (megaBtn) {
megaBtn.onclick = function () {
openAct(0, true);
};
}
document.querySelectorAll(".jump-btn").forEach(function (btn) {
btn.onclick = function () {
const chap = parseInt(btn.getAttribute("data-chap"), 10) || 0;
openAct(chap, true);
};
});
const prevBtn = document.getElementById("prevSlideBtn");
if (prevBtn) {
prevBtn.onclick = function () {
changeSlide(-1);
};
}
const nextBtn = document.getElementById("nextSlideBtn");
if (nextBtn) {
nextBtn.onclick = function () {
changeSlide(1);
};
}
const theoryHubBtn = document.getElementById("theoryHubBtn");
if (theoryHubBtn) {
theoryHubBtn.onclick = function () {
hideAllScreens();
document.getElementById("hubScreen").classList.add("active");
};
}
const reviewSlidesBtn = document.getElementById("reviewSlidesBtn");
if (reviewSlidesBtn) {
reviewSlidesBtn.onclick = function () {
document.body.classList.remove("in-battle");
hideAllScreens();
document.getElementById("theoryScreen").classList.add("active");
};
}
const bgmBtn = document.getElementById("bgmToggle");
if (bgmBtn) bgmBtn.onclick = toggleBgm;
});
