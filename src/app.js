const $ = s => document.querySelector(s);
const bodyEl = document.body;
const gachaStage = $('#gachaStage'), galleryStage = $('#galleryStage');
const tabGacha = $('#tabGacha'), tabGallery = $('#tabGallery'), galleryTitle = $('#galleryTitle');
const galName = $('#galName'), galMeta = $('#galMeta');
const counterPill = $('#counterPill'), counterText = $('#counterText'), tuneBtn = $('#tuneBtn');
const voicePill = $('#voicePill'), voiceLabel = $('#voiceLabel');
const scene = $('#scene'), pack = $('#pack'), flap = $('#flap'), hit = $('#hit'), ground = $('#ground'), again = $('#again'), live = $('#live'), burstRays = $('#burstRays');
const packBody = [...pack.querySelectorAll(':scope > .skin')], bodyLip = pack.querySelector('.lips .lip');
const packSeries = $('#packSeries'), packCover = $('#packCover'), bgHeroImg = $('#bgHeroImg'), galRearPhoto = $('#galRearPhoto');
packCover.src = ART.cover.photo;
bgHeroImg.src = ART.bgHero;
galRearPhoto.src = ART.cardBack;

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const handheld = matchMedia('(pointer: coarse)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), rand = (a, b) => a + Math.random() * (b - a);

/* ---------- 5 RESCENE × Samsung Galaxy Z Fold8 Cards (Plan A: Anchored Strictly to Each Member's Real Fold8 Device Finish + Samsung Titanium/Navy Palette) ---------- */
const CATALOG = [
  {
    id: 'woni',
    code: 'RSC-01',
    name: 'WONI',
    cn: '원이 · 香槟银 Champagne Silver',
    rarity: 'UR',
    accent: '#9c8669',
    bgTop: '#fbfaf7', bgMid: '#f1ede6', bgBot: '#e3ddd2',
    packHex: '#3c362e',
    packLabel: 'CHAMPAGNE TITANIUM',
    bezel: 'linear-gradient(145deg,#524a3f,#1d1a16 56%,#3d362d)',
    frameColor: '#2c2720',
    edge: '#191612',
    glow: 'rgba(156,134,105,.46)',
    rainbow: 'repeating-linear-gradient(115deg,#f4e7cf 0%,#fcf9f2 7%,#d8c3a0 14%,#eaeef6 21%,#efe1c6 28%,#f4e7cf 35%)',
    confetti: ['#d8c3a0', '#9c8669', '#f4ede0', '#1428a0', '#ffffff'],
    scent: '郑元伊(郑沅飞) · 队长 · 2004.05.25 · ESFP · 猫咪 JOTA · Fold8 香槟银 (语音 00:00-00:39)',
    clipRange: '00:00–00:39',
  },
  {
    id: 'liv',
    code: 'RSC-02',
    name: 'LIV',
    cn: '리브 · 曜石黑 Crafted Black',
    rarity: 'SSR',
    accent: '#1b2230',
    bgTop: '#f7f8fa', bgMid: '#eaedf3', bgBot: '#dbe0ea',
    packHex: '#181c24',
    packLabel: 'CRAFTED BLACK',
    bezel: 'linear-gradient(145deg,#383d47,#14171d 56%,#252932)',
    frameColor: '#1b1e26',
    edge: '#101218',
    glow: 'rgba(27,34,48,.48)',
    rainbow: 'repeating-linear-gradient(115deg,#e4e9f2 0%,#b8c6de 7%,#f7f9fc 14%,#92a6c4 21%,#d7e2f2 28%,#e4e9f2 35%)',
    confetti: ['#1b2230', '#8c99b0', '#dce2ec', '#1428a0', '#ffffff'],
    scent: '陈京誾(yín) · Vocal · 2006.10.11 · ESFP · 仓鼠 RIBBU · Fold8 曜石黑 (语音 00:40-01:33)',
    clipRange: '00:40–01:33',
  },
  {
    id: 'minami',
    code: 'RSC-03',
    name: 'MINAMI',
    cn: '미나미 · 象牙白 Silk Ivory',
    rarity: 'UR',
    accent: '#5c6b82',
    bgTop: '#fafafc', bgMid: '#eff1f6', bgBot: '#e1e5ef',
    packHex: '#253147',
    packLabel: 'SILK IVORY TITANIUM',
    bezel: 'linear-gradient(145deg,#4f5664,#1e222b 56%,#393f4c)',
    frameColor: '#2a2f3a',
    edge: '#181c24',
    glow: 'rgba(92,107,130,.46)',
    rainbow: 'repeating-linear-gradient(115deg,#f6f3ec 0%,#dce6f5 7%,#ebe5d8 14%,#ffffff 21%,#cfd9ec 28%,#f6f3ec 35%)',
    confetti: ['#ece7dc', '#5c6b82', '#d7e1f0', '#1428a0', '#ffffff'],
    scent: '伊藤南美 · Vocal All-rounder · 2006.11.29 · ENFP · 海豹 MING · Fold8 象牙白 (语音 01:34-02:34)',
    clipRange: '01:34–02:34',
  },
  {
    id: 'may',
    code: 'RSC-04',
    name: 'MAY',
    cn: '메이 · 雾青绿 Sage Mint',
    rarity: 'SSR',
    accent: '#4e7f70',
    bgTop: '#f5faf8', bgMid: '#e6f0ec', bgBot: '#d5e4de',
    packHex: '#1f3b34',
    packLabel: 'SAGE TITANIUM',
    bezel: 'linear-gradient(145deg,#384e47,#16211d 56%,#283b35)',
    frameColor: '#20302b',
    edge: '#131d1a',
    glow: 'rgba(78,127,112,.46)',
    rainbow: 'repeating-linear-gradient(115deg,#c5e5d8 0%,#f3f9f6 7%,#8ec4b1 14%,#dceae6 21%,#b4dcd0 28%,#c5e5d8 35%)',
    confetti: ['#8ec4b1', '#4e7f70', '#dff0e9', '#1428a0', '#ffffff'],
    scent: '李香彬 · Vocal · 2008.08.19 · INTP · 大象 YAM · Fold8 雾青绿 (语音 02:35-02:56)',
    clipRange: '02:35–02:56',
  },
  {
    id: 'zena',
    code: 'RSC-05',
    name: 'ZENA',
    cn: '제나 · 钛影淡紫 Silver Lilac',
    rarity: 'SP',
    accent: '#6c6687',
    bgTop: '#f8f8fb', bgMid: '#eceef5', bgBot: '#dfe3ee',
    packHex: '#323846',
    packLabel: 'SILVER SHADOW',
    bezel: 'linear-gradient(145deg,#464a59,#1c1f28 56%,#333745)',
    frameColor: '#272a36',
    edge: '#181a22',
    glow: 'rgba(138,126,176,.40)',
    rainbow: 'repeating-linear-gradient(115deg,#e2dce8 0%,#f5f7fb 7%,#cbc2df 14%,#dce6f5 21%,#e7e2f0 28%,#e2dce8 35%)',
    confetti: ['#cbc2df', '#8d97ab', '#e6e8f2', '#1428a0', '#ffffff'],
    scent: '金柯咏 · 忙内 Dance · 2008.11.27 · INFP · 松鼠 ZZEROMING · Fold8 钛影淡紫 (语音 02:57-03:37)',
    clipRange: '02:57–03:37',
  },
];

/* Samsung × RESCENE default group pack theme (Galaxy Navy #142442 + Samsung Blue #1428A0) */
const GROUP_PACK = {
  id: 'group',
  name: 'RESCENE',
  accent: '#1428a0',
  bgTop: '#f7f9fd', bgMid: '#e9eff8', bgBot: '#dae3f2',
  packHex: '#142442',
  packLabel: 'GALAXY NAVY',
  glow: 'rgba(20,40,160,.48)',
  confetti: ['#1428a0', '#2b99c4', '#045a42', '#ecd25b', '#dce6f5', '#ffffff'],
};

// Pre-decode all 8 campaign photos (including hero background & unified card back)
[ART.bgHero, ART.cardBack, ...Object.values(ART).filter(v => v && v.photo).map(v => v.photo)].forEach(src => {
  const i = new Image(); i.src = src; i.decode().catch(() => {});
});

// Persistent collection tracking (localStorage)
const STORAGE_KEY = 'rescene-holo-owned-v2';
let owned = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  if (Array.isArray(saved)) saved.forEach(id => { if (CATALOG.some(c => c.id === id)) owned.add(id); });
} catch {}
function saveOwned() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...owned])); } catch {}
  counterText.textContent = `${owned.size}/${CATALOG.length}`;
}
saveOwned();

function applyTheme(item) {
  const r = document.documentElement.style;
  r.setProperty('--accent', item.accent);
  r.setProperty('--accent-soft', item.glow.replace(/[\d.]+\)$/, '.2)'));
  r.setProperty('--bg-top', item.bgTop);
  r.setProperty('--bg-mid', item.bgMid);
  r.setProperty('--bg-bot', item.bgBot);
  r.setProperty('--bg-tint', item.glow.replace(/[\d.]+\)$/, '.10)'));
}

/* ---------- Ambient Floating 4-Point Sparkles Backdrop ---------- */
const bgCanvas = $('#bgStars'), bgCtx = bgCanvas.getContext('2d');
const bgDots = Array.from({ length: handheld ? 18 : 34 }, () => ({
  x: Math.random(), y: Math.random(), r: rand(2.5, 6.2), sp: rand(.006, .016), ph: rand(0, 6.28),
}));
function resizeBg() {
  const d = Math.min(2, devicePixelRatio || 1);
  bgCanvas.width = innerWidth * d; bgCanvas.height = innerHeight * d;
  bgCtx.setTransform(d, 0, 0, d, 0, 0);
}
resizeBg();
function drawBgStars(nowSec) {
  bgCtx.clearRect(0, 0, innerWidth, innerHeight);
  for (const s of bgDots) {
    s.y -= s.sp * .016;
    if (s.y < -0.05) { s.y = 1.05; s.x = Math.random(); }
    const x = s.x * innerWidth, y = s.y * innerHeight;
    const alpha = .18 + .32 * (0.5 + 0.5 * Math.sin(nowSec * 1.8 + s.ph));
    bgCtx.fillStyle = `rgba(255,255,255,${alpha.toFixed(2)})`;
    bgCtx.beginPath();
    const r = s.r, k = r * .24;
    bgCtx.moveTo(x, y - r); bgCtx.lineTo(x + k, y - k); bgCtx.lineTo(x + r, y);
    bgCtx.lineTo(x + k, y + k); bgCtx.lineTo(x, y + r); bgCtx.lineTo(x - k, y + k);
    bgCtx.lineTo(x - r, y); bgCtx.lineTo(x - k, y - k); bgCtx.closePath();
    bgCtx.fill();
  }
}

/* ---------- Mode Switcher (抽卡 | 图鉴) ---------- */
let appMode = 'gacha';
/* ---------- Exclusive 1-to-1 Member Voice Intro Controller ---------- */
const voiceAudio = new Audio();
voiceAudio.preload = 'auto';
let activeVoiceId = null, hoverStopTimer = null;

function cancelHoverStop() {
  if (hoverStopTimer) { clearTimeout(hoverStopTimer); hoverStopTimer = null; }
}
function scheduleHoverStop() {
  cancelHoverStop();
  hoverStopTimer = setTimeout(() => {
    if (appMode === 'gacha' && state === 'spread' && !cards.some(c => c.hover)) {
      stopMemberVoice(true);
    }
  }, 240);
}

function syncVoiceUI() {
  const playing = !voiceAudio.paused && !voiceAudio.ended && !!activeVoiceId;
  voicePill.classList.toggle('playing', playing);
  const item = CATALOG.find(c => c.id === activeVoiceId);
  if (item) {
    voicePill.hidden = false;
    voiceLabel.textContent = playing ? `${item.name} 介绍中` : `${item.name} 语音`;
  }
  for (const c of cards) c.el.classList.toggle('speaking', playing && c.d.id === activeVoiceId);
}

