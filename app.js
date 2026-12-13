const pageIds = ['countdown', 'question', 'letter', 'reasons', 'kisses', 'date', 'coupons', 'game'];
const pages = pageIds.map((id) => document.getElementById(id));
const navLinks = [...document.querySelectorAll('[data-nav]')];
const currentChapter = document.getElementById('chapter-current');
const progressFill = document.getElementById('progress-fill');
const previousButton = document.getElementById('previous-page');
const nextButton = document.getElementById('next-page');
let activeIndex = 0;
let toastTimer;

function showPageFromHash() {
  const slug = location.hash.slice(1);
  const pageIndex = pageIds.indexOf(slug);
  setPage(pageIndex < 0 ? 0 : pageIndex, false);
}

function setPage(index, updateHash = true) {
  activeIndex = Math.max(0, Math.min(pageIds.length - 1, index));
  pages.forEach((page, i) => {
    const active = i === activeIndex;
    page.hidden = !active;
    page.classList.toggle('active', active);
  });
  navLinks.forEach((link, i) => {
    link.classList.toggle('active', i === activeIndex);
    link.classList.toggle('past', i < activeIndex);
    if (i === activeIndex) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  currentChapter.textContent = String(activeIndex + 1).padStart(2, '0');
  progressFill.style.width = `${((activeIndex + 1) / pageIds.length) * 100}%`;
  previousButton.disabled = activeIndex === 0;
  nextButton.disabled = activeIndex === pageIds.length - 1;
  nextButton.innerHTML = activeIndex === pageIds.length - 1 ? 'THE END <span>♥</span>' : 'NEXT <span>→</span>';
  if (updateHash && location.hash !== `#${pageIds[activeIndex]}`) location.hash = pageIds[activeIndex];
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navLinks.forEach((link, i) => link.addEventListener('click', (event) => {
  event.preventDefault();
  setPage(i);
}));
previousButton.addEventListener('click', () => setPage(activeIndex - 1));
nextButton.addEventListener('click', () => setPage(activeIndex + 1));
window.addEventListener('hashchange', showPageFromHash);
showPageFromHash();

function germanyTimeParts(date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Berlin', year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23'
  }).formatToParts(date);
  return Object.fromEntries(parts.filter((part) => part.type !== 'literal').map((part) => [part.type, Number(part.value)]));
}

function updateCountdown() {
  const now = new Date();
  const localGermany = germanyTimeParts(now);
  let year = localGermany.year;
  if (localGermany.month > 2 || (localGermany.month === 2 && localGermany.day > 14) || (localGermany.month === 2 && localGermany.day === 14 && localGermany.hour >= 0)) year += 1;
  // Valentine’s Day is in CET (UTC+1), so midnight in Germany is 23:00 UTC on Feb 13.
  const target = Date.UTC(year, 1, 13, 23, 0, 0);
  const secondsLeft = Math.max(0, Math.floor((target - now.getTime()) / 1000));
  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;
  document.getElementById('days').textContent = String(days).padStart(3, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
  document.getElementById('valentine-date').textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(target));
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

const noButton = document.getElementById('no-button');
const answerActions = document.getElementById('answer-actions');
const answerResult = document.getElementById('answer-result');
function moveNoButton(event) {
  if (event) event.preventDefault();
  const bounds = answerActions.getBoundingClientRect();
  const width = noButton.offsetWidth;
  const height = noButton.offsetHeight;
  noButton.style.position = 'absolute';
  noButton.style.left = `${Math.max(0, Math.random() * Math.max(1, bounds.width - width))}px`;
  noButton.style.top = `${Math.max(0, Math.random() * Math.max(1, bounds.height - height))}px`;
  answerResult.textContent = 'Hehe, that button is a little hard to catch…';
}
noButton.addEventListener('pointerenter', moveNoButton);
noButton.addEventListener('pointerdown', moveNoButton);
noButton.addEventListener('click', moveNoButton);
document.getElementById('yes-button').addEventListener('click', () => {
  answerResult.textContent = 'Best. Answer. Ever. ♥ I love you, mein Schatzi!';
  burstHearts(window.innerWidth / 2, window.innerHeight * .42, 12);
});

const envelope = document.getElementById('envelope-button');
const letterMessage = document.getElementById('letter-message');
const letterHint = document.getElementById('letter-hint');
envelope.addEventListener('click', () => {
  const isOpen = envelope.getAttribute('aria-expanded') === 'true';
  envelope.setAttribute('aria-expanded', String(!isOpen));
  envelope.classList.toggle('open', !isOpen);
  letterMessage.hidden = isOpen;
  letterHint.textContent = isOpen ? 'TAP TO OPEN ↓' : 'A NOTE FROM YUKI ♥';
});

document.querySelectorAll('.reason-card').forEach((card) => {
  card.addEventListener('click', () => {
    const isFlipped = card.getAttribute('aria-pressed') === 'true';
    card.setAttribute('aria-pressed', String(!isFlipped));
  });
});

const kissRange = document.getElementById('kiss-range');
const kissMessages = [
  [0, 'waiting for your signal'], [1, 'a little kiss is on its way'], [26, 'the kisses are crossing the miles'],
  [51, 'kiss delivery: looking good'], [76, 'kiss storm incoming'], [100, 'all my kisses, just for you']
];
kissRange.addEventListener('input', () => {
  const value = Number(kissRange.value);
  document.getElementById('kiss-value').textContent = `${value}%`;
  document.getElementById('meter-kiss').style.transform = `scale(${1 + value / 140}) rotate(${value % 2 ? '-7deg' : '7deg'})`;
  document.getElementById('kiss-message').textContent = [...kissMessages].reverse().find(([threshold]) => value >= threshold)[1];
  if (value === 100) burstHearts(window.innerWidth * .72, window.innerHeight * .56, 8);
});

const dateIdeas = [
  { title: 'Same sky, same time', description: 'Pick a cozy hour, step outside, and show each other the sky on video.', icon: '☾' },
  { title: 'Cook-along for two', description: 'Choose one easy recipe, press call, and make dinner together.', icon: '♨' },
  { title: 'Our tiny film festival', description: 'Pick a movie, sync play, and rate the snacks afterwards.', icon: '✦' },
  { title: 'Playlist postcard', description: 'Make each other a five-song playlist and listen together on a call.', icon: '♫' },
  { title: 'Coffee shop date', description: 'Grab your favorite drink, meet on video, and people-watch from afar.', icon: '☕' },
  { title: 'Two-player game night', description: 'Pick an online co-op game and be on the same team for once.', icon: '♧' },
  { title: 'Photo walk together', description: 'Take a walk where you are and trade one lovely photo every ten minutes.', icon: '✿' },
  { title: 'Dream trip planning', description: 'Choose a place for a future visit and plan one perfect day there.', icon: '✈' }
];
let previousDateIndex = -1;
document.getElementById('date-button').addEventListener('click', () => {
  let index = Math.floor(Math.random() * dateIdeas.length);
  if (dateIdeas.length > 1 && index === previousDateIndex) index = (index + 1) % dateIdeas.length;
  previousDateIndex = index;
  const idea = dateIdeas[index];
  document.getElementById('date-number').textContent = `DATE ${String(index + 1).padStart(2, '0')}`;
  document.getElementById('date-art').textContent = idea.icon;
  document.getElementById('date-idea').textContent = idea.title;
  document.getElementById('date-description').textContent = idea.description;
  burstHearts(window.innerWidth * .72, window.innerHeight * .53, 5);
});

document.querySelectorAll('.redeem-button').forEach((button) => {
  button.addEventListener('click', async () => {
    const title = button.dataset.title;
    const code = `SCHATZI-${button.dataset.coupon.toUpperCase()}`;
    const message = `I’m redeeming my Yuki love coupon: “${title}” 💌 Code: ${code}. When should we use it?`;
    let copied = false;
    try {
      await navigator.clipboard.writeText(message);
      copied = true;
    } catch { /* The code remains visible below if clipboard access is unavailable. */ }
    document.getElementById('coupon-status').textContent = copied
      ? `${code} copied — send it to your favorite person ♥`
      : `${code} — ${title}. Send this to your favorite person ♥`;
    showToast(copied ? 'Coupon copied. Go make a little plan together ♥' : `${code} is ready to redeem ♥`);
  });
});

const gameBoard = document.getElementById('game-board');
const gameTurn = document.getElementById('game-turn');
const gameStatus = document.getElementById('game-status');
let board = Array(9).fill('');
let turn = 'x';
const winLines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

function gameWinner() {
  return winLines.find((line) => board[line[0]] && board[line[0]] === board[line[1]] && board[line[1]] === board[line[2]]) || null;
}

function loadGameFromUrl() {
  const packed = new URLSearchParams(location.search).get('match');
  if (packed && /^[xo_]{9}[xo]$/.test(packed)) {
    board = packed.slice(0, 9).split('').map((cell) => cell === '_' ? '' : cell);
    turn = packed[9];
  } else {
    board = Array(9).fill('');
    turn = 'x';
  }
}

function packedGame() { return `${board.map((cell) => cell || '_').join('')}${turn}`; }
function updateGameUrl() {
  const url = new URL(location.href);
  url.searchParams.set('match', packedGame());
  history.replaceState(null, '', url);
}

function renderGame() {
  const win = gameWinner();
  const winner = win ? board[win[0]] : '';
  const draw = !winner && board.every(Boolean);
  gameBoard.replaceChildren();
  board.forEach((cell, index) => {
    const button = document.createElement('button');
    button.className = `game-cell${cell === 'o' ? ' player-o' : ''}${win?.includes(index) ? ' winning' : ''}`;
    button.type = 'button';
    button.setAttribute('role', 'gridcell');
    button.setAttribute('aria-label', cell ? `Square ${index + 1}: ${cell === 'x' ? 'Yuki' : 'Bartosch'}` : `Square ${index + 1}: empty`);
    button.textContent = cell === 'x' ? '♥' : cell === 'o' ? '✦' : '';
    button.disabled = Boolean(cell || winner || draw);
    button.addEventListener('click', () => {
      if (board[index] || gameWinner() || board.every(Boolean)) return;
      board[index] = turn;
      turn = turn === 'x' ? 'o' : 'x';
      updateGameUrl();
      renderGame();
      gameStatus.textContent = 'Your move is saved in this link. Copy it and send it to the other player.';
    });
    gameBoard.append(button);
  });
  if (winner) gameTurn.textContent = winner === 'x' ? 'Yuki wins! Virtual kiss for Yuki ♥' : 'Bartosch wins! Virtual kiss for Schatzi ✦';
  else if (draw) gameTurn.textContent = 'A draw! Love wins anyway ♥';
  else gameTurn.textContent = turn === 'x' ? 'Yuki’s turn ♥' : 'Bartosch’s turn ✦';
}

loadGameFromUrl();
renderGame();
document.getElementById('share-game').addEventListener('click', async () => {
  const url = new URL(location.href);
  url.searchParams.set('match', packedGame());
  try {
    await navigator.clipboard.writeText(url.toString());
    gameStatus.textContent = 'Game link copied — send it to your Schatzi ♥';
    showToast('Game link copied. Your turn can travel anywhere ♥');
  } catch {
    gameStatus.textContent = `Copy this link from your address bar: ${url.toString()}`;
    showToast('Select and copy the game link from the address bar.');
  }
});
document.getElementById('new-game').addEventListener('click', () => {
  board = Array(9).fill('');
  turn = 'x';
  const url = new URL(location.href);
  url.searchParams.delete('match');
  history.replaceState(null, '', url);
  renderGame();
  gameStatus.textContent = 'Fresh board! Yuki starts ♥ Share the link when you’re ready.';
});
window.addEventListener('popstate', () => { loadGameFromUrl(); renderGame(); });

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

let lastBurst = 0;
function burstHearts(x, y, amount = 5) {
  const symbols = ['♥', '♡', '✦'];
  for (let i = 0; i < amount; i += 1) {
    const heart = document.createElement('span');
    heart.className = 'heart-burst';
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${x + (Math.random() - .5) * 45}px`;
    heart.style.top = `${y + (Math.random() - .5) * 22}px`;
    heart.style.fontSize = `${11 + Math.random() * 12}px`;
    heart.style.setProperty('--drift', `${(Math.random() - .5) * 65}px`);
    document.body.append(heart);
    window.setTimeout(() => heart.remove(), 900);
  }
}

document.addEventListener('pointerdown', (event) => {
  const now = Date.now();
  if (now - lastBurst < 75) return;
  lastBurst = now;
  burstHearts(event.clientX, event.clientY, 3);
});
