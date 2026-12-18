const WALK_FRAMES = ["assets/images/walk_01.png", "assets/images/walk_02.png", "assets/images/walk_03.png", "assets/images/walk_04.png", "assets/images/walk_05.png", "assets/images/walk_06.png", "assets/images/walk_07.png", "assets/images/walk_08.png", "assets/images/walk_09.png", "assets/images/walk_10.png", "assets/images/walk_11.png", "assets/images/walk_12.png", "assets/images/walk_13.png", "assets/images/walk_14.png", "assets/images/walk_15.png", "assets/images/walk_16.png", "assets/images/walk_17.png", "assets/images/walk_18.png", "assets/images/walk_19.png", "assets/images/walk_20.png", "assets/images/walk_21.png", "assets/images/walk_22.png", "assets/images/walk_23.png", "assets/images/walk_24.png", "assets/images/walk_25.png", "assets/images/walk_26.png", "assets/images/walk_27.png", "assets/images/walk_28.png", "assets/images/walk_29.png", "assets/images/walk_30.png", "assets/images/walk_31.png", "assets/images/walk_32.png", "assets/images/walk_33.png"];

const POINT_BG_FRAMES = ["assets/images/point_bg_01.png", "assets/images/point_bg_02.png", "assets/images/point_bg_03.png", "assets/images/point_bg_04.png", "assets/images/point_bg_05.png", "assets/images/point_bg_06.png", "assets/images/point_bg_07.png", "assets/images/point_bg_08.png", "assets/images/point_bg_09.png", "assets/images/point_bg_10.png", "assets/images/point_bg_11.png", "assets/images/point_bg_12.png", "assets/images/point_bg_13.png", "assets/images/point_bg_14.png", "assets/images/point_bg_15.png", "assets/images/point_bg_16.png", "assets/images/point_bg_17.png", "assets/images/point_bg_18.png"];

const POINT_FG_FRAMES = ["assets/images/point_fg_01.png", "assets/images/point_fg_02.png", "assets/images/point_fg_03.png", "assets/images/point_fg_04.png", "assets/images/point_fg_05.png", "assets/images/point_fg_06.png", "assets/images/point_fg_07.png", "assets/images/point_fg_08.png", "assets/images/point_fg_09.png", "assets/images/point_fg_10.png", "assets/images/point_fg_11.png", "assets/images/point_fg_12.png", "assets/images/point_fg_13.png", "assets/images/point_fg_14.png"];


const YEAH_FRAMES = ["assets/images/yeah_01.png", "assets/images/yeah_02.png", "assets/images/yeah_03.png", "assets/images/yeah_04.png", "assets/images/yeah_05.png", "assets/images/yeah_06.png", "assets/images/yeah_07.png", "assets/images/yeah_08.png", "assets/images/yeah_09.png", "assets/images/yeah_10.png"];
const DISCO_FRAMES = ["assets/images/disco_01.png", "assets/images/disco_02.png", "assets/images/disco_03.png", "assets/images/disco_04.png", "assets/images/disco_05.png", "assets/images/disco_06.png", "assets/images/disco_07.png", "assets/images/disco_08.png", "assets/images/disco_09.png", "assets/images/disco_10.png", "assets/images/disco_11.png", "assets/images/disco_12.png", "assets/images/disco_13.png", "assets/images/disco_14.png", "assets/images/disco_15.png", "assets/images/disco_16.png", "assets/images/disco_17.png", "assets/images/disco_18.png", "assets/images/disco_19.png", "assets/images/disco_20.png"];
const JAZZHANDS_FRAMES = ["assets/images/jazzhands_01.png", "assets/images/jazzhands_02.png", "assets/images/jazzhands_03.png", "assets/images/jazzhands_04.png", "assets/images/jazzhands_05.png", "assets/images/jazzhands_06.png", "assets/images/jazzhands_07.png", "assets/images/jazzhands_08.png", "assets/images/jazzhands_09.png", "assets/images/jazzhands_10.png", "assets/images/jazzhands_11.png", "assets/images/jazzhands_12.png", "assets/images/jazzhands_13.png", "assets/images/jazzhands_14.png", "assets/images/jazzhands_15.png", "assets/images/jazzhands_16.png", "assets/images/jazzhands_17.png", "assets/images/jazzhands_18.png"];
const CARROT_FRAMES = Array.from({length:22}, (_, i) => `assets/images/carrot peddler${String(i).padStart(4,'0')}.png`);
const BANANA_STAND_FRAMES = Array.from({length:32}, (_, i) => `assets/images/banana_stand_${String(i+1).padStart(2,'0')}.png`);
const HANDSUP_FRAMES = Array.from({length:47}, (_, i) => `assets/images/handsup_${String(i+1).padStart(2,'0')}.png`);
const CHEESEKID_FRAMES = Array.from({length:31}, (_, i) => `assets/images/cheesekid_${String(i+1).padStart(2,'0')}.png`);
const LOST_FOUND_SIGN_FRAMES = Array.from({length:60}, (_, i) => `assets/images/lost_and_found_sign_${String(i+1).padStart(2,'0')}.png`);

// --- preload every animation-frame PNG up front ----------------------
// Frames were previously only fetched the first time their index came up,
// so loops that start ping-ponging within milliseconds of page load
// (HandsUp idle, the carrot/banana ambient loops) would show blank/missing
// frames until the browser caught up — worse on a cold cache or a slow
// connection, which is why it looked different across browsers/machines.
// fetchPriority 'low' keeps these from competing with the background art
// and Pete's first frame for bandwidth, while still warming the cache well
// ahead of when each sequence actually gets used.
function preloadFrames(frameArrays, priority){
  const seen = new Set();
  for(const frames of frameArrays){
    for(const src of frames){
      if(seen.has(src)) continue;
      seen.add(src);
      const img = new Image();
      if(priority) img.fetchPriority = priority;
      img.src = src;
    }
  }
}
// DISCO/HANDSUP/WALK load at normal priority and gate the loading screen
// (see boot() below) — everything else can trickle in at low priority
// since it isn't needed until later (a click, a scroll, or a prop the
// user hasn't reached yet).
preloadFrames([DISCO_FRAMES, HANDSUP_FRAMES, WALK_FRAMES]);
preloadFrames([POINT_BG_FRAMES, POINT_FG_FRAMES, JAZZHANDS_FRAMES, CARROT_FRAMES, BANANA_STAND_FRAMES, CHEESEKID_FRAMES, LOST_FOUND_SIGN_FRAMES], 'low');

const bgImg = document.getElementById('bgImg');
const track = document.getElementById('track');
const scene = document.getElementById('scene');
const leadMargin = document.getElementById('leadMargin');
const trailMargin = document.getElementById('trailMargin');
const scrollSpace = document.getElementById('scrollSpace');
const pete = document.getElementById('pete');
const peteImg = document.getElementById('peteImg');
const hint = document.getElementById('hint');
const carrotProp = document.getElementById('carrotProp');
const carrotSound1 = document.getElementById('carrotSound1');
const carrotSound2 = document.getElementById('carrotSound2');
const ambienceSound = document.getElementById('ambienceSound');
const muteBtn = document.getElementById('muteBtn');
const carrotImg = document.getElementById('carrotImg');
const bananaStandImg = document.getElementById('bananaStandImg');
const cheesekidImg = document.getElementById('cheesekidImg');

