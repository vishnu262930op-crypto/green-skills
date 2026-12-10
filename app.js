const studentNames = [
  "Akshit", "Danistan", "Durjay", "Goutham", "Gurudharani", "Hanshika",
  "saai sundar", "Mukesh shakti", "Naghul varshan", "sanjeev", "prajna", "uthrashree",
  "vedhika", "kavya", "kaviyazhilini", "sanjushree", "rakshita", "Dhanvanthrika",
  "Theja", "Yugadhithiyan", "Harishpandian", "lakshan Dev", "Vigneshwaren", "sarvesh"
];

const chapters = [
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
        script: "Weapon 3 is Green Careers. All 24 strikers—prepare your blades! Boss 1 has 4 Phases (100% HP each). Students 1 to 6, step up for Phase 1!"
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
          { q: "How does carpooling help the environment?", opts: ["Increases fuel use", "Cuts CO2 emissions per commuter", "Creates more smog", "Wastes tyres"], ans: 1 },
          { q: "Which renewable energy relies on flowing river water?", opts: ["Hydroelectric power", "Thermal coal", "Nuclear", "Biomass"], ans: 0 },
          { q: "FINAL STRIKE: What happens when a nation transitions to clean energy?", opts: ["Air pollution drops and sustainable jobs grow", "Smog increases", "Oxygen disappears", "Fossil fuels double"], ans: 0 }
        ]
      }
    ]
  },
  {
    name: "ACT II",
    bgmMode: "boss2",
    introCutscene: {
      tag: "[ ACT II // MID-MOVIE TWIST ]",
      title: "RISE OF THE TOXIC E-WASTE GOLEM",
      dialogue: "The sky is clear, but the ground begins to shake! Billions of discarded smartphones, leaking batteries, and plastic mountains fuse into the 4-Phase TOXIC E-WASTE GOLEM!"
    },
    slides: [
      {
        badge: "SLIDE 1 OF 3 // THE THREAT",
        title: "THE TOXIC E-WASTE & PLASTIC CRISIS",
        bullets: [
          "E-waste (old phones, batteries, circuit boards) contains toxic lead, mercury, and cadmium.",
          "Burning or dumping e-waste poisons soil, rivers, and human nervous systems.",
          "Single-use plastics choke marine life and take 400+ years to break down."
        ],
        script: "Act II begins! Beneath our cities, dumped electronics and plastics have formed the Toxic E-Waste Golem. Here is how we dismantle it!"
      },
      {
        badge: "SLIDE 2 OF 3 // WEAPON 1",
title: "THE 5Rs & CIRCULAR ECONOMY",
bullets: [
"REFUSE single-use plastics and unnecessary packaging.",
"REDUCE consumption and REUSE items by repairing and refilling.",
"RECYCLE materials and ROT (compost) organic food waste."
],
script: "In a Circular Economy, nothing is wasted—we Refuse, Reduce, Reuse, Recycle, and Compost!"
},
{
badge: "SLIDE 3 OF 3 // WEAPON 2",
title: "WASTE SEGREGATION & E-WASTE CENTERS",
bullets: [
"Green Bin (Wet/Biodegradable): Food peels and garden waste turned into compost.",
"Blue Bin (Dry/Recyclable): Clean paper, metals, glass, and hard plastics.",
"Authorized E-Waste Recyclers safely extract gold, copper, and lithium from old tech."
],
script: "Never mix batteries with regular trash! Students 1 to 6, step up to smash Phase 1 of the Toxic Golem!"
}
],
boss: "[BOSS 2/4] TOXIC E-WASTE GOLEM",
img: "boss2.png",
phases: [
{
title: "PHASE 1: PLASTIC SLUDGE ARMOR",
cutsceneTitle: "PHASE 1 CRUSHED! ACID CORE LEAKING!",
cutsceneText: "The plastic shell shatters! The Golem's battery core overheats into PHASE 2: MERCURY & LEAD SURGE! Students #7 to #12, your turn!",
questions: [
{ q: "What do the 3Rs of waste management stand for?", opts: ["Remove, Replace, Rebuild", "Reduce, Reuse, Recycle", "Refuse, React, Repeat", "Recover, Roast, Release"], ans: 1 },
{ q: "Which waste goes into the Green Dustbin?", opts: ["Broken glass", "Wet biodegradable food waste", "Old batteries", "Plastic bottles"], ans: 1 },
{ q: "What is 'E-waste'?", opts: ["Energy waste", "Discarded electronic devices and batteries", "Earth waste", "Edible waste"], ans: 1 },
{ q: "Which R comes FIRST in the waste hierarchy?", opts: ["Recycle", "Refuse / Reduce", "Landfill", "Burn"], ans: 1 },
{ q: "Why are single-use plastic bags harmful?", opts: ["They dissolve in rain", "They persist for centuries and clog drains/oceans", "They fertilize soil", "They produce oxygen"], ans: 1 },
{ q: "What is composting?", opts: ["Burning leaves", "Turning organic waste into nutrient-rich fertilizer", "Burying plastic", "Dumping trash in rivers"], ans: 1 }
]
},
{
title: "PHASE 2: MERCURY & LEAD SURGE",
cutsceneTitle: "PHASE 2 NEUTRALIZED! LANDFILL TITAN RISES!",
cutsceneText: "Toxic heavy metals contained! The Golem pulls scrap metal from landfills to form PHASE 3: METHANE LANDFILL COLOSSUS! Students #13 to #18, attack!",
questions: [
{ q: "How should discarded smartphones and batteries be disposed of?", opts: ["Burned in open air", "Thrown in regular bins", "Given to authorized e-waste recyclers", "Flushed"], ans: 2 },
{ q: "Which toxic heavy metal is commonly found in old CRT monitors and solder?", opts: ["Lead", "Vitamin C", "Calcium", "Oxygen"], ans: 0 },
{ q: "What does a Circular Economy aim to eliminate?", opts: ["Recycling", "Waste and pollution by keeping materials in use", "Repair shops", "Renewable power"], ans: 1 },
{ q: "Which bin is used for dry recyclable waste like paper and cardboard?", opts: ["Blue Bin", "Red Biohazard Bin", "Food Compost Pit", "River"], ans: 0 },
{ q: "Why is open burning of plastic waste dangerous?", opts: ["It releases toxic dioxins and carcinogens", "It cleans the air", "It creates fresh water", "It cools the Earth"], ans: 0 },
{ q: "What is upcycling?", opts: ["Throwing things away", "Transforming waste materials into higher-value products", "Burning e-waste", "Mining more ore"], ans: 1 }
]
},
{
title: "PHASE 3: METHANE LANDFILL COLOSSUS",
cutsceneTitle: "PHASE 3 SHATTERED! FINAL MELTDOWN!",
cutsceneText: "The landfill armor crumbles! Only the Golem's unstable reactor remains—PHASE 4: TOXIC REACTOR OVERLOAD! Students #19 to #24, finish it!",
questions: [
{ q: "Which greenhouse gas is released when food waste rots in landfills?", opts: ["Methane (CH4)", "Helium", "Neon", "Ozone"], ans: 0 },
{ q: "What is a simple daily swap to refuse single-use plastic?", opts: ["Carrying a reusable steel bottle and cloth bag", "Buying bottled water daily", "Using disposable cutlery", "Double-bagging groceries"], ans: 0 },
{ q: "Which precious metal can be recovered by recycling circuit boards?", opts: ["Gold and copper", "Wood", "Cotton", "Salt"], ans: 0 },
{ q: "What does 'biodegradable' mean?", opts: ["Never breaks down", "Can be decomposed naturally by microorganisms", "Made of heavy metal", "Radioactive"], ans: 1 },
{ q: "Why is waste segregation at home important?", opts: ["It makes recycling and composting efficient", "It mixes toxins with food", "It fills landfills faster", "It wastes water"], ans: 0 },
{ q: "How can schools reduce paper waste?", opts: ["Digital assignments and double-sided printing", "Throwing unused notebooks", "Burning exam papers", "Using plastic sheets"], ans: 0 }
]
},
{
title: "PHASE 4: TOXIC REACTOR OVERLOAD",
cutsceneTitle: "TOXIC E-WASTE GOLEM DESTROYED!",
cutsceneText: "Student #24 strikes the core! The Toxic Golem collapses into clean, recyclable ingots—Chapter II Badge Unlocked!",
questions: [
{ q: "What happens to soil fertility when chemical waste leaks into the ground?", opts: ["Soil becomes toxic and infertile", "Crops grow faster", "Earthworms multiply", "Water becomes pure"], ans: 0 },
{ q: "Which career focuses on recovering valuable materials from discarded tech?", opts: ["E-Waste Recycling Specialist", "Coal Miner", "Logger", "Plastic Dumper"], ans: 0 },
{ q: "What is 'Zero Waste' lifestyle?", opts: ["Sending nothing to landfills through reuse and composting", "Never eating food", "Burning all trash", "Buying new items daily"], ans: 0 },
{ q: "Why should rechargeable batteries be used instead of disposable ones?", opts: ["They reduce toxic battery waste", "They cost more pollution", "They leak faster", "They cannot be reused"], ans: 0 },
{ q: "What is vermicomposting?", opts: ["Using earthworms to turn organic waste into rich compost", "Melting plastic", "Filtering ocean water", "Burning wood"], ans: 0 },
{ q: "FINAL STRIKE: How does recycling aluminum cans save energy?", opts: ["Saves up to 95% of the energy needed to make new cans from ore", "Uses twice as much power", "Creates more mining waste", "Has no benefit"], ans: 0 }
]
}
]
},
{
name: "ACT III",
bgmMode: "boss3",
introCutscene: {
tag: "[ ACT III // DARKEST HOUR ]",
title: "THE OCEANS DRY UP: DROUGHT LEVIATHAN",
dialogue: "Even with clean air and zero waste, centuries of deforestation and groundwater depletion have summoned the 4-Phase DROUGHT LEVIATHAN! Rivers turn to dust unless we restore Earth's ecosystems!"
},
slides: [
{
badge: "SLIDE 1 OF 3 // THE THREAT",
title: "WATER SCARCITY & DEFORESTATION",
bullets: [
"Only 1% of Earth's water is easily accessible freshwater for drinking and farming.",
"Deforestation destroys biodiversity, causes soil erosion, and increases floods.",
"Over-pumping borewells drains underground water tables."
],
script: "Act III! Without forests and groundwater, the Drought Leviathan turns fertile land into desert. Let's learn how to restore water and trees!"
},
{
badge: "SLIDE 2 OF 3 // WEAPON 1",
title: "RAINWATER HARVESTING & SMART WATER",
bullets: [
"Rooftop Rainwater Harvesting channels monsoon rain directly into groundwater recharge pits.",
"Drip Irrigation delivers water drop-by-drop to plant roots, saving up to 60% water.",
"Watershed management and check dams revive dry village wells."
],
script: "Rainwater harvesting refills underground aquifers, while drip irrigation saves 60% of agricultural water!"
},
{
badge: "SLIDE 3 OF 3 // WEAPON 2",
title: "AFFORESTATION & ECOSYSTEM RESTORATION",
bullets: [
"Afforestation means planting native trees on barren land to rebuild habitats.",
"Tree roots bind soil together, preventing landslides and retaining rainwater.",
"Urban green belts absorb CO2 and cool hot cities by several degrees."
],
script: "Native trees are Earth's natural water sponges and carbon sinks. Students 1 to 6, charge into Phase 1!"
}
],
boss: "[BOSS 3/4] DROUGHT LEVIATHAN",
img: "boss3.png",
phases: [
{
title: "PHASE 1: SCORCHED EARTH DESERT",
cutsceneTitle: "PHASE 1 BROKEN! MONSOON SPARKS!",
cutsceneText: "Groundwater pits open! Furious, the Leviathan boils the lakes into PHASE 2: EVAPORATION HEATWAVE! Students #7 to #12, step up!",
questions: [
{ q: "Which technique collects rooftop rain to recharge underground water tables?", opts: ["Rainwater harvesting", "Paving roads", "Deforestation", "Over-pumping"], ans: 0 },
{ q: "How much water can Drip Irrigation save compared to flood irrigation?", opts: ["5%", "Up to 60%", "0%", "It wastes water"], ans: 1 },
{ q: "What is Afforestation?", opts: ["Cutting down forests", "Planting trees on barren land to create a forest", "Building factories", "Mining sand"], ans: 1 },
{ q: "How do tree roots prevent soil erosion?", opts: ["They bind topsoil together", "They wash soil away", "They dry the earth", "They burn roots"], ans: 0 },
{ q: "What percentage of Earth's water is fresh and accessible for human use?", opts: ["50%", "About 1%", "90%", "25%"], ans: 1 },
{ q: "Why are forests called 'Carbon Sinks'?", opts: ["They release coal", "Trees absorb CO2 during photosynthesis", "They create smog", "They block wind"], ans: 1 }
]
},
{
title: "PHASE 2: EVAPORATION HEATWAVE",
cutsceneTitle: "PHASE 2 COOLED! FOREST ROOTS SPREAD!",
cutsceneText: "The heatwave subsides! The Leviathan summons dust storms in PHASE 3: DUST BOWL SANDSTORM! Students #13 to #18, hold fast!",
questions: [
{ q: "What is an 'Urban Heat Island'?", opts: ["A tropical beach", "Cities becoming much hotter than surrounding rural areas due to concrete and lack of trees", "A volcanic island", "A solar farm"], ans: 1 },
{ q: "How do urban green belts help cities?", opts: ["Cool air temperatures, filter dust, and absorb CO2", "Increase traffic", "Cause droughts", "Block sunlight completely"], ans: 0 },
{ q: "What is Watershed Management?", opts: ["Wasting river water", "Conserving soil and water across a drainage basin using check dams", "Draining lakes", "Cutting riverbanks"], ans: 1 },
{ q: "Why should we plant NATIVE tree species instead of invasive ones?", opts: ["Native trees support local wildlife and need less extra water", "Invasive trees are always better", "Native trees never grow", "They poison soil"], ans: 0 },
{ q: "What is 'Greywater' in household conservation?", opts: ["Sewage toilet water", "Gently used water from sinks/showers that can be reused for gardening", "Ocean saltwater", "Acid rain"], ans: 1 },
{ q: "How does mulching soil help farmers save water?", opts: ["Reduces evaporation from soil surface", "Dries out roots", "Kills crops", "Increases weeds"], ans: 0 }
]
},
{
title: "PHASE 3: DUST BOWL SANDSTORM",
cutsceneTitle: "PHASE 3 DISPELLED! FINAL DESPERATION!",
cutsceneText: "The sandstorm clears! Cornered, the Leviathan unleashes PHASE 4: SOLAR FLARE DROUGHT! Students #19 to #24, unleash the final torrent!",
questions: [
{ q: "What is biodiversity?", opts: ["Only one type of crop", "The variety of all living plants, animals, and microorganisms in an ecosystem", "Concrete buildings", "Plastic varieties"], ans: 1 },
{ q: "How does deforestation increase the risk of floods?", opts: ["Without tree roots and leaves, rainwater rushes off bare soil rapidly", "Trees cause floods", "Soil absorbs more water without trees", "Rivers dry up"], ans: 0 },
{ q: "Which daily habit saves the most household water?", opts: ["Turning off taps while brushing and fixing leaks", "Hosing down driveways daily", "Running half-empty washing machines", "Taking 45-minute showers"], ans: 0 },
{ q: "What is organic farming?", opts: ["Using heavy synthetic pesticides", "Farming with natural compost, bio-fertilizers, and crop rotation", "Burning fields", "Hydroponics only"], ans: 1 },
{ q: "Why are wetlands and mangroves vital coastal ecosystems?", opts: ["They protect coasts from storm surges and filter water", "They are useless swamps", "They increase pollution", "They cause tsunamis"], ans: 0 },
{ q: "What is Reforestation?", opts: ["Replanting trees in a forest area that was cut down or burned", "Building malls in forests", "Mining coal", "Paving parks"], ans: 0 }
]
},
{
title: "PHASE 4: SOLAR FLARE DROUGHT",
cutsceneTitle: "DROUGHT LEVIATHAN DEFEATED!",
cutsceneText: "Student #24's strike brings down the rain! Dry riverbeds overflow with crystal water and green forests bloom—Chapter III Badge Unlocked!",
questions: [
{ q: "What is sustainable agriculture?", opts: ["Depleting soil for quick profit", "Producing food while protecting soil, water, and future generations", "Using toxic chemicals", "Cutting forests for cattle"], ans: 0 },
{ q: "How do check dams help villages?", opts: ["Slow down rainwater runoff so it percolates into wells", "Block drinking water", "Cause erosion", "Create smog"], ans: 0 },
{ q: "What role do bees and pollinators play in ecosystems?", opts: ["Pollinate crops and wild plants essential for food production", "Destroy forests", "Pollute rivers", "Eat solar panels"], ans: 0 },
{ q: "Why is soil health critical for climate change?", opts: ["Healthy soil stores massive amounts of carbon", "Soil has no connection to climate", "Dead soil grows better food", "Concrete is healthier"], ans: 0 },
{ q: "What is agroforestry?", opts: ["Integrating trees and shrubs into crop and livestock farming", "Cutting all farm trees", "Mining in forests", "Plastic greenhouses only"], ans: 0 },
{ q: "FINAL STRIKE: When forests and rivers thrive, what happens to Neo-Terra?", opts: ["Biodiversity rebounds, climate stabilizes, and communities prosper", "Droughts worsen", "Air turns toxic", "Oceans vanish"], ans: 0 }
]
}
]
},
{
name: "ACT IV",
bgmMode: "boss4",
introCutscene: {
tag: "[ ACT IV // GRAND MOVIE FINALE ]",
title: "THE FINAL CALAMITY: VOID MELTDOWN TITAN",
dialogue: "All three elemental scourges merge into one ultimate god of destruction—the Level 999 VOID MELTDOWN TITAN! If it reaches 100% power, Earth's climate tips forever. Class 9, unite all your Green Skills for the Final Battle!"
},
slides: [
{
badge: "SLIDE 1 OF 3 // THE ULTIMATE THREAT",
title: "CLIMATE TIPPING POINTS & THE VOID TITAN",
bullets: [
"Combining fossil fuels, plastic pollution, and deforestation accelerates global climate change.",
"Melting glaciers, rising sea levels, and extreme heatwaves threaten every continent.",
"Only unified global action and Sustainable Development Goals (SDGs) can stop the Titan."
],
script: "This is the climax of our movie! The Void Meltdown Titan combines every environmental crisis into one. Let's review our ultimate Green Skills!"
},
{
badge: "SLIDE 2 OF 3 // ULTIMATE WEAPON 1",
title: "UN SUSTAINABLE DEVELOPMENT GOALS (SDGs)",
bullets: [
"SDG 7: Affordable and Clean Energy for all.",
"SDG 12: Responsible Consumption and Production (Circular Economy).",
"SDG 13: Climate Action & SDG 15: Life on Land."
],
script: "The United Nations 17 SDGs give humanity a battle blueprint—clean energy, responsible consumption, and urgent climate action!"
},
{
badge: "SLIDE 3 OF 3 // ULTIMATE WEAPON 2",
title: "YOUTH LEADERSHIP & GREEN INNOVATION",
bullets: [
"Green buildings use natural ventilation, rainwater harvesting, and rooftop solar.",
"Eco-clubs, youth innovators, and green entrepreneurs drive community change.",
"Every daily choice—energy, water, waste, and transport—shapes Neo-Terra's future."
],
script: "You are the generation that saves Neo-Terra! All 24 students—prepare for the Final 4-Phase Raid! Students 1 to 6, charge!"
}
],
boss: "[FINAL BOSS 4/4] VOID MELTDOWN TITAN",
img: "boss4.png",
phases: [
{
title: "PHASE 1: MELTDOWN REACTOR SHIELD",
cutsceneTitle: "PHASE 1 PIERCED! TITAN OVERCLOCKS!",
cutsceneText: "The outer reactor cracks! The Void Titan draws dark energy from climate denial into PHASE 2: GLACIER COLLAPSE STORM! Students #7 to #12, advance!",
questions: [
{ q: "How many Sustainable Development Goals (SDGs) were adopted by the United Nations?", opts: ["5", "10", "17", "50"], ans: 2 },
{ q: "Which UN SDG focuses specifically on 'Climate Action'?", opts: ["SDG 13", "SDG 1", "SDG 4", "SDG 8"], ans: 0 },
{ q: "What is a 'Green Building'?", opts: ["A building painted green", "A structure designed to save energy, water, and materials across its lifecycle", "A tent", "A coal factory"], ans: 1 },
{ q: "Why are melting polar glaciers dangerous for coastal cities?", opts: ["They cause global sea levels to rise", "They cool the oceans too much", "They create fresh farmland", "They stop rain"], ans: 0 },
{ q: "Which UN SDG covers 'Affordable and Clean Energy'?", opts: ["SDG 7", "SDG 2", "SDG 16", "SDG 10"], ans: 0 },
{ q: "What does 'Sustainability' mean?", opts: ["Meeting present needs without compromising future generations' ability to meet theirs", "Using all resources today", "Stopping all technology", "Ignoring nature"], ans: 0 }
]
},
{
title: "PHASE 2: GLACIER COLLAPSE STORM",
cutsceneTitle: "PHASE 2 SHATTERED! CORE UNSTABLE!",
cutsceneText: "The polar storm calms! The Titan enters berserk mode—PHASE 3: OMEGA GREENHOUSE SINGULARITY! Students #13 to #18, stand strong!",
questions: [
{ q: "Which international treaty aims to limit global warming well below 2°C (ideally 1.5°C)?", opts: ["The Paris Agreement", "The Moon Treaty", "The Silk Road Pact", "The Coal Accord"], ans: 0 },
{ q: "What is 'Net Zero' emissions?", opts: ["Balancing emitted greenhouse gases with an equal amount removed from the atmosphere", "Producing infinite CO2", "Shutting down all hospitals", "Cutting all trees"], ans: 0 },
{ q: "Which UN SDG focuses on 'Responsible Consumption and Production'?", opts: ["SDG 12", "SDG 3", "SDG 5", "SDG 9"], ans: 0 },
{ q: "How do green entrepreneurs help the planet?", opts: ["Create eco-friendly products, clean tech, and recycling startups", "Open new coal mines", "Sell single-use plastics", "Pollute rivers"], ans: 0 },
{ q: "Why is environmental education in schools crucial?", opts: ["Empowers young citizens with Green Skills to solve real-world problems", "It has no purpose", "Only scientists need it", "It wastes paper"], ans: 0 },
{ q: "What is eco-tourism?", opts: ["Responsible travel to natural areas that conserves the environment and supports local people", "Littering in national parks", "Hunting endangered animals", "Building hotels on coral reefs"], ans: 0 }
]
},
{
title: "PHASE 3: OMEGA GREENHOUSE SINGULARITY",
cutsceneTitle: "PHASE 3 OBLITERATED! FINAL FORM!",
cutsceneText: "Only 1% of the Void Titan's core remains! It unleashes PHASE 4: GENESIS REBOOT — THE FINAL STRIKE! Students #19 to #24, end this movie in glory!",
questions: [
{ q: "Which gas layer in the upper atmosphere protects life from harmful UV radiation?", opts: ["The Ozone Layer", "Carbon monoxide", "Methane", "Smog"], ans: 0 },
{ q: "What is 'Life Cycle Assessment' (LCA) of a product?", opts: ["Evaluating environmental impacts from raw material extraction to disposal", "Checking the price tag", "Counting advertisements", "Testing battery speed only"], ans: 0 },
{ q: "How can students lead Green Skills in their own school?", opts: ["Start eco-clubs, audit energy/water use, and run zero-waste drives", "Leave taps running", "Throw plastic on the field", "Ignore recycling bins"], ans: 0 },
{ q: "What is greenwashing?", opts: ["Companies making false or exaggerated claims about being eco-friendly", "Cleaning solar panels", "Planting trees", "Rainwater harvesting"], ans: 0 },
{ q: "Which UN SDG protects 'Life Below Water' (oceans and marine ecosystems)?", opts: ["SDG 14", "SDG 1", "SDG 6", "SDG 11"], ans: 0 },
{ q: "Why is community participation essential for Green Skills?", opts: ["Lasting environmental change requires everyone working together", "One person can do everything alone", "Governments forbid citizens from helping", "Nature fixes itself instantly"], ans: 0 }
]
},
{
title: "PHASE 4: GENESIS REBOOT — FINAL STRIKE",
cutsceneTitle: "🎬 MOVIE FINALE: NEO-TERRA SAVED!",
cutsceneText: "ALL 16 PHASES CLEARED! With Student #24's ultimate blow, the Void Meltdown Titan dissolves into a radiant aurora. Clean wind turbines spin, rivers sparkle, and Class 9 is crowned S-Rank Guardians of Earth!",
questions: [
{ q: "What are the three pillars of Sustainable Development?", opts: ["Economy, Society, and Environment", "Coal, Oil, and Gas", "Plastic, Metal, and Glass", "Cars, Planes, and Ships"], ans: 0 },
{ q: "How does circular design change how electronics are built?", opts: ["Devices are modular, repairable, and easy to recycle", "Devices are glued shut to be thrown away", "Devices use toxic lead", "Devices cannot be upgraded"], ans: 0 },
{ q: "Which transport shift cuts both urban smog and carbon emissions?", opts: ["Electric public transit powered by renewable grids", "More diesel trucks", "Private jets", "Idling cars"], ans: 0 },
{ q: "What is the greatest superpower of Green Skills?", opts: ["Turning environmental challenges into sustainable jobs and a healthy planet", "Increasing pollution", "Depleting water", "Burning forests"], ans: 0 },
{ q: "Who is responsible for building a sustainable future?", opts: ["Every student, citizen, scientist, and leader working together", "Nobody", "Only people in 2100", "Robots alone"], ans: 0 },
{ q: "ULTIMATE FINALE STRIKE: Are Class 9 Hunters ready to apply Green Skills in real life?", opts: ["YES — FOR A CLEAN, GREEN, SUSTAINABLE EARTH!", "No", "Maybe later", "Never"], ans: 0 }
]
}
]
}
];
let currentChapter = 0;
let currentSlide = 0;
let currentPhase = 0;
let qIndex = 0;
let bossHp = 100;
let heroHp = 100;
let playerLvl = 1;
let pendingCutsceneAction = null;
/* =========================================================
WEB AUDIO BGM & CINEMATIC SFX ENGINE
========================================================= */
let audioCtx = null;
let bgmTimer = null;
let bgmEnabled = true;
let stepIndex = 0;
const bgmTracks = {
hub:   { tempo: 260, wave: "sine",     notes: [261.6, 329.6, 392.0, 493.9, 523.3, 493.9, 392.0, 329.6] },
boss1: { tempo: 155, wave: "sawtooth", notes: [146.8, 146.8, 174.6, 146.8, 220.0, 196.0, 174.6, 164.8] },
boss2: { tempo: 170, wave: "square",   notes: [110.0, 110.0, 130.8, 103.8, 110.0, 146.8, 130.8, 98.0]  },
boss3: { tempo: 140, wave: "sawtooth", notes: [164.8, 246.9, 196.0, 246.9, 261.6, 246.9, 196.0, 185.0] },
boss4: { tempo: 120, wave: "sawtooth", notes: [130.8, 196.0, 155.6, 196.0, 207.7, 196.0, 155.6, 146.8] }
};
function initAudio() {
try {
if (!audioCtx) {
const AC = window.AudioContext || window.webkitAudioContext;
if (AC) audioCtx = new AC();
}
if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
} catch (e) {}
}
function stopBgm() {
if (bgmTimer) {
clearInterval(bgmTimer);
bgmTimer = null;
}
}
function playBgm(trackName) {
stopBgm();
if (!bgmEnabled) return;
initAudio();
if (!audioCtx) return;
const track = bgmTracks[trackName] || bgmTracks.hub;
stepIndex = 0;
bgmTimer = setInterval(function () {
if (!bgmEnabled || !audioCtx) return;
try {
const freq = track.notes[stepIndex % track.notes.length];
stepIndex++;
const osc = audioCtx.createOscillator();
const gain = audioCtx.createGain();
osc.type = track.wave;
osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + (track.tempo / 1000) * 0.9);
osc.connect(gain);
gain.connect(audioCtx.destination);
osc.start();
osc.stop(audioCtx.currentTime + (track.tempo / 1000) * 0.9);
} catch (e) {}
}, track.tempo);
}
function toggleAudio() {
bgmEnabled = !bgmEnabled;
const btn = document.getElementById("bgmToggle");
if (btn) btn.textContent = bgmEnabled ? "🔊 BGM: ON" : "🔇 BGM: OFF";
if (bgmEnabled) {
const inBattle = document.body.classList.contains("in-battle");
playBgm(inBattle ? chapters[currentChapter].bgmMode : "hub");
} else {
stopBgm();
}
}
function playSfx(type) {
if (!bgmEnabled) return;
initAudio();
if (!audioCtx) return;
try {
const osc = audioCtx.createOscillator();
const gain = audioCtx.createGain();
const now = audioCtx.currentTime;
if (type === "slash") {
osc.type = "sawtooth";
osc.frequency.setValueAtTime(680, now);
osc.frequency.exponentialRampToValueAtTime(95, now + 0.28);
gain.gain.setValueAtTime(0.2, now);
gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
} else if (type === "hurt") {
osc.type = "square";
osc.frequency.setValueAtTime(140, now);
osc.frequency.linearRampToValueAtTime(70, now + 0.32);
gain.gain.setValueAtTime(0.18, now);
gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
} else if (type === "phase") {
osc.type = "triangle";
osc.frequency.setValueAtTime(330, now);
osc.frequency.setValueAtTime(440, now + 0.12);
osc.frequency.setValueAtTime(660, now + 0.24);
gain.gain.setValueAtTime(0.18, now);
gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
} else if (type === "win") {
osc.type = "triangle";
osc.frequency.setValueAtTime(440, now);
osc.frequency.setValueAtTime(554.4, now + 0.12);
osc.frequency.setValueAtTime(659.3, now + 0.24);
osc.frequency.setValueAtTime(880, now + 0.36);
gain.gain.setValueAtTime(0.2, now);
gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
}
osc.connect(gain);
gain.connect(audioCtx.destination);
osc.start(now);
osc.stop(now + 0.7);
} catch (e) {}
}
/* =========================================================
SCREEN & MOVIE CUTSCENE ENGINE
========================================================= */
function triggerFlash(isDanger) {
const flash = document.getElementById("screenFlash");
flash.className = "screen-flash";
void flash.offsetWidth;
flash.classList.add(isDanger ? "danger-flash" : "active");
}
function showCutscene(tag, title, dialogue, onContinue) {
document.getElementById("sceneTag").textContent = tag;
document.getElementById("sceneTitle").textContent = title;
document.getElementById("sceneDialogue").textContent = dialogue;
pendingCutsceneAction = onContinue;
document.getElementById("cutsceneModal").classList.add("active");
}
function closeCutscene() {
document.getElementById("cutsceneModal").classList.remove("active");
if (typeof pendingCutsceneAction === "function") {
const fn = pendingCutsceneAction;
pendingCutsceneAction = null;
fn();
}
}
function hideAllScreens() {
document.querySelectorAll(".screen").forEach(function (s) {
s.classList.remove("active");
});
}
function openAct(chapIdx) {
currentChapter = chapIdx;
const chap = chapters[chapIdx];
playBgm("hub");
showCutscene(
chap.introCutscene.tag,
chap.introCutscene.title,
chap.introCutscene.dialogue,
function () {
openBriefing(chapIdx);
}
);
}
function openBriefing(chapIdx) {
currentChapter = chapIdx;
currentSlide = 0;
document.body.classList.remove("in-battle");
hideAllScreens();
document.getElementById("theoryScreen").classList.add("active");
renderSlide();
}
function renderSlide() {
const chap = chapters[currentChapter];
const slide = chap.slides[currentSlide];
const total = chap.slides.length;
document.getElementById("theoryTag").textContent = "[ " + chap.name + " // SLIDE " + (currentSlide + 1) + " OF " + total + " ]";
document.getElementById("slideSubtitle").textContent = slide.badge;
document.getElementById("slideTitle").textContent = slide.title;
document.getElementById("speakerScript").textContent = '"' + slide.script + '"';
const ul = document.getElementById("slideBullets");
ul.innerHTML = "";
slide.bullets.forEach(function (text) {
const li = document.createElement("li");
li.textContent = text;
ul.appendChild(li);
});
const dots = document.getElementById("slideDots");
dots.innerHTML = "";
for (let i = 0; i < total; i++) {
const d = document.createElement("span");
d.className = i === currentSlide ? "dot active" : "dot";
dots.appendChild(d);
}
document.getElementById("prevSlideBtn").style.visibility = currentSlide === 0 ? "hidden" : "visible";
const nextBtn = document.getElementById("nextSlideBtn");
if (currentSlide === total - 1) {
nextBtn.textContent = "[ ENTER 4-PHASE BOSS RAID >> ]";
nextBtn.classList.add("fight-btn");
} else {
nextBtn.textContent = "NEXT SLIDE >";
nextBtn.classList.remove("fight-btn");
}
}
function changeSlide(dir) {
const total = chapters[currentChapter].slides.length;
if (currentSlide + dir >= total) {
startBattle();
return;
}
currentSlide = Math.max(0, currentSlide + dir);
renderSlide();
}
/* =========================================================
   4-PHASE (100% -> 0% EACH) & 24-STUDENT COMBAT SYSTEM
   ========================================================= */