function playMemberVoice(id, auto = true, restartIfSame = true) {
  cancelHoverStop();
  const item = CATALOG.find(c => c.id === id);
  const src = ART[id]?.audio;
  if (!item || !src) return;
  const same = activeVoiceId === id;
  if (same && !restartIfSame && !voiceAudio.paused && !voiceAudio.ended) {
    syncVoiceUI();
    return;
  }
  activeVoiceId = id;
  if (!same || voiceAudio.src !== new URL(src, location.href).href) {
    voiceAudio.pause();
    voiceAudio.src = src;
    voiceAudio.currentTime = 0;
  } else if (restartIfSame || voiceAudio.ended) {
    voiceAudio.currentTime = 0;
  }
  voiceAudio.muted = muted;
  voiceAudio.volume = 0.92;
  if (auto && !muted) {
    voiceAudio.play().then(syncVoiceUI).catch(() => syncVoiceUI());
  } else {
    syncVoiceUI();
  }
}

function stopMemberVoice(hidePill = false) {
  cancelHoverStop();
  voiceAudio.pause();
  voiceAudio.currentTime = 0;
  if (hidePill) {
    activeVoiceId = null;
    voicePill.hidden = true;
  }
  syncVoiceUI();
}

voiceAudio.addEventListener('play', syncVoiceUI);
voiceAudio.addEventListener('pause', syncVoiceUI);
voiceAudio.addEventListener('ended', syncVoiceUI);

voicePill.addEventListener('click', () => {
  if (!activeVoiceId) return;
  if (voiceAudio.paused || voiceAudio.ended) {
    if (muted) { muted = false; muteBtn.setAttribute('aria-pressed', 'false'); sfx?.mute(false); voiceAudio.muted = false; }
    if (voiceAudio.ended) voiceAudio.currentTime = 0;
    voiceAudio.play().catch(() => {});
    sfx?.voiceToggle(true);
  } else {
    voiceAudio.pause();
    sfx?.voiceToggle(false);
  }
  syncVoiceUI();
});

function setMode(mode, focusId, fromCard = false) {
  const prev = appMode;
  appMode = mode;
  bodyEl.dataset.mode = mode;
  const isGal = mode === 'gallery';
  gachaStage.hidden = isGal;
  galleryStage.hidden = !isGal;
  galleryTitle.hidden = !isGal;
  tuneBtn.hidden = !isGal;
  tabGacha.classList.toggle('active', !isGal);
  tabGacha.setAttribute('aria-selected', String(!isGal));
  tabGallery.classList.toggle('active', isGal);
  tabGallery.setAttribute('aria-selected', String(isGal));
  if (isGal) {
    if (focusId) {
      const idx = CATALOG.findIndex(c => c.id === focusId);
      if (idx >= 0) galIdx = idx;
    }
    // Only auto-play voice when entered by clicking a specific card; default tab open stays silent until user clicks/picks a card
    selectGalleryCard(galIdx, fromCard);
    if (fromCard) sfx?.inspect();
    else if (prev !== mode) sfx?.modeSwitch(true);
  } else {
    tuner.hidden = true;
    tuneBtn.classList.remove('active');
    tuneBtn.setAttribute('aria-expanded', 'false');
    stopMemberVoice(true);
    if (packTheme) applyTheme(packTheme);
    if (prev !== mode) sfx?.modeSwitch(false);
  }
}
tabGacha.addEventListener('click', () => setMode('gacha'));
tabGallery.addEventListener('click', () => setMode('gallery'));
counterPill.addEventListener('click', () => setMode('gallery'));

/* ---------- Foil Light & Pack Setup ---------- */
const svg = s => `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'>${s}</svg>")`;
function light(st) {
  const f = n => n.toFixed(2);
  let lit = '', dark = 'M0 93.2V91.6';
  for (let x = 0; x < 100;) {
    const w = rand(.5, 2.6);
    lit += `<rect x='${f(x)}' y='6.8' width='${f(w)}' height='${f(rand(3.2, 8.5))}' fill='url(%23g)' fill-opacity='${f(rand(.08, .42))}'/>`;
    x += w + rand(0, 1.4);
  }
  for (let x = 0; x < 100;) {
    const w = rand(2.5, 7), peak = x + w * rand(.35, .65);
    x = Math.min(100, x + w); dark += `Q${f(peak)} ${f(rand(86.6, 90))} ${f(x)} ${f(rand(91.1, 91.7))}`;
  }
  st.setProperty('--shine', svg(`<linearGradient id='g' x2='0' y2='1'><stop stop-color='%23fff' stop-opacity='.72'/><stop offset='1' stop-color='%23fff' stop-opacity='0'/></linearGradient><filter id='b'><feGaussianBlur stdDeviation='.28 .5'/></filter><g filter='url(%23b)'>${lit}</g>`));
  st.setProperty('--shade', svg(`<filter id='b'><feGaussianBlur stdDeviation='.35 .24'/></filter><path d='${dark}V93.2Z' fill-opacity='.12' filter='url(%23b)'/>`));
}