// Fix #1 (belt-and-suspenders): force the logo starting point on every
// fresh load or restore, in case scrollRestoration alone isn't enough on
// this browser (e.g. async restores, or back/forward-cache pageshow).
window.scrollTo(0, 0);
window.addEventListener('load', () => window.scrollTo(0, 0));
window.addEventListener('pageshow', (e) => { if(e.persisted) window.scrollTo(0, 0); });

let maxTranslate = 0;
let frameIndex = 0;
let currentX = 0;
let targetX = 0;
let cartHomeLeftPx = 0; // cart-prop's screen-space "home" left offset (px), recomputed in layout()
let broCarHomeLeftPx = 0; // same idea for the B.R.O. car
let lastRenderedX = 0;
let isWrapping = false;
// MOBILE FIX: the page no longer really scrolls. `walkProgress` (0 = logo at
// the start, 1 = logo at the end) replaces window.scrollY. Real page
// scrolling fought phones (URL bar collapsing, bounce, momentum, the
// scrollTo ratchet), which is what broke the site there.
let walkProgress = 0;

/* ==== MOCKUP IDEAS (branch ideas-mockup) ==================================
   1. shop doors   2. "Yeah!" at the end of the street   3. walk backwards
   4. mini-game best score   5. day -> sunset -> night each lap
   ======================================================================== */
let shopOpen = false;          // shop card popup open — freezes walking
let facingLeft = false;        // Pete walking backwards (sprite mirrored)
let endCelebrated = false;     // "Yeah!" already played this lap
let lapCount = 0;              // how many times the street has looped
let sceneWidthPx = 0;          // cached in layout()
function inputBlocked(){
  return lostFoundOpen || mysteryCarrotOpen || window.miniGameOpen || siteLoading || shopOpen || peteState === 'dance';
}
const SCROLL_LENGTH_VH = 4; // same feel as the old 500vh scroll page (500vh - one screen)
// size multiplier: art height / the ~945px-tall desktop window every px
// value in this file and style.css was hand-tuned on. Set in layout().
const REF_ART_HEIGHT = 945;
let uiScale = 1;
let idleOffsetPx = -300;
const IS_TOUCH = matchMedia('(hover: none), (pointer: coarse)').matches;

const GROUND_FRACTION = 0.87;
const PETE_HEIGHT_RATIO = 0.34;

/* ============================================================
   PETE STATE MACHINE
   'idle'    — static spot 300px left of the logo, HandsUp loop,
               until the user starts scrolling (also the state on
               every fresh page load/refresh)
   'walking' — normal scroll-driven walk cycle
   'dance'   — click Pete anytime to trigger, then back to walking/idle
   ============================================================ */
let peteState = 'idle';
let hasArrived = false; // true once the user has started scrolling at least once
let lostFoundOpen = false; // true while the Lost and Found video modal is open — freezes scroll input
window.isLostFoundOpen = () => lostFoundOpen; // read by banana-game.js so the two modals can't stack
let mysteryCarrotOpen = false; // true while the mystery-carrot prompt/video is open — freezes scroll input
let siteLoading = true; // true until boot() below decides enough has loaded — freezes scroll input

let peteOffsetTarget = 0;   // where Pete should sit, relative to screen centre
let peteOffsetCurrent = 0;  // eased actual position

const IDLE_OFFSET_PX = -300; // moved 200px further left of the logo (was -100) so Pete stops blocking it

// one-shot / looping timed animations
let animFrames = null;
let animStart = 0;
let animFrameMs = 90;
let animDurationMs = 0;
let animOnDone = null;

const IDLE_FRAME_MS = 110;
const DANCE_FRAME_MS   = 130;
const DANCE_DURATION_MS = 2600;

function playAnim(frames, frameMs, durationMs, onDone){
  animFrames = frames;
  animStart = performance.now();
  animFrameMs = frameMs;
  animDurationMs = durationMs || frames.length * frameMs;
  animOnDone = onDone || null;
}

function layout(){
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  document.documentElement.style.setProperty('--app-h', viewportHeight + 'px');

  leadMargin.style.width = viewportWidth + 'px';
  trailMargin.style.width = viewportWidth + 'px';

  const artHeightPx = track.clientHeight || viewportHeight;
  uiScale = artHeightPx / REF_ART_HEIGHT;
  document.documentElement.style.setProperty('--s', uiScale);
  const sceneWidth = scene.clientWidth;
  sceneWidthPx = sceneWidth;

  // cart-prop used to be `left:19%` of .scene (inside the transformed .track);
  // now it's a fixed sibling of #pete so its screen position is computed by
  // hand each frame in renderLoop as cartHomeLeftPx + currentX
  const CART_LEFT_FRACTION = 0.08; // moved left from 0.19 to make room for the B.R.O. car
  cartHomeLeftPx = viewportWidth + CART_LEFT_FRACTION * sceneWidth + 100 * uiScale; // nudged right 100px per feedback

  // B.R.O. car sits where the cart used to be, same fixed-sibling pattern
  const BRO_CAR_LEFT_FRACTION = 0.19;
  broCarHomeLeftPx = viewportWidth + BRO_CAR_LEFT_FRACTION * sceneWidth;

  const totalTrackWidth = viewportWidth + sceneWidth + viewportWidth;
  maxTranslate = Math.max(totalTrackWidth - viewportWidth, 0);

  const artTop = (viewportHeight - artHeightPx) / 2;
  const groundY = artTop + GROUND_FRACTION * artHeightPx;
  const peteHeightPx = artHeightPx * PETE_HEIGHT_RATIO;
  pete.style.height = peteHeightPx + 'px';
  pete.style.bottom = (viewportHeight - groundY) + 'px';

  // idle spot: static, 300px left of the logo (which sits at screen centre
  // at rest, since leadMargin is centred and currentX starts at 0).
  // Scaled with the art, and kept on-screen. If there's no room beside the
  // logo (portrait phones) the logo lifts up and Pete stands centred below.
  const logoW = leadMargin.querySelector('.logo-prop').offsetWidth;
  const peteW = peteHeightPx; // HandsUp frames are ~square
  const besideOffset = logoW / 2 + 16 * uiScale + peteW / 2;
  const fitsBeside = viewportWidth / 2 - besideOffset - peteW / 2 >= 8;
  document.body.classList.toggle('stacked', !fitsBeside);
  if(fitsBeside){
    const maxOnScreen = viewportWidth / 2 - peteW / 2 - 8;
    idleOffsetPx = -Math.min(Math.max(-IDLE_OFFSET_PX * uiScale, besideOffset), maxOnScreen);
  } else {
    idleOffsetPx = 0;
  }
  if(peteState === 'idle'){
    peteOffsetCurrent = idleOffsetPx;
    peteOffsetTarget = idleOffsetPx;
  }

  updateTarget();
}

