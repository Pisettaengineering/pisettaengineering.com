(function () {
  // Filtri della pagina Lavori
  var btns = document.querySelectorAll('.lv-f');
  if (btns.length) {
    var state = { c: 'Tutti', r: 'Tutti' };
    var roleKey = { 'Progetto esecutivo e BIM': 'ese', 'Progettazione': 'prog', 'Direzione e gestione lavori': 'dl' };
    var apply = function () {
      btns.forEach(function (b) { b.setAttribute('aria-pressed', state[b.dataset.key] === b.dataset.val ? 'true' : 'false'); });
      document.querySelectorAll('.lv-item').forEach(function (it) {
        var okC = state.c === 'Tutti' || it.dataset.c === state.c;
        var okR = state.r === 'Tutti' || (' ' + it.dataset.k + ' ').indexOf(' ' + roleKey[state.r] + ' ') > -1;
        it.hidden = !(okC && okR);
      });
    };
    btns.forEach(function (b) { b.addEventListener('click', function () { state[b.dataset.key] = b.dataset.val; apply(); }); });
  }
  // Zoom schermate (pagina App): Esc chiude, frecce sfogliano
  document.addEventListener('keydown', function (e) {
    if (!/^#z\d+$/.test(location.hash)) return;
    var box = document.querySelector(location.hash);
    if (!box) return;
    if (e.key === 'Escape') { location.hash = '_'; }
    else if (e.key === 'ArrowRight') { location.hash = box.querySelector('.ap-zoom-n').getAttribute('href'); }
    else if (e.key === 'ArrowLeft') { location.hash = box.querySelector('.ap-zoom-p').getAttribute('href'); }
  });
  // Contatto rapido (home)
  var qc = document.getElementById('qc-form');
  if (qc) {
    qc.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = qc.querySelector('button[type="submit"]');
      var err = document.getElementById('qc-err');
      btn.disabled = true; err.hidden = true;
      fetch(qc.action, { method: 'POST', body: new FormData(qc), headers: { 'Accept': 'application/json' } })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok && j && j.success }; }).catch(function () { return { ok: false }; }); })
        .then(function (j) {
          if (j && j.ok) { document.getElementById('qc-box').hidden = true; document.getElementById('qc-ok').hidden = false; }
          else { err.hidden = false; btn.disabled = false; }
        })
        .catch(function () { err.hidden = false; btn.disabled = false; });
    });
  }
  // Tienimi informato (pagina App)
  var nl = document.getElementById('nl-form');
  if (nl) {
    nl.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = nl.querySelector('button[type="submit"]');
      var err = document.getElementById('nl-err');
      btn.disabled = true; err.hidden = true;
      fetch(nl.action, { method: 'POST', body: new FormData(nl), headers: { 'Accept': 'application/json' } })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok && j && j.success }; }).catch(function () { return { ok: false }; }); })
        .then(function (j) {
          if (j && j.ok) { document.getElementById('nl-box').hidden = true; document.getElementById('nl-ok').hidden = false; }
          else { err.hidden = false; btn.disabled = false; }
        })
        .catch(function () { err.hidden = false; btn.disabled = false; });
    });
  }
  // Modulo contatti
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var err = document.getElementById('form-err');
      btn.disabled = true; err.hidden = true;
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok && j && j.success }; }).catch(function () { return { ok: false }; }); })
        .then(function (j) {
          if (j && j.ok) { document.getElementById('form-box').hidden = true; document.getElementById('form-ok').hidden = false; }
          else { err.hidden = false; btn.disabled = false; }
        })
        .catch(function () { err.hidden = false; btn.disabled = false; });
    });
  }
})();
