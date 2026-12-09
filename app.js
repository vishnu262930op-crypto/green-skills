var audioCtx = new (window.AudioContext || window.webkitAudioContext)();
var bgmPlaying = false;
var bgmTimer = null;

function toggleBGM() {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  var btn = document.getElementById('bgm-btn');
  if (!bgmPlaying) {
    bgmPlaying = true;
    btn.innerText = 'BGM: ON (MONARCH THEME)';
    btn.classList.add('playing');
    startEpicAnimeBGM();
    showToast('DARK ANIME BOSS BGM ACTIVATED');
  } else {
    bgmPlaying = false;
    btn.innerText = 'BGM: OFF (CLICK TO PLAY)';
    btn.classList.remove('playing');
    clearInterval(bgmTimer);
  }
}

/* Hiroyuki Sawano / Solo Leveling Style Multi-Layer Synth + Drum Engine */
function startEpicAnimeBGM() {
  // D Minor Epic Anime Progression (D, Bb, G, A)
  var bassSeq = [73.42, 73.42, 73.42, 73.42, 58.27, 58.27, 49.00, 55.00];
  var leadSeq = [293.66, 349.23, 440.00, 523.25, 466.16, 440.00, 349.23, 329.63,
                 293.66, 349.23, 440.00, 587.33, 523.25, 466.16, 440.00, 415.30];
  var step = 0;

  bgmTimer = setInterval(function() {
    if (!bgmPlaying) return;
    var now = audioCtx.currentTime;

    // 1. Sub-Bass Pulse (Every step)
    var bassOsc = audioCtx.createOscillator();
    var bassGain = audioCtx.createGain();
    bassOsc.type = 'sawtooth';
    bassOsc.frequency.setValueAtTime(bassSeq[Math.floor(step / 2) % bassSeq.length], now);
    bassGain.gain.setValueAtTime(0.09, now);
    bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    bassOsc.connect(bassGain);
    bassGain.connect(audioCtx.destination);
    bassOsc.start(now);
    bassOsc.stop(now + 0.16);

    // 2. Heroic Anime Synth Lead Arpeggio
    var leadOsc = audioCtx.createOscillator();
    var leadGain = audioCtx.createGain();
    leadOsc.type = 'triangle';
    leadOsc.frequency.setValueAtTime(leadSeq[step % leadSeq.length], now);
    leadGain.gain.setValueAtTime(0.08, now);
    leadGain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    leadOsc.connect(leadGain);
    leadGain.connect(audioCtx.destination);
    leadOsc.start(now);
    leadOsc.stop(now + 0.17);

    // 3. Punchy Kick Drum on Beats 0, 4, 8, 12
    if (step % 4 === 0) {
      var kickOsc = audioCtx.createOscillator();
      var kickGain = audioCtx.createGain();
      kickOsc.type = 'sine';
      kickOsc.frequency.setValueAtTime(140, now);
      kickOsc.frequency.exponentialRampToValueAtTime(35, now + 0.15);
      kickGain.gain.setValueAtTime(0.28, now);
      kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      kickOsc.connect(kickGain);
      kickGain.connect(audioCtx.destination);
      kickOsc.start(now);
      kickOsc.stop(now + 0.15);
    }

    // 4. Snare Hit on Beats 2, 6, 10, 14
    if (step % 4 === 2) {
      var snareOsc = audioCtx.createOscillator();
      var snareGain = audioCtx.createGain();
      snareOsc.type = 'square';
      snareOsc.frequency.setValueAtTime(220, now);
      snareOsc.frequency.exponentialRampToValueAtTime(70, now + 0.1);
      snareGain.gain.setValueAtTime(0.09, now);
      snareGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      snareOsc.connect(snareGain);
      snareGain.connect(audioCtx.destination);
      snareOsc.start(now);
      snareOsc.stop(now + 0.1);
    }

    step++;
  }, 175); // Fast 170 BPM Anime Battle Tempo
}

function playSlashSFX() {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  var now = audioCtx.currentTime;
  var osc = audioCtx.createOscillator();
  var gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(780, now);
  osc.frequency.exponentialRampToValueAtTime(65, now + 0.25);
  gain.gain.setValueAtTime(0.25, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.25);
}

function playVictorySFX() {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  var notes = [440, 554.37, 659.25, 880, 1108.73];
  notes.forEach(function(freq, i) {
    var now = audioCtx.currentTime + i * 0.08;
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.35);
  });
}

/* Fire Particles */
var canvas = document.getElementById('fire-canvas');
var ctx = canvas.getContext('2d');
function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

var flames = [];
for (var i = 0; i < 85; i++) {
  flames.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 4.5 + 1.5,
    vy: Math.random() * 2.5 + 0.9,
    vx: (Math.random() - 0.5) * 0.8,
    color: Math.random() > 0.35 ? 'rgba(0, 255, 157, 0.7)' : 'rgba(0, 229, 255, 0.65)'
  });
}

function animateFire() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (var i = 0; i < flames.length; i++) {
    var f = flames[i];
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fillStyle = f.color;
    ctx.shadowBlur = 14;
    ctx.shadowColor = f.color;
    ctx.fill();
    f.y -= f.vy;
    f.x += Math.sin(f.y * 0.03) * 0.6 + f.vx;
    if (f.y < -10) {
      f.y = canvas.height + 10;
      f.x = Math.random() * canvas.width;
    }
  }
  requestAnimationFrame(animateFire);
}
animateFire();