function updateTarget(){
  // (one-way: drainScrollQueue only ever moves walkProgress forward)
  const progress = walkProgress;

  targetX = -progress * maxTranslate;

  // --- leave the idle HandsUp loop the moment scrolling begins --------
  if(peteState === 'idle' && progress > 0){
    hasArrived = true;
    peteState = 'walking';
    peteOffsetTarget = 0;
  }

  if(peteState === 'idle'){
    hint.textContent = (IS_TOUCH ? 'swipe' : 'scroll') + ' to walk →';
    hint.style.opacity = 1;
  } else if(progress > 0.95){
    hint.textContent = 'keep ' + (IS_TOUCH ? 'swiping' : 'scrolling') + ' to loop back ↻';
    hint.style.opacity = 1;
  } else if(peteState === 'walking' && progress > 0.15 && progress < 0.22){
    hint.textContent = 'psst — ' + (IS_TOUCH ? 'tap' : 'click') + ' Pete';
    hint.style.opacity = 1;
  } else {
    hint.style.opacity = 0;
  }

  // MOCKUP 2: "Yeah!" once Pete steps off the end of the street art
  if(!endCelebrated && peteState === 'walking' && !animFrames && !facingLeft &&
     progress * maxTranslate >= sceneWidthPx + window.innerWidth * 0.62){
    endCelebrated = true;
    celebrateEndOfStreet();
  }

  if(!isWrapping && progress >= 1){
    isWrapping = true;
    // snap fully to the true end position first (pure trailMargin, logo
    // centred, no residual eased lag) so this frame's paint is pixel-identical
    // to the leadMargin's resting state we're about to reset to — that's what
    // makes the loop-back seamless instead of a visible pop.
    currentX = targetX;
    track.style.transform = 'translateX(' + currentX + 'px)';
    requestAnimationFrame(() => {
      walkProgress = 0;
      currentX = 0;
      targetX = 0;
      lastRenderedX = 0;
      track.style.transform = 'translateX(0px)';
      cartProp.style.transform = 'translate(' + cartHomeLeftPx + 'px, ' + (50 * uiScale) + 'px)';
      broCarProp.style.transform = 'translate(' + broCarHomeLeftPx + 'px, 0px)';
      setTimeout(() => { isWrapping = false; }, 50);
      // MOCKUP 5: each lap changes the time of day
      endCelebrated = false;
      lapCount++;
      applyTimeOfDay(true);
    });
  }
}

// click Pete: alternate Disco -> JazzHands -> Disco -> JazzHands ...
let peteClickToggle = 0;
pete.addEventListener('click', () => {
  if(peteState === 'dance') return;
  peteState = 'dance';
  scrollQueuePx = 0; // drop any in-flight scroll so Pete doesn't glide mid-dance
  const frames = (peteClickToggle % 2 === 0) ? DISCO_FRAMES : JAZZHANDS_FRAMES;
  peteClickToggle++;
  playAnim(frames, DANCE_FRAME_MS, null, () => {
    if(hasArrived){
      peteState = 'walking';
    } else {
      peteState = 'idle';
      peteOffsetTarget = idleOffsetPx;
    }
  });
});

// --- click the cart: play its sound ---------------------------------
const cartProp = document.querySelector('.cart-prop');
const hotdogSound = document.getElementById('hotdogSound');
cartProp.addEventListener('click', (e) => {
  e.stopPropagation();
  hotdogSound.currentTime = 0;
  hotdogSound.play().catch(() => {});
});

const broCarProp = document.getElementById('broCarProp');

// --- click the carrot peddler: alternate gotthestuff -> lazerwave -> ... ---
// and every 3rd click, pop up the mystery-carrot prompt instead (cycles
// forever: 3rd, 6th, 9th, ...)
let carrotClickToggle = 0;
carrotProp.addEventListener('click', (e) => {
  e.stopPropagation();
  const snd = (carrotClickToggle % 2 === 0) ? carrotSound1 : carrotSound2;
  carrotClickToggle++;
  snd.currentTime = 0;
  snd.play().catch(() => {});
  if(carrotClickToggle % 3 === 0 && !mysteryCarrotOpen){
    openMysteryCarrot();
  }
});

// --- click the banana stand: play its sound, and open the mini-game ---
const bananaStandSound = document.getElementById('bananaStandSound');
bananaStandSound.volume = 0.55; // the proximity auto-cue was a little loud per feedback
bananaStandImg.addEventListener('click', (e) => {
  e.stopPropagation();
  // click sound removed — it overlapped the mini-game's own opening cues;
  // the proximity-triggered auto cue elsewhere still plays as Pete walks up
  if(window.BananaGame) window.BananaGame.open();
});

// --- proximity-triggered pointing gestures --------------------------
// storefronts, the carrot peddler, and the banana stand all sit back in the
// scene, so Pete points at the BACKGROUND for them; the cart is the one
// prop actually in front of him, so it gets the FOREGROUND point instead.
const POINT_TRIGGER_PX = 140;   // how close to screen-centre before it fires
const POINT_RESET_PX   = 500;   // how far away before it can fire again
const POINT_BG_FRAME_MS = 110;
const POINT_FG_FRAME_MS = 110;
const POINT_DURATION_MS = 1100;

const bgGestureTargets = [...document.querySelectorAll('.storefront'), carrotProp, bananaStandImg].map(el => ({el, triggered:false}));
const fgGestureTargets = [cartProp].map(el => ({el, triggered:false}));

function checkPointTriggers(){
  if(peteState !== 'walking' || animFrames) return;
  const centerX = window.innerWidth / 2;

  for(const s of bgGestureTargets){
    const r = s.el.getBoundingClientRect();
    const dist = Math.abs((r.left + r.width/2) - centerX);
    if(dist < POINT_TRIGGER_PX * uiScale && !s.triggered){
      s.triggered = true;
      peteState = 'point-bg';
      playAnim(POINT_BG_FRAMES, POINT_BG_FRAME_MS, POINT_DURATION_MS, () => {
        peteState = 'walking';
      });
      return;
    }
    if(dist > POINT_RESET_PX * uiScale) s.triggered = false;
  }

  for(const g of fgGestureTargets){
    const r = g.el.getBoundingClientRect();
    const dist = Math.abs((r.left + r.width/2) - centerX);
    if(dist < POINT_TRIGGER_PX * uiScale && !g.triggered){
      g.triggered = true;
      peteState = 'point-fg';
      playAnim(POINT_FG_FRAMES, POINT_FG_FRAME_MS, POINT_DURATION_MS, () => {
        peteState = 'walking';
      });
      return;
    }
    if(dist > POINT_RESET_PX * uiScale) g.triggered = false;
  }
}