const shuffle = a => { for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

const cardHTML = (d, isNew) => `
  <i class="slab"></i><i class="slab"></i><i class="slab"></i>
  ${isNew ? '<span class="new-badge">NEW</span>' : ''}
  <div class="face">
    <div class="art-win">
      <img class="photo${d.coverFit ? ' cover-fit' : ''}" src="${ART[d.id].photo}" alt="${d.name}" draggable="false">
      <div class="photo-scrim"></div>
    </div>
    <div class="card-plate">${d.code} // ${d.name}</div>
    <i class="holo"></i><i class="glare"></i><i class="glaze"></i>
  </div>
  <div class="face-back">
    <div class="back-win">
      <img class="back-photo" src="${ART.cardBack}" alt="RESCENE 卡片背面" draggable="false">
    </div>
    <i class="glare"></i><i class="glaze"></i>
  </div>`;

/* ---------- 240Hz-Substepped Spring Physics ---------- */
class Spring {
  constructor(x, response = .5, bounce = 0) { this.x = this.to = x; this.v = 0; this.set(response, bounce); }
  set(response, bounce = 0) { this.k = (2 * Math.PI / response) ** 2; this.c = 4 * Math.PI * (1 - bounce) / response; return this; }
  step(h) { this.v += (this.k * (this.to - this.x) - this.c * this.v) * h; this.x += this.v * h; }
}
const pose = (o, response, bounce) => { for (const k in o) o[k] = new Spring(o[k], response, bounce); return o; };

const TEAR = 10.5, N = 96, K = handheld ? 8 : 12, Y_MIN = 8, Y_MAX = 19.5;
const P = pose({ x: 0, y: 0, rx: 0, ry: 0, rz: 0 }, .7, .28);
const bgPar = pose({ x: 0, y: 0 }, .65, .05);
const tear = { p: new Spring(0, .1), th: new Spring(0, .28, .35), ph: new Spring(0, .3, .2), dir: 1, last: 0, vx: 0 };
const squeeze = new Spring(0, .3, .45), glow = new Spring(0, .5);
const rays = $('#rays'), flow = $('#flow');
let anchor = { y: 0, rz: 0, rx: 0, ry: 0, sq: 0 };
const pointer = { x: innerWidth / 2, y: innerHeight / 2, in: false };
let state, settle, jag, fall, fly, drag, wasDrag = false, viaKey = false, cards = [], bits = [], spreadAt = 0;
let calm = false, t = 0, last = performance.now(), openedAt = 0, nudgeAt = 5, PW, PH, packTheme;
let BANDS = CATALOG[0].confetti.concat(['#f7d2e6', '#ffffff']);
const fx = $('#fx'), fxc = fx.getContext('2d');
const BIT = [new Path2D(), new Path2D(), new Path2D('M0-6 1.3-1.3 6 0 1.3 1.3 0 6-1.3 1.3-6 0-1.3-1.3Z')];
BIT[0].arc(0, 0, 4.2, 0, 7); BIT[1].roundRect(-3.2, -5.8, 6.4, 11.6, 2);
let fxUsed = false;

const measure = () => {
  PW = pack.offsetWidth || 260; PH = pack.offsetHeight || 380;
  const d = Math.min(handheld ? 1.5 : 2, devicePixelRatio);
  fx.width = innerWidth * d; fx.height = innerHeight * d;
};

function enter() {
  state = 'enter';
  bodyEl.dataset.stage = 'pack';
  stopMemberVoice(true);
  // First pack always opens in Samsung Galaxy Navy (Group Aurora Edition), then cycles across Samsung Titanium flagship finishes (never loud purple)
  const samsungPacks = [GROUP_PACK, CATALOG[1], CATALOG[2], CATALOG[0], CATALOG[4], CATALOG[3]];
  if (!packTheme) {
    packTheme = samsungPacks[0];
  } else {
    const pool = samsungPacks.filter(m => m !== packTheme);
    packTheme = pool[rand(0, pool.length) | 0];
  }
  if (appMode === 'gacha') applyTheme(packTheme);
  packSeries.textContent = packTheme.packLabel || 'GALAXY Z FOLD8';
  const st = pack.style;
  st.setProperty('--pack', packTheme.packHex);
  light(st);
  BANDS = [...packTheme.confetti, '#dbe6f5', '#ffffff'];
  burstRays.classList.remove('on');
  path();
  for (const s of packBody) s.style.clipPath = '';
  bodyLip.style.clipPath = '';
  for (const s of plies) { s.el.hidden = true; s.done = false; s.el.style.transform = ''; }
  for (const r of rims) r.el.style.top = r.top + '%';
  flap.className = 'flap'; flap.style.transform = ''; rays.style.cssText = '';
  pack.style.visibility = flow.style.visibility = '';
  pack.classList.remove('held', 'hurt', 'tug'); scene.classList.remove('flat');
  sprout(); if (!reduce) { load(); sfx?.arrive(); }
  hit.disabled = false;
  fall = fly = drag = null; spreadAt = 0; tear.last = 0; tear.dir = 1;
  for (const s of [tear.p, tear.th, tear.ph, squeeze, glow, ...Object.values(P)]) s.x = s.to = s.v = 0;
  for (const s of Object.values(P)) s.set(.7, .28);
  if (!reduce) Object.assign(P.x, { x: innerWidth * .6 }), P.y.x = -46, P.ry.x = -190, P.rz.x = 14;
  settle = setTimeout(() => state = 'idle', reduce ? 0 : 900);
}

/* ---------- Foil Tearing ---------- */
const place = (q, bend) => { q[5] = bend; q[1] = clamp(q[2] + bend, Y_MIN, Y_MAX) + q[3]; };
function path() {
  tear.roll = rand(.65, 1.35);
  const slope = rand(-7, 7), bow = rand(-2.8, 2.8), freq = rand(1.5, 3.4), ph = rand(0, 6.28), wob = rand(.3, 1.05), y0 = rand(10.5, 13.8);
  let walk = 0;
  jag = Array.from({ length: N + 1 }, (_, i) => {
    const x = i / N * 100, s = x / 50 - 1;
    walk = clamp(walk + rand(-.25, .25) + (Math.random() < .05 ? rand(-1.4, 1.4) : 0), -2.2, 2.2);
    const q = [i && i < N ? x + rand(-.3, .3) : x, 0, y0 + slope * s + bow * (1 - s * s) + wob * Math.sin(s * freq * Math.PI + ph) + walk, rand(-.4, .4) + (Math.random() < .14 ? rand(-1.1, 1.1) : 0), Math.random() < .12 ? rand(1.2, 2.0) : rand(.35, 1.05), 0];
    place(q, 0); return q;
  });
}
function steer(k) {
  const d = tear.dir, i0 = clamp(Math.round((d > 0 ? tear.p.x : 1 - tear.p.x) * N), 0, N);
  for (let i = i0 + d; i >= 0 && i <= N; i += d) place(jag[i], jag[i0][5] + k * Math.abs(i - i0) * 100 / N);
}
const yAt = x => { const f = clamp(x, 0, 100) / 100 * N, i = Math.min(N - 1, f | 0); return jag[i][1] + (jag[i + 1][1] - jag[i][1]) * (f - i); };
const poly = a => `polygon(${a.map(([x, y]) => `${(+x).toFixed(2)}% ${(+y).toFixed(2)}%`).join(',')})`;
const mirror = a => a.map(([x, y]) => [100 - x, y]);
const band = (a, sign) => [...a, ...a.slice().reverse().map(q => [q[0], q[1] + sign * q[4]])];

const plies = Array.from({ length: K }, () => {
  const el = document.createElement('div');
  el.className = 'ply'; el.hidden = true;
  el.innerHTML = '<div class="skin front"><span class="tag">TEAR HERE ⟶</span><i class="lip"></i><i class="tone"></i></div><div class="skin foil"><i class="tone"></i></div>';
  flap.append(el);
  const [front, foil] = el.children;
  return { el, front, foil, lip: front.querySelector('.lip'), shade: front.querySelector('.tone'), under: foil.querySelector('.tone'), done: false };
});

function clips(p) {
  const d = tear.dir, xt = d > 0 ? p * 100 : 100 - p * 100, yt = yAt(xt), tip = [xt, yt, 0, 0, 0];
  const torn = jag.filter(([x]) => d > 0 ? x < xt : x > xt);
  const rest = d > 0 ? [[xt, 0], [100, 0], [100, 100], [0, 100], ...torn, [xt, yt]] : [[0, 0], [xt, 0], [xt, yt], ...torn, [100, 100], [0, 100]];
  packBody[0].style.clipPath = poly(rest); packBody[1].style.clipPath = poly(mirror(rest));
  bodyLip.style.clipPath = poly(band(d > 0 ? [...torn, tip] : [tip, ...torn], 1));
  for (const r of rims) { const side = r.s > 0 ? 100 : 0; if (d > 0 ? side <= xt : side >= xt) r.el.style.top = Math.max(r.top, yAt(side) + 1.4).toFixed(2) + '%'; }
  flap.style.transformOrigin = `${xt}% ${yt}%`;
  const w = 100 / K, lap = .25;
  plies.forEach((s, k) => {
    const lo = d > 0 ? k * w : Math.max(k * w, xt), hi = d > 0 ? Math.min((k + 1) * w, xt) : (k + 1) * w;
    if (hi <= lo) { s.el.hidden = true; return; }
    s.el.hidden = false;
    if (s.done) return;
    const L = d < 0 && lo === xt ? lo : Math.max(0, lo - lap), R = d > 0 && hi === xt ? hi : Math.min(100, hi + lap);
    const span = [[L, yAt(L), 0, 0, .8], ...jag.filter(q => q[0] > L && q[0] < R), [R, yAt(R), 0, 0, .8]], piece = [[L, 0], [R, 0], ...span.slice().reverse()];
    s.front.style.clipPath = poly(piece); s.foil.style.clipPath = poly(mirror(piece)); s.lip.style.clipPath = poly(band(span, -1));
    s.done = d > 0 ? hi < xt || xt >= 100 : lo > xt || xt <= 0;
  });
  const k0 = clamp(Math.floor((d > 0 ? xt - 1e-6 : xt) / w), 0, K - 1), bend = (2.6 + 2.6 * p) * tear.roll, jit = Math.min(1, Math.abs(tear.p.v) * .4) * 1.6;
  let m = '', sum = 0;
  for (let n = 0, k = k0; k >= 0 && k < K; n++, k -= d) {
    const x = ((n ? (d > 0 ? k + 1 : k) * w : xt) / 100 * PW).toFixed(2), a = d * (bend * (.4 + .3 * n) + Math.sin(t * 16 + n * .9) * jit), s = plies[k];
    sum += a; m += `translateX(${x}px) rotateY(${a.toFixed(2)}deg) rotateZ(${(d * .9 * n / 4).toFixed(2)}deg) translateX(-${x}px) `;
    s.el.style.transform = m; s.shade.style.opacity = Math.min(.5, Math.abs(sum) / 200).toFixed(2); s.under.style.opacity = Math.max(0, .34 - Math.abs(sum) / 420).toFixed(2);
  }
}

function start() { if (!pack.classList.contains('hurt')) sfx?.eep(); flap.classList.add('on'); pack.classList.remove('tug'); pack.classList.add('held', 'hurt'); }
function finish(response) { tear.p.set(response); tear.p.to = 1; tear.th.to = rand(14, 30); tear.ph.to = -rand(20, 44); }

hit.addEventListener('pointerdown', e => {
  viaKey = false;
  if (e.button || drag) return;
  if (state === 'enter') { clearTimeout(settle); state = 'idle'; squeeze.v -= 6; for (const s of Object.values(P)) s.set(.28, .25); }
  if (state !== 'idle') return;
  hit.setPointerCapture(e.pointerId); sfx?.grab();
  drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, p0: tear.p.to, moved: false, lx: e.clientX, lt: e.timeStamp };
});
hit.addEventListener('pointermove', e => {
  if (e.pointerId !== drag?.id || state !== 'idle') return;
  if (e.pointerType === 'mouse' && !e.buttons) return letGo(e);
  const dx = e.clientX - drag.x0;
  let dy = e.clientY - drag.y0;
  if (!drag.moved) { if (Math.hypot(dx, dy) < 6) return; drag.moved = true; tear.p.set(.1); pack.classList.add('tug'); }
  if (tear.p.to === 0) {
    drag.dy = dy;
    if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy) * .5) return;
    tear.dir = dx < 0 ? -1 : 1; drag.y0 = e.clientY; dy = 0;
  }
  start();
  tear.p.to = clamp(drag.p0 + (drag.p0 ? Math.abs(dx) : dx * tear.dir) / (PW * .85), tear.p.to, 1);
  tear.th.to = 6 + tear.p.to * 14 + clamp(-dy * .16, -6, 22);
  tear.ph.to = -(8 + tear.p.to * 22) - clamp(-dy * .2, 0, 24);
  tear.vx = (e.clientX - drag.lx) / Math.max(8, e.timeStamp - drag.lt) * 1000; drag.lx = e.clientX; drag.lt = e.timeStamp;
  drag.k = (drag.k || 0) + (clamp(dy / Math.max(60, Math.abs(dx)), -.7, .7) * PW / PH - (drag.k || 0)) * .3; steer(drag.k);
});
const letGo = e => {
  if (!drag || (e.pointerId !== undefined && e.pointerId !== drag.id)) return;
  wasDrag = drag.moved; drag = null;
  if (!wasDrag || state !== 'idle') return;
  if (tear.p.to > .55) return finish(.18);
  sfx?.[pack.classList.contains('hurt') ? 'phew' : 'boing']();
  pack.classList.remove('held', 'hurt', 'tug'); tear.th.to = 3 + tear.p.to * 10; tear.ph.to = -tear.p.to * 14;
};
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) hit.addEventListener(type, letGo);
hit.addEventListener('click', e => {
  if (wasDrag && e.detail) return wasDrag = false;
  if (state !== 'idle') return;
  viaKey = e.detail === 0;
  if (!tear.p.to) tear.dir = Math.random() < .5 ? -1 : 1;
  start(); finish(tear.p.to ? .18 : .52);
});

function open() {
  if (drag && hit.hasPointerCapture(drag.id)) hit.releasePointerCapture(drag.id);
  state = 'open'; openedAt = t; drag = null;
  tear.p.x = tear.p.to = 1; clips(1);
  hit.disabled = true;
  burstRays.classList.add('on');
  P.rx.set(.3); P.ry.set(.3); P.rx.to = P.ry.to = 0;
  if (reduce) { pack.style.visibility = flow.style.visibility = 'hidden'; flap.className = 'flap'; }
  else {
    fly = { x: 0, y: 0, vx: tear.dir * 240, vy: -1900, th: tear.th.x, vth: 520, ph: tear.ph.x, vph: -320 };
    P.y.v += 320; P.rz.v -= tear.dir * 40;
    burst();
  }
  spawn();
  sfx?.rip(0); sfx?.pop(!reduce);
  if (reduce) for (const c of cards) sfx?.land(c.d.rarity, c.slot);
}

/* ---------- 5-Card Draw: Always Includes All 5 RESCENE Members (Shuffled) ---------- */
function drawFive() {
  return shuffle([...CATALOG]);
}

const ORBIT = 1.05, ease = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
function unwind() {
  spreadAt = t; scene.classList.add('flat'); sfx?.swirl(ORBIT);
  for (const c of cards) {
    const p = c.p, f = c.f = fan(c);
    Object.assign(c, { phase: 'orbit', from: t + c.i * .028, x0: p.x.x, y0: p.y.x, vy: p.y.v, rz0: p.rz.x, even: -c.slot * 2 * Math.PI / cards.length, end: Math.PI / 2 - (c.slot - (cards.length - 1) / 2) * .55 });
    c.landAt = c.from + ORBIT; p.s.to = f.s;
    for (const k in p) if (k !== 's') p[k].k = p[k].c = p[k].v = 0;
  }
}
function orbit(c) {
  const p = c.p, f = c.f, u = clamp((t - c.from) / ORBIT, 0, 1), turn = 1 - (1 - u) ** 2, out = ease(.52, 1, u), ring = Math.sin(Math.min(1, u / .42) * Math.PI / 2) * (1 - out);
  const a = c.end + (1 - turn) * (c.even - c.end + Math.PI * 2.5), sin = Math.sin(a), cos = Math.cos(a), W = Math.min(innerWidth * .32, 420), mid = c.y0 + c.vy / 9 * (1 - Math.exp(-9 * Math.max(0, t - c.from)));
  const cy = mid + (-innerHeight * .02 - mid) * ease(0, .42, u);
  p.x.x = c.x0 * (1 - out) + f.x * out + cos * W * ring;
  p.y.x = cy * (1 - out) + f.y * out + sin * W * .18 * ring;
  p.z.x = f.z * out + sin * 280 * ring;
  p.rz.x = c.rz0 * (1 - out) + f.rz * out - cos * 7 * ring; p.ry.x = -cos * 24 * ring; p.rx.x = 6 * ring;
  if (u === 1) { c.phase = 'spread'; c.el.classList.add('out'); for (const k in p) p[k].set(.5, .22); sfx?.land(c.d.rarity, c.slot); }
}
function fan(c) {
  const n = cards.length, m = c.slot - (n - 1) / 2, cw = c.el.offsetWidth, vw = innerWidth;
  if (innerHeight > vw * 1.15) {
    const w = Math.min((vw - 44) / 2.15, (innerHeight - 215) / 2.95 / 1.4, cw);
    const [X, Y, rz] = [[-1, -1, -3], [1, -1, 3], [0, 0, 0], [-1, 1, 2.5], [1, 1, -2.5]][c.slot];
    return { x: X * (w * .56 + 10), y: -6 + Y * w * 1.4 * .92, z: X || Y ? 0 : 42, rz, s: w / cw };
  }
  const s = clamp((vw - 64) / (cw * (1 + (n - 1) * 1.1)), .6, 1.0), w = cw * s, side = Math.min(w * 1.1, (vw - 48 - w) / (n - 1)), tight = side < w, ends = (n - 1) / 2, lean = ends * 6 * Math.PI / 180, near = 1400 / (1400 - ends * 36);
  const gap = tight ? Math.max(6, Math.min(side, (vw / 2 - 8 - (w / 2 * Math.cos(lean) + w * .7 * Math.sin(lean)) * near) / (ends * near))) : side;
  return { x: m * gap, y: -innerHeight * .01 + m * m * (tight ? 7 : 3) * s, z: tight ? m * 36 : 0, rz: m * (tight ? 5 : 1.4), s };
}
function aimed() {
  if (appMode !== 'gacha') return null;
  let best = null;
  for (const c of cards) {
    if (c.phase !== 'spread') continue;
    const f = c.f, near = 1400 / (1400 - f.z), a = f.rz * Math.PI / 180, cos = Math.cos(a), sin = Math.sin(a), w = PW * .84 * f.s * near, h = w * 1.4;
    const dx = pointer.x - (innerWidth / 2 + f.x * near), dy = pointer.y - (innerHeight * .42 + (innerHeight * .08 + f.y) * near), hx = (dx * cos + dy * sin) / w + .5, hy = (dy * cos - dx * sin) / h + .5;
    if (hx >= 0 && hx <= 1 && hy >= 0 && hy <= 1 && (!best || f.z >= best.f.z)) { best = c; c.hx = hx; c.hy = hy; }
  }
  return best;
}

