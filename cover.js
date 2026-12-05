(() => {
  const cover = document.querySelector('.orbit-cover');
  const button = cover.querySelector('.orbit-toggle');
  const label = button.querySelector('span');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  let visible = true;
  try { paused = sessionStorage.getItem('ultima-orbits-paused') === 'yes'; } catch {}

  function sync() {
    button.hidden = preference.matches;
    button.toggleAttribute('data-paused', paused);
    label.textContent = paused ? '继续转动' : '暂停转动';
    cover.toggleAttribute('data-resting', paused || !visible || document.hidden || preference.matches);
  }
  button.addEventListener('click', () => {
    paused = !paused;
    try { sessionStorage.setItem('ultima-orbits-paused', paused ? 'yes' : 'no'); } catch {}
    sync();
  });
  const header = document.querySelector('.topbar');
  const fitHeader = () => cover.style.setProperty('--header-size', header.offsetHeight + 'px');
  new ResizeObserver(fitHeader).observe(header);
  fitHeader();
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(cover);
  preference.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  sync();
})();