// --- auto-play sounds as Pete approaches (independent of click sounds) ---
const heyManSound = document.getElementById('heyManSound');
const PROXIMITY_SOUND_TRIGGER_PX = 260; // a bit wider than the point-gesture trigger, so it cues in a little earlier
const PROXIMITY_SOUND_RESET_PX = 650;
const proximitySoundTargets = [
  { el: cartProp,       sound: hotdogSound,      triggered:false, pending:false },
  { el: carrotProp,     sound: heyManSound,       triggered:false, pending:false },
  { el: bananaStandImg, sound: bananaStandSound,  triggered:false, pending:false },
];

function checkProximitySounds(){
  // NOT gated on peteState === 'walking' — checkPointTriggers() switches
  // peteState to 'point-bg'/'point-fg' for ~1.1s whenever Pete passes a
  // storefront, and during that window Pete's position keeps advancing
  // with scroll. If this check were skipped while a gesture was playing,
  // fast scrolling could carry Pete straight through the cart/carrot's
  // trigger zone with the sound never firing. Proximity sound playback
  // only cares about Pete's screen position, so it must run every frame
  // regardless of what animation is currently on his sprite.
  if(peteState === 'idle') return;
  const centerX = window.innerWidth / 2;
  for(const t of proximitySoundTargets){
    const r = t.el.getBoundingClientRect();
    const dist = Math.abs((r.left + r.width/2) - centerX);
    // Only latch `triggered` once play() actually resolves. Browsers block
    // unprompted audio.play() until the page has seen a real user gesture
    // (click/keydown/touchstart) — scrolling itself doesn't count in
    // Chrome/Firefox. If we latched on the attempt instead of the result,
    // one blocked call permanently gave up on that prop for the rest of
    // the pass (Pete can never walk back to it), which is why this only
    // "worked" when the visitor happened to have already clicked or
    // pressed a key before reaching it. Retrying every frame the whole
    // time Pete is within range gives the unlock (see below) many more
    // chances to have landed by the time he's closest.
    if(dist < PROXIMITY_SOUND_TRIGGER_PX * uiScale && !t.triggered && !t.pending){
      t.pending = true;
      t.sound.currentTime = 0;
      t.sound.play().then(() => { t.triggered = true; }).catch(() => { t.pending = false; });
    }
    if(dist > PROXIMITY_SOUND_RESET_PX * uiScale){ t.triggered = false; t.pending = false; }
  }
}

// --- ambient carrot peddler loop (independent of Pete / scroll) -----
const CARROT_FRAME_MS = 90;
let carrotFrameIndex = 0;
let carrotLastStep = 0;
function stepCarrotLoop(now){
  if(now - carrotLastStep > CARROT_FRAME_MS){
    carrotLastStep = now;
    carrotFrameIndex = (carrotFrameIndex + 1) % CARROT_FRAMES.length;
    carrotImg.src = CARROT_FRAMES[carrotFrameIndex];
  }
}

// --- ambient banana stand loop (purely decorative, independent of scroll) ---
const BANANA_STAND_FRAME_MS = 90;
let bananaStandFrameIndex = 0;
let bananaStandLastStep = 0;
function stepBananaStandLoop(now){
  if(now - bananaStandLastStep > BANANA_STAND_FRAME_MS){
    bananaStandLastStep = now;
    bananaStandFrameIndex = (bananaStandFrameIndex + 1) % BANANA_STAND_FRAMES.length;
    bananaStandImg.src = BANANA_STAND_FRAMES[bananaStandFrameIndex];
  }
}

// --- ambient Lost 'n' Found sign loop (purely decorative, independent of scroll) ---
const LOST_FOUND_SIGN_FRAME_MS = 90;
let lostFoundSignFrameIndex = 0;
let lostFoundSignLastStep = 0;
function stepLostFoundSignLoop(now){
  if(now - lostFoundSignLastStep > LOST_FOUND_SIGN_FRAME_MS){
    lostFoundSignLastStep = now;
    lostFoundSignFrameIndex = (lostFoundSignFrameIndex + 1) % LOST_FOUND_SIGN_FRAMES.length;
    lostFoundIcon.src = LOST_FOUND_SIGN_FRAMES[lostFoundSignFrameIndex];
  }
}

// --- ambient cheese kid loop (purely decorative, independent of scroll) ---
// fills the blank lead-margin walk-up stretch — sits between the logo and
// the scene, wiggling in place while Pete walks toward the storefronts.
// The first 3 frames are held back from the ambient loop; only the first
// of those is used, as a single-frame flash reaction on hover.
const CHEESEKID_IDLE_FRAMES = CHEESEKID_FRAMES.slice(3);
const CHEESEKID_HOVER_FRAME = CHEESEKID_FRAMES[0];
const CHEESEKID_HOVER_DURATION_MS = 500; // how long the hover flash holds before resuming the idle loop
const CHEESEKID_COOL_FRAME = 'assets/images/cheesekid_cool.png';
new Image().src = CHEESEKID_COOL_FRAME; // warm the cache so the click reaction never shows a blank frame
const CHEESEKID_COOL_DURATION_MS = 1200; // click reaction: holds the cool pose, then resumes idle/hover
const CHEESEKID_FRAME_MS = 90;
let cheesekidFrameIndex = 0;
let cheesekidLastStep = 0;
let cheesekidCoolUntil = 0;  // performance.now() timestamp the click reaction ends at, 0 when inactive
let cheesekidHoverUntil = 0; // same idea for the hover flash
function stepCheesekidLoop(now){
  if(cheesekidCoolUntil){
    if(now < cheesekidCoolUntil) return; // held on the cool frame, skip normal stepping
    cheesekidCoolUntil = 0;
    cheesekidFrameIndex = 0;
  }
  if(cheesekidHoverUntil){
    if(now < cheesekidHoverUntil) return; // held on the hover flash frame
    cheesekidHoverUntil = 0;
    cheesekidFrameIndex = 0;
  }
  if(now - cheesekidLastStep > CHEESEKID_FRAME_MS){
    cheesekidLastStep = now;
    cheesekidFrameIndex = (cheesekidFrameIndex + 1) % CHEESEKID_IDLE_FRAMES.length;
    cheesekidImg.src = CHEESEKID_IDLE_FRAMES[cheesekidFrameIndex];
  }
}
cheesekidImg.addEventListener('mouseenter', () => {
  if(cheesekidCoolUntil) return; // don't interrupt an in-progress click reaction
  cheesekidHoverUntil = performance.now() + CHEESEKID_HOVER_DURATION_MS;
  cheesekidImg.src = CHEESEKID_HOVER_FRAME;
});
cheesekidImg.addEventListener('click', () => {
  cheesekidCoolUntil = performance.now() + CHEESEKID_COOL_DURATION_MS;
  cheesekidHoverUntil = 0;
  cheesekidImg.src = CHEESEKID_COOL_FRAME;
});

