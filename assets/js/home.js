const cast = document.querySelector('.cast');
const deck = document.querySelector('.deck');
const cards = [...deck.children];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function page(direction) {
  const sign = document.dir === 'rtl' ? -1 : 1;
  const stride = Math.abs(cards[1].offsetLeft - cards[0].offsetLeft);
  const position = Math.abs(deck.scrollLeft);
  const count = Math.round(deck.clientWidth / stride);
  let index = Math.round(position / stride) + direction * count;
  if (direction > 0 && position + deck.clientWidth >= deck.scrollWidth - 1) index = 0;
  if (direction < 0 && position < 1) index = cards.length - count;
  deck.scrollTo({left: sign * index * stride, behavior: reduced.matches ? 'instant' : 'smooth'});
}
document.querySelector('#prev').onclick = () => page(-1);
document.querySelector('#next').onclick = () => page(1);

if (cast) {
  cast.onclick = () => {
    const card = cards[Math.floor(Math.random() * cards.length)];
    card.focus({preventScroll:true});
    card.scrollIntoView({block:'center', inline:'center', behavior:reduced.matches ? 'instant' : 'smooth'});
  };

  const art = document.querySelector('.art object');
  document.addEventListener('pointermove', event => {
    if (reduced.matches || event.pointerType !== 'mouse') return;
    const eye = art.contentDocument?.getElementById('eye');
    if (!eye) return;
    const box = art.getBoundingClientRect();
    const dx = (event.clientX - box.left - box.width / 2) / box.width;
    const dy = (event.clientY - box.top - box.height / 2) / box.height;
    const scale = 8 / Math.max(.45, Math.hypot(dx, dy));
    for (const pupil of [...eye.children].slice(1)) {
      pupil.setAttribute('transform', 'translate(' + (5 + dx * scale) + ' ' + (dy * scale) + ')');
    }
  });
}
