const chapters = [
  {
    tag: "[ MISSION BRIEFING // CHAPTER I OF III ]",
    title: "RENEWABLE ENERGY & GREEN ECONOMY",
    intro: "Fossil fuels release harmful greenhouse gases. Green Skills replace dirty energy with clean, sustainable power.",
    points: [
      {
        heading: "01. Green Economy",
        body: "An economy that improves human well-being and social equity while significantly reducing environmental risks and carbon emissions."
      },
      {
        heading: "02. Solar & Wind Power",
        body: "Clean, renewable sources that generate electricity without burning coal or diesel, directly preventing air pollution and smog."
      },
      {
        heading: "03. Green Jobs",
        body: "Careers in solar panel installation, wind turbine maintenance, and energy auditing that help protect the biosphere."
      }
    ],
    boss: "[BOSS 1/3] LEVEL 99 SMOG HYDRA",
    img: "boss1.png",
    questions: [
      {
        q: "Which energy source produces zero direct greenhouse gas emissions during electricity generation?",
        opts: ["Coal thermal power", "Solar photovoltaic panels", "Diesel generators", "Natural gas turbines"],
        ans: 1
      },
      {
        q: "What is the main goal of transitioning to a Green Economy?",
        opts: ["Maximizing fossil fuel extraction", "Reducing carbon emissions while improving human well-being", "Increasing single-use plastics", "Clearing forests for factories"],
        ans: 1
      }
    ]
  },
  {
    tag: "[ MISSION BRIEFING // CHAPTER II OF III ]",
    title: "WASTE MANAGEMENT & CIRCULAR ECONOMY",
    intro: "Modern cities generate tons of plastic and electronic waste. Responsible resource habits stop toxic soil and water contamination.",
    points: [
      {
        heading: "01. The 3Rs Principle",
        body: "Reduce consumption first, Reuse items multiple times, and Recycle materials so raw resources stay in circulation."
      },
      {
        heading: "02. E-Waste Hazards",
        body: "Old phones, batteries, and circuit boards contain toxic lead and mercury—they must go to certified e-waste recyclers, never landfills."
      },
      {
        heading: "03. Waste Segregation",
        body: "Separating wet biodegradable waste (for composting) from dry recyclable waste keeps neighborhoods clean and reduces methane."
      }
    ],
    boss: "[BOSS 2/3] LEVEL 99 TOXIC E-WASTE GOLEM",
    img: "boss2.png",
    questions: [
      {
        q: "What do the 3Rs of sustainable waste management stand for?",
        opts: ["Remove, Replace, Rebuild", "Reduce, Reuse, Recycle", "Refuse, React, Repeat", "Recover, Roast, Release"],
        ans: 1
      },
      {
        q: "How should discarded circuit boards, batteries, and old phones (e-waste) be handled?",
        opts: ["Burned in open air", "Dumped in regular landfills", "Sent to certified e-waste recycling centers", "Thrown into rivers"],
        ans: 2
      }
    ]
  },
  {
    tag: "[ MISSION BRIEFING // CHAPTER III OF III ]",
    title: "WATER & FOREST CONSERVATION",
    intro: "Water scarcity and deforestation threaten all life. Ecosystem restoration cools our cities and secures future water supplies.",
    points: [
      {
        heading: "01. Rainwater Harvesting",
        body: "Collecting and storing rooftop rainwater during monsoons recharges underground water tables and prevents drought."
      },
      {
        heading: "02. Afforestation",
        body: "Planting native trees and building urban green belts absorb CO2, prevent soil erosion, and lower local temperatures."
      },
      {
        heading: "03. Sustainable Agriculture",
        body: "Using drip irrigation and organic compost saves up to 60% of farm water while keeping soil healthy without chemical runoff."
      }
    ],
    boss: "[BOSS 3/3] LEVEL 99 DROUGHT LEVIATHAN",
    img: "boss3.png",
    questions: [
      {
        q: "Which method helps recharge groundwater levels during monsoon seasons?",
        opts: ["Rainwater harvesting", "Paving over all soil", "Over-pumping borewells", "Deforestation"],
        ans: 0
      },
      {
        q: "Why are afforestation and urban green belts critical Green Skills initiatives?",
        opts: ["They increase soil erosion", "They absorb CO2 and cool urban heat islands", "They reduce biodiversity", "They block solar energy"],
        ans: 1
      }
    ]
  }
];

let currentChapter = 0;
let qIndex = 0;
let bossHp = 100;
let heroHp = 100;
let playerLvl = 1;

function hideAllScreens() {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
}

