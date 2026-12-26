const noButton = document.querySelector('#answer-no');
const yesButton = document.querySelector('#answer-yes');
const answerResponse = document.querySelector('#answer-response');
const letterButton = document.querySelector('#letter');
const letterMessage = document.querySelector('#letter-message');

function dodgeNoButton() {
  const range = 115;
  const x = Math.round((Math.random() * 2 - 1) * range);
  const y = Math.round((Math.random() * 2 - 1) * 55);
  noButton.style.transform = `translate(${x}px, ${y}px)`;
}

noButton.addEventListener('pointerenter', dodgeNoButton);
noButton.addEventListener('focus', dodgeNoButton);
noButton.addEventListener('click', dodgeNoButton);
yesButton.addEventListener('click', () => {
  answerResponse.textContent = 'Yay! Best Valentine ever ♥';
  yesButton.textContent = 'Yes, always ♥';
});

letterButton.addEventListener('click', () => {
  const isOpen = letterButton.getAttribute('aria-expanded') === 'true';
  letterButton.setAttribute('aria-expanded', String(!isOpen));
  letterMessage.hidden = isOpen;
  letterButton.querySelector('.letter-hint').innerHTML = isOpen
    ? 'OPEN YOUR LETTER <span aria-hidden="true">↓</span>'
    : 'YOUR LETTER IS OPEN <span aria-hidden="true">♥</span>';
  letterButton.querySelector('.letter-seal').textContent = isOpen ? '♥' : '♡';
});

document.querySelectorAll('.reason-card').forEach((card) => {
  card.addEventListener('click', () => {
    const flipped = card.getAttribute('aria-pressed') === 'true';
    card.setAttribute('aria-pressed', String(!flipped));
  });
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
document.addEventListener('pointerdown', (event) => {
  if (reduceMotion.matches) return;
  const heartCount = 5;
  for (let i = 0; i < heartCount; i += 1) {
    const heart = document.createElement('span');
    heart.className = 'heart-burst';
    heart.setAttribute('aria-hidden', 'true');
    heart.textContent = i % 2 ? '♡' : '♥';
    heart.style.left = `${event.clientX}px`;
    heart.style.top = `${event.clientY}px`;
    heart.style.setProperty('--dx', `${Math.round((Math.random() - 0.5) * 100)}px`);
    heart.style.setProperty('--dy', `${Math.round((Math.random() - 0.5) * 100)}px`);
    heart.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 55)}deg`);
    document.body.append(heart);
    heart.addEventListener('animationend', () => heart.remove(), { once: true });
  }
});
