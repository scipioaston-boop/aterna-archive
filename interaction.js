(() => {
  const panel = document.getElementById('node-detail');
  if (!panel) return;

  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let animation;
  function showNewDetails() {
    animation?.cancel();
    if (!preference.matches) {
      animation = panel.animate(
        [{ opacity: 0.65, transform: 'translateY(4px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 170, easing: 'ease-out' }
      );
    }
  }
  // Observe only the panel's direct children so a clock tick never triggers motion.
  new MutationObserver(showNewDetails).observe(panel, { childList: true });
  preference.addEventListener('change', () => {
    if (preference.matches) animation?.cancel();
  });
})();