function spawn() {
  const pull = drawFive();
  cards = pull.map((d, i) => {
    const isNew = !owned.has(d.id);
    owned.add(d.id);
    const el = document.createElement('div');
    el.className = `card ${d.id}`;
    el.innerHTML = cardHTML(d, isNew);
    el.style.setProperty('--bezel', d.bezel);
    el.style.setProperty('--edge', d.edge);
    el.style.setProperty('--card-rainbow', d.rainbow);
    el.style.setProperty('--card-glow', d.glow);
    el.setAttribute('role', 'button');
    el.setAttribute('aria-pressed', 'false');
    el.setAttribute('aria-label', `${d.name} ${d.rarity} ${isNew ? '新获得' : ''} 点击翻转正反面，双击进入图鉴3D鉴赏`);
    el.style.zIndex = pull.length - i;
    scene.append(el);
    const c = {
      el, d, i, slot: pull.length - 1 - i,
      face: el.querySelector('.face'),
      backFace: el.querySelector('.face-back'),
      flipped: false,
      flip: new Spring(0, .52, .16),
      phase: 'in', hover: false, hx: .5, hy: .5,
      p: pose({ x: P.x.x, y: P.y.x + PH * ((Math.max(...jag.map(q => q[1])) + .8 + 38.2) / 100 - .5), z: 3.5 - i * 1.75, rx: 0, ry: 0, rz: P.rz.x, s: .94 }, .55, .22),
    };
    const toggleFlip = () => {
      if (state !== 'spread') return;
      c.flipped = !c.flipped;
      c.flip.to = c.flipped ? 180 : 0;
      el.classList.toggle('flipped', c.flipped);
      el.setAttribute('aria-pressed', String(c.flipped));
      sfx?.flip(c.flipped, c.slot);
      if (!c.flipped) playMemberVoice(d.id, true, false);
    };
    el.tabIndex = 0;
    el.addEventListener('focus', () => c.kb = el.matches(':focus-visible'));
    el.addEventListener('blur', () => c.kb = false);
    el.addEventListener('click', toggleFlip);
    el.addEventListener('dblclick', () => {
      if (state === 'spread') setMode('gallery', d.id, true);
    });
    el.addEventListener('keydown', e => {
      if (state === 'spread' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggleFlip(); }
    });
    return c;
  });
  saveOwned();
  renderDock();
  live.textContent = `已开启 RESCENE 卡包，当前图鉴收集 ${owned.size}/${CATALOG.length}。`;
  for (const c of cards.slice().reverse()) scene.append(c.el);
  if (reduce) for (const c of cards) { c.phase = 'spread'; c.f = fan(c); c.el.classList.add('out'); for (const k in c.f) c.p[k].x = c.p[k].to = c.f[k]; }
}

/* ---------- Confetti ---------- */
function load() { for (let i = 0; i < (handheld ? 120 : 220); i++) bits.push({ kind: i % 3, fill: BANDS[i % BANDS.length] }); }
function burst() {
  bits.forEach((b, i) => {
    if (b.age !== undefined) return;
    const lx = rand(6, 94), vt = 250 + 380 * Math.random() ** 1.5;
    Object.assign(b, { inside: true, lx, ly: yAt(lx) + rand(1, 16), lz: rand(4.6, 7), up: rand(900, 2500), a: ((lx - 50) / 50 + rand(-.5, .5)) * clamp(innerWidth / 1000, .5, 1), sp: rand(500, 2600), r: rand(0, 360), spin: rand(-680, 680), c: 2600 / vt / vt, slip: rand(900, 2500), glide: Math.sign(lx - 50) * rand(-200, 880), sc: rand(.85, 1.8), ph: rand(0, 6.28), age: i < 50 ? 0 : -rand(0, .22) });
    b.x = b.y = b.z = 0;
  });
}
function onStage(lx, ly, lz) {
  const R = Math.PI / 180, cx = Math.cos(P.rx.x * R), sx = Math.sin(P.rx.x * R), cy = Math.cos(P.ry.x * R), sy = Math.sin(P.ry.x * R), cz = Math.cos(P.rz.x * R), sz = Math.sin(P.rz.x * R);
  const x0 = (lx - 50) / 100 * PW, y0 = (ly - 50) / 100 * PH, x1 = x0 * cz - y0 * sz, y1 = x0 * sz + y0 * cz, x2 = x1 * cy + lz * sy, z2 = -x1 * sy + lz * cy;
  return [x2 + P.x.x, y1 * cx - z2 * sx + P.y.x + (fall ? fall.y : 0), y1 * sx + z2 * cx];
}

/* ---------- MODE 2: GALLERY 3D SLAB, EXPLODED LAYERS & LIVE 流麻 QUICKSAND ---------- */
const galleryViewport = $('#galleryViewport'), slab3d = $('#slab3d'), galPhoto = $('#galPhoto'), galNameplate = $('#galNameplate');
const tuner = $('#tuner'), tunerNote = $('#tunerNote'), dockThumbs = $('#dockThumbs'), dockPrev = $('#dockPrev'), dockNext = $('#dockNext');
const slHolo = $('#slHolo'), slGlitter = $('#slGlitter'), slDepth = $('#slDepth'), slRelief = $('#slRelief');
const valHolo = $('#valHolo'), valGlitter = $('#valGlitter'), valDepth = $('#valDepth'), valRelief = $('#valRelief');
const qsCanvas = $('#quicksandCanvas'), qsCtx = qsCanvas.getContext('2d');

let galIdx = 0, galFinish = 'diamond', galView = 'cruise', galFlipped = false;
const galRot = { rx: new Spring(0, .35, .2), ry: new Spring(0, .35, .2), flip: new Spring(0, .54, .16) };
let galDrag = null;

// Liquid glitter ("流麻") physics particles inside the middle acrylic chamber
const glitterBits = Array.from({ length: 88 }, () => ({
  x: Math.random() * 320,
  y: Math.random() * 448,
  vx: 0, vy: 0,
  size: rand(1.3, 3.6),
  kind: Math.random() < .35 ? 'star' : 'dot',
  ph: rand(0, 6.28),
  colorIdx: Math.random() * 5 | 0,
}));

function updateLayerDepths() {
  const depth = Number(slDepth.value) / 100;
  const exploded = galView === 'explode';
  slab3d.classList.toggle('exploded', exploded);
  if (exploded) {
    const spread = 24 + depth * 46;
    slab3d.style.setProperty('--z-back', `${(-spread).toFixed(1)}px`);
    slab3d.style.setProperty('--z-mid', '0px');
    slab3d.style.setProperty('--z-front', `${spread.toFixed(1)}px`);
  } else {
    const micro = depth * 6;
    slab3d.style.setProperty('--z-back', '0px');
    slab3d.style.setProperty('--z-mid', `${(micro * .55).toFixed(1)}px`);
    slab3d.style.setProperty('--z-front', `${micro.toFixed(1)}px`);
  }
}

function selectGalleryCard(idx, autoplayVoice = true) {
  galIdx = (idx + CATALOG.length) % CATALOG.length;
  galFlipped = false;
  galRot.flip.to = 0;
  slab3d.classList.remove('flipped');
  const item = CATALOG[galIdx];
  applyTheme(item);
  galName.textContent = item.name;
  galMeta.textContent = `${item.code} • ${item.rarity} • ${item.cn}`;
  galPhoto.src = ART[item.id].photo;
  galPhoto.classList.toggle('cover-fit', !!item.coverFit);
  galNameplate.textContent = `${item.code} // ${item.name}`;
  tunerNote.textContent = item.scent;
  slab3d.style.setProperty('--slab-bezel', item.bezel);
  slab3d.style.setProperty('--slab-frame-color', item.frameColor);
  slab3d.style.setProperty('--slab-rainbow', item.rainbow);
  slab3d.dataset.finish = galFinish;
  updateLayerDepths();
  renderDock();
  if (autoplayVoice) playMemberVoice(item.id, true, false);
  else {
    stopMemberVoice(false);
    activeVoiceId = item.id;
    syncVoiceUI();
  }
}

function renderDock() {
  dockThumbs.innerHTML = CATALOG.map((c, idx) => {
    const isOwned = owned.has(c.id);
    return `<button class="thumb${idx === galIdx ? ' active' : ''}${isOwned ? '' : ' locked'}" type="button" data-idx="${idx}" aria-label="${c.name} ${c.rarity}">
      <img src="${ART[c.id].photo}" alt="${c.name}" draggable="false">
      ${isOwned ? '<span class="thumb-owned">✓</span>' : ''}
      <span class="thumb-rar">${c.rarity}</span>
    </button>`;
  }).join('');
}

dockThumbs.addEventListener('click', e => {
  const btn = e.target.closest('.thumb');
  if (!btn) return;
  const nextIdx = Number(btn.dataset.idx);
  const dir = nextIdx >= galIdx ? 1 : -1;
  selectGalleryCard(nextIdx);
  sfx?.cardSwap(dir);
});
dockPrev.addEventListener('click', () => { selectGalleryCard(galIdx - 1); sfx?.cardSwap(-1); });
dockNext.addEventListener('click', () => { selectGalleryCard(galIdx + 1); sfx?.cardSwap(1); });

tuneBtn.addEventListener('click', () => {
  const open = tuner.hidden;
  tuner.hidden = !open;
  tuneBtn.classList.toggle('active', open);
  tuneBtn.setAttribute('aria-expanded', String(open));
  sfx?.drawer(open);
});

$('#finishGrid').addEventListener('click', e => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  galFinish = btn.dataset.finish;
  slab3d.dataset.finish = galFinish;
  for (const b of $('#finishGrid').children) b.classList.toggle('active', b === btn);
  sfx?.finish(galFinish);
});

$('#viewGrid').addEventListener('click', e => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  const nextView = btn.dataset.view;
  if (nextView === galView) { sfx?.tick(); return; }
  galView = nextView;
  for (const b of $('#viewGrid').children) b.classList.toggle('active', b === btn);
  if (galView === 'explode') { galFlipped = false; galRot.flip.to = 0; galRot.ry.to = -34; galRot.rx.to = 12; }
  else { galRot.ry.to = 0; galRot.rx.to = 0; }
  updateLayerDepths();
  sfx?.explode(galView === 'explode');
});

let lastSliderTickAt = 0;
function bindSlider(input, labelEl, cssVar, onExtra) {
  const sync = (playAudio = false) => {
    labelEl.textContent = `${input.value}%`;
    slab3d.style.setProperty(cssVar, (Number(input.value) / 100).toFixed(2));
    if (onExtra) onExtra();
    if (playAudio) {
      const nowMs = performance.now();
      if (nowMs - lastSliderTickAt > 42) {
        lastSliderTickAt = nowMs;
        sfx?.sliderTick(Number(input.value) / 100);
      }
    }
  };
  input.addEventListener('input', () => sync(true));
  sync(false);
}
bindSlider(slHolo, valHolo, '--holo-amt');
bindSlider(slGlitter, valGlitter, '--glitter-amt');
bindSlider(slDepth, valDepth, '--depth-amt', updateLayerDepths);
bindSlider(slRelief, valRelief, '--relief-amt');

