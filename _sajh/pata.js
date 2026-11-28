// খবর-পাতা ২: ধাপ (বিট), মাথার ফিতে, কাগজের নিজে নামা-ওঠা (চেতন, ২৮ নভে ২০২৬)
// ধাপ বদল: খবর বোর্ড অ্যাপের "#" (অ্যাপ ডাকবে khoborPata.cue() বা 'nb:cue' ঘটনা পাঠাবে),
// বোর্ডে এক টোকা, ঠিকানায় ?auto=সেকেন্ড, বা কিবোর্ডে n (পিসিতে দেখার জন্য)।
(function () {
  var B = document.body, Q = new URLSearchParams(location.search);
  var r = Q.get('rong'); if (r === 'bali' || r === 'koko' || r === 'teal') B.setAttribute('data-rong', r);
  var THIR = !!Q.get('thir'); if (THIR) B.classList.add('thir');
  var D = {}; try { D = JSON.parse(document.getElementById('pata-tothyo').textContent); } catch (e) {}
  var BN = '০১২৩৪৫৬৭৮৯';
  function bn(s) { return String(s).replace(/[0-9]/g, function (d) { return BN[d]; }); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // ── মাথার ফিতে ──
  var tik = document.querySelector('.tiker-ghor'), tikItems = tik ? tik.children : [], tikI = 0, tikT;
  function tikDekhao(i) {
    for (var k = 0; k < tikItems.length; k++) tikItems[k].className = k === i ? 'ache' : (k === tikI && k !== i ? 'gelo' : '');
    tikI = i;
  }
  function tikCholo() { clearInterval(tikT); if (!tikItems.length) return; tikDekhao(0); if (THIR) return;
    tikT = setInterval(function () { tikDekhao((tikI + 1) % tikItems.length); }, 4500); }

  // ── গ্রাফিক্স বানানো ──
  function drishyo(g) {
    var d = el('div', 'drishyo ' + (g.type || ''));
    if (g.type === 'sonkhya') {
      var n = el('div', 'shonkho', bn(g.value)); n.dataset.lokkho = g.value; n.dataset.age = g.age || ''; n.dataset.pore = g.pore || '';
      d.appendChild(n); d.appendChild(el('div', 'lebel', esc(g.label) + (g.sub ? '<small>' + esc(g.sub) + '</small>' : '')));
    } else if (g.type === 'chhap') {
      d.appendChild(el('div', 'chhap-lekha', esc(g.text))); if (g.label) d.appendChild(el('div', 'lebel', esc(g.label)));
    } else if (g.type === 'somoy') {
      var gh = el('div', 'rekha-ghor'); gh.appendChild(el('div', 'rekha'));
      var pts = g.points || [];
      pts.forEach(function (p, i) {
        var x = pts.length === 1 ? 50 : 10 + i * (80 / (pts.length - 1));
        var b = el('div', 'bindu-ghor', '<span class="tarikh">' + esc(p.t) + '</span><span class="gol"></span><span class="man">' + esc(p.v) + '</span>');
        b.style.left = x + '%';
        b.style.setProperty('--d', (0.5 + i * 0.35) + 's');
        gh.appendChild(b);
      });
      d.classList.add('somoy'); d.appendChild(gh);
    } else if (g.type === 'ukti') {
      d.appendChild(el('div', 'chinho-ukti', '“'));
      d.appendChild(el('div', 'ukti-lekha', esc(g.text) + (g.label ? '<small>' + esc(g.label) + '</small>' : '')));
    }
    return d;
  }
  function gono(d) { // সংখ্যা গুনে ওঠা
    var n = d.querySelector('.shonkho'); if (!n) return;
    var to = parseFloat(n.dataset.lokkho) || 0, age = n.dataset.age, pore = n.dataset.pore;
    if (THIR) { n.textContent = age + bn(to) + pore; return; }
    var t0 = performance.now(), dur = 1500;
    (function f(now) { var p = Math.min(1, (now - t0) / dur); p = 1 - Math.pow(1 - p, 3);
      n.textContent = age + bn(Math.round(to * p)) + pore; if (p < 1) requestAnimationFrame(f); })(t0);
  }

  // ── ধাপ ──
  var beats = D.beats || [], bi = -1, mancha = document.querySelector('.mancha'), phita = document.querySelector('.phita');
  function shobdo(t) { return String(t || '').split(' ').filter(Boolean).map(function (w, i) { return '<span style="--i:' + i + '">' + esc(w) + '</span>'; }).join(' '); }
  function dhap(i) {
    if (i < 0 || i >= beats.length) return false;
    bi = i; var b = beats[i];
    if (mancha) {
      var old = mancha.querySelector('.drishyo.ache');
      if (old) { old.classList.remove('ache'); old.classList.add('gelo'); setTimeout(function () { old.remove(); }, 600); }
      if (b.g) { var d = drishyo(b.g); mancha.appendChild(d); void d.offsetWidth; d.classList.add('ache'); gono(d); }
    }
    if (phita && b.c != null) {
      phita.classList.remove('ache');
      setTimeout(function () { phita.querySelector('p').innerHTML = shobdo(b.c); void phita.offsetWidth; phita.classList.add('ache'); }, THIR ? 0 : 220);
    }
    return true;
  }
  function cue() { return dhap(bi + 1); }
  // খবর বোর্ড অ্যাপের জন্য: mot = এই পাতার ধাপ কটা (প্রথম ধাপ পাতা খুললেই), jao(k) = সোজা k নম্বর ধাপে (০ থেকে),
  // ekhon() = এখন কোন ধাপ। অ্যাপ স্ক্রিপ্টের "#" গুনে jao() ডাকবে; পিছনে টানলে পিছনেও যায়।
  window.khoborPata = { mot: Math.max(1, beats.length), cue: cue,
    jao: function (k) { k = Math.max(0, Math.min(beats.length - 1, k | 0)); if (k !== bi) dhap(k); return bi; },
    ekhon: function () { return bi; }, baki: function () { return Math.max(0, beats.length - 1 - bi); } };
  window.addEventListener('nb:cue', cue); document.addEventListener('nb:cue', cue);
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });

  // টোকা (টানা নয়) = পরের ধাপ
  var sx = 0, sy = 0;
  document.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
  document.addEventListener('pointerup', function (e) { if (Math.abs(e.clientX - sx) < 25 && Math.abs(e.clientY - sy) < 25) cue(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'n') cue(); });

  // ── কাগজের নিজে নামা-ওঠা ──
  var frem = document.querySelector('.kagoj .kagoj-frem'), img = frem && frem.querySelector('img'), scT = [];
  function scrollThamo() { scT.forEach(clearTimeout); scT = []; if (img) { img.style.transition = 'none'; img.style.transform = 'translateY(0)'; } }
  function scrollCholo() {
    scrollThamo(); if (!img || THIR) return;
    var dur = 0, dist = 0;
    function dhap1() {
      dist = Math.max(0, img.getBoundingClientRect().height - frem.clientHeight); if (dist < 20) return;
      dur = Math.max(5, dist / (innerHeight * 0.11));                       // প্রতি সেকেন্ডে পর্দার ১১%
      img.style.transition = 'transform ' + dur + 's cubic-bezier(.45,0,.55,1)'; img.style.transform = 'translateY(' + (-dist) + 'px)';
      scT.push(setTimeout(dhap2, (dur + 3.5) * 1000));
    }
    function dhap2() { img.style.transition = 'transform 2.6s cubic-bezier(.6,0,.3,1)'; img.style.transform = 'translateY(0)';
      scT.push(setTimeout(dhap1, (2.6 + 22) * 1000)); }
    scT.push(setTimeout(dhap1, 11000));
  }

  // ── পাতা চোখে এলে ──
  function shuru() {
    B.classList.remove('dekha'); void B.offsetWidth; B.classList.add('dekha');
    tikCholo(); var k = bi < 0 ? 0 : bi; bi = -1; if (mancha) mancha.innerHTML = ''; dhap(k); scrollCholo();
    var a = parseFloat(Q.get('auto')); if (a > 0 && !THIR) { clearInterval(window.__autoT); window.__autoT = setInterval(function () { if (!cue()) { clearInterval(window.__autoT); } }, a * 1000); }
  }
  function thamo() { clearInterval(tikT); scrollThamo(); clearInterval(window.__autoT); }
  if (document.visibilityState === 'visible') shuru();
  document.addEventListener('visibilitychange', function () { document.visibilityState === 'visible' ? shuru() : thamo(); });
})();
