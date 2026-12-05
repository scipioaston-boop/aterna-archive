(function () {
  var svg = document.querySelector('.sat-chain');
  if (!svg) return;

  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 每条轨道 = 一个 3D 圆环投影，
     前半圈在星球前，后半圈被星球挡住（靠近边缘处淡出）。 */
  var RINGS = [
    { R: 54, tilt: 70, rotZ: 0, count: 16, period: 210, dir: 1, r: 0.46, accent: false },
    { R: 58, tilt: 64, rotZ: 62, count: 12, period: 132, dir: -1, r: 0.42, accent: true },
    { R: 61, tilt: 72, rotZ: -30, count: 10, period: 104, dir: 1, r: 0.40, accent: false }
  ];

  /* defs：星球轮廓遮罩（内部隐藏，边缘轻微羽化） */
  var defs = document.createElementNS(NS, 'defs');

  var grad = document.createElementNS(NS, 'radialGradient');
  grad.setAttribute('id', 'satFade');
  var s0 = document.createElementNS(NS, 'stop');
  s0.setAttribute('offset', '0.86');
  s0.setAttribute('stop-color', 'black');
  var s1 = document.createElementNS(NS, 'stop');
  s1.setAttribute('offset', '1');
  s1.setAttribute('stop-color', 'white');
  grad.appendChild(s0);
  grad.appendChild(s1);
  defs.appendChild(grad);

  var mask = document.createElementNS(NS, 'mask');
  mask.setAttribute('id', 'satSphereMask');
  var mrect = document.createElementNS(NS, 'rect');
  mrect.setAttribute('x', 0); mrect.setAttribute('y', 0);
  mrect.setAttribute('width', 100); mrect.setAttribute('height', 100);
  mrect.setAttribute('fill', 'white');
  var mcir = document.createElementNS(NS, 'circle');
  mcir.setAttribute('cx', 50); mcir.setAttribute('cy', 50);
  mcir.setAttribute('r', 49);
  mcir.setAttribute('fill', 'url(#satFade)');
  mask.appendChild(mrect);
  mask.appendChild(mcir);
  defs.appendChild(mask);
  svg.appendChild(defs);

  var gBack = document.createElementNS(NS, 'g');
  gBack.setAttribute('class', 'orbit-back');
  gBack.setAttribute('mask', 'url(#satSphereMask)');
  svg.appendChild(gBack);

  var gFront = document.createElementNS(NS, 'g');
  gFront.setAttribute('class', 'orbit-front');
  svg.appendChild(gFront);

  function point(ring, a) {
    var t = (ring.tilt * Math.PI) / 180;
    var rz = (ring.rotZ * Math.PI) / 180;
    var px = Math.cos(a) * ring.R;
    var py = Math.sin(a) * ring.R * Math.cos(t);
    var X = px * Math.cos(rz) - py * Math.sin(rz);
    var Y = px * Math.sin(rz) + py * Math.cos(rz);
    return {
      x: 50 + X,
      y: 50 - Y,
      depth: -Math.sin(a) * ring.R * Math.sin(t)  // >0 前半圈
    };
  }

  function arcPath(ring, from, to) {
    var n = 56;
    var pts = [];
    for (var i = 0; i <= n; i += 1) {
      var a = from + (to - from) * (i / n);
      var p = point(ring, a);
      pts.push((i ? 'L' : 'M') + p.x.toFixed(2) + ' ' + p.y.toFixed(2));
    }
    return pts.join(' ');
  }

  RINGS.forEach(function (ring) {
    var back = document.createElementNS(NS, 'path');
    back.setAttribute('class', 'orbit back' + (ring.accent ? ' accent' : ''));
    back.setAttribute('d', arcPath(ring, 0, Math.PI));
    gBack.appendChild(back);

    var front = document.createElementNS(NS, 'path');
    front.setAttribute('class', 'orbit front' + (ring.accent ? ' accent' : ''));
    front.setAttribute('d', arcPath(ring, Math.PI, Math.PI * 2));
    gFront.appendChild(front);

    ring.sats = [];
    ring.halos = [];
    for (var k = 0; k < ring.count; k += 1) {
      var halo = document.createElementNS(NS, 'circle');
      halo.setAttribute('class', 'sat-halo');
      halo.setAttribute('r', ring.r * 2.1);
      gFront.appendChild(halo);
      ring.halos.push(halo);

      var sat = document.createElementNS(NS, 'circle');
      sat.setAttribute('class', 'sat' + (ring.accent ? ' accent' : ''));
      sat.setAttribute('r', ring.r);
      gFront.appendChild(sat);
      ring.sats.push(sat);
    }
  });

  function paint(t) {
    RINGS.forEach(function (ring) {
      var phase = (t / ring.period) * Math.PI * 2 * ring.dir;
      for (var k = 0; k < ring.count; k += 1) {
        var a = (phase + (k / ring.count) * Math.PI * 2) % (Math.PI * 2);
        var p = point(ring, a);
        var dx = p.x - 50;
        var dy = p.y - 50;
        var dist = Math.sqrt(dx * dx + dy * dy);
        var op = 1;
        if (p.depth < 0) {
          // 后半圈：星球内部隐藏，靠近边缘渐显
          op = Math.max(0, Math.min(1, (dist - 43) / 9)) * 0.5;
        }
        ring.sats[k].setAttribute('cx', p.x.toFixed(2));
        ring.sats[k].setAttribute('cy', p.y.toFixed(2));
        ring.sats[k].setAttribute('opacity', op);
        ring.halos[k].setAttribute('cx', p.x.toFixed(2));
        ring.halos[k].setAttribute('cy', p.y.toFixed(2));
        ring.halos[k].setAttribute('opacity', (op * 0.55).toFixed(2));
      }
    });
  }

  paint(0);
  if (reduce) return;

  var clock = 0;
  var last = performance.now();
  function frame(now) {
    var dt = (now - last) / 1000;
    last = now;
    if (!document.hidden) {
      var speed = 0.72 + 0.28 * Math.sin((now / 1000) * 0.35);
      clock += dt * speed;
      paint(clock);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
