(function () {
  var body = document.body;
  var id = (body.getAttribute('data-entry') || '').trim();
  var prefix = body.getAttribute('data-prefix') || '';
  var side = document.querySelector('.sidebar');
  var data = window.SITE_DATA || null;

  // 记录已读 + 最近查阅
  try {
    if (id) {
      var read = JSON.parse(localStorage.getItem('aer-read') || '[]');
      if (read.indexOf(id) === -1) {
        read.push(id);
        localStorage.setItem('aer-read', JSON.stringify(read));
      }
      var recent = JSON.parse(localStorage.getItem('aer-recent') || '[]');
      recent = recent.filter(function (x) { return x !== id; });
      recent.unshift(id);
      localStorage.setItem('aer-recent', JSON.stringify(recent.slice(0, 8)));
    }
  } catch (e) {}

  if (!side) return;

  // 本章索引
  if (data && data.sections) {
    var cur = null;
    for (var i = 0; i < data.sections.length; i += 1) {
      if (data.sections[i].id === id) { cur = data.sections[i]; break; }
    }
    if (cur) {
      var mates = data.sections.filter(function (s) {
        return s.chapterIndex === cur.chapterIndex;
      });
      if (mates.length > 1) {
        var d = document.createElement('details');
        d.open = true;
        var sum = document.createElement('summary');
        sum.textContent = '本章索引';
        d.appendChild(sum);
        var nav = document.createElement('nav');
        nav.className = 'chapter-index';
        mates.forEach(function (s) {
          var a = document.createElement('a');
          a.href = prefix + s.path;
          a.textContent = s.title;
          if (s.id === id) a.className = 'current';
          nav.appendChild(a);
        });
        d.appendChild(nav);
        side.appendChild(d);

        var readNow = [];
        try { readNow = JSON.parse(localStorage.getItem('aer-read') || '[]'); } catch (e) {}
        var doneCount = mates.filter(function (s) { return readNow.indexOf(s.id) !== -1; }).length;
        var prog = document.createElement('div');
        prog.className = 'chapter-progress';
        var top = document.createElement('div');
        top.className = 'cp-top';
        var lab = document.createElement('span');
        lab.textContent = '本章进度';
        var num = document.createElement('b');
        num.textContent = doneCount + ' / ' + mates.length;
        top.appendChild(lab);
        top.appendChild(num);
        var bar = document.createElement('div');
        bar.className = 'cp-bar';
        var fill = document.createElement('i');
        fill.style.width = Math.round((doneCount / mates.length) * 100) + '%';
        bar.appendChild(fill);
        prog.appendChild(top);
        prog.appendChild(bar);
        side.appendChild(prog);
      }
    }
  }

  // 复制引用
  var h1 = document.querySelector('.entry-title h1');
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'copy-ref';
  btn.textContent = '复制引用';
  btn.addEventListener('click', function () {
    var cite = 'AEr ' + (id || '?') + ' · ' + (h1 ? h1.textContent : '');
    var done = function () {
      btn.textContent = '已复制 ✓';
      setTimeout(function () { btn.textContent = '复制引用'; }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cite).then(done, done);
    } else {
      var ta = document.createElement('textarea');
      ta.value = cite;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      done();
    }
  });
  side.appendChild(btn);
})();