// Interactive 3D drag/hover tilt in Gallery; clicking the 3D slab toggles smooth 180deg flip front <-> back
galleryViewport.addEventListener('pointerdown', e => {
  if (e.target.closest('.tuner') || e.target.closest('.dock')) return;
  const r = slab3d.getBoundingClientRect();
  const onCard = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  galleryViewport.setPointerCapture(e.pointerId);
  galDrag = { id: e.pointerId, x: e.clientX, y: e.clientY, rx0: galRot.rx.to, ry0: galRot.ry.to, moved: false, onCard };
  sfx?.grabSlab();
});
galleryViewport.addEventListener('pointermove', e => {
  if (galDrag && e.pointerId === galDrag.id) {
    const dx = e.clientX - galDrag.x, dy = e.clientY - galDrag.y;
    if (Math.hypot(dx, dy) > 5) galDrag.moved = true;
    const maxY = galView === 'explode' ? 62 : 34;
    const maxX = galView === 'explode' ? 38 : 26;
    galRot.ry.to = clamp(galDrag.ry0 + dx * .26, -maxY, maxY);
    galRot.rx.to = clamp(galDrag.rx0 - dy * .22, -maxX, maxX);
  } else if (e.pointerType === 'mouse' && galView === 'cruise') {
    const nx = clamp(e.clientX / innerWidth * 2 - 1, -1, 1);
    const ny = clamp(e.clientY / innerHeight * 2 - 1, -1, 1);
    galRot.ry.to = nx * 24;
    galRot.rx.to = -ny * 18;
  }
});
const endGalDrag = e => {
  if (!galDrag || e.pointerId !== galDrag.id) return;
  const wasClickOnCard = !galDrag.moved && galDrag.onCard;
  galDrag = null;
  sfx?.releaseSlab();
  if (wasClickOnCard) {
    if (galView === 'explode') {
      galView = 'cruise';
      for (const b of $('#viewGrid').children) b.classList.toggle('active', b.dataset.view === 'cruise');
      updateLayerDepths();
      galRot.rx.to = 0; galRot.ry.to = 0;
    }
    galFlipped = !galFlipped;
    galRot.flip.to = galFlipped ? 180 : 0;
    slab3d.classList.toggle('flipped', galFlipped);
    sfx?.flip(galFlipped, 2);
    if (!galFlipped) playMemberVoice(CATALOG[galIdx].id, true, false);
  }
  if (galView === 'cruise') { galRot.rx.to = 0; galRot.ry.to = 0; }
};
for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) galleryViewport.addEventListener(ev, endGalDrag);

function updateQuicksand(dt, nowSec) {
  const item = CATALOG[galIdx];
  const gx = Math.sin(galRot.ry.x * Math.PI / 180) * 65;
  const gy = Math.sin(galRot.rx.x * Math.PI / 180) * 65 + 14;
  qsCtx.clearRect(0, 0, 320, 448);
  for (const g of glitterBits) {
    g.vx = (g.vx + gx * dt) * .94;
    g.vy = (g.vy + gy * dt) * .94;
    g.x += g.vx * dt; g.y += g.vy * dt;
    if (g.x < 4) { g.x = 4; g.vx *= -.4; } else if (g.x > 316) { g.x = 316; g.vx *= -.4; }
    if (g.y < 4) { g.y = 4; g.vy *= -.4; } else if (g.y > 444) { g.y = 444; g.vy *= -.4; }
    const twinkle = .25 + .75 * Math.pow(.5 + .5 * Math.sin(nowSec * 3.6 + g.ph + (galRot.ry.x + galRot.rx.x) * .08), 2);
    qsCtx.globalAlpha = twinkle;
    qsCtx.fillStyle = item.confetti[g.colorIdx % item.confetti.length];
    if (g.kind === 'star') {
      const r = g.size * 1.5, k = r * .28;
      qsCtx.beginPath();
      qsCtx.moveTo(g.x, g.y - r); qsCtx.lineTo(g.x + k, g.y - k); qsCtx.lineTo(g.x + r, g.y);
      qsCtx.lineTo(g.x + k, g.y + k); qsCtx.lineTo(g.x, g.y + r); qsCtx.lineTo(g.x - k, g.y + k);
      qsCtx.lineTo(g.x - r, g.y); qsCtx.lineTo(g.x - k, g.y - k); qsCtx.closePath();
      qsCtx.fill();
    } else {
      qsCtx.beginPath(); qsCtx.arc(g.x, g.y, g.size * .72, 0, 6.283); qsCtx.fill();
    }
  }
  qsCtx.globalAlpha = 1;
}

