(function () {
  var hero = document.querySelector('.orbit-cover');
  if (!hero) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    hero.style.setProperty('--fade', '0');
    return;
  }

  var ticking = false;

  function update() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset || 0;
    var vh = window.innerHeight || 1;
    var p = (y - 40) / (vh * 0.7);
    if (p < 0) p = 0;
    if (p > 1) p = 1;
    hero.style.setProperty('--fade', p.toFixed(3));
    hero.classList.toggle('hero-faded', p > 0.25);
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  update();
})();
