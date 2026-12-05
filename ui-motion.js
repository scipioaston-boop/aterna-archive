(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 点击水波纹 */
  if (!reduce) {
    var HOSTS = '.chapter-links a, .related a, .pager a, .chapter-rail a';
    document.addEventListener('pointerdown', function (e) {
      var t = e.target.closest ? e.target.closest(HOSTS) : null;
      if (!t) return;
      t.classList.add('ripple-host');
      var r = document.createElement('span');
      r.className = 'ripple';
      var rect = t.getBoundingClientRect();
      r.style.left = (e.clientX - rect.left) + 'px';
      r.style.top = (e.clientY - rect.top) + 'px';
      t.appendChild(r);
      setTimeout(function () {
        if (r.parentNode) r.parentNode.removeChild(r);
      }, 520);
    }, { passive: true });
  }

  /* 页面切换：先淡出，再跳转，隐藏加载空档 */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#' || a.target === '_blank' || a.hasAttribute('download')) return;
    if (/^(https?:|mailto:|tel:|javascript:)/i.test(href)) return;
    // 全球节点由 network-boot.js 接管（带接入动画），这里不抢
    if (/network\.html(?:$|[#?])/.test(href)) return;

    // 同一页面（只有锚点变化）不拦截，否则会停在淡出状态
    try {
      var u = new URL(a.href, location.href);
      if (u.pathname === location.pathname && !u.search) return;
    } catch (err) {}

    e.preventDefault();
    document.body.classList.add('page-leaving');
    setTimeout(function () { window.location.href = a.href; }, 180);
    // 兜底：若 900ms 后仍在本页，撤销淡出
    setTimeout(function () { document.body.classList.remove('page-leaving'); }, 900);
  }, false);

  window.addEventListener('pageshow', function () {
    document.body.classList.remove('page-leaving');
  });
  window.addEventListener('pagehide', function () {
    document.body.classList.remove('page-leaving');
  });

  /* 回到顶部：坐标兜底，按钮被遮住也能响应 */
  document.addEventListener('click', function (e) {
    var btn = document.getElementById('back-top');
    if (!btn || btn.hidden) return;
    var r = btn.getBoundingClientRect();
    if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
      e.preventDefault();
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err) {
        window.scrollTo(0, 0);
      }
    }
  }, true);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Home' && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  /* 目录逐条淡入 */
  var links = document.querySelectorAll('.chapter-links a');
  if (!links.length) return;
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    for (var i = 0; i < links.length; i += 1) {
      links[i].setAttribute('data-stagger', '');
      links[i].style.transitionDelay = ((i % 10) * 40) + 'ms';
      io.observe(links[i]);
    }
  } else {
    for (var j = 0; j < links.length; j += 1) links[j].classList.add('in');
  }
})();
