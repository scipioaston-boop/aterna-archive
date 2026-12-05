(function () {
  var input = document.getElementById('search-input');
  var results = document.getElementById('results');
  var dialog = document.getElementById('palette');
  if (!input || !results || !dialog) return;

  function recent() {
    try { return JSON.parse(localStorage.getItem('aer-searches') || '[]'); } catch (e) { return []; }
  }
  function push(q) {
    q = (q || '').trim();
    if (!q) return;
    var r = recent().filter(function (x) { return x !== q; });
    r.unshift(q);
    try { localStorage.setItem('aer-searches', JSON.stringify(r.slice(0, 6))); } catch (e) {}
  }

  var box = document.createElement('div');
  box.className = 'recent-search';
  results.parentNode.insertBefore(box, results);

  function drawRecent() {
    var r = recent();
    box.innerHTML = '';
    if (!r.length) return;
    var title = document.createElement('p');
    title.className = 'rs-title';
    title.textContent = '最近检索';
    var list = document.createElement('div');
    list.className = 'rs-list';
    r.forEach(function (q) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = q;
      b.addEventListener('click', function () {
        input.value = q;
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
      list.appendChild(b);
    });
    box.appendChild(title);
    box.appendChild(list);
  }

  function highlight() {
    var q = input.value.trim();
    if (!q) return;
    var links = results.querySelectorAll('a');
    var re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
    for (var i = 0; i < links.length; i += 1) {
      var a = links[i];
      if (a.querySelector('mark')) continue;
      a.innerHTML = a.innerHTML.replace(re, '<mark>$1</mark>');
    }
  }

  input.addEventListener('input', function () {
    setTimeout(highlight, 0);
  });
  input.addEventListener('focus', drawRecent);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { push(input.value); drawRecent(); }
  });
  results.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (a) { push(input.value); drawRecent(); }
  });
  drawRecent();
})();
