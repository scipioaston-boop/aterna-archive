(function () {
  var stage = document.querySelector('.atlas-stage');
  if (!stage) return;

  var NS = 'http://www.w3.org/2000/svg';
  var svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'time-ring');
  svg.setAttribute('viewBox', '0 0 100 100');
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  svg.setAttribute('aria-hidden', 'true');

  var ring = document.createElementNS(NS, 'circle');
  ring.setAttribute('cx', 50);
  ring.setAttribute('cy', 50);
  ring.setAttribute('r', 46);
  ring.setAttribute('class', 'tr-ring');
  svg.appendChild(ring);

  for (var i = 0; i < 48; i += 1) {
    var a = (i / 48) * Math.PI * 2;
    var len = i % 6 === 0 ? 3.4 : (i % 2 === 0 ? 1.8 : 1);
    var l = document.createElementNS(NS, 'line');
    l.setAttribute('x1', (50 + Math.cos(a) * (46 - len)).toFixed(2));
    l.setAttribute('y1', (50 + Math.sin(a) * (46 - len)).toFixed(2));
    l.setAttribute('x2', (50 + Math.cos(a) * 46).toFixed(2));
    l.setAttribute('y2', (50 + Math.sin(a) * 46).toFixed(2));
    l.setAttribute('class', i % 6 === 0 ? 'tr-tick major' : 'tr-tick');
    svg.appendChild(l);
  }

  var LABELS = ['−4', '−3', '−2', '−1', '0', '+1', '+2', '+3', '+4'];
  LABELS.forEach(function (txt, i) {
    var a = -Math.PI / 2 + ((i - 4) / 8) * Math.PI * 2;
    var t = document.createElementNS(NS, 'text');
    t.setAttribute('x', (50 + Math.cos(a) * 39).toFixed(2));
    t.setAttribute('y', (50 + Math.sin(a) * 39).toFixed(2));
    t.setAttribute('class', 'tr-label');
    t.setAttribute('text-anchor', 'middle');
    t.setAttribute('dominant-baseline', 'middle');
    t.textContent = txt;
    svg.appendChild(t);
  });

  var base = document.createElementNS(NS, 'text');
  base.setAttribute('x', 50);
  base.setAttribute('y', 5.5);
  base.setAttribute('class', 'tr-base');
  base.setAttribute('text-anchor', 'middle');
  base.textContent = 'OLYMPUS 00:00';
  svg.appendChild(base);

  stage.insertBefore(svg, stage.firstChild);
})();