/* ---------- Unified 60fps Animation Loop ---------- */
function frame(now) {
  if (handheld && now - last < (calm && appMode === 'gacha' ? 30 : 14)) return requestAnimationFrame(frame);
  const dt = Math.min(.05, (now - last) / 1000); last = now; t += dt;
  const motion = reduce ? 0 : 1;

  if (!reduce) drawBgStars(t);

  // Subtle GPU-composited interactive depth parallax & cursor studio spotlight on hero background
  if (!reduce) {
    const nxBg = pointer.in ? clamp(pointer.x / innerWidth * 2 - 1, -1, 1) : Math.sin(t * .35) * .25;
    const nyBg = pointer.in ? clamp(pointer.y / innerHeight * 2 - 1, -1, 1) : Math.cos(t * .28) * .18;
    const amp = handheld ? 6 : 13;
    bgPar.x.to = -nxBg * amp;
    bgPar.y.to = -nyBg * (amp * .72);
    bgPar.x.step(dt); bgPar.y.step(dt);
    bgHeroImg.style.transform = `translate3d(${bgPar.x.x.toFixed(2)}px,${bgPar.y.x.toFixed(2)}px,0) scale(1.03)`;
    const rs = document.documentElement.style;
    rs.setProperty('--lx', `${(50 + nxBg * 24).toFixed(1)}%`);
    rs.setProperty('--ly', `${(38 + nyBg * 18).toFixed(1)}%`);
  }

  // Gallery 3D slab physics
  if (appMode === 'gallery') {
    if (!galDrag && galView === 'cruise' && !pointer.in && motion) {
      galRot.ry.to = Math.sin(t * .75) * 12;
      galRot.rx.to = Math.cos(t * .6) * 6;
    }
    const nG = Math.ceil(dt * 180), hG = dt / nG;
    for (let i = 0; i < nG; i++) { galRot.rx.step(hG); galRot.ry.step(hG); galRot.flip.step(hG); }
    const bob = motion ? Math.sin(t * 1.4) * 5 : 0;
    const totalRy = galRot.ry.x + galRot.flip.x;
    slab3d.style.transform = `translate3d(0,${bob.toFixed(2)}px,0) rotateX(${galRot.rx.x.toFixed(2)}deg) rotateY(${totalRy.toFixed(2)}deg)`;
    const nx = clamp(galRot.ry.x / 30, -1, 1), ny = clamp(galRot.rx.x / 24, -1, 1);
    slab3d.style.setProperty('--px', (50 + nx * 46).toFixed(1));
    slab3d.style.setProperty('--py', (50 - ny * 46).toFixed(1));
    slab3d.style.setProperty('--hyp', Math.min(1, Math.hypot(nx, ny)).toFixed(3));
    if (Number(slGlitter.value) > 0) updateQuicksand(dt, t);
    else qsCtx.clearRect(0, 0, 320, 448);
    return requestAnimationFrame(frame);
  }

  // Gacha pack + cards physics
  const held = pack.classList.contains('held');
  const tug = motion && drag?.moved && !tear.p.to ? Math.sign(drag.dy) * 165 * (1 - 1 / (1 + Math.abs(drag.dy) / 165)) : 0;
  squeeze.to = tug ? -Math.abs(tug) / 90 : held && state === 'idle' ? motion : 0;

  if (state === 'enter' || state === 'idle') {
    const hold = drag?.moved ? .25 : 1, tilt = hold * (reduce ? .5 : 1);
    const nx = pointer.in ? clamp(pointer.x / innerWidth * 2 - 1, -1, 1) : 0, ny = pointer.in ? clamp(pointer.y / innerHeight * 2 - 1, -1, 1) : 0;
    P.y.to = Math.sin(t * 1.35) * 6.5 * motion + tug;
    P.ry.to = nx * 21 * tilt; P.rx.to = -ny * 15 * tilt - squeeze.x * 5;
    P.rz.to = Math.sin(t * .85) * 1.4 * motion - (held && tear.p.x > 0 ? tear.dir * tear.p.x * 3 : 0);
    if (state === 'idle' && !drag && tear.p.to < 1 && motion && t > nudgeAt) {
      P.rz.v += (Math.random() < .5 ? -1 : 1) * 58;
      if (tear.p.to) tear.th.v += 110;
      nudgeAt = t + rand(4.5, 7.5);
    }
  }

  const springs = [...Object.values(P), tear.p, tear.th, tear.ph, squeeze, glow, ...ribbons.map(b => b.g), ...cards.flatMap(c => [...Object.values(c.p), c.flip])];
  const n = Math.ceil(dt * 240), h = dt / n;
  for (let i = 0; i < n; i++) for (const s of springs) s.step(h);

  if (state === 'idle' && tear.p.x > 0) {
    const p = Math.min(1, tear.p.x), dp = p - tear.last; tear.last = p;
    sfx?.rip(dp > 0 ? (dp / Math.max(dt, .004) / 4) ** .6 : 0);
    if (dp > 0 && motion) {
      P.rz.v += rand(-1, 1) * Math.min(dp, .02) * 850; P.y.v += dp * 400; tear.th.v += dp * 280; squeeze.v += dp * 18;
      for (const b of ribbons) if (b.on) b.g.v += dp * 6;
    }
    if (dp > 0 || Math.abs(tear.p.v) > .001) clips(p);
    const draft = drag ? 0 : motion * (Math.sin(t * 5.3) + Math.sin(t * 8.7) * .5);
    flap.style.transform = `rotateZ(${(tear.th.x + draft) * tear.dir}deg) rotateX(${tear.ph.x + draft * 1.5}deg)`;
    if (p > .985 && tear.p.to >= 1) open();
  }
  glow.to = (state === 'idle' && tear.p.x > 0) || ((state === 'open' || state === 'spread') && !reduce && !drained) ? 1 : 0;
  if (glow.x > .003 || glow.to) { rays.style.opacity = glow.x.toFixed(3); pour(dt); }
  if (fly) {
    fly.vy += 2600 * dt; fly.x += fly.vx * dt; fly.y += fly.vy * dt; fly.th += fly.vth * dt; fly.ph += fly.vph * dt;
    flap.style.transform = `translate3d(${fly.x}px,${fly.y}px,0) rotateZ(${fly.th * tear.dir}deg) rotateX(${fly.ph}deg)`;
    if (t - openedAt > 1.6) { fly = null; flap.className = 'flap'; }
  }
  if (state === 'open' && !fall && !reduce && t - openedAt > .02) fall = { y: 0, v: 1500 * PH / 420 };
  if (fall && fall.y < innerHeight) { fall.v += 2800 * dt; fall.y += fall.v * dt; P.rz.to = tear.dir * 9; }

  if (pack.style.visibility !== 'hidden') {
    const fy = fall ? fall.y : 0;
    pack.style.transform = `translate3d(${P.x.x}px,${P.y.x + fy}px,0) rotateX(${P.rx.x}deg) rotateY(${P.ry.x}deg) rotateZ(${P.rz.x}deg) scale3d(${1 + .025 * squeeze.x},${1 - .05 * squeeze.x},1)`;
    if (!fall) {
      const ps = pack.style;
      ps.setProperty('--gx', clamp(-P.ry.x * .12, -1.5, 3).toFixed(2)); ps.setProperty('--gl', clamp(.8 - P.ry.x * .012, .45, 1).toFixed(2));
      ps.setProperty('--gm', clamp(50 + P.ry.x * 1.2, 20, 80).toFixed(1)); ps.setProperty('--gt', clamp(.85 + P.rx.x * .015, .5, 1).toFixed(2));
      ps.setProperty('--sh', clamp(P.ry.x * 1.4 + P.rx.x * .9, -24, 24).toFixed(1));
    }
    if (fy > innerHeight) pack.style.visibility = 'hidden';
  }
  if (!fall) { anchor = { y: P.y.x, rz: P.rz.x, rx: P.rx.x, ry: P.ry.x, sq: squeeze.x }; flow.style.transform = pack.style.transform; }
  else if (Math.abs(anchor.rz) + Math.abs(anchor.rx) + Math.abs(anchor.sq) > .01) {
    const k = Math.exp(-dt / .05); anchor.rz *= k; anchor.rx *= k; anchor.ry *= k; anchor.sq *= k;
    flow.style.transform = `translate3d(${P.x.x}px,${anchor.y}px,0) rotateX(${anchor.rx}deg) rotateY(${anchor.ry}deg) rotateZ(${anchor.rz}deg) scale3d(${1 + .025 * anchor.sq},${1 - .05 * anchor.sq},1)`;
  }
  ground.style.transform = `translate3d(${P.x.x}px,${PH / 2 + 28}px,0) scale(${1 - P.y.x / 300})`;
  ground.style.opacity = state === 'enter' || state === 'idle' ? clamp(1 - Math.abs(P.x.x) / 300, 0, 1) : fall ? clamp(1 - fall.y / 160, 0, 1) : 0;

  if (state === 'open' && !spreadAt && reduce) { spreadAt = t; scene.classList.add('flat'); }
  if (state === 'open' && !spreadAt && !reduce && cards.every(c => c.phase === 'shot')) {
    const mouth = P.y.x + (fall ? fall.y : 0) + PH * (Math.max(...jag.map(q => q[1])) / 100 - .5), ch = PW * 1.19;
    if (cards.every(c => c.p.y.x + ch * .36 < mouth)) unwind();
  }
  for (const c of cards) if (c.phase === 'orbit') orbit(c);
  [...cards].sort((a, b) => a.p.z.x - b.p.z.x).forEach((c, i) => c.rank = i + 1);
  const hot = pointer.in || pointer.tap ? aimed() : null, tall = innerHeight > innerWidth * 1.15; pointer.tap = false;
  for (const c of cards) {
    const p = c.p, since = t - openedAt;
    if (c.phase === 'in' && !reduce && since > c.i * .022) { c.phase = 'shot'; p.s.to = 1; p.y.k = 0; p.y.c = 1.2; p.y.v = -rand(1250, 1450) * PH / 420; }
    if (c.phase === 'spread') {
      if (c === hot) c.until = t + (pointer.touch ? 1.1 : 0);
      c.hover = c === hot || t < c.until || c.kb;
      if (c.kb && c !== hot) { c.hx = .5 + Math.sin(t * 1.7) * .22 * motion; c.hy = .5 + Math.cos(t * 1.3) * .16 * motion; }
      const f = c.f, w = t * .75 + c.i * 1.9, on = c.hover;
      if (on !== c.glad) {
        c.glad = on; c.el.classList.toggle('glad', on);
        if (on) {
          sfx?.lift(c.slot);
          applyTheme(c.d);
          playMemberVoice(c.d.id, true, false);
        } else {
          scheduleHoverStop();
        }
      }
      p.x.to = f.x; p.s.to = f.s;
      p.y.to = f.y + (on ? -18 : Math.sin(w * 1.15) * 4.5 * motion);
      p.z.to = f.z + (on ? 115 : 0);
      p.rz.to = on ? f.rz * .2 : f.rz;
      p.rx.to = on ? (.5 - c.hy) * 34 : Math.cos(w * .85) * 3.5 * motion;
      p.ry.to = on ? (c.hx - .5) * 38 : Math.sin(w) * 7 * motion;
    }
    const loose = c.phase === 'spread' || c.phase === 'orbit';
    const rx = loose ? p.rx.x - clamp(p.y.v * .006, -8, 8) : P.rx.x, ry = loose ? p.ry.x + clamp(p.x.v * .008, -12, 12) : P.ry.x;
    const totalRy = ry + (loose ? c.flip.x : 0);
    c.el.style.transform = `translate3d(${p.x.x}px,${p.y.x}px,${p.z.x}px) rotateZ(${p.rz.x}deg) rotateX(${rx}deg) rotateY(${totalRy}deg) scale(${p.s.x})`;
    if (loose) c.up = c.hover || Math.abs(c.flip.v) > 8 || (c.up && p.z.x > c.f.z + 30);
    c.el.style.zIndex = c.up ? 9 : c.phase === 'orbit' || tall ? c.rank : cards.length - c.i;
    if (c.phase === 'spread') {
      const a = reduce ? 1 : clamp((t - c.landAt - .18) / .48, 0, 1);
      if (a && (!handheld || c.up || a < 1)) {
        const nx = clamp(ry / 24, -1, 1) * a, ny = clamp(rx / 24, -1, 1) * a;
        const px = (50 + nx * 50).toFixed(1), py = (50 - ny * 50).toFixed(1), hyp = Math.min(1, Math.hypot(nx, ny)).toFixed(3);
        for (const faceEl of [c.face, c.backFace]) {
          if (!faceEl) continue;
          faceEl.style.setProperty('--px', px); faceEl.style.setProperty('--py', py); faceEl.style.setProperty('--hyp', hyp);
        }
      }
    }
  }
  if (state === 'open' && spreadAt && t > spreadAt + (reduce ? .1 : ORBIT + .24)) {
    state = 'spread'; bodyEl.dataset.stage = 'spread'; again.hidden = false; burstRays.classList.remove('on');
    // Keep member intro audio silent by default on open; plays only when user hovers or clicks a card
    if (viaKey) again.focus();
  }

  if (fxUsed) { fxc.setTransform(1, 0, 0, 1, 0, 0); fxc.clearRect(0, 0, fx.width, fx.height); fxUsed = false; }
  const D = fx.width / innerWidth, ox = innerWidth / 2, oy = innerHeight * .42, R = Math.PI / 180;
  bits = bits.filter(b => {
    if (b.age === undefined || (b.age += dt) < 0) return true;
    if (b.inside) {
      b.ly -= b.up * dt / PH * 100; b.r += b.spin * dt;
      if (b.ly > yAt(b.lx)) return true;
      [b.x, b.y, b.z] = onStage(b.lx, b.ly, b.lz);
      b.inside = false; b.age = 0; b.r0 = b.r; b.vx = Math.sin(b.a) * b.sp; b.vy = -Math.cos(b.a) * b.sp; b.vz = rand(0, 160);
    }
    b.z += b.vz * dt; b.vy += 2600 * dt; b.vx += (Math.sin(b.ph) * b.slip + b.glide) * dt;
    const v = Math.hypot(b.vx, b.vy), f = 1 / (1 + b.c * Math.min(1, .06 + b.age / .45) * v * dt), turn = .35 + v / 800;
    b.vx *= f; b.vy *= f; b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.spin * turn * dt; b.ph += 7 * turn * dt;
    if (b.y >= innerHeight / 2 + 40) return false;
    const p = 1400 / (1400 - b.z), k = D * p * b.sc, cr = Math.cos(b.r * R), sr = Math.sin(b.r * R), cq = Math.cos((b.r - b.r0) * .7 * R);
    fxc.setTransform(k * cr, k * sr, -k * sr * cq, k * cr * cq, (ox + b.x * p) * D, (oy + (innerHeight * .08 + b.y) * p) * D);
    fxc.fillStyle = b.fill; fxc.fill(BIT[b.kind]); fxUsed = true;
    return true;
  });
  calm = (state === 'spread' && !bits.length && !cards.some(c => c.up || t < c.landAt + 1)) || (state === 'idle' && !drag && !tear.p.x);
  requestAnimationFrame(frame);
}

const track = e => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.in = true; pointer.touch = e.pointerType !== 'mouse'; };
addEventListener('pointermove', track);
addEventListener('pointerdown', e => { track(e); pointer.tap = true; });
document.documentElement.addEventListener('pointerleave', () => pointer.in = false);
addEventListener('blur', e => { letGo(e); pointer.in = false; });
addEventListener('resize', () => { if (!innerWidth || !innerHeight) return; measure(); resizeBg(); fit(); if (state === 'idle' && tear.p.x > 0) clips(Math.min(1, tear.p.x)); for (const c of cards) if (c.f) c.f = fan(c); });
addEventListener('keydown', e => {
  if (appMode === 'gallery') {
    if (e.key === 'ArrowLeft') { selectGalleryCard(galIdx - 1); sfx?.cardSwap(-1); }
    else if (e.key === 'ArrowRight') { selectGalleryCard(galIdx + 1); sfx?.cardSwap(1); }
    else if (e.key === 'Escape') setMode('gacha');
    return;
  }
  if (state !== 'spread' || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
  const d = e.key === 'ArrowLeft' ? -1 : 1, at = cards.find(c => c.el === document.activeElement), slot = at ? clamp(at.slot + d, 0, cards.length - 1) : d > 0 ? 0 : cards.length - 1;
  cards.find(c => c.slot === slot).el.focus({ preventScroll: true }); e.preventDefault();
});

again.addEventListener('click', () => {
  sfx?.repack();
  for (const c of cards) c.el.remove();
  cards = []; again.hidden = true; enter();
  if (viaKey) hit.focus();
});

/* Rounded pouch sides */
const rims = [];
for (const s of [-1, 1]) for (const deg of [80, 60, 40, 20, 0, -20, -40, -60, -80]) {
  const a = deg * Math.PI / 180, back = (1 - Math.sin(a)) / 2, o = 4, b = 5 * Math.cos(a), el = document.createElement('i');
  const edge = Array.from({ length: 13 }, (_, i) => [(o + b * Math.sin(Math.PI * i / 12) ** .8) / (o + b) * 100, i / 12 * 100]);
  const shape = [[0, 0], ...edge, [0, 100]], tone = s > 0 ? `#000 ${(10 + back * 40).toFixed(0)}%` : `#fff ${(45 * (1 - back)).toFixed(0)}%`;
  el.className = 'rim';
  el.style.cssText = `${s > 0 ? 'left' : 'right'}:calc(50% + var(--pw)*.476 - ${o}px);width:${(o + b).toFixed(2)}px;top:${(11.5 + back * 13).toFixed(2)}%;bottom:${(11.5 + back * 13).toFixed(2)}%;` +
    `transform:translateZ(calc(var(--d)*${(Math.sin(a) / 2).toFixed(3)}));clip-path:${poly(s > 0 ? shape : mirror(shape))};background:color-mix(in srgb,var(--pack),${tone})`;
  pack.insertBefore(el, flap); rims.push({ el, s, top: 11.5 + back * 13 });
}

/* Multi-layered burst ribbons */
const NR = 35, CY = 107.5, STEP = handheld ? 3.5 : 2.5, SPAN = 1500, TIP = 36;
const tint = (hex, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - k) + 255 * k).toString(16).padStart(2, '0')).join('');
const ribbon = (a, b) => `M${a.join('L')}L${b.slice().reverse().join('L')}Z`;
let lines = [], ribbons = [], motes = [], bandEls = [], edgeEls = [], stops = [], reach = 0, drained = false, Y0 = 62.5, R0 = 45;

