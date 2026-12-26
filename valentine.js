const pages = [...document.querySelectorAll('.page')];
const backButton = document.querySelector('#back-button');
const answerYes = document.querySelector('#answer-yes');
const answerNo = document.querySelector('#answer-no');
const answerResponse = document.querySelector('#answer-response');
const letterButton = document.querySelector('#letter-button');
const letterMessage = document.querySelector('#letter-message');
const burstLayer = document.querySelector('#heart-bursts');
const pageIndex = new Map(pages.map((page, index) => [page.id, index]));
let activeIndex = 0;
let noTransitionFrame = 0;

function showPage(index, updateAddress = true) {
  activeIndex = Math.max(0, Math.min(index, pages.length - 1));
  pages.forEach((page, pageNumber) => {
    const active = pageNumber === activeIndex;
    page.hidden = !active;
    page.classList.toggle('is-active', active);
  });
  backButton.hidden = activeIndex === 0;
  if (updateAddress) {
    const hash = activeIndex === 0 ? '' : `#${pages[activeIndex].id}`;
    history.replaceState(null, '', `${location.pathname}${hash}`);
  }
  pages[activeIndex].querySelector('h1, h2')?.focus({ preventScroll: true });
}

function nextPage() {
  showPage(activeIndex + 1);
}

function dodgeNoButton() {
  if (!answerNo) return;
  answerNo.style.transition = 'none';
  answerNo.style.transform = 'none';
  const zone = answerNo.closest('.answer-zone').getBoundingClientRect();
  const yes = answerYes.getBoundingClientRect();
  const button = answerNo.getBoundingClientRect();
  const maxX = Math.max(0, Math.min(115, button.left - 12, window.innerWidth - button.right - 12));
  const maxY = Math.max(0, Math.min(52, button.top - zone.top - 8, zone.bottom - button.bottom - 8));

  for (let attempt = 0; attempt < 14; attempt += 1) {
    const x = Math.round((Math.random() * 2 - 1) * maxX);
    const y = Math.round((Math.random() * 2 - 1) * maxY);
    if (Math.abs(x) < 28 && Math.abs(y) < 18) continue;
    const overlapsYes = button.right + x > yes.left - 8
      && button.left + x < yes.right + 8
      && button.bottom + y > yes.top - 8
      && button.top + y < yes.bottom + 8;
    if (!overlapsYes) {
      answerNo.style.transform = `translate(${x}px, ${y}px)`;
      noTransitionFrame = requestAnimationFrame(() => answerNo.style.removeProperty('transition'));
      return;
    }
  }

  answerNo.style.transform = `translate(${maxX}px, ${-maxY}px)`;
  noTransitionFrame = requestAnimationFrame(() => answerNo.style.removeProperty('transition'));
}

backButton.addEventListener('click', () => showPage(activeIndex - 1));
document.querySelectorAll('[data-next]').forEach((button) => button.addEventListener('click', nextPage));
document.querySelector('#restart-button').addEventListener('click', () => showPage(0));

answerNo.addEventListener('pointerenter', dodgeNoButton);
answerNo.addEventListener('focus', dodgeNoButton);
answerNo.addEventListener('click', dodgeNoButton);
answerYes.addEventListener('click', () => {
  answerResponse.textContent = 'Yay! ♥';
  answerYes.disabled = true;
  window.setTimeout(nextPage, 450);
});

letterButton.addEventListener('click', () => {
  letterButton.setAttribute('aria-expanded', 'true');
  letterButton.hidden = true;
  letterMessage.hidden = false;
  letterMessage.focus({ preventScroll: true });
});

document.querySelectorAll('.reason-card').forEach((card) => {
  card.addEventListener('click', () => {
    const flipped = card.getAttribute('aria-pressed') === 'true';
    card.setAttribute('aria-pressed', String(!flipped));
    card.setAttribute('aria-label', flipped ? 'Reveal a reason I love you' : 'Hide this reason');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.altKey && event.key === 'ArrowLeft' && activeIndex > 0) {
    event.preventDefault();
    showPage(activeIndex - 1);
  }
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
document.addEventListener('pointerdown', (event) => {
  if (reduceMotion.matches) return;
  for (let i = 0; i < 4; i += 1) {
    const heart = document.createElement('span');
    heart.className = 'burst-heart';
    heart.textContent = i % 2 ? '♡' : '♥';
    heart.style.left = `${event.clientX}px`;
    heart.style.top = `${event.clientY}px`;
    heart.style.setProperty('--dx', `${Math.round((Math.random() - .5) * 90)}px`);
    heart.style.setProperty('--dy', `${Math.round((Math.random() - .5) * 90)}px`);
    heart.style.setProperty('--rot', `${Math.round((Math.random() - .5) * 50)}deg`);
    burstLayer.append(heart);
    heart.addEventListener('animationend', () => heart.remove(), { once: true });
  }
});

const requestedPage = pageIndex.get(location.hash.slice(1));
showPage(requestedPage ?? 0, false);
