(function () {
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
      '<div class="nb-title">断开节点链路</div>' +
      '<div class="nb-log" id="nb-log"></div>' +
      '<div class="nb-bar"><i id="nb-fill"></i></div>' +
      '<div class="nb-foot"><span id="nb-status">正在退出…</span><span id="nb-pct">0%</span></div>' +
      '</div>';
    document.body.appendChild(gate);

    var log = gate.querySelector('#nb-log');
    var fill = gate.querySelector('#nb-fill');
    var pct = gate.querySelector('#nb-pct');
    var status = gate.querySelector('#nb-status');

    var LINES = [
      ['保存查阅状态', 'OK'],
      ['断开会话链路', 'OK'],
      ['同步回档案索引', '就绪']
    ];

    var i = 0;
    function step() {
      if (i < LINES.length) {
        var item = LINES[i];
        var p = document.createElement('p');
        p.textContent = item[0] + ' …… [' + item[1] + ']';
        log.appendChild(p);
        requestAnimationFrame(function () { p.classList.add('on'); });
        i += 1;
        var v = Math.round((i / LINES.length) * 100);
        fill.style.width = v + '%';
        pct.textContent = v + '%';
        setTimeout(step, 220);
      } else {
        status.textContent = '已退出 / DISCONNECTED';
        setTimeout(function () {
          window.location.href = href;
        }, 280);
      }
    }

    setTimeout(step, 110);
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest ? e.target.closest('a[href^="index.html"]') : null;
    if (!a || a.target === '_blank') return;
    e.preventDefault();
    e.stopPropagation();
    boot(a.href);
  }, true);
})();