function sprout() {
  const k0 = rand(0, BANDS.length) | 0, u = PW / 100;
  Y0 = 62.5 + (Y_MAX - TEAR) / 100 * PH / u; R0 = CY - Y0;
  lines = Array.from({ length: NR + 1 }, (_, j) => {
    const ox = 3 + 94 * j / NR, x = 50 + (ox - 50) * R0 / 45, a = Math.atan2(x - 50, R0) + rand(-.012, .012);
    return { ox, x, ux: Math.sin(a), uy: -Math.cos(a), ph: j * .35 + rand(-.1, .1), r: Math.hypot(x - 50, R0) };
  });
  ribbons = Array.from({ length: NR }, (_, j) => { const r = (lines[j].r + lines[j + 1].r) / 2; return { mx: (lines[j].ox + lines[j + 1].ox) / 2, gx: (lines[j].x + lines[j + 1].x) / 2, r, L: 0, c: BANDS[(j + k0) % BANDS.length], on: false, len: 0, g: new Spring(0, .4, reduce ? 0 : .3) }; });
  rays.innerHTML = `<defs><radialGradient id="mote"><stop offset=".2" stop-color="#fff"/><stop offset=".45" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    ${ribbons.map((b, j) => { const ux = (lines[j].ux + lines[j + 1].ux) / 2, uy = (lines[j].uy + lines[j + 1].uy) / 2;
      const hot = 26 + Y0 - 62.5; return `<linearGradient id="b${j}" gradientUnits="userSpaceOnUse" x1="${b.gx.toFixed(2)}" y1="${Y0}" x2="${(b.gx + ux * hot).toFixed(2)}" y2="${(Y0 + uy * hot).toFixed(2)}"><stop stop-color="${tint(b.c, .72)}"/><stop offset="1" stop-color="${b.c}"/></linearGradient>`; }).join('')}
    <radialGradient id="fade-g" gradientUnits="userSpaceOnUse" cx="50" cy="${Y0 + R0}" r="${SPAN}"><stop stop-color="#fff" stop-opacity="0"/><stop stop-color="#fff"/><stop stop-color="#fff"/><stop stop-color="#fff" stop-opacity="0"/></radialGradient>
    <mask id="fade" maskUnits="userSpaceOnUse"><rect fill="url(#fade-g)"/></mask>
    <filter id="bloom" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="2.4"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <g${handheld ? '' : ' filter="url(#bloom)"'}><g${handheld ? '' : ' mask="url(#fade)"'}>${ribbons.map((b, j) => `<path class="band" fill="url(#b${j})"/>`).join('')}
    ${handheld ? '' : `<g fill="none" stroke="#fff" stroke-opacity=".72" stroke-width=".4">${'<path class="edge"/>'.repeat(NR + 1)}</g>`}${'<circle class="mote" fill="url(#mote)"/>'.repeat(10)}</g></g>`;
  bandEls = [...rays.querySelectorAll('.band')]; edgeEls = [...rays.querySelectorAll('.edge')]; stops = [...rays.querySelectorAll('#fade-g stop')];
  motes = [...rays.querySelectorAll('.mote')].map(el => ({ el, j: -1, u: Math.random(), v: rand(.2, .8), sp: rand(.3, .5), r: rand(1.6, 3) }));
  fit();
}
function fit() {
  const u = PW / 100, room = 2.5 + (innerHeight / 2 - PH * (.5 - TEAR / 100)) / u, w = Math.min(innerWidth / 2 / u, room * 1.2 + 60) + 20;
  reach = reduce ? 45 + room * .6 : (45 + room) * Math.hypot(47 / 45, 1) + TIP + 20;
  for (const b of ribbons) b.L = reach - b.r;
  const box = { x: 50 - w, y: 32.5 - room, width: 2 * w, height: room + 60 };
  for (const el of rays.querySelectorAll('#fade,#fade rect,#bloom')) for (const k in box) el.setAttribute(k, box[k].toFixed(1));
}
function pour(dt) {
  const ft = reduce ? 0 : t, xt = tear.dir > 0 ? tear.p.x * 100 : 100 - tear.p.x * 100, sway = Math.sin(ft * .9) * 1.5;
  const go = !reduce && (state === 'open' || state === 'spread'), s = t - openedAt, u = PW / 100, a = anchor.rz * Math.PI / 180;
  const roof = 60 + ((-innerHeight / 2 - anchor.y) / Math.cos(a) + PH * (.5 - TEAR / 100)) / u, soft = TIP;
  const full = (Y0 + R0 - roof) * ribbons[0].r / R0 + soft + 20;
  const far = go ? reach + (full - reach) * (1 - (1 - Math.min(1, s / .5)) ** 2) : reach, tail = R0 - 5 + (go ? (full + 21 - R0) * clamp((s - .35) / .55, 0, 1) ** 2 : 0);
  const carry = go ? 45 * s * s / (s + .25) : 0;
  for (const b of ribbons) {
    if (state === 'idle' && tear.p.x > 0 && (tear.dir > 0 ? b.mx < xt : b.mx > xt)) b.on = true;
    b.g.to = b.on ? 1 : 0; b.len = b.L * Math.max(0, b.g.x) + far - reach;
  }
  if (!handheld) [tail - 16, tail, far - soft, far].forEach((o, i) => stops[i].setAttribute('offset', clamp(Math.min(o, far) / SPAN, 0, 1).toFixed(4)));
  const at = (j, d) => {
    const e = lines[j], k = Math.min(1, d / 90), w = (.4 + 2 * k) * Math.sin(((d - carry) / 22 - ft * 1.4) * 2 * Math.PI + e.ph) + sway * k;
    return [e.x + e.ux * d - e.uy * w, Y0 + e.uy * d + e.ux * w];
  };
  const lead = handheld ? 0 : 20, side = innerWidth / 2 / u + 14, fix = v => Math.round(v * 20) / 20;
  const edges = lines.map((e, j) => {
    const stop = Math.min((Y0 - roof) / -e.uy, (side - Math.abs(e.x - 50)) / Math.abs(e.ux)) + 24, len = Math.min(Math.max(ribbons[j - 1]?.len || 0, ribbons[j]?.len || 0), stop), i0 = Math.max(0, Math.floor((tail - lead - e.r) / STEP)), pts = [];
    if (len > i0 * STEP) for (let i = i0; ; i++) { const d = Math.min(i * STEP, len), [x, y] = at(j, d); pts.push(`${fix(x)} ${fix(y)}`); if (d >= len) break; }
    return { i0, pts };
  });
  const upto = (e, len) => e.pts.slice(0, Math.max(0, Math.ceil(len / STEP) - e.i0 + 1));
  ribbons.forEach((b, j) => { const A = upto(edges[j], b.len), B = upto(edges[j + 1], b.len); bandEls[j].setAttribute('d', A.length > 1 && B.length > 1 ? ribbon(A, B) : ''); });
  edgeEls.forEach((el, j) => el.setAttribute('d', edges[j].pts.length > 1 ? `M${edges[j].pts.join('L')}` : ''));
  drained = go && s > .9;
  const out = ribbons.flatMap((b, j) => b.on ? [j] : []);
  for (const m of motes) {
    if (!reduce) m.u += dt * m.sp;
    if (m.u > 1 || !ribbons[m.j]?.on) {
      if (m.u > 1) m.u -= 1;
      if (!out.length) { m.el.setAttribute('opacity', 0); continue; }
      m.j = out[rand(0, out.length) | 0];
    }
    const len = ribbons[m.j].len, d0 = Math.max(0, tail - lines[m.j].r), d = d0 + m.u * (len - d0), [x1, y1] = at(m.j, d), [x2, y2] = at(m.j + 1, d);
    m.el.setAttribute('cx', (x1 + (x2 - x1) * m.v).toFixed(2)); m.el.setAttribute('cy', (y1 + (y2 - y1) * m.v).toFixed(2));
    m.el.setAttribute('r', (m.r * (.6 + m.u * .7)).toFixed(2)); m.el.setAttribute('opacity', (Math.sin(Math.PI * m.u) * Math.min(1, len / 20)).toFixed(2));
  }
}

