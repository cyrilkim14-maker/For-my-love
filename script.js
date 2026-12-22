const openButton = document.getElementById('open-surprise');
const welcome = document.getElementById('welcome');
const universe = document.getElementById('universe');
const music = document.getElementById('background-music');
const player = document.getElementById('player');
const playerPlay = document.getElementById('player-play');
const musicToggle = document.getElementById('music-toggle');
const musicState = document.getElementById('music-state');

// The opening interaction is also the visitor's permission to begin the soundtrack.
openButton.addEventListener('click', async () => {
  welcome.style.transition = 'opacity .7s ease, transform .7s ease';
  welcome.style.opacity = '0';
  welcome.style.transform = 'scale(.98)';
  try { await music.play(); setPlaying(true); } catch (_) { setPlaying(false); }
  window.setTimeout(() => {
    welcome.classList.add('hidden');
    universe.classList.remove('hidden');
    player.classList.add('playing');
    revealLetter();
  }, 650);
});

function setPlaying(playing) {
  playerPlay.textContent = playing ? 'Ⅱ' : '▶';
  playerPlay.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
  musicToggle.querySelector('.music-icon').textContent = playing ? '♫' : '♪';
  musicState.textContent = playing ? 'Playing' : 'Play';
  player.classList.toggle('playing', playing);
}
async function toggleMusic() {
  if (music.paused) { try { await music.play(); setPlaying(true); } catch (_) { setPlaying(false); } }
  else { music.pause(); setPlaying(false); }
}
playerPlay.addEventListener('click', toggleMusic);
musicToggle.addEventListener('click', toggleMusic);
music.addEventListener('pause', () => setPlaying(false));
music.addEventListener('play', () => setPlaying(true));

const message = 'Gabrielaaaa, ❤️🥹 I honestly don’t even know how to explain what you mean to me sometimes,,,, but I’m really glad I got to know you. There’s just something about you that makes me want to know you more, love you better and keep choosing you every single day. I love the little things about you, the way you make me smile, the way you make ordinary moments feel special,,,, and even the smallest conversations with you mean more than you probably realise. I’m not promising to be perfect, but I promise to put in the effort, to communicate, to learn you and to never make you question whether you matter to me. I want us to create memories, laugh at the most random things, grow together and have stories we’ll look back at years from now. You’re becoming someone really special to me, Gabriela,,,, and if there’s one thing I hope you never doubt, it’s how much I genuinely want you in my life. ❤️🫂';
let letterStarted = false;
function revealLetter() {
  if (letterStarted) return;
  letterStarted = true;
  const target = document.getElementById('letter-text');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) { target.textContent = message; return; }
  let index = 0;
  const step = () => {
    target.textContent = message.slice(0, index);
    index += 3;
    if (index <= message.length + 3) window.setTimeout(step, 17);
    else target.textContent = message;
  };
  step();
}

// Photo lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
document.querySelectorAll('[data-lightbox]').forEach(card => card.addEventListener('click', () => {
  lightboxImage.src = card.dataset.lightbox;
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}));
function closeLightbox() { lightbox.hidden = true; lightboxImage.removeAttribute('src'); document.body.style.overflow = ''; }
document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });

// Keep only one memory video playing at a time; pause the soundtrack while a video plays.
const videos = [...document.querySelectorAll('video')];
videos.forEach(video => video.addEventListener('play', () => {
  videos.forEach(other => { if (other !== video) other.pause(); });
  if (!music.paused) music.pause();
}));

// The playful NO button relocates within its answer area, never over the YES button.
const noButton = document.getElementById('no-button');
const answerArea = document.getElementById('answer-area');
const hint = document.getElementById('playful-hint');
let noMoves = 0;
function dodgeNoButton() {
  const area = answerArea.getBoundingClientRect();
  const button = noButton.getBoundingClientRect();
  const maxX = Math.max(0, area.width - button.width);
  const maxY = Math.max(0, area.height - button.height);
  // Keep a clear gap from the YES button and remain inside the available area.
  const candidates = [
    {x: maxX, y: 0}, {x: Math.max(0, maxX - 18), y: maxY},
    {x: Math.max(0, maxX * .65), y: 0}, {x: maxX, y: maxY}
  ];
  const next = candidates[noMoves % candidates.length];
  noButton.style.position = 'absolute';
  noButton.style.left = `${Math.min(next.x, maxX)}px`;
  noButton.style.top = `${Math.min(next.y, maxY)}px`;
  noButton.style.transform = `rotate(${noMoves % 2 ? 5 : -5}deg)`;
  noMoves++;
  hint.textContent = ['Hehe, not so fast 👀','That answer is playing hide and seek 😭','The universe has other plans 💜'][noMoves % 3];
}
noButton.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') dodgeNoButton(); });
noButton.addEventListener('pointerdown', event => { event.preventDefault(); dodgeNoButton(); });
noButton.addEventListener('click', event => { event.preventDefault(); dodgeNoButton(); });

// YES celebration
const celebration = document.getElementById('celebration');
const confettiLayer = document.getElementById('confetti-layer');
const confettiSymbols = ['♡','♥','✦','✧','💜','✨'];
document.getElementById('yes-button').addEventListener('click', () => {
  celebration.hidden = false;
  document.body.style.overflow = 'hidden';
  confettiLayer.replaceChildren();
  for (let i = 0; i < 65; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    piece.textContent = confettiSymbols[Math.floor(Math.random() * confettiSymbols.length)];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.animationDuration = `${3 + Math.random() * 4}s`;
    piece.style.animationDelay = `${Math.random() * 2}s`;
    piece.style.fontSize = `${12 + Math.random() * 20}px`;
    confettiLayer.append(piece);
  }
});
document.getElementById('back-to-universe').addEventListener('click', () => {
  celebration.hidden = true;
  document.body.style.overflow = '';
  document.getElementById('home').scrollIntoView({behavior:'smooth'});
});

// Gentle starfield specks and occasional floating hearts.
const sky = document.getElementById('sky');
for (let i = 0; i < 16; i++) {
  const heart = document.createElement('span');
  heart.textContent = i % 3 === 0 ? '♡' : '✧';
  heart.style.cssText = `position:absolute;left:${Math.random()*100}%;top:${Math.random()*100}%;color:#dcb9f4;opacity:${.12+Math.random()*.2};font-size:${10+Math.random()*15}px;animation:float ${5+Math.random()*7}s ease-in-out ${Math.random()*4}s infinite;`;
  sky.append(heart);
}
