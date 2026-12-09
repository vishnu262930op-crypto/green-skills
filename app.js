const chapters = [
  {
    boss: "[BOSS] LEVEL 99 SMOG HYDRA",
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
    boss: "[BOSS] LEVEL 99 TOXIC E-WASTE GOLEM",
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
    boss: "[BOSS] LEVEL 99 DROUGHT LEVIATHAN",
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
const cleared = [false, false, false];

function startBattle(chapIdx) {
  currentChapter = chapIdx;
  qIndex = 0;
  bossHp = 100;

  document.body.classList.add("in-battle");
  document.getElementById("hubScreen").classList.remove("active");
  document.getElementById("battleScreen").classList.add("active");

  const data = chapters[chapIdx];
  document.getElementById("bossName").textContent = data.boss;
  document.getElementById("bossImg").src = data.img;
  updateBars();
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
  cleared[currentChapter] = true;
  playerLvl++;
  document.getElementById("playerLvl").textContent = playerLvl;
  document.getElementById("heroXpBar").style.width = `${Math.min(100, playerLvl * 33)}%`;

  const slot = document.getElementById(`slot${currentChapter}`);
  slot.classList.remove("locked");
  slot.querySelector("span").textContent = "CLEARED";

  document.getElementById("combatLog").style.color = "#00f0ff";
  document.getElementById("combatLog").textContent = "DUNGEON CLEARED! Victory Badge unlocked in your inventory!";
  document.getElementById("optionsGrid").innerHTML = `<button type="button" class="sys-btn" onclick="returnHub()">[ CLAIM BADGE & RETURN TO HUB ]</button>`;
}

function returnHub() {
  document.body.classList.remove("in-battle");
  document.getElementById("battleScreen").classList.remove("active");
  document.getElementById("hubScreen").classList.add("active");
}

function updateBars() {
  document.getElementById("bossHpBar").style.width = `${bossHp}%`;
  document.getElementById("bossHpText").textContent = `${bossHp}%`;
  document.getElementById("heroHpBar").style.width = `${heroHp}%`;
}
