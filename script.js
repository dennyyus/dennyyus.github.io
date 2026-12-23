const garchompFrames = ['△(>ᗜ<)△', '▲(>ᗜ<)▲', '△(>∀<)△', '▲(>∀<)▲'];
const footerEl = document.getElementById('footer-time');
let frame = 0;

function updateFooter() {
  const timeStr = new Date().toLocaleTimeString('en-US', {
    timeZone: 'Asia/Jakarta',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }).toLowerCase();

  footerEl.innerHTML = `${timeStr} in Jakarta, here's Garchomp <span class="footer-garchomp">${garchompFrames[frame++ % garchompFrames.length]}</span>`;
}

updateFooter();
setInterval(updateFooter, 500);

// Project slideshow: swipe or scroll works without JS, the arrows are an extra
const cards = document.querySelector('.cards');
const cardsNav = document.querySelector('.cards-nav');
const [prevBtn, nextBtn] = cardsNav.querySelectorAll('button');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateCardsNav() {
  const max = cards.scrollWidth - cards.clientWidth;
  cardsNav.hidden = max <= 1;
  prevBtn.disabled = cards.scrollLeft <= 1;
  nextBtn.disabled = cards.scrollLeft >= max - 1;
}

cardsNav.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const cardStep = cards.children[1].offsetLeft - cards.children[0].offsetLeft;
  const step = cardStep * Math.max(1, Math.floor(cards.clientWidth / cardStep));
  cards.scrollBy({ left: step * Number(btn.dataset.dir), behavior: reduceMotion.matches ? 'auto' : 'smooth' });
});
cards.addEventListener('scroll', updateCardsNav, { passive: true });
window.addEventListener('resize', updateCardsNav);
updateCardsNav();
