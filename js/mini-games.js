// ============================================================
// Street Arcade — three small mini-games, each launched from a
// swinging PLAY/BEST badge on something already on the street:
//
//   Hot Dog Rush          — badge on the hot dog cart
//   Mystery Carrot Shuffle — badge on the carrot peddler
//   Whack-a-Cheese        — badge on the Cheese Kid
//
// Self-contained like banana-game.js. Shares the same
// window.miniGameOpen flag, so main.js freezes walking while a game
// is open and no two popups can stack. Works with touch, mouse and
// keyboard. Best scores are saved per device (localStorage).
// ============================================================
(function(){

const W = 360, H = 520;                 // logical canvas size (portrait)
const modal    = document.getElementById('arcadeModal');
const backdrop = document.getElementById('arcadeBackdrop');
const closeBtn = document.getElementById('arcadeClose');
const canvas   = document.getElementById('arcadeCanvas');
const hudTitle = document.getElementById('arcadeTitle');
const hudLeft  = document.getElementById('arcadeHudLeft');
const hudRight = document.getElementById('arcadeHudRight');
const ctx = canvas.getContext('2d');
const ambienceSound = document.getElementById('ambienceSound');

const DPR = Math.min(window.devicePixelRatio || 1, 2);
canvas.width = W * DPR;
canvas.height = H * DPR;

// --- sprites (existing site art) -------------------------------------------
function img(src){ const i = new Image(); i.src = src; return i; }
const SPR = {
  peteOpen:   img('assets/images/game_pete_mouth_open.png'),
  peteClosed: img('assets/images/game_pete_mouth_closed.png'),
  bro:        img('assets/images/game_bro_head.png'),
  carrot:     img('assets/images/game_carrot.png'),
  cheese:     img('assets/images/cheesekid_04.png'),
  cheeseCool: img('assets/images/cheesekid_cool.png'),
  peddler:    img('assets/images/carrot peddler0000.png'),
};
// visible (non-transparent) part of each sprite, so they draw tightly
const CROP = {
  peteOpen:[89,19,254,387], peteClosed:[83,10,255,406], bro:[58,58,264,346],
  carrot:[183,55,146,397], cheese:[214,34,577,503], cheeseCool:[258,96,476,407],
  peddler:[140,70,191,379],
};
function drawSprite(name, cx, cy, h, alpha){
  const s = SPR[name], c = CROP[name];
  if(!s.complete || !s.naturalWidth) return;
  const w = h * c[2] / c[3];
  if(alpha !== undefined) ctx.globalAlpha = alpha;
  ctx.drawImage(s, c[0], c[1], c[2], c[3], cx - w / 2, cy - h / 2, w, h);
  ctx.globalAlpha = 1;
}

// --- sound: tiny synth blips + a couple of the site's own clips ------------
let audioCtx = null;
function muted(){ return window.isSiteMuted ? window.isSiteMuted() : false; }
function blip(freq, dur, type, vol){
  if(muted()) return;
  try {
    if(!audioCtx){ const AC = window.AudioContext || window.webkitAudioContext; audioCtx = new AC(); }
    if(audioCtx.state === 'suspended') audioCtx.resume();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type || 'square';
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol || 0.08, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + dur);
  } catch(e) {}
}
function clip(id, vol){
  if(muted()) return;
  const a = document.getElementById(id);
  if(!a) return;
  a.volume = vol === undefined ? 0.6 : vol;
  try { a.currentTime = 0; } catch(e) {}
  a.play().catch(() => {});
}

// --- drawing helpers ------------------------------------------------------
const INK = '#2a1f14', CREAM = '#f3ecd8', YELLOW = '#ffd84d', RED = '#c62a2a';
function text(str, x, y, size, color, align){
  ctx.font = size + 'px "Press Start 2P", monospace';
  ctx.textAlign = align || 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = Math.max(3, size / 3);
  ctx.strokeStyle = INK;
  ctx.strokeText(str, x, y);
  ctx.fillStyle = color || YELLOW;
  ctx.fillText(str, x, y);
}
function lines(arr, x, y, size, color, gap){
  arr.forEach((l, i) => text(l, x, y + i * (gap || size * 1.9), size, color));
}
function streetBg(){
  ctx.fillStyle = '#9aa3a8'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#7b8287';
  for(let y = 0; y < H; y += 40) for(let x = (y / 40) % 2 ? 0 : 20; x < W; x += 40) ctx.fillRect(x, y, 18, 18);
}

/* ==========================================================================
   GAME 1: HOT DOG RUSH
   ========================================================================== */
const hotdog = {
  id:'hotdog', title:'HOT DOG RUSH',
  help:['Catch the hot dogs!', 'Dodge the B.R.O.s', '', 'drag / ← → keys'],
  reset(){
    this.x = W / 2; this.targetX = W / 2;
    this.items = []; this.spawn = 0; this.t = 0;
    this.lives = 3; this.score = 0; this.chomp = 0; this.flash = 0;
    this.keys = { left:false, right:false };
  },
  hud(){ return ['SCORE ' + this.score, '♥'.repeat(Math.max(0, this.lives))]; },
  update(dt){
    this.t += dt;
    const speedUp = 1 + this.t / 25;                  // everything gets faster
    if(this.keys.left)  this.targetX -= 320 * dt;
    if(this.keys.right) this.targetX += 320 * dt;
    this.targetX = Math.max(30, Math.min(W - 30, this.targetX));
    this.x += (this.targetX - this.x) * Math.min(1, dt * 14);
    this.chomp = Math.max(0, this.chomp - dt);
    this.flash = Math.max(0, this.flash - dt);

    this.spawn -= dt;
    if(this.spawn <= 0){
      this.spawn = Math.max(0.32, 0.9 - this.t / 60);
      const r = Math.random();
      const kind = r < 0.22 + Math.min(0.18, this.t / 200) ? 'bro' : (r > 0.94 ? 'mega' : 'dog');
      this.items.push({ kind, x: 24 + Math.random() * (W - 48), y: -30,
        vy: (110 + Math.random() * 60) * speedUp, spin: Math.random() * 6 });
    }
    const mouthY = H - 70;
    for(const it of this.items){
      it.y += it.vy * dt;
      it.spin += dt * 3;
      if(!it.done && Math.abs(it.y - mouthY) < 26 && Math.abs(it.x - this.x) < 38){
        it.done = true;
        if(it.kind === 'bro'){
          this.lives--; this.flash = 0.4;
          clip('gamePeteArrghSound', 0.5);
          if(this.lives <= 0) return endGame(this.score);
        } else {
          this.score += it.kind === 'mega' ? 50 : 10;
          this.chomp = 0.15;
          blip(it.kind === 'mega' ? 880 : 620, 0.08);
        }
      }
      if(!it.done && it.y > H + 30 && it.kind !== 'bro'){ it.done = true; } // missed dogs just fall away
    }
    this.items = this.items.filter(it => !it.done && it.y < H + 40);
  },
  render(){
    ctx.fillStyle = '#bfe3f2'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#8c9296'; ctx.fillRect(0, H - 40, W, 40);
    for(const it of this.items){
      if(it.kind === 'bro') drawSprite('bro', it.x, it.y, 46);
      else drawHotDog(it.x, it.y, it.kind === 'mega' ? 1.5 : 1, Math.sin(it.spin) * 0.4);
    }
    drawSprite(this.chomp > 0 ? 'peteClosed' : 'peteOpen', this.x, H - 70, 92);
    if(this.flash > 0){ ctx.fillStyle = 'rgba(198,42,42,' + this.flash + ')'; ctx.fillRect(0, 0, W, H); }
  },
  pointer(x){ this.targetX = x; },
  key(k, down){
    if(k === 'ArrowLeft' || k === 'a') this.keys.left = down;
    if(k === 'ArrowRight' || k === 'd') this.keys.right = down;
  },
};
function drawHotDog(x, y, s, rot){
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.lineWidth = 2.5; ctx.strokeStyle = INK;
  ctx.fillStyle = '#e0a458';                          // bun
  ctx.beginPath(); ctx.ellipse(0, 4, 26, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#b5432d';                          // sausage
  ctx.beginPath(); ctx.ellipse(0, -2, 30, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = YELLOW; ctx.lineWidth = 2.5;      // mustard
  ctx.beginPath(); for(let i = -20; i <= 20; i += 5) ctx.lineTo(i, -3 + ((i / 5) % 2 ? 3 : -2)); ctx.stroke();
  ctx.restore();
}

/* ==========================================================================
   GAME 2: MYSTERY CARROT SHUFFLE
   ========================================================================== */
const HAT_Y = 330, HAT_X = [W * 0.2, W * 0.5, W * 0.8];
const shuffle = {
  id:'carrot', title:'CARROT SHUFFLE',
  help:['Watch the hat with', 'the mystery carrot.', 'Pick the right one!', '', 'tap a hat / 1 2 3'],
  reset(){
    this.round = 0; this.score = 0;
    this.newRound();
  },
  newRound(){
    this.round++;
    this.carrotAt = Math.floor(Math.random() * 3);
    this.slots = [0, 1, 2];                 // slots[hat] = position index
    this.phase = 'show'; this.phaseT = 1.3;
    this.swaps = 2 + this.round;
    this.swapDur = Math.max(0.16, 0.55 - this.round * 0.04);
    this.swap = null; this.picked = -1; this.lift = 1;
    this.say = ['Got the stuff...', 'Keep your eyes on it.', 'Faster now!', 'You sure?'][Math.min(3, this.round - 1)];
  },
  hud(){ return ['STREAK ' + this.score, 'ROUND ' + this.round]; },
  hatX(h){
    const pos = this.slots[h];
    if(this.swap && (this.swap.a === h || this.swap.b === h)){
      const p = Math.min(1, this.swap.t / this.swapDur);
      const from = HAT_X[this.swap.from[h]], to = HAT_X[pos];
      return from + (to - from) * (0.5 - Math.cos(p * Math.PI) / 2);
    }
    return HAT_X[pos];
  },
  hatYOffset(h){
    if(this.swap && (this.swap.a === h || this.swap.b === h)){
      const p = Math.min(1, this.swap.t / this.swapDur);
      return Math.sin(p * Math.PI) * (h === this.swap.a ? -28 : 28);
    }
    return 0;
  },
  update(dt){
    this.phaseT -= dt;
    if(this.phase === 'show'){
      this.lift = Math.max(0, Math.min(1, this.phaseT / 0.4));
      if(this.phaseT <= 0){ this.phase = 'shuffle'; this.lift = 0; }
    } else if(this.phase === 'shuffle'){
      if(!this.swap){
        if(this.swaps <= 0){ this.phase = 'pick'; return; }
        let a = Math.floor(Math.random() * 3), b = (a + 1 + Math.floor(Math.random() * 2)) % 3;
        const from = this.slots.slice();
        const t = this.slots[a]; this.slots[a] = this.slots[b]; this.slots[b] = t;
        this.swap = { a, b, t:0, from };
        this.swaps--;
        blip(300 + Math.random() * 200, 0.05, 'triangle', 0.05);
      } else {
        this.swap.t += dt;
        if(this.swap.t >= this.swapDur) this.swap = null;
      }
    } else if(this.phase === 'reveal'){
      this.lift = Math.min(1, this.lift + dt * 3);
      if(this.phaseT <= 0){
        if(this.picked === this.carrotAt){ this.newRound(); }
        else return endGame(this.score);
      }
    }
  },
  render(){
    streetBg();
    // the peddler, looking shifty
    drawSprite('peddler', 56, 140, 170);
    ctx.fillStyle = CREAM; ctx.strokeStyle = INK; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(112, 70, 232, 54, 8) : ctx.rect(112, 70, 232, 54); ctx.fill(); ctx.stroke();
    ctx.font = '9px "Press Start 2P", monospace'; ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(this.phase === 'pick' ? 'Which hat?' : this.say, 228, 97);
    // table
    ctx.fillStyle = '#6b4a2b'; ctx.fillRect(10, HAT_Y + 34, W - 20, 18);
    ctx.strokeStyle = INK; ctx.strokeRect(10, HAT_Y + 34, W - 20, 18);
    for(let h = 0; h < 3; h++){
      const x = this.hatX(h), y = HAT_Y + this.hatYOffset(h);
      const lifted = (h === this.carrotAt && this.phase === 'show') || (this.phase === 'reveal' && (h === this.picked || h === this.carrotAt));
      const lift = lifted ? this.lift * 70 : 0;
      if(h === this.carrotAt && lift > 4) drawSprite('carrot', x, HAT_Y + 4, 64);
      drawHat(x, y - lift, this.phase === 'pick');
    }
    if(this.phase === 'reveal'){
      const ok = this.picked === this.carrotAt;
      text(ok ? 'NICE!' : 'NOPE!', W / 2, 230, 22, ok ? YELLOW : RED);
    }
  },
  pick(h){
    if(this.phase !== 'pick') return;
    this.picked = h; this.phase = 'reveal'; this.phaseT = 1.2; this.lift = 0;
    if(h === this.carrotAt){ this.score++; blip(880, 0.12); clip('carrotSound1', 0.5); }
    else { blip(140, 0.3, 'sawtooth'); }
  },
  pointer(x, y, type){
    if(type !== 'down' || this.phase !== 'pick') return;
    let best = -1, bestD = 70;
    for(let h = 0; h < 3; h++){
      const d = Math.hypot(x - this.hatX(h), y - HAT_Y);
      if(d < bestD){ bestD = d; best = h; }
    }
    if(best >= 0) this.pick(best);
  },
  key(k, down){
    if(!down) return;
    const pos = { '1':0, '2':1, '3':2, 'ArrowLeft':0, 'ArrowDown':1, 'ArrowUp':1, 'ArrowRight':2 }[k];
    if(pos === undefined) return;
    const h = this.slots.indexOf(pos);   // the hat currently sitting in that spot
    this.pick(h);
  },
};
function drawHat(x, y, glow){
  ctx.save(); ctx.translate(x, y);
  ctx.lineWidth = 3; ctx.strokeStyle = INK;
  if(glow){ ctx.shadowColor = YELLOW; ctx.shadowBlur = 14; }
  ctx.fillStyle = '#3f4a2a';                                  // brim
  ctx.beginPath(); ctx.ellipse(0, 30, 50, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#56643a';                                  // crown
  ctx.beginPath(); ctx.moveTo(-32, 30); ctx.lineTo(-28, -18); ctx.quadraticCurveTo(0, -34, 28, -18); ctx.lineTo(32, 30); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = RED; ctx.fillRect(-30, 14, 60, 9); ctx.strokeRect(-30, 14, 60, 9);  // band
  ctx.restore();
}

/* ==========================================================================
   GAME 3: WHACK-A-CHEESE
   ========================================================================== */
const HOLES = [];
for(let r = 0; r < 3; r++) for(let c = 0; c < 3; c++) HOLES.push({ x: 70 + c * 110, y: 170 + r * 120 });
const WHACK_KEYS = ['q','w','e','a','s','d','z','x','c'];
const whack = {
  id:'cheese', title:'WHACK-A-CHEESE',
  help:['Tap the Cheese Kids', 'before they hide.', "Don't whack a B.R.O.!", '', 'tap / Q-W-E A-S-D Z-X-C'],
  reset(){
    this.time = 30; this.score = 0; this.t = 0;
    this.pops = HOLES.map(() => null); this.spawn = 0.4; this.fx = [];
  },
  hud(){ return ['SCORE ' + this.score, 'TIME ' + Math.ceil(this.time)]; },
  update(dt){
    this.time -= dt; this.t += dt;
    if(this.time <= 0) return endGame(this.score);
    this.spawn -= dt;
    if(this.spawn <= 0){
      this.spawn = Math.max(0.28, 0.75 - this.t / 50);
      const free = this.pops.map((p, i) => p ? -1 : i).filter(i => i >= 0);
      if(free.length){
        const i = free[Math.floor(Math.random() * free.length)];
        const r = Math.random();
        this.pops[i] = { kind: r < 0.18 ? 'bro' : (r > 0.92 ? 'cool' : 'kid'),
          t:0, up: Math.max(0.55, 1.2 - this.t / 40), hit:false };
      }
    }
    this.pops.forEach((p, i) => {
      if(!p) return;
      p.t += dt;
      if(p.t > p.up + 0.3) this.pops[i] = null;
    });
    this.fx = this.fx.filter(f => (f.t += dt) < 0.6);
  },
  render(){
    streetBg();
    HOLES.forEach((h, i) => {
      // manhole
      ctx.fillStyle = '#2b2b2b'; ctx.strokeStyle = INK; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(h.x, h.y + 30, 44, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      const p = this.pops[i];
      if(p){
        // rise for 0.15s, stay, sink for 0.3s
        let k = p.t < 0.15 ? p.t / 0.15 : (p.t > p.up ? 1 - (p.t - p.up) / 0.3 : 1);
        if(p.hit) k = Math.max(0, 1 - (p.t - p.hitAt) / 0.2);
        ctx.save();
        ctx.beginPath(); ctx.rect(h.x - 60, h.y - 90, 120, 120); ctx.clip();     // hide below the hole rim
        const y = h.y + 30 - k * 62;
        if(p.kind === 'bro') drawSprite('bro', h.x, y, 70);
        else drawSprite(p.kind === 'cool' || p.hit ? 'cheeseCool' : 'cheese', h.x, y, 84);
        ctx.restore();
      }
      ctx.strokeStyle = INK; ctx.lineWidth = 3;          // front rim over the kid
      ctx.beginPath(); ctx.ellipse(h.x, h.y + 30, 44, 15, 0, 0, Math.PI); ctx.stroke();
    });
    for(const f of this.fx) text(f.txt, f.x, f.y - f.t * 50, 14, f.color);
  },
  hitHole(i){
    const p = this.pops[i];
    if(!p || p.hit || p.t > p.up) return;
    p.hit = true; p.hitAt = p.t;
    const h = HOLES[i];
    if(p.kind === 'bro'){
      this.score = Math.max(0, this.score - 5); this.time = Math.max(0, this.time - 2);
      this.fx.push({ txt:'-5', x:h.x, y:h.y - 30, t:0, color:RED });
      clip('gameFreezeSound', 0.45);
    } else {
      const pts = p.kind === 'cool' ? 5 : 1;
      this.score += pts;
      this.fx.push({ txt:'+' + pts, x:h.x, y:h.y - 30, t:0, color:YELLOW });
      blip(p.kind === 'cool' ? 990 : 520 + Math.random() * 120, 0.07);
    }
  },
  pointer(x, y, type){
    if(type !== 'down') return;
    HOLES.forEach((h, i) => { if(Math.abs(x - h.x) < 52 && y > h.y - 50 && y < h.y + 48) this.hitHole(i); });
  },
  key(k, down){
    if(!down) return;
    const i = WHACK_KEYS.indexOf(k.toLowerCase());
    if(i >= 0) this.hitHole(i);
  },
};

/* ==========================================================================
   SHARED SHELL: intro screen -> playing -> game over, best scores, badges
   ========================================================================== */
const GAMES = { hotdog, carrot: shuffle, cheese: whack };
let game = null, phase = 'intro', rafId = null, lastT = 0, finalScore = 0, newBest = false;

function bestKey(id){ return 'eatsWithPeteArcadeBest_' + id; }
function getBest(id){ try { return parseInt(localStorage.getItem(bestKey(id)), 10) || 0; } catch(e){ return 0; } }
function setBest(id, v){ try { localStorage.setItem(bestKey(id), String(v)); } catch(e) {} }

function refreshBadges(){
  document.querySelectorAll('[data-arcade]').forEach(b => {
    const best = getBest(b.dataset.arcade);
    b.innerHTML = best > 0 ? 'BEST<br>' + best : 'PLAY<br>ME!';
  });
}

function endGame(score){
  finalScore = score;
  newBest = score > getBest(game.id);
  if(newBest) setBest(game.id, score);
  refreshBadges();
  phase = 'over';
  if(newBest) clip('hotdogSound', 0.5);
  blip(newBest ? 660 : 220, 0.25, 'triangle', 0.08);
}

function render(){
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.clearRect(0, 0, W, H);
  game.render();
  if(phase === 'intro'){
    ctx.fillStyle = 'rgba(42,31,20,0.72)'; ctx.fillRect(0, 0, W, H);
    text(game.title, W / 2, 120, 18, YELLOW);
    lines(game.help, W / 2, 200, 10, '#fff');
    text('BEST ' + getBest(game.id), W / 2, 360, 11, YELLOW);
    if(Math.floor(performance.now() / 500) % 2) text('TAP TO START', W / 2, 420, 13, YELLOW);
  } else if(phase === 'over'){
    ctx.fillStyle = 'rgba(42,31,20,0.78)'; ctx.fillRect(0, 0, W, H);
    text(game.id === 'carrot' ? 'BUSTED!' : 'GAME OVER', W / 2, 150, 20, RED);
    text('SCORE ' + finalScore, W / 2, 220, 14, '#fff');
    text(newBest ? 'NEW BEST!' : 'BEST ' + getBest(game.id), W / 2, 260, 12, YELLOW);
    if(Math.floor(performance.now() / 500) % 2) text('TAP TO PLAY AGAIN', W / 2, 380, 11, YELLOW);
  }
  const hud = game.hud();
  hudLeft.textContent = hud[0];
  hudRight.textContent = hud[1];
}

function loop(now){
  const dt = Math.min((now - lastT) / 1000, 0.05);
  lastT = now;
  if(phase === 'playing' && !document.hidden) game.update(dt);
  render();
  rafId = requestAnimationFrame(loop);
}

function startPlaying(){
  game.reset();
  phase = 'playing';
  blip(523, 0.08); setTimeout(() => blip(784, 0.1), 90);
}

function open(id){
  if(window.miniGameOpen) return;
  if(window.isLostFoundOpen && window.isLostFoundOpen()) return;
  game = GAMES[id];
  if(!game) return;
  window.miniGameOpen = true;
  game.reset();
  phase = 'intro';
  hudTitle.textContent = game.title;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  ambienceSound.pause();
  lastT = performance.now();
  rafId = requestAnimationFrame(loop);
}
function close(){
  if(!game) return;
  window.miniGameOpen = false;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  if(rafId) cancelAnimationFrame(rafId);
  rafId = null; game = null;
  if(!muted()) ambienceSound.play().catch(() => {});
}

// --- input ------------------------------------------------------------------
function toLogical(e){
  const r = canvas.getBoundingClientRect();
  return { x:(e.clientX - r.left) * W / r.width, y:(e.clientY - r.top) * H / r.height };
}
canvas.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  if(!game) return;
  if(phase !== 'playing'){ startPlaying(); return; }
  const p = toLogical(e);
  game.pointer(p.x, p.y, 'down');
});
canvas.addEventListener('pointermove', (e) => {
  if(!game || phase !== 'playing') return;
  // hot dog rush follows the finger / mouse; the others only care about taps
  if(e.pointerType === 'mouse' || e.buttons || e.pressure > 0){
    const p = toLogical(e);
    game.pointer(p.x, p.y, 'move');
  }
});
document.addEventListener('keydown', (e) => {
  if(!game) return;
  if(e.key === 'Escape'){ e.preventDefault(); close(); return; }
  if(phase !== 'playing'){
    if(e.key === ' ' || e.key === 'Enter'){ e.preventDefault(); startPlaying(); }
    return;
  }
  if(e.key.startsWith('Arrow') || e.key === ' ') e.preventDefault();
  game.key(e.key, true);
}, true);
document.addEventListener('keyup', (e) => { if(game && phase === 'playing') game.key(e.key, false); }, true);

backdrop.addEventListener('click', close);
closeBtn.addEventListener('click', close);

// --- launcher badges (PLAY / BEST) on the street props ----------------------
document.querySelectorAll('[data-arcade]').forEach(b => {
  b.addEventListener('click', (e) => { e.stopPropagation(); open(b.dataset.arcade); });
  // stop the touch from also starting a walk swipe
  b.addEventListener('touchstart', (e) => e.stopPropagation(), { passive:true });
});
refreshBadges();

window.StreetArcade = { open, close };

})();