let activeStriker = 1;
let completedActs = [false, false, false, false];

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

  continueBtn.onclick = () => {
    modal.classList.remove("active");
    modal.style.display = "none";
    if (onDone) onDone();
  };
}

function openAct(chapIdx, showMovie = false) {
  currentChapter = chapIdx;
  currentSlide = 0;
  const data = chapters[chapIdx];
  if (typeof playBgm === "function") playBgm(data.bgmMode || "briefing");

  const enterSlides = () => {
    hideAllScreens();
    document.getElementById("theoryScreen").classList.add("active");
    if (typeof renderSlide === "function") renderSlide();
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

function startBattle() {
  currentPhase = 0;
  qIndex = 0;
  bossHp = 100;
  activeStriker = 1;

  const data = chapters[currentChapter];
  if (typeof playBgm === "function") playBgm(data.bgmMode || "boss1");

  document.body.classList.add("in-battle");
  hideAllScreens();
  document.getElementById("battleScreen").classList.add("active");

  document.getElementById("bossName").textContent = data.boss || `[BOSS ${currentChapter + 1}/4]`;
  const bossImg = document.getElementById("bossImg");
  if (bossImg) {
    bossImg.src = data.img || `boss${currentChapter + 1}.png`;
    bossImg.className = "boss-sprite phase-1";
  }

  buildRosterBar();
  updateBattleUI();
  loadQuestion();
}

function buildRosterBar() {
  const bar = document.getElementById("rosterBar");
  if (!bar) return;
  bar.innerHTML = "";
  for (let i = 1; i <= 24; i++) {
    const chip = document.createElement("span");
    const name = (typeof studentNames !== "undefined" && studentNames[i - 1]) ? studentNames[i - 1] : `Student ${i}`;
    chip.className = "roster-chip" + (i === activeStriker ? " active" : "");
    chip.id = `strikerChip${i}`;
    chip.textContent = `#${i} ${name}`;
    bar.appendChild(chip);
  }
}

function updateBattleUI() {
  const data = chapters[currentChapter];
  const phaseObj = data.phases[currentPhase];
  const overallPhase = currentChapter * 4 + currentPhase + 1;
  const studentName = (typeof studentNames !== "undefined" && studentNames[activeStriker - 1])
    ? studentNames[activeStriker - 1].toUpperCase()
    : `STUDENT #${activeStriker}`;

  document.getElementById("phaseIndicator").textContent = `PHASE ${currentPhase + 1} / 4 (OVERALL ${overallPhase} / 16)`;
  document.getElementById("bossName").textContent = data.boss || `[BOSS ${currentChapter + 1}/4]`;
  document.getElementById("phaseTitleText").textContent = phaseObj ? phaseObj.title : `PHASE ${currentPhase + 1}`;
  document.getElementById("bossHpText").textContent = `${Math.max(0, Math.round(bossHp))}%`;
  document.getElementById("bossHpBar").style.width = `${Math.max(0, bossHp)}%`;

  document.getElementById("studentCallout").textContent = `⚔️ ACTIVE STRIKER #${activeStriker}: ${studentName} — STEP UP TO ATTACK!`;
  document.getElementById("rosterCount").textContent = `STRIKER ${activeStriker} / 24`;

  for (let i = 1; i <= 24; i++) {
    const chip = document.getElementById(`strikerChip${i}`);
    if (!chip) continue;
    chip.classList.toggle("active", i === activeStriker);
    chip.classList.toggle("done", i < activeStriker);
  }
}

function loadQuestion() {
  const data = chapters[currentChapter];
  const phaseObj = data.phases[currentPhase];
  if (!phaseObj || !phaseObj.questions[qIndex]) {
    finishAct();
    return;
  }

  const qObj = phaseObj.questions[qIndex];
  document.getElementById("questionText").textContent = qObj.q;

  const grid = document.getElementById("optionsGrid");
  grid.innerHTML = "";

  qObj.opts.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = optText;
    btn.onclick = () => handleAttack(idx, qObj.ans, btn);
    grid.appendChild(btn);
  });
}

