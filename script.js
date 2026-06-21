document.addEventListener('DOMContentLoaded', () => {
  const card = document.getElementById('card');
  const cardFront = document.getElementById('cardFront');
  const continueBtn = document.getElementById('continueBtn');
  const backBtn = document.getElementById('backBtn');
  const pageMessage = document.getElementById('pageMessage');
  const pageGift = document.getElementById('pageGift');

  function openCard() {
    if (card.classList.contains('open')) return;
    card.classList.add('open');
  }

  function showGift() {
    pageMessage.classList.remove('active');
    pageGift.classList.add('active');
  }

  function showMessage() {
    pageGift.classList.remove('active');
    pageMessage.classList.add('active');
  }

  function onActivate(handler) {
    return (e) => {
      if (e.type === 'click' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handler();
      }
    };
  }

  cardFront.addEventListener('click', onActivate(openCard));
  cardFront.addEventListener('keydown', onActivate(openCard));

  continueBtn.addEventListener('click', onActivate(showGift));
  continueBtn.addEventListener('keydown', onActivate(showGift));

  backBtn.addEventListener('click', onActivate(showMessage));
  backBtn.addEventListener('keydown', onActivate(showMessage));

  // subtle floating hearts in the background
  const container = document.getElementById('floatingHearts');
  const heartCount = 14;

  for (let i = 0; i < heartCount; i++) {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = Math.random() > 0.5 ? '❤' : '♡';

    const duration = 16 + Math.random() * 12;
    const delay = Math.random() * duration;
    const size = 0.8 + Math.random() * 1.3;

    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = size + 'rem';
    heart.style.opacity = (0.08 + Math.random() * 0.16).toFixed(2);
    heart.style.animationDuration = duration + 's';
    heart.style.animationDelay = '-' + delay + 's';

    container.appendChild(heart);
  }
});