// --- Fix #2: lock walk speed to a fixed rate, no ramping ----------------
// Wheel/touch input used to be queued proportional to each event's raw
// delta, then drained a fixed number of px per animation frame. That has
// two problems: trackpad deltaY magnitude (and event frequency, e.g. long
// momentum tails) varies wildly by OS/driver, so the "same" swipe could
// queue very different amounts on different machines; and draining by a
// fixed px-per-*frame* amount is itself frame-rate dependent — the exact
// same input converges faster in wall-clock time on a 144Hz display than
// a 60Hz one. Both show up as "speed varies by machine".
//
// Fix: (1) every wheel/touch event queues the SAME fixed amount regardless
// of how hard/fast the trackpad reports the gesture — direction only,
// magnitude ignored — so a gentle nudge and a violent flick walk Pete at
// the same speed; (2) the queue drains by a fixed px-per-*second* rate
// (time-normalized via the frame's real elapsed ms, not a per-frame
// constant), so speed no longer depends on frame rate either. The result
// is a single constant walk speed, the same on every machine/input device.
const MAX_SCROLL_PX_PER_SEC = 300; // constant walk speed (was 5px/frame at an assumed 60fps)
const SCROLL_QUEUE_CAP = MAX_SCROLL_PX_PER_SEC * 0.1; // ~100ms of backlog, so input release stops things quickly
let scrollQueuePx = 0;

function queueScroll(direction){
  // direction is a sign (+1/-1) — always jump straight to the cap, since
  // every qualifying input should walk at the one fixed speed, not ramp
  // up toward it.
  scrollQueuePx = Math.sign(direction) * SCROLL_QUEUE_CAP;
}

window.addEventListener('wheel', (e) => {
  // don't walk Pete behind the video popup / loading screen, or while
  // he's mid-dance — a click-triggered dance should hold him in place
  if(inputBlocked()) return;
  e.preventDefault();
  // vertical wheel, or a sideways two-finger trackpad swipe
  queueScroll(Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY);
}, { passive:false });

// touch: swipe UP or swipe LEFT both walk forward (whichever way the thumb
// naturally goes on a sideways street)
let touchLast = null;
window.addEventListener('touchstart', (e) => {
  touchLast = { x:e.touches[0].clientX, y:e.touches[0].clientY };
}, { passive:true });
window.addEventListener('touchmove', (e) => {
  if(inputBlocked()) return;
  if(touchLast === null) return;
  e.preventDefault();
  const x = e.touches[0].clientX, y = e.touches[0].clientY;
  const dx = touchLast.x - x, dy = touchLast.y - y;
  if(Math.abs(dx) < 1 && Math.abs(dy) < 1) return; // finger resting — ignore jitter
  queueScroll(Math.abs(dx) > Math.abs(dy) ? dx : dy);
  touchLast = { x, y };
}, { passive:false });
window.addEventListener('touchend', () => { touchLast = null; }, { passive:true });

const SCROLL_KEY_PX = {
  ' ': 120, 'ArrowRight': 40, 'ArrowLeft': -40,
  'PageDown': 400, 'PageUp': -400,
};
window.addEventListener('keydown', (e) => {
  // leave Space/Arrow keys alone while the video modal is open — they're
  // the native <video> controls' own play/pause/seek shortcuts
  if(inputBlocked()) return;
  if(e.key in SCROLL_KEY_PX){
    e.preventDefault();
    queueScroll(SCROLL_KEY_PX[e.key]);
  }
}, { passive:false });

function drainScrollQueue(dtMs){
  if(scrollQueuePx !== 0){
    const maxStep = MAX_SCROLL_PX_PER_SEC * (dtMs / 1000);
    const step = Math.sign(scrollQueuePx) * Math.min(Math.abs(scrollQueuePx), maxStep);
    scrollQueuePx -= step;
    // MAX_SCROLL_PX_PER_SEC was tuned on the ~945px desktop, so scale it with
    // the screen height to keep the same walk speed through the street.
    if(step !== 0 && !isWrapping){
      const delta = step / (SCROLL_LENGTH_VH * window.innerHeight / uiScale);
      if(step > 0){
        walkProgress = Math.min(1, walkProgress + delta);
        facingLeft = false;
      } else if(hasArrived){
        // MOCKUP 3: walking backwards (sprite mirrored). Stops once the
        // start of the street reaches Pete, so he never walks over the logo.
        const minProgress = (window.innerWidth / 2) / maxTranslate;
        const next = Math.max(walkProgress + delta, Math.min(walkProgress, minProgress));
        if(next < walkProgress) facingLeft = true;
        walkProgress = next;
      }
      updateTarget();
    }
  }
}

window.addEventListener('resize', layout);
if(window.visualViewport) window.visualViewport.addEventListener('resize', layout);
window.addEventListener('orientationchange', () => setTimeout(layout, 300));
if(document.fonts && document.fonts.ready) document.fonts.ready.then(layout); // logo width changes once the pixel font loads

if(bgImg.complete && bgImg.naturalWidth > 0){
  layout();
} else {
  bgImg.addEventListener('load', layout);
}

// Pete's idle-spot -> walking-position offset used to exponentially ease
// toward its target — that always takes its biggest single step on the
// very first frame, the same frame the sprite swaps from the HandsUp
// idle pose to the walk cycle, so the pose change and a big sudden jump
// toward the logo landed simultaneously (walk cycle never visibly seen
// left of the logo). A fixed px/sec time-based fix for THAT introduced a
// new problem: it ran on its own clock, independent of the leg-cycle
// animation below (which is purely distance-based, driven by currentX).
// A single short scroll burst finishes draining quickly — currentX stops
// moving and the legs freeze on one frame — while the time-based offset
// kept gliding for its full duration regardless, so Pete's body kept
// sliding toward the logo with frozen legs until more scroll input came
// in. Fix: drive the offset from the SAME accumulated |Δcurrentx| that
// drives the leg cycle, so the two can only ever move in lockstep —
// there's no clock of its own to get out of sync with.
let walkOffsetProgress = 0; // accumulated |Δcurrentx| since Pete started walking, capped at -IDLE_OFFSET_PX
const FRAME_DISTANCE = 11;
let idleFrameIndex = 0;
let idleFrameDir = 1;
let idleLastStep = 0;
let lastFrameTime = performance.now();

// --- ambient Disco/JazzHands cycle when the user pauses mid-walk ------
// Distinct from the true 'idle' state above (HandsUp, only before the
// user has ever scrolled) — this kicks in once Pete is already walking
// but the user stops giving scroll input for a while, so he isn't just
// frozen mid-stride. Reverts to the walk cycle the instant movement
// resumes.
const WALK_PAUSE_MS = 3000;
let lastWalkMoveTime = performance.now();
let pausedAmbientActive = false;
let pauseFrames = DISCO_FRAMES;
let pauseFrameIndex = 0;
let pauseFrameDir = 1;
let pauseLastStep = 0;
let pauseReachedEnd = false;

