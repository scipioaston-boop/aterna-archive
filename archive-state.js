(function () {
  var data = window.SITE_DATA || null;
  var read = [];

  try {
    read = JSON.parse(localStorage.getItem('aer-read') || '[]');
  } catch (e) {}

  // 已读标记
  var links = document.querySelectorAll('.chapter-links a');
  for (var i = 0; i < links.length; i += 1) {
    var a = links[i];
    var m = /pages\/(s\d+)\.html/.exec(a.getAttribute('href') || '');
    if (m && read.indexOf(m[1]) !== -1) {
      a.classList.add('is-read');
      var sp = a.querySelector('span');
      if (sp) sp.textContent = '已读 ✓';
    }
  }

  // 最近查阅
  var recent = [];
  try {
    recent = JSON.parse(localStorage.getItem('aer-recent') || '[]');
  } catch (e) {}

  var catalog = document.getElementById('catalog');
  if (!catalog || !data || !data.sections || !recent.length) return;

  var wrap = document.createElement('div');
  wrap.className = 'recent-read';

  var title = document.createElement('p');
  title.className = 'recent-title';
  title.textContent = '最近查阅';
  wrap.appendChild(title);

  var list = document.createElement('div');
  list.className = 'recent-links';

  recent.slice(0, 5).forEach(function (id) {
    var sec = null;
    for (var j = 0; j < data.sections.length; j += 1) {
      if (data.sections[j].id === id) { sec = data.sections[j]; break; }
    }
    if (sec) {
      var a = document.createElement('a');
      a.href = sec.path;
      a.textContent = sec.title;
      list.appendChild(a);
    }
  });

  wrap.appendChild(list);
  if (!list.children.length) return;

  var heading = catalog.querySelector('.section-heading');
  if (heading && heading.parentNode) {
    heading.parentNode.insertBefore(wrap, heading.nextSibling);
  } else {
    catalog.insertBefore(wrap, catalog.firstChild);
  }
})();
