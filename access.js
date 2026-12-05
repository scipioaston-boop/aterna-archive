(function () {
  var gate = document.getElementById('access-gate');
  if (!gate) return;

  var root = document.documentElement;
  var log = document.getElementById('gate-log');
  var ring = document.getElementById('ring-fill');
  var pct = document.getElementById('gate-pct');
  var status = document.getElementById('gate-status');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var C = 2 * Math.PI * 52;

  function setProgress(p) {
    if (pct) pct.textContent = p + '%';
    if (ring) ring.style.strokeDashoffset = (C * (1 - p / 100)).toFixed(1);
  }

  function finish() {
    setProgress(100);
    var ringBox = document.querySelector('.gate-ring');
    if (ringBox) ringBox.classList.add('done');
    setTimeout(function () {
      gate.classList.add('granted');
      root.classList.remove('access-gate-active');
      root.classList.add('access-granted');
      try { sessionStorage.setItem('aer-access', '1'); } catch (e) {}
      setTimeout(function () {
        if (gate.parentNode) gate.parentNode.removeChild(gate);
      }, 700);
    }, 200);
  }

  try {
    if (sessionStorage.getItem('aer-access') === '1') {
      if (gate.parentNode) gate.parentNode.removeChild(gate);
      root.classList.add('access-granted');
      return;
    }
  } catch (e) {}

  if (reduce) { finish(); return; }

  root.classList.add('access-gate-active');
  setProgress(0);

  var LINES = [
    ['建立终端连接 · ETERNITY NAMKIR TOWER', ''],
    ['校验节点 · NODE-09 ARCHIVE', ''],
    ['读取名册索引', 'OK'],
    ['协议握手 · PROTOCOL', 'OK'],
    ['授时同步 · CENTRAL LIGHT', 'OK'],
    ['权限 · 浏览级 PUBLIC', '授予']
  ];

  var i = 0;

  function step() {
    if (i < LINES.length) {
      var item = LINES[i];
      var line = document.createElement('p');
      line.textContent = item[0] + (item[1] ? ' …… [' + item[1] + ']' : '');
      if (item[1]) line.className = 'on';
      log.appendChild(line);
      if (!item[1]) {
        requestAnimationFrame(function () { line.classList.add('on'); });
      }
      i += 1;
      setProgress(Math.round((i / LINES.length) * 100));
      setTimeout(step, 320 + Math.random() * 170);
    } else {
      status.textContent = '权限已授予 / CLEARANCE GRANTED';
      setTimeout(finish, 560);
    }
  }

  setTimeout(step, 200);
})();
