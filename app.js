<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>[SYSTEM] GREEN SKILLS AWAKENING</title>
  <link href="https://googleapis.com" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body id="main-body">

<canvas id="fire-canvas"></canvas>
<div id="toast"></div>

<div class="container">

  <!-- STICKY ANIME HUD BAR -->
  <div class="hud-bar">
    <div class="hud-title">[SYSTEM] PLAYER: ECO-MONARCH</div>
    <div class="hud-stats">
      <span id="hud-rank" style="color:var(--blue);">RANK: E-HUNTER</span>
      <span id="hud-mana" style="color:var(--green);">MANA: 10%</span>
      <span id="hud-combo" style="color:var(--gold);">0x COMBO</span>
      <button class="bgm-btn" id="bgm-btn" onclick="toggleBGM()">BGM: OFF (CLICK TO PLAY)</button>
    </div>
  </div>

  <!-- HERO AWAKENING -->
  <div class="sys-window">
    <div class="sys-alert-bar">
      <span><span class="blink">&#9670;</span> [URGENT QUEST: SAVE PLANET EARTH]</span>
      <span>CLASS IX SEMINAR</span>
    </div>
    <div class="hero-grid">
      <div>
        <div style="color:var(--blue); font-family:'Orbitron'; font-size:0.88rem;">OPERATION NEO-TERRA</div>
        <h1>GREEN SKILLS: SHADOW MONARCH OF EARTH</h1>
        <p style="color:#cbd5e1; margin-bottom:14px;">
          Humanity's reckless pollution has spawned <strong>3 Calamity Bosses</strong> across the Earth. Learn the <strong>CBSE Green Skills Codex</strong> in each chapter below and execute <strong>3-Hit Combo Attacks</strong> to purify the planet!
        </p>
        <div class="stat-row"><span>AWAKENING PROGRESS</span><span id="xp-text">LVL 01 (10%)</span></div>
        <div class="bar-bg"><div class="bar-fill" id="xp-bar" style="width:10%;"></div></div>
        <p style="font-size:0.95rem; color:#ffd166; margin-top:10px;">Tip: Click <strong>BGM: OFF</strong> at the top right to start the dark anime synth soundtrack!</p>
      </div>
      <div>
        <img src="hero.png" alt="Shadow Monarch of Earth" class="hero-art" />
      </div>
    </div>
  </div>

  <!-- CHAPTER 1 + BOSS 1 -->
  <div class="sys-window">
    <div class="sys-alert-bar">
      <span><span class="blink">&#9733;</span> [CHAPTER 01: WHAT ARE GREEN SKILLS?]</span>
      <span>CBSE UNIT 5</span>
    </div>
    <span class="chapter-badge">KNOWLEDGE UNLOCKED</span>
    <div class="lore-box">
      <h3>Definition &amp; Importance</h3>
      <ul class="lore-list">
        <li><strong>Green Skills:</strong> The knowledge, abilities, values, and attitudes needed to live in, develop, and support a sustainable and resource-efficient society.</li>
        <li><strong>Why It Matters:</strong> Rapid industrialization causes climate change, ozone depletion, and resource scarcity. Green skills help us build a <strong>Green Economy</strong> with low carbon emissions.</li>
      </ul>
    </div>

    <div class="boss-arena" id="arena-1">
      <div class="boss-header">
        <span class="boss-name">[BOSS 01] SMOG HYDRA (AIR &amp; CARBON POLLUTION)</span>
        <span id="hp-txt-1" style="font-family:'Orbitron'; color:var(--danger);">HP: 100%</span>
      </div>
      <div class="bar-bg"><div class="bar-fill" id="hp-bar-1" style="width:100%; background:var(--danger);"></div></div>
      <div class="skill-grid">
        <button class="atk-btn" onclick="hitBoss(1, 34, 'SOLAR OVERDRIVE', this)">1. SOLAR ENERGY (-34 HP)</button>
        <button class="atk-btn" onclick="hitBoss(1, 33, 'WIND CYCLONE', this)">2. WIND POWER (-33 HP)</button>
        <button class="atk-btn" onclick="hitBoss(1, 33, 'EV LIGHTNING', this)">3. GREEN TRANSPORT (-33 HP)</button>
      </div>
    </div>
  </div>

  <!-- CHAPTER 2 + BOSS 2 -->
  <div class="sys-window">
    <div class="sys-alert-bar">
      <span><span class="blink">&#9733;</span> [CHAPTER 02: THE 3Rs &amp; WASTE COMBAT]</span>
      <span>CIRCULAR ECONOMY</span>
    </div>
    <span class="chapter-badge">KNOWLEDGE UNLOCKED</span>
    <div class="lore-box">
      <h3>Mastering Zero-Waste Combat</h3>
      <ul class="lore-list">
        <li><strong>Reduce:</strong> Cut down unnecessary electricity, water, and single-use plastic consumption at school and home.</li>
        <li><strong>Reuse:</strong> Use refillable steel water bottles, cloth bags, and repurpose old containers instead of throwing them away.</li>
        <li><strong>Recycle &amp; E-Waste:</strong> Separate wet/dry waste and send discarded electronics to certified recyclers so toxic lead does not poison soil.</li>
      </ul>
    </div>

    <div class="boss-arena" id="arena-2">
      <div class="boss-header">
        <span class="boss-name">[BOSS 02] TOXIC E-WASTE GOLEM</span>
        <span id="hp-txt-2" style="font-family:'Orbitron'; color:var(--danger);">HP: 100%</span>
      </div>
      <div class="bar-bg"><div class="bar-fill" id="hp-bar-2" style="width:100%; background:var(--danger);"></div></div>
      <div class="skill-grid">
        <button class="atk-btn" onclick="hitBoss(2, 34, 'REDUCE SLASH', this)">1. REDUCE WASTE (-34 HP)</button>
        <button class="atk-btn" onclick="hitBoss(2, 33, 'REUSE SHIELD', this)">2. REUSE ITEMS (-33 HP)</button>
        <button class="atk-btn" onclick="hitBoss(2, 33, 'RECYCLE NOVA', this)">3. E-WASTE RECYCLE (-33 HP)</button>
      </div>
    </div>
  </div>

  <!-- CHAPTER 3 + BOSS 3 -->
  <div class="sys-window">
    <div class="sys-alert-bar">
      <span><span class="blink">&#9733;</span> [CHAPTER 03: GREEN CAREERS &amp; CONSERVATION]</span>
      <span>FUTURE JOBS</span>
    </div>
    <span class="chapter-badge">KNOWLEDGE UNLOCKED</span>
    <div class="lore-box">
      <h3>Real-World Green Hunter Classes</h3>
      <ul class="lore-list">
        <li><strong>Renewable Energy Engineers:</strong> Designing solar grids, wind farms, and clean biofuel systems.</li>
        <li><strong>Sustainable Farmers:</strong> Using organic farming, drip irrigation, and rainwater harvesting to save 90% water.</li>
        <li><strong>Green Architects:</strong> Constructing eco-friendly buildings with natural lighting, insulation, and rooftop gardens.</li>
      </ul>
    </div>

    <div class="boss-arena" id="arena-3">
      <div class="boss-header">
        <span class="boss-name">[BOSS 03] DROUGHT LEVIATHAN</span>
        <span id="hp-txt-3" style="font-family:'Orbitron'; color:var(--danger);">HP: 100%</span>
      </div>
      <div class="bar-bg"><div class="bar-fill" id="hp-bar-3" style="width:100%; background:var(--danger);"></div></div>
      <div class="skill-grid">
        <button class="atk-btn" onclick="hitBoss(3, 34, 'RAIN HARVEST', this)">1. RAINWATER HARVEST (-34 HP)</button>
        <button class="atk-btn" onclick="hitBoss(3, 33, 'FOREST DOMAIN', this)">2. AFFORESTATION (-33 HP)</button>
        <button class="atk-btn" onclick="hitBoss(3, 33, 'ORGANIC SURGE', this)">3. ORGANIC FARMING (-33 HP)</button>
      </div>
    </div>
  </div>

  <!-- FINAL HUNTER RANK EXAM -->
  <div class="sys-window">
    <div class="sys-alert-bar">
      <span><span class="blink">&#9672;</span> [FINAL TRIAL: HUNTER ASSOCIATION RANK EXAM]</span>
      <span>5 QUESTIONS</span>
    </div>
    <div id="quiz-body"></div>
  </div>

</div>

<script src="app.js"></script>
</body>
</html>
