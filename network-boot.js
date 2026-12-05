(function () {
  var links = document.querySelectorAll('a[href$="network.html"]');
  if (!links.length) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function boot(href) {
    if (reduce) {
      window.location.href = href;
      return;
    }

    var gate = document.createElement('div');
    gate.className = 'network-boot';
    gate.innerHTML =
      '<div class="nb-card">' +
      '<div class="nb-top"><span>ULTIMA NETWORK</span><span>AE 2279</span></div>' +
      '<div class="nb-title">接入全球节点</div>' +
      '<div class="nb-log" id="nb-log"></div>' +
      '<div class="nb-bar"><i id="nb-fill"></i></div>' +
      '<div class="nb-foot"><span id="nb-status">建立链路…</span><span id="nb-pct">0%</span></div>' +
      '</div>';
    document.body.appendChild(gate);

    var log = gate.querySelector('#nb-log');
    var fill = gate.querySelector('#nb-fill');
    var pct = gate.querySelector('#nb-pct');
    var status = gate.querySelector('#nb-status');

    var LINES = [
      ['校验节点索引', ''],
      ['同步时区基准 · OLYMPUS 00:00', 'OK'],
      ['接入协议干线', 'OK'],
      ['卫星链链路', '就绪']
    ];

    var i = 0;
    function step() {
      if (i < LINES.length) {
        var item = LINES[i];
        var p = document.createElement('p');
        p.textContent = item[0] + (item[1] ? ' …… [' + item[1] + ']' : '');
        log.appendChild(p);
        requestAnimationFrame(function () { p.classList.add('on'); });
        i += 1;
        var v = Math.round((i / LINES.length) * 100);
        fill.style.width = v + '%';
        pct.textContent = v + '%';
        setTimeout(step, 220);
      } else {
        status.textContent = '链路就绪 / READY';
        setTimeout(function () {
          window.location.href = href;
        }, 300);
      }
    }

    setTimeout(step, 120);
  }

  for (var k = 0; k < links.length; k += 1) {
    links[k].addEventListener('click', function (e) {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      try {
        if (new URL(this.href, location.href).pathname === location.pathname) return;
      } catch (err) {}
      e.preventDefault();
      boot(this.href);
    });
  }
})();