function showToast(msg) {
  var t = document.getElementById('toast');
  t.innerText = msg;
  t.style.display = 'block';
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(function() {
    t.style.display = 'none';
  }, 2600);
}

/* Multi-Hit Boss Combat */
var bossHP = { 1: 100, 2: 100, 3: 100 };
var xp = 10;
var combo = 0;

function hitBoss(bossId, dmg, skillName, btnEl) {
  if (bossHP[bossId] <= 0) return;

  playSlashSFX();
  var body = document.getElementById('main-body');
  body.classList.remove('shake');
  void body.offsetWidth;
  body.classList.add('shake');

  btnEl.disabled = true;
  btnEl.innerText = 'EXECUTED: ' + skillName;

  combo++;
  document.getElementById('hud-combo').innerText = combo + 'x COMBO';

  bossHP[bossId] = Math.max(0, bossHP[bossId] - dmg);
  document.getElementById('hp-bar-' + bossId).style.width = bossHP[bossId] + '%';
  document.getElementById('hp-txt-' + bossId).innerText = 'HP: ' + bossHP[bossId] + '%';

  xp = Math.min(100, xp + 10);
  document.getElementById('xp-bar').style.width = xp + '%';
  document.getElementById('hud-mana').innerText = 'MANA: ' + xp + '%';

  if (bossHP[bossId] === 0) {
    playVictorySFX();
    var arena = document.getElementById('arena-' + bossId);
    arena.classList.add('defeated');
    document.getElementById('hp-txt-' + bossId).innerText = 'PURIFIED!';
    document.getElementById('hp-txt-' + bossId).style.color = '#00ff9d';
    showToast('BOSS ' + bossId + ' DEFEATED! +30 BONUS MANA');
  } else {
    showToast('CRITICAL HIT! -' + dmg + ' HP (' + combo + 'x COMBO)');
  }

  if (xp >= 100) {
    document.getElementById('xp-text').innerText = 'MAX LEVEL [S-RANK MONARCH]';
    document.getElementById('hud-rank').innerText = 'RANK: S-MONARCH';
  } else {
    document.getElementById('xp-text').innerText = 'LVL 0' + Math.ceil(xp / 20) + ' (' + xp + '%)';
  }
}

/* Interactive 5-Question S-Rank Exam */
var exam = [
  { q: "1. What is the main purpose of 'Green Skills' in Class 9?", opts: [["A) Using knowledge and eco-tech to protect nature and live sustainably", 20], ["B) Burning more fossil fuels for faster factories", 0], ["C) Increasing single-use plastic production", 5]] },
  { q: "2. Which sector is a major part of India's Green Economy?", opts: [["A) Solar and Wind Renewable Energy", 20], ["B) Coal Mining and Oil Refining", 0], ["C) Deforestation for Landfills", 5]] },
  { q: "3. What do the 3Rs of Waste Management stand for?", opts: [["A) Reduce, Reuse, Recycle", 20], ["B) Run, Rest, Repeat", 0], ["C) Read, React, Record", 0]] },
  { q: "4. How can students practice Green Skills inside their school?", opts: [["A) Turning off fans/lights when leaving and using steel bottles", 20], ["B) Leaving classroom AC and lights running all day", 0], ["C) Throwing e-waste into regular dustbins", 0]] },
  { q: "5. What is 'Sustainable Development'?", opts: [["A) Meeting present needs without compromising future generations", 20], ["B) Using up all natural resources right now", 0], ["C) Ignoring climate change for short-term profit", 0]] }
];
var idx = 0, total = 0;

function renderQuestion() {
  var box = document.getElementById('quiz-body');
  if (idx < exam.length) {
    var html = '<div style="display:flex; justify-content:space-between; color:#00e5ff; font-family:Orbitron, sans-serif; margin-bottom:10px;">';
    html += '<span>TRIAL ' + (idx + 1) + ' OF 5</span>';
    html += '<span style="color:#00ff9d;">SCORE: ' + total + ' PTS</span></div>';
    html += '<h2 style="margin-bottom:15px;">' + exam[idx].q + '</h2>';
    for (var i = 0; i < exam[idx].opts.length; i++) {
      var o = exam[idx].opts[i];
      html += '<button class="q-btn" onclick="answerQ(' + o[1] + ')">' + o[0] + '</button>';
    }
    box.innerHTML = html;
  } else {
    playVictorySFX();
    var rank = 'C-RANK HUNTER';
    if (total >= 90) rank = 'S-RANK SHADOW MONARCH OF EARTH';
    else if (total >= 60) rank = 'A-RANK ECO-GUARDIAN';
    box.innerHTML = '<div style="color:#00e5ff; font-family:Orbitron, sans-serif; margin-bottom:8px;">[EVALUATION COMPLETE]</div>' +
      '<h2 style="color:#00ff9d; font-family:Orbitron, sans-serif; margin-bottom:10px;">' + rank + '</h2>' +
      '<p style="font-size:1.3rem;">FINAL ECO-MANA SCORE: <strong>' + total + ' / 100</strong></p>' +
      '<button class="atk-btn" style="margin-top:15px; width:260px;" onclick="restartExam()">[RE-EVALUATE NEXT HUNTER]</button>';
  }
}

Use code with caution.
function answerQ(pts) {
playSlashSFX();
total += pts;
idx++;
showToast(pts === 20 ? 'CRITICAL HIT! +20 PTS' : (pts > 0 ? 'PARTIAL HIT! +5 PTS' : 'MISS! 0 PTS'));
renderQuestion();
}
function restartExam() {
idx = 0;
total = 0;
renderQuestion();
}
renderQuestion();