function renderLoop(){
  const now = performance.now();
  const dtMs = now - lastFrameTime;
  lastFrameTime = now;
  // frozen while dancing — see the click handler and input listeners above
  if(peteState !== 'dance') drainScrollQueue(dtMs);

  // no easing here on purpose — currentX tracks targetX directly so walk
  // speed is set entirely by the fixed-rate scroll drain above, with no
  // extra smoothing/ramp layered on top (see Fix #2 above)
  const walkedThisFrame = Math.abs(targetX - currentX);
  currentX = targetX;
  track.style.transform = 'translateX(' + currentX + 'px)';
  cartProp.style.transform = 'translate(' + (cartHomeLeftPx + currentX) + 'px, ' + (50 * uiScale) + 'px)';
  broCarProp.style.transform = 'translate(' + (broCarHomeLeftPx + currentX) + 'px, 0px)';

  if(peteOffsetTarget === 0){
    walkOffsetProgress = Math.min(-idleOffsetPx, walkOffsetProgress + walkedThisFrame);
    peteOffsetCurrent = idleOffsetPx + walkOffsetProgress;
  } else {
    peteOffsetCurrent = peteOffsetTarget;
  }
  pete.style.transform = 'translateX(calc(-50% + ' + peteOffsetCurrent + 'px))' + (facingLeft && !animFrames ? ' scaleX(-1)' : '');

  if(animFrames){
    // time-based one-shot / looped animation (dance or point gesture)
    const elapsed = performance.now() - animStart;
    if(elapsed >= animDurationMs){
      const done = animOnDone;
      animFrames = null;
      animOnDone = null;
      if(done) done();
      peteImg.src = WALK_FRAMES[frameIndex];
    } else {
      const i = Math.floor(elapsed / animFrameMs) % animFrames.length;
      peteImg.src = animFrames[i];
    }
  } else if(peteState === 'idle'){
    // ambient HandsUp loop, independent of scroll, until the user scrolls.
    // HANDSUP_FRAMES is a one-directional crouch->big-jump animation, not
    // a seamless tile (frame 1 and the last frame are very different
    // poses) — wrapping straight back to frame 0 caused a visible pop
    // once per cycle, so ping-pong back and forth instead.
    const now = performance.now();
    if(now - idleLastStep > IDLE_FRAME_MS){
      idleLastStep = now;
      idleFrameIndex += idleFrameDir;
      if(idleFrameIndex >= HANDSUP_FRAMES.length - 1){
        idleFrameIndex = HANDSUP_FRAMES.length - 1;
        idleFrameDir = -1;
      } else if(idleFrameIndex <= 0){
        idleFrameIndex = 0;
        idleFrameDir = 1;
      }
      peteImg.src = HANDSUP_FRAMES[idleFrameIndex];
    }
  } else {
    // normal scroll-driven walk cycle, with an ambient Disco/JazzHands
    // ping-pong cycle kicking in if the user stops scrolling for
    // WALK_PAUSE_MS mid-walk, instead of leaving Pete frozen mid-stride
    if(walkedThisFrame > 0){
      lastWalkMoveTime = now;
      pausedAmbientActive = false;
    } else if(!pausedAmbientActive && now - lastWalkMoveTime > WALK_PAUSE_MS){
      pausedAmbientActive = true;
      pauseFrames = DISCO_FRAMES;
      pauseFrameIndex = 0;
      pauseFrameDir = 1;
      pauseReachedEnd = false;
      pauseLastStep = now;
    }

    if(pausedAmbientActive){
      // same ping-pong-then-swap-loop pattern as the true idle state above
      if(now - pauseLastStep > DANCE_FRAME_MS){
        pauseLastStep = now;
        pauseFrameIndex += pauseFrameDir;
        if(pauseFrameIndex >= pauseFrames.length - 1){
          pauseFrameIndex = pauseFrames.length - 1;
          pauseFrameDir = -1;
          pauseReachedEnd = true;
        } else if(pauseFrameIndex <= 0){
          pauseFrameIndex = 0;
          pauseFrameDir = 1;
          if(pauseReachedEnd){
            pauseReachedEnd = false;
            pauseFrames = (pauseFrames === DISCO_FRAMES) ? JAZZHANDS_FRAMES : DISCO_FRAMES;
          }
        }
        peteImg.src = pauseFrames[pauseFrameIndex];
      }
    } else {
      const delta = Math.abs(currentX - lastRenderedX);
      if(delta > FRAME_DISTANCE * uiScale){
        lastRenderedX = currentX;
        frameIndex = (frameIndex + 1) % WALK_FRAMES.length;
        peteImg.src = WALK_FRAMES[frameIndex];
      }
    }
  }

  checkPointTriggers();
  checkProximitySounds();
  stepCarrotLoop(performance.now());
  stepBananaStandLoop(performance.now());
  stepCheesekidLoop(performance.now());
  stepLostFoundSignLoop(performance.now());

  requestAnimationFrame(renderLoop);
}

peteImg.src = HANDSUP_FRAMES[0];
carrotImg.src = CARROT_FRAMES[0];
bananaStandImg.src = BANANA_STAND_FRAMES[0];
cheesekidImg.src = CHEESEKID_IDLE_FRAMES[0];
layout();
requestAnimationFrame(renderLoop);

// --- loading screen: Pete's Disco spin, shown until the assets the site
// actually needs first (background art, the idle loop, the walk cycle)
// are ready, or LOADING_TIMEOUT_MS elapses — whichever comes first, so a
// slow connection gets a spinner instead of a stuck page rather than an
// indefinite wait. Scroll input stays frozen (siteLoading, checked in the
// wheel/touch/keydown handlers above) until this resolves. ------------
const loadingScreen = document.getElementById('loadingScreen');
const loadingPeteImg = document.getElementById('loadingPeteImg');
const LOADING_SPIN_FRAME_MS = 90;
const LOADING_TIMEOUT_MS = 6000;

let loadingSpinIndex = 0;
const loadingSpinTimer = setInterval(() => {
  loadingSpinIndex = (loadingSpinIndex + 1) % DISCO_FRAMES.length;
  loadingPeteImg.src = DISCO_FRAMES[loadingSpinIndex];
}, LOADING_SPIN_FRAME_MS);
loadingPeteImg.src = DISCO_FRAMES[0];

function loadImage(src){
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = resolve;
    img.onerror = resolve; // don't let one broken asset hang the loading screen forever
    img.src = src;
  });
}

const criticalLoad = Promise.all([
  loadImage(bgImg.getAttribute('src')),
  ...DISCO_FRAMES.map(loadImage),
  ...HANDSUP_FRAMES.map(loadImage),
  ...WALK_FRAMES.map(loadImage),
]);
const loadingTimeout = new Promise((resolve) => setTimeout(resolve, LOADING_TIMEOUT_MS));

Promise.race([criticalLoad, loadingTimeout]).then(() => {
  clearInterval(loadingSpinTimer);
  siteLoading = false;
  loadingScreen.classList.add('hidden');
});

