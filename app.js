var audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSlashSFX() {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  var osc = audioCtx.createOscillator();
  var gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(620, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(90, audioCtx.currentTime + 0.25);
  gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.25);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.25);
}

function playLevelUpSFX() {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  var notes =;
  notes.forEach(function(freq, i) {
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.08);
    gain.gain.setValueAtTime(0.2, audioCtx.currentTime + i * 0.08);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + i * 0.08 + 0.3);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(audioCtx.currentTime + i * 0.08);
    osc.stop(audioCtx.currentTime + i * 0.08 + 0.3);
  });
}

var canvas = document.getElementById('fire-canvas');
var ctx = canvas.getContext('2d');
function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

var flames = [];
for (var i = 0; i < 80; i++) {
  flames.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 4.5 + 1.5,
    vy: Math.random() * 2.4 + 0.9,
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

var xp = 20;
var defeated = {};

function raidBoss(id, skill) {
  if (defeated[id]) return;
  defeated[id] = true;

  playSlashSFX();
  var body = document.getElementById('main-body');
  body.classList.remove('shake');
  void body.offsetWidth;
  body.classList.add('shake');

  document.getElementById('b' + id + '-bar').style.width = '0%';
  var txt = document.getElementById('b' + id + '-txt');
  txt.innerText = 'PURIFIED BY ' + skill + '!';
  txt.style.color = '#00ff9d';

  document.getElementById('card-' + id).classList.add('purified');
  var btn = document.getElementById('btn-' + id);
  btn.innerText = 'BOSS DEFEATED (+20 XP)';
  btn.disabled = true;

  xp = Math.min(100, xp + 20);
  document.getElementById('xp-bar').style.width = xp + '%';
  if (xp >= 100) {
    document.getElementById('xp-text').innerText = 'MAX LEVEL [S-RANK MONARCH]';
    setTimeout(playLevelUpSFX, 300);
    showToast('AWAKENED: S-RANK SHADOW MONARCH OF EARTH!');
  } else {
    document.getElementById('xp-text').innerText = 'LVL 0' + Math.floor(xp / 20) + ' (' + xp + '%)';
    showToast('CRITICAL HIT! +20 ECO-MANA');
  }
}

var exam = [
  { q: "1. What is the primary goal of 'Green Skills' in Class 9?", opts: [["A) Using knowledge and tech to protect the environment and live sustainably", 20], ["B) Increasing factory smoke for faster production", 0], ["C) Using more single-use plastic products", 5]] },
  { q: "2. Which of these is a 100% clean, renewable energy source?", opts: [["A) Solar and Wind Energy", 20], ["B) Coal and Petroleum", 0], ["C) Natural Gas", 5]] },
  { q: "3. What do the 3Rs of Green Skills stand for?", opts: [["A) Reduce, Reuse, Recycle", 20], ["B) Run, Rest, Repeat", 0], ["C) Read, React, Record", 0]] },
  { q: "4. How can students apply Green Skills in school daily?", opts: [["A) Switching off fans/lights when leaving and carrying steel bottles", 20], ["B) Leaving classroom lights on during lunch", 0], ["C) Throwing e-waste in regular bins", 0]] },
  { q: "5. What is a 'Green Economy'?", opts: [["A) Economic growth that reduces carbon emissions and pollution", 20], ["B) Printing money on green paper", 0], ["C) Cutting forests to build malls", 0]] }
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
    playLevelUpSFX();
    var rank = 'C-RANK HUNTER';
    if (total >= 90) rank = 'S-RANK SHADOW MONARCH OF EARTH';
    else if (total >= 60) rank = 'A-RANK ECO-GUARDIAN';
    box.innerHTML = '<div style="color:#00e5ff; font-family:Orbitron, sans-serif; margin-bottom:8px;">[EVALUATION COMPLETE]</div>' +
      '<h2 style="color:#00ff9d; font-family:Orbitron, sans-serif; margin-bottom:10px;">' + rank + '</h2>' +
      '<p style="font-size:1.3rem;">FINAL ECO-MANA SCORE: <strong>' + total + ' / 100</strong></p>' +
      '<button class="sys-btn" onclick="restartExam()">[RE-EVALUATE NEXT HUNTER]</button>';
  }
}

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