/* ---------- Web Audio Crystal Chime & Foil SFX ---------- */
const VOLUME = .72, note = i => 440 * 2 ** ((72 + 12 * (i / 5 | 0) + [0, 2, 4, 7, 9][i % 5] - 69) / 12);
function voices(ctx) {
  const sr = ctx.sampleRate, now = () => ctx.currentTime;
  const master = ctx.createGain(), limit = ctx.createDynamicsCompressor(), room = ctx.createConvolver(), wet = ctx.createGain();
  Object.entries({ threshold: -9, knee: 6, ratio: 8, attack: .002, release: .1 }).forEach(([k, v]) => limit[k].value = v);
  master.gain.value = VOLUME; wet.gain.value = .36;
  master.connect(limit).connect(ctx.destination); room.connect(wet).connect(master);
  const sheet = (channels, seconds, fill) => { const b = ctx.createBuffer(channels, seconds * sr | 0, sr); for (let c = 0; c < channels; c++) fill(b.getChannelData(c)); return b; };
  const hiss = sheet(1, 2, d => { for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; });
  const foil = sheet(1, 2, d => {
    for (let n = 0; n < 900; n++) {
      const start = Math.random() * (d.length - 400) | 0, amp = Math.random() ** 3 * (Math.random() < .5 ? -1 : 1), len = 30 + Math.random() * 260 | 0;
      for (let i = 0; i < len; i++) d[start + i] += amp * (Math.random() * 2 - 1) * Math.exp(-i / len * 5);
    }
  });
  room.buffer = sheet(2, handheld ? .5 : .9, d => { let soft = 0; for (let i = 0; i < d.length; i++) { const k = i / d.length; soft += (Math.random() * 2 - 1 - soft) * (.5 - .42 * k); d[i] = soft * (1 - k) ** 3; } });
  const env = (param, at, peak, attack, dur) => { param.setValueAtTime(.0001, at); param.exponentialRampToValueAtTime(peak, at + attack); param.exponentialRampToValueAtTime(.0001, at + dur); };
  const out = (node, send) => { node.connect(master); if (send) { const s = ctx.createGain(); s.gain.value = send; node.connect(s).connect(room); } };
  function air({ at = now(), buffer = hiss, type = 'bandpass', from, to, Q = 1, gain, attack = .004, dur, send = 0, pan = [0, 0], bell = false }) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), p = ctx.createStereoPanner();
    s.buffer = buffer; s.loop = true; f.type = type; f.Q.value = Q;
    f.frequency.setValueAtTime(from, at); f.frequency.exponentialRampToValueAtTime(to, at + dur);
    if (bell) g.gain.setValueCurveAtTime(Float32Array.from({ length: 48 }, (_, i) => gain * Math.sin(Math.PI * i / 47) ** 2), at, dur); else env(g.gain, at, gain, attack, dur);
    if (pan.length > 2) p.pan.setValueCurveAtTime(pan, at, dur); else { p.pan.setValueAtTime(pan[0], at); p.pan.linearRampToValueAtTime(pan[1], at + dur); }
    s.connect(f).connect(g).connect(p); out(p, send);
    s.start(at, Math.random() * 1.8); s.stop(at + dur + .02);
  }
  function chime(freq, { at = now(), gain = .09, dur = .55, send = .55, pan = 0 } = {}) {
    const g = ctx.createGain(), p = ctx.createStereoPanner();
    g.gain.value = gain; p.pan.value = pan; g.connect(p); out(p, send);
    for (const [ratio, level, life] of [[1, 1, 1], [3.9, .16, .22], [9.2, .04, .08]]) {
      const o = ctx.createOscillator(), a = ctx.createGain(), d = Math.max(.03, dur * life);
      o.frequency.value = freq * ratio; env(a.gain, at, level, .002, d);
      o.connect(a).connect(g); o.start(at); o.stop(at + d + .02);
    }
  }
  function coo(freq, shape, { at = now(), gain = .055, attack = .008, wobble = 0, send = .3, pan = 0, wave = 'sine' } = {}) {
    const o = ctx.createOscillator(), g = ctx.createGain(), p = ctx.createStereoPanner(), dur = shape.at(-1)[0] + .05;
    o.type = wave; p.pan.value = pan;
    for (const [s, m] of shape) if (s) o.frequency.exponentialRampToValueAtTime(freq * m, at + s); else o.frequency.setValueAtTime(freq * m, at);
    env(g.gain, at, gain, attack, dur);
    if (wobble) { const l = ctx.createOscillator(), d = ctx.createGain(); l.frequency.value = 24; d.gain.value = freq * wobble; l.connect(d).connect(o.frequency); l.start(at); l.stop(at + dur + .02); }
    o.connect(g).connect(p); out(p, send); o.start(at); o.stop(at + dur + .02);
  }
  const sparkle = (n, at, spread, level) => { for (let i = 0; i < n; i++) chime(note(8 + Math.random() * 5 | 0), { at: at + Math.random() ** 1.4 * spread, gain: level * (.6 + Math.random() * .8), dur: .42, send: .9, pan: Math.random() * 1.4 - .7 }); };
  const ripBody = ctx.createBufferSource(), ripShape = ctx.createBiquadFilter(), ripTop = ctx.createBiquadFilter(), ripGain = ctx.createGain();
  ripBody.buffer = foil; ripBody.loop = true; ripShape.type = 'bandpass'; ripShape.Q.value = .6; ripTop.type = 'lowpass'; ripTop.frequency.value = 6000; ripGain.gain.value = 0;
  ripBody.connect(ripShape).connect(ripTop).connect(ripGain); out(ripGain, .12); ripBody.start();
  let level = 0;
  return {
    ctx,
    mute(off, at = now()) { master.gain.setTargetAtTime(off ? 0 : VOLUME, at, .015); },
    rip(v, at = now()) {
      v = clamp(v, 0, 1); if (Math.abs(v - level) < .01 && (v || !level)) return;
      const rising = v > level; level = v;
      ripGain.gain.setTargetAtTime(v ** .8 * .14, at, rising ? .008 : .05);
      ripShape.frequency.setTargetAtTime(1800 + 2000 * v, at, .02); ripBody.playbackRate.setTargetAtTime(.7 + .8 * v, at, .02);
    },
    grab(at = now()) { air({ at, buffer: foil, from: 3000, to: 2200, Q: .7, gain: .28, attack: .003, dur: .09 }); },
    eep(at = now()) { chime(note(5), { at, gain: .045, dur: .3, send: .5 }); },
    phew(at = now()) { air({ at, from: 1500, to: 700, Q: .6, gain: .03, attack: .02, dur: .24 }); },
    boing(at = now()) { coo(360, [[0, .9], [.08, 1.3], [.22, 1]], { at, gain: .07, send: .25 }); },
    pop(flies, at = now()) {
      air({ at, from: 5000, to: 1800, Q: .9, gain: .14, attack: .002, dur: .1 });
      chime(note(7), { at, gain: .1, dur: .6, send: .7 });
      if (!flies) return;
      air({ at: at + .01, from: 500, to: 3200, Q: .8, gain: .08, attack: .2, dur: .7, send: .6 });
      sparkle(5, at + .08, .55, .026);
    },
    swirl(len, at = now()) {
      air({ at, from: 700, to: 1800, Q: .9, gain: .11, attack: len * .4, dur: len, send: .45, pan: Float32Array.from({ length: 64 }, (_, i) => { const u = i / 63; return Math.cos((1 - (1 - u) ** 2) * Math.PI * 2.5) * (1 - u) * .8; }) });
    },
    land(rarity, slot, at = now()) {
      air({ at, from: 2600, to: 1300, Q: .6, gain: .065, attack: .002, dur: .05 });
      if (rarity === 'UR' || rarity === 'SP') chime(note(10), { at: at + .04, gain: .075, dur: .7, send: .8, pan: (slot - 2) * .18 });
    },
    lift(slot, at = now()) {
      const side = (slot - 2) * .18;
      air({ at, type: 'lowpass', from: 760, to: 480, Q: .3, gain: .042, bell: true, dur: .22, pan: [side, side] });
    },
    flip(toBack, slot = 2, at = now()) {
      const pan = clamp((slot - 2) * .2, -.6, .6);
      air({ at, from: toBack ? 1900 : 1200, to: toBack ? 780 : 2500, Q: .85, gain: .085, attack: .008, dur: .19, send: .4, pan: [pan, pan] });
      chime(note(toBack ? 6 : 9), { at: at + .035, gain: .048, dur: .28, send: .45, pan });
    },
    tick(at = now()) { chime(note(9), { at, gain: .038, dur: .22, send: .35 }); },
    hoverBtn(at = now()) {
      air({ at, type: 'highpass', from: 2600, to: 3800, Q: .9, gain: .018, attack: .002, dur: .035, send: .1 });
    },
    modeSwitch(toGallery, at = now()) {
      air({ at, from: toGallery ? 800 : 2100, to: toGallery ? 2300 : 760, Q: .8, gain: .065, attack: .015, dur: .24, send: .45 });
      chime(note(toGallery ? 5 : 8), { at, gain: .05, dur: .28, send: .5 });
      chime(note(toGallery ? 8 : 5), { at: at + .06, gain: .058, dur: .38, send: .58 });
    },
    inspect(at = now()) {
      air({ at, from: 700, to: 2900, Q: .85, gain: .075, attack: .02, dur: .28, send: .55 });
      chime(note(6), { at, gain: .055, dur: .34, send: .6 });
      chime(note(9), { at: at + .045, gain: .065, dur: .46, send: .65 });
      chime(note(11), { at: at + .095, gain: .045, dur: .55, send: .75 });
    },
    cardSwap(dir = 1, at = now()) {
      const p0 = -dir * .45, p1 = dir * .45;
      air({ at, from: 1100, to: 2600, Q: .9, gain: .07, attack: .006, dur: .13, send: .35, pan: [p0, p1] });
      chime(note(dir > 0 ? 7 : 6), { at: at + .02, gain: .048, dur: .26, send: .45, pan: p1 * .6 });
    },
    drawer(open, at = now()) {
      air({ at, from: open ? 900 : 1900, to: open ? 2200 : 850, Q: .75, gain: .055, attack: .012, dur: .18, send: .35, pan: [.45, .45] });
      chime(note(open ? 7 : 5), { at: at + .02, gain: .042, dur: .22, send: .4, pan: .45 });
    },
    finish(kind, at = now()) {
      if (kind === 'diamond') {
        chime(note(10), { at, gain: .048, dur: .26, send: .7 });
        chime(note(12), { at: at + .04, gain: .042, dur: .3, send: .75 });
        chime(note(14), { at: at + .085, gain: .035, dur: .34, send: .8 });
      } else if (kind === 'silk') {
        air({ at, type: 'lowpass', from: 1600, to: 640, Q: .4, gain: .08, bell: true, dur: .32, send: .45 });
        chime(note(6), { at: at + .03, gain: .036, dur: .42, send: .55 });
      } else if (kind === 'laser') {
        coo(740, [[0, .85], [.12, 1.85], [.24, 1.42]], { at, gain: .05, attack: .005, send: .6, wave: 'sine' });
        chime(note(11), { at: at + .05, gain: .045, dur: .32, send: .65 });
      } else {
        air({ at, buffer: foil, from: 2600, to: 4200, Q: 1.4, gain: .11, attack: .006, dur: .14, send: .3 });
        chime(note(8), { at: at + .02, gain: .038, dur: .24, send: .4 });
      }
    },
    explode(isExploded, at = now()) {
      if (isExploded) {
        air({ at, from: 600, to: 2600, Q: .8, gain: .085, attack: .02, dur: .38, send: .55 });
        chime(note(5), { at: at + .02, gain: .05, dur: .28, send: .5, pan: -.35 });
        chime(note(7), { at: at + .11, gain: .052, dur: .32, send: .55, pan: 0 });
        chime(note(10), { at: at + .2, gain: .058, dur: .42, send: .65, pan: .35 });
      } else {
        air({ at, from: 2400, to: 650, Q: .8, gain: .08, attack: .015, dur: .3, send: .45 });
        chime(note(9), { at, gain: .045, dur: .22, send: .4, pan: .25 });
        chime(note(5), { at: at + .09, gain: .058, dur: .34, send: .45, pan: 0 });
      }
    },
    sliderTick(norm, at = now()) {
      const freq = 520 + clamp(norm, 0, 1) * 760;
      coo(freq, [[0, 1], [.025, 1.06]], { at, gain: .026, attack: .002, send: .18, wave: 'sine' });
    },
    grabSlab(at = now()) {
      air({ at, type: 'lowpass', from: 900, to: 1500, Q: .5, gain: .045, attack: .004, dur: .07, send: .2 });
    },
    releaseSlab(at = now()) {
      air({ at, type: 'lowpass', from: 1200, to: 520, Q: .5, gain: .04, attack: .004, dur: .09, send: .25 });
    },
    voiceToggle(playing, at = now()) {
      chime(note(playing ? 8 : 5), { at, gain: .042, dur: .22, send: .35 });
    },
    repack(at = now()) {
      air({ at, from: 2200, to: 800, Q: .8, gain: .075, attack: .01, dur: .22, send: .4 });
      chime(note(8), { at, gain: .045, dur: .24, send: .4 });
      chime(note(6), { at: at + .055, gain: .05, dur: .3, send: .45 });
    },
    arrive(at = now()) {
      air({ at, from: 900, to: 2600, gain: .055, attack: .3, dur: .72, send: .4, pan: [.7, 0] });
      air({ at: at + .7, buffer: foil, from: 3000, to: 2200, Q: .7, gain: .15, attack: .003, dur: .09 });
      chime(note(4), { at: at + .74, gain: .045, dur: .4 }); chime(note(6), { at: at + .83, gain: .05, dur: .48 });
    },
  };
}

let sfx, muted = false;
try { muted = localStorage.getItem('holo-muted') === '1'; } catch {}
const muteBtn = $('#mute');
muteBtn.setAttribute('aria-pressed', muted);
function wake() {
  if (sfx) { if (sfx.ctx.state === 'suspended') sfx.ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  try {
    const v = voices(new AC({ latencyHint: 'interactive' }));
    sfx = Object.fromEntries(Object.entries(v).map(([k, f]) => [k, typeof f === 'function' ? (...a) => { try { return f(...a); } catch {} } : f]));
    sfx.mute(muted); sfx.ctx.resume();
  } catch { sfx = undefined; }
}
for (const type of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(type, wake, true);
muteBtn.addEventListener('click', () => {
  muted = !muted; muteBtn.setAttribute('aria-pressed', muted); sfx?.mute(muted);
  voiceAudio.muted = muted;
  if (muted) voiceAudio.pause();
  if (!muted) sfx?.tick();
  syncVoiceUI();
  try { localStorage.setItem('holo-muted', muted ? '1' : '0'); } catch {}
});
document.addEventListener('visibilitychange', () => { if (document.hidden) { sfx?.rip(0); voiceAudio.pause(); } });

// Delicate throttled tactile hover tick across interactive HUD pills, chips, arrows & thumbnails (desktop fine pointer only)
let lastHoverAt = 0;
document.addEventListener('pointerover', e => {
  if (e.pointerType !== 'mouse') return;
  const target = e.target.closest('button, .counter-pill');
  if (!target || target === hit) return;
  if (e.relatedTarget && target.contains(e.relatedTarget)) return;
  const nowMs = performance.now();
  if (nowMs - lastHoverAt > 75) {
    lastHoverAt = nowMs;
    sfx?.hoverBtn();
  }
});

measure(); renderDock(); enter(); requestAnimationFrame(frame);