function openBriefing(chapIdx) {
  currentChapter = chapIdx;
  const data = chapters[chapIdx];

  document.body.classList.remove("in-battle");
  hideAllScreens();
  document.getElementById("theoryScreen").classList.add("active");

  document.getElementById("theoryTag").textContent = data.tag;
  document.getElementById("theoryTitle").textContent = data.title;
  document.getElementById("theoryIntro").textContent = data.intro;

  const cardsContainer = document.getElementById("theoryCards");
  cardsContainer.innerHTML = "";
  data.points.forEach(pt => {
    const card = document.createElement("div");
    card.className = "t-card";
    card.innerHTML = `<h4>${pt.heading}</h4><p>${pt.body}</p>`;
    cardsContainer.appendChild(card);
  });
}

function startBattle() {
  qIndex = 0;
  bossHp = 100;

  document.body.classList.add("in-battle");
  hideAllScreens();
  document.getElementById("battleScreen").classList.add("active");

  const data = chapters[currentChapter];
  document.getElementById("bossName").textContent = data.boss;
  document.getElementById("bossImg").src = data.img;
  updateBars();
  document.getElementById("combatLog").style.color = "#00ff88";
  document.getElementById("combatLog").textContent = `[SYSTEM] ${data.boss} appeared! Answer correctly to deal 50% CRITICAL DAMAGE!`;
  loadQuestion();
}

function loadQuestion() {
  const qObj = chapters[currentChapter].questions[qIndex];
  document.getElementById("questionText").textContent = `Q${qIndex + 1}: ${qObj.q}`;
  const grid = document.getElementById("optionsGrid");
  grid.innerHTML = "";

  qObj.opts.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "opt-btn";
    btn.textContent = `[${String.fromCharCode(65 + idx)}] ${optText}`;
    btn.addEventListener("click", () => handleAttack(idx));
    grid.appendChild(btn);
  });
}

function handleAttack(selectedIdx) {
  const qObj = chapters[currentChapter].questions[qIndex];
  const bossSprite = document.getElementById("bossImg");
  const log = document.getElementById("combatLog");

  if (selectedIdx === qObj.ans) {
    bossHp = Math.max(0, bossHp - 50);
    bossSprite.classList.remove("hit");
    void bossSprite.offsetWidth;
    bossSprite.classList.add("hit");
    log.style.color = "#00ff88";
    log.textContent = "CRITICAL HIT! Green Skill executed for 50% Boss HP damage!";
    updateBars();

    if (bossHp === 0) {
      winChapter();
    } else {
      qIndex++;
      setTimeout(loadQuestion, 750);
    }
  } else {
    heroHp = Math.max(20, heroHp - 25);
    log.style.color = "#ff3b5c";
    log.textContent = "BOSS COUNTER-ATTACK! Incorrect skill choice—try again!";
    updateBars();
  }
}

function winChapter() {
  playerLvl++;
  document.getElementById("playerLvl").textContent = playerLvl;
  document.getElementById("heroXpBar").style.width = `${Math.min(100, playerLvl * 33)}%`;

  const slot = document.getElementById(`slot${currentChapter}`);
  slot.classList.remove("locked");
  slot.querySelector("span").textContent = "CLEARED";

  const hasNextChapter = currentChapter + 1 < chapters.length;
  const grid = document.getElementById("optionsGrid");
  document.getElementById("combatLog").style.color = "#00f0ff";

  if (hasNextChapter) {
    document.getElementById("combatLog").textContent = `BOSS DEFEATED! Badge ${currentChapter + 1} unlocked! Ready for Chapter ${currentChapter + 2} Theory?`;
    grid.innerHTML = `<button type="button" class="sys-btn" onclick="openBriefing(${currentChapter + 1})">[ PROCEED TO CHAPTER ${currentChapter + 2} THEORY &gt;&gt; ]</button>`;
  } else {
    document.getElementById("combatLog").textContent = "ALL 3 CALAMITY BOSSES DEFEATED! Biosphere Saved — View your 3 Victory Badges!";
    grid.innerHTML = `<button type="button" class="sys-btn" onclick="returnHub()">[ VIEW ALL UNLOCKED BADGES ]</button>`;
  }
}

function returnHub() {
  document.body.classList.remove("in-battle");
  hideAllScreens();
  document.getElementById("hubScreen").classList.add("active");
}

function updateBars() {
  document.getElementById("bossHpBar").style.width = `${bossHp}%`;
  document.getElementById("bossHpText").textContent = `${bossHp}%`;
  document.getElementById("heroHpBar").style.width = `${heroHp}%`;
}