// --- mute / sound-on toggle, applies to every audio element on the page ---
let isMuted = false;
try { isMuted = localStorage.getItem('eatsWithPeteMuted') === '1'; } catch(e) {}

window.isSiteMuted = () => isMuted; // read by banana-game.js — Web Audio synth SFX aren't <audio> elements, so applyMuteState()'s querySelectorAll can't reach them

function applyMuteState(){
  document.querySelectorAll('audio, video').forEach(a => { a.muted = isMuted; });
  muteBtn.textContent = isMuted ? '🔇' : '🔊';
  muteBtn.setAttribute('aria-label', isMuted ? 'Unmute sound' : 'Mute sound');
}
applyMuteState();

muteBtn.addEventListener('click', () => {
  isMuted = !isMuted;
  applyMuteState();
  try { localStorage.setItem('eatsWithPeteMuted', isMuted ? '1' : '0'); } catch(e) {}
  if(!isMuted) ambienceSound.play().catch(() => {});
});

// --- ambience: attempt autoplay immediately on load, in case this domain
// has already crossed the browser's media-engagement threshold ---
ambienceSound.play().catch(() => {});

// --- unlock every sound on the page on the first real user gesture -------
// Browsers require an actual "user activation" event (click, keydown,
// touchstart, pointerdown) before audio.play() is allowed to succeed
// unprompted — and scrolling (wheel/trackpad) does NOT count as one in
// Chrome or Firefox. This page's whole interaction model is "scroll to
// walk", so a visitor who only ever scrolls may never trip a qualifying
// gesture, and every proximity/ambience sound stays silently blocked for
// the rest of the session. We listen (capture phase, once) for the widest
// practical set of real gesture types and, on the first one, play()+pause()
// every <audio> element so all of them are unlocked together — regardless
// of which specific interaction ends up being the one that qualifies.
const gameBananaSound1 = document.getElementById('gameBananaSound1');
const gameBananaSound2 = document.getElementById('gameBananaSound2');
const gameFreezeSound = document.getElementById('gameFreezeSound');
const gamePeteArrghSound = document.getElementById('gamePeteArrghSound');
const gameMiniMusic = document.getElementById('gameMiniMusic');
const allSounds = [hotdogSound, carrotSound1, carrotSound2, heyManSound, bananaStandSound, ambienceSound, gameBananaSound1, gameBananaSound2, gameFreezeSound, gamePeteArrghSound, gameMiniMusic];

// --- click the banana crate: alternate the two banana sounds --------
let bananaCrateClickToggle = 0;
const bananaCrateProp = document.getElementById('bananaCrateProp');
bananaCrateProp.addEventListener('click', (e) => {
  e.stopPropagation();
  const snd = (bananaCrateClickToggle % 2 === 0) ? gameBananaSound1 : gameBananaSound2;
  bananaCrateClickToggle++;
  snd.currentTime = 0;
  snd.play().catch(() => {});
});
// iOS Safari only counts touchEND / click as a real tap (touchstart and
// wheel don't unlock audio there), so listen for those too, and keep
// retrying on each gesture until the ambience track actually starts —
// the old version gave up after the very first event, even if it failed.
// Sounds are muted while being unlocked so nothing audibly blips.
const UNLOCK_EVENTS = ['pointerdown', 'pointerup', 'mousedown', 'touchend', 'click', 'keydown'];
let audioUnlocked = false;
let audioUnlocking = false;
function unlockAudioOnce(){
  if(audioUnlocked || audioUnlocking) return;
  audioUnlocking = true;
  allSounds.forEach(a => {
    if(a === ambienceSound) return;
    a.muted = true;
    a.play().then(() => { a.pause(); a.currentTime = 0; a.muted = isMuted; })
            .catch(() => { a.muted = isMuted; });
  });
  ambienceSound.play().then(() => {
    audioUnlocked = true;
    UNLOCK_EVENTS.forEach(ev => window.removeEventListener(ev, unlockAudioOnce, true));
  }).catch(() => {}).finally(() => { audioUnlocking = false; });
}
UNLOCK_EVENTS.forEach(ev => window.addEventListener(ev, unlockAudioOnce, { capture:true, passive:true }));

// --- Lost and Found: click the icon to pop up the video --------------
const lostFoundIcon = document.getElementById('lostFoundIcon');
lostFoundIcon.src = LOST_FOUND_SIGN_FRAMES[0];
const lostFoundModal = document.getElementById('lostFoundModal');
const lostFoundBackdrop = document.getElementById('lostFoundBackdrop');
const lostFoundClose = document.getElementById('lostFoundClose');
const lostFoundVideo = document.getElementById('lostFoundVideo');

function openLostFound(){
  if(window.miniGameOpen) return; // don't stack modals
  lostFoundOpen = true;
  lostFoundModal.classList.add('open');
  lostFoundModal.setAttribute('aria-hidden', 'false');
  lostFoundVideo.currentTime = 0;
  lostFoundVideo.play().catch(() => {});
}

function closeLostFound(){
  lostFoundOpen = false;
  lostFoundModal.classList.remove('open');
  lostFoundModal.setAttribute('aria-hidden', 'true');
  lostFoundVideo.pause();
}

lostFoundIcon.addEventListener('click', (e) => {
  e.stopPropagation();
  openLostFound();
});
lostFoundIcon.addEventListener('keydown', (e) => {
  if(e.key === 'Enter' || e.key === ' '){
    e.preventDefault();
    openLostFound();
  }
});
lostFoundBackdrop.addEventListener('click', closeLostFound);
lostFoundClose.addEventListener('click', closeLostFound);
lostFoundVideo.addEventListener('ended', closeLostFound);
window.addEventListener('keydown', (e) => {
  if(lostFoundOpen && e.key === 'Escape') closeLostFound();
});

// --- Mystery carrot: 3rd carrot-peddler click pops up a Yes/No prompt,
// and YES swaps to the pete_trip video (see the carrotProp click handler
// above for the trigger) -------------------------------------------------
const mysteryCarrotModal = document.getElementById('mysteryCarrotModal');
const mysteryCarrotBackdrop = document.getElementById('mysteryCarrotBackdrop');
const mysteryCarrotQuestion = document.getElementById('mysteryCarrotQuestion');
const mysteryCarrotVideoWrap = document.getElementById('mysteryCarrotVideoWrap');
const mysteryCarrotYes = document.getElementById('mysteryCarrotYes');
const mysteryCarrotNo = document.getElementById('mysteryCarrotNo');
const mysteryCarrotClose = document.getElementById('mysteryCarrotClose');
const mysteryCarrotVideo = document.getElementById('mysteryCarrotVideo');

function openMysteryCarrot(){
  if(window.miniGameOpen || lostFoundOpen) return; // don't stack modals
  mysteryCarrotOpen = true;
  mysteryCarrotModal.classList.add('open');
  mysteryCarrotModal.setAttribute('aria-hidden', 'false');
  mysteryCarrotQuestion.style.display = '';
  mysteryCarrotVideoWrap.classList.remove('show');
}