function handleAttack(selectedIdx, correctIdx, btnEl) {
  const allBtns = document.querySelectorAll("#optionsGrid .option-btn");
  allBtns.forEach(b => (b.disabled = true));

  const data = chapters[currentChapter];
  const phaseObj = data.phases[currentPhase];
  const totalInPhase = phaseObj.questions.length;
  const studentName = (typeof studentNames !== "undefined" && studentNames[activeStriker - 1])
    ? studentNames[activeStriker - 1]
    : `Student #${activeStriker}`;
  const log = document.getElementById("combatLog");

  if (selectedIdx === correctIdx) {
    btnEl.classList.add("correct");
    const isLastInPhase = qIndex >= totalInPhase - 1;
    const dmg = isLastInPhase ? bossHp : Math.floor(100 / totalInPhase);
    bossHp = Math.max(0, bossHp - dmg);

    // Visual slash & damage popup
    const slash = document.getElementById("slashFx");
    const popup = document.getElementById("dmgPopup");
    if (slash) {
      slash.classList.add("active");
      setTimeout(() => slash.classList.remove("active"), 400);
    }
    if (popup) {
      popup.textContent = `-${dmg}% CRITICAL!`;
      popup.classList.add("show");
      setTimeout(() => popup.classList.remove("show"), 700);
    }

    log.textContent = `💥 ${studentName} (#${activeStriker}) unleashed a CRITICAL SLASH for -${dmg}% HP!`;

    // Update Squad XP & Level
    if (typeof heroXp !== "undefined") {
      heroXp = Math.min(100, heroXp + 4);
      document.getElementById("heroXpBar").style.width = `${heroXp}%`;
      document.getElementById("playerLvl").textContent = Math.floor(heroXp / 25) + 1;
    }

    updateBattleUI();

    setTimeout(() => {
      if (isLastInPhase) {
        // Show phase transition cutscene
        showMovieModal(
          `[ ${data.name} // PHASE ${currentPhase + 1} CLEARED ]`,
          phaseObj.cutsceneTitle || "PHASE CLEARED!",
          phaseObj.cutsceneText || "The boss mutates into its next form!",
          currentPhase < 3 ? "[ NEXT PHASE >> ]" : "[ CLAIM VICTORY BADGE >> ]",
          () => {
            if (currentPhase < 3) {
              currentPhase++;
              qIndex = 0;
              bossHp = 100;
              activeStriker++;
              const bossImg = document.getElementById("bossImg");
              if (bossImg) bossImg.className = `boss-sprite phase-${currentPhase + 1}`;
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
    if (typeof heroHp !== "undefined") {
      heroHp = Math.max(20, heroHp - 10);
      document.getElementById("heroHpBar").style.width = `${heroHp}%`;
    }
    log.textContent = `⚠️ Boss Counter-Attack! ${studentName} (#${activeStriker}), pick another strike!`;

    setTimeout(() => {
      allBtns.forEach(b => {
        b.disabled = false;
        b.classList.remove("wrong");
      });
    }, 650);
  }
}

function finishAct() {
  completedActs[currentChapter] = true;
  const slot = document.getElementById(`slot${currentChapter}`);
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
document.addEventListener("DOMContentLoaded", () => {
  const megaBtn = document.getElementById("megaStartBtn");
  if (megaBtn) megaBtn.onclick = () => openAct(0, true);

  document.querySelectorAll(".jump-btn").forEach(btn => {
    btn.onclick = () => {
      const chap = parseInt(btn.getAttribute("data-chap"), 10) || 0;
      openAct(chap, true);
    };
  });

  const prevBtn = document.getElementById("prevSlideBtn");
  if (prevBtn) prevBtn.onclick = () => changeSlide(-1);

  const nextBtn = document.getElementById("nextSlideBtn");
  if (nextBtn) nextBtn.onclick = () => changeSlide(1);

  const theoryHubBtn = document.getElementById("theoryHubBtn");
  if (theoryHubBtn) {
    theoryHubBtn.onclick = () => {
      hideAllScreens();
      document.getElementById("hubScreen").classList.add("active");
    };
  }

  const reviewSlidesBtn = document.getElementById("reviewSlidesBtn");
  if (reviewSlidesBtn) {
    reviewSlidesBtn.onclick = () => {
      document.body.classList.remove("in-battle");
      hideAllScreens();
      document.getElementById("theoryScreen").classList.add("active");
    };
  }

  const bgmBtn = document.getElementById("bgmToggle");
  if (bgmBtn) {
    bgmBtn.onclick = () => {
      if (typeof toggleBgm === "function") {
        toggleBgm();
      } else {
        const isOn = bgmBtn.textContent.includes("ON");
        bgmBtn.textContent = isOn ? "🔇 BGM: OFF" : "🔊 BGM: ON";
      }
    };
  }
});