function closeMysteryCarrot(){
  mysteryCarrotOpen = false;
  mysteryCarrotModal.classList.remove('open');
  mysteryCarrotModal.setAttribute('aria-hidden', 'true');
  mysteryCarrotVideo.pause();
}

mysteryCarrotYes.addEventListener('click', () => {
  // the carrot peddler's own click-sound cue (from the 3rd click that
  // opened this prompt) can still be ringing out — stop it so it doesn't
  // overlap the video's own audio
  carrotSound1.pause();
  carrotSound2.pause();
  mysteryCarrotQuestion.style.display = 'none';
  mysteryCarrotVideoWrap.classList.add('show');
  mysteryCarrotVideo.currentTime = 0;
  mysteryCarrotVideo.play().catch(() => {});
});
mysteryCarrotNo.addEventListener('click', closeMysteryCarrot);
mysteryCarrotBackdrop.addEventListener('click', closeMysteryCarrot);
mysteryCarrotClose.addEventListener('click', closeMysteryCarrot);
mysteryCarrotVideo.addEventListener('ended', closeMysteryCarrot);
window.addEventListener('keydown', (e) => {
  if(mysteryCarrotOpen && e.key === 'Escape') closeMysteryCarrot();
});


// --- pause the street ambience while the tab/app is in the background ----
document.addEventListener('visibilitychange', () => {
  if(document.hidden) ambienceSound.pause();
  else if(!isMuted && audioUnlocked && !window.miniGameOpen) ambienceSound.play().catch(() => {});
});

/* ==========================================================================
   MOCKUP 2 + 5: end-of-street celebration and time of day per lap
   ========================================================================== */
const YEAH_PINGPONG = [...YEAH_FRAMES, ...YEAH_FRAMES.slice(1, -1).reverse()];
preloadFrames([YEAH_FRAMES], 'low');
const TIMES_OF_DAY = [
  { key:'day',    label:'DAY' },
  { key:'sunset', label:'SUNSET' },
  { key:'night',  label:'NIGHT' },
];
const lapBanner = document.getElementById('lapBanner');
let lapBannerTimer = null;
function showBanner(html, ms){
  lapBanner.innerHTML = html;
  lapBanner.classList.remove('show');
  void lapBanner.offsetWidth; // restart the pop animation
  lapBanner.classList.add('show');
  clearTimeout(lapBannerTimer);
  lapBannerTimer = setTimeout(() => lapBanner.classList.remove('show'), ms || 2600);
}
function celebrateEndOfStreet(){
  scrollQueuePx = 0;
  peteState = 'dance'; // reuses the dance freeze: no walking mid-celebration
  playAnim(YEAH_PINGPONG, 110, 2400, () => { peteState = 'walking'; });
  const next = TIMES_OF_DAY[(lapCount + 1) % TIMES_OF_DAY.length];
  showBanner('YEAH!<br><small>STREET COMPLETE · NEXT LAP: ' + next.label + '</small>', 2600);
}
function applyTimeOfDay(announce){
  const tod = TIMES_OF_DAY[lapCount % TIMES_OF_DAY.length];
  document.body.dataset.tod = tod.key;
  if(announce) showBanner('LAP ' + (lapCount + 1) + '<br><small>' + tod.label + '</small>', 2200);
}
applyTimeOfDay(false);

/* ==========================================================================
   MOCKUP 1: shop doors — tap a shop sign to open its card
   (all text + links below are PLACEHOLDERS to replace with real content)
   ========================================================================== */
const SHOPS = {
  episodes: { title:'EPISODES', body:'Every episode of Eats with Pete, newest first.', cta:'WATCH NOW', href:'#' },
  recipes:  { title:'RECIPES',  body:'Cook along with Pete — recipes from the show.', cta:'GET COOKING', href:'#' },
  skits:    { title:'SKITS',    body:'Short bits, outtakes and street skits.', cta:'WATCH SKITS', href:'#' },
  shop:     { title:'SHOP',     body:'Merch from the street. Hot dogs not included.', cta:'VISIT SHOP', href:'#' },
  about:    { title:'ABOUT',    body:'Who is Pete? Where is this street? Socials + contact.', cta:'MEET PETE', href:'#' },
};
const shopModal = document.getElementById('shopModal');
const shopTitle = document.getElementById('shopTitle');
const shopBody = document.getElementById('shopBody');
const shopCta = document.getElementById('shopCta');
function openShop(key){
  const info = SHOPS[key];
  if(!info || window.miniGameOpen || lostFoundOpen || mysteryCarrotOpen) return;
  shopOpen = true;
  scrollQueuePx = 0;
  shopTitle.textContent = info.title;
  shopBody.textContent = info.body;
  shopCta.textContent = info.cta + ' →';
  shopCta.href = info.href;
  shopModal.classList.add('open');
  shopModal.setAttribute('aria-hidden', 'false');
}
function closeShop(){
  shopOpen = false;
  shopModal.classList.remove('open');
  shopModal.setAttribute('aria-hidden', 'true');
}
document.querySelectorAll('.storefront[data-shop]').forEach(a => {
  a.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); openShop(a.dataset.shop); });
});
document.getElementById('shopBackdrop').addEventListener('click', closeShop);
document.getElementById('shopClose').addEventListener('click', closeShop);
shopCta.addEventListener('click', (e) => { if(shopCta.getAttribute('href') === '#') e.preventDefault(); });
window.addEventListener('keydown', (e) => { if(shopOpen && e.key === 'Escape') closeShop(); });

// shop signs pop up as Pete walks past (works on touch screens — no hover)
const shopSigns = [...document.querySelectorAll('.storefront[data-shop]')].map(el => ({ el, near:false }));
(function popSigns(){
  const cx = window.innerWidth / 2;
  for(const s of shopSigns){
    const r = s.el.getBoundingClientRect();
    const near = hasArrived && Math.abs(r.left + r.width / 2 - cx) < 220 * uiScale;
    if(near !== s.near){ s.near = near; s.el.classList.toggle('near', near); }
  }
  requestAnimationFrame(popSigns);
})();

/* ==========================================================================
   MOCKUP 4: banana stand shows your best mini-game score
   ========================================================================== */
const bananaBest = document.getElementById('bananaBest');
function renderBest(){
  const best = (window.BananaGame && window.BananaGame.best) ? window.BananaGame.best() : 0;
  bananaBest.innerHTML = best > 0 ? 'BEST<br>' + best : 'PLAY<br>ME!';
}
renderBest();
window.addEventListener('bananabest', () => {
  renderBest();
  bananaBest.classList.remove('bump'); void bananaBest.offsetWidth; bananaBest.classList.add('bump');
});
bananaBest.addEventListener('click', (e) => {
  e.stopPropagation();
  if(window.BananaGame) window.BananaGame.open();
});
