// খবর-পাতা ৩ (চেতন, ২৮ নভে ২০২৬): ধাপ বদলালে নিচের বাংলা আর মাথার ওপরের লেখা বদলায়, আর কিছু নয়।
// ধাপ বদল: খবর বোর্ড অ্যাপ khoborPata.jao(k) ডাকবে (প্রম্পটারের "#"), বা বোর্ডে এক টোকা, বা কিবোর্ডে n।
(function () {
  var B = document.body, Q = new URLSearchParams(location.search);
  if (Q.get('thir')) B.classList.add('thir');
  var ab = parseFloat(Q.get('abaran')); if (ab >= 0 && ab <= 0.6) document.documentElement.style.setProperty('--abaran', ab);
  var D = {}; try { D = JSON.parse(document.getElementById('pata-tothyo').textContent); } catch (e) {}
  var beats = D.beats && D.beats.length ? D.beats : [{}], bi = -1;
  var niche = document.querySelector('.niche'), np = niche && niche.querySelector('p');
  var upore = document.querySelector('.upore'), uh = upore && upore.querySelector('h1');
  function bosao(el, inner, text) {
    if (!el || text == null) return;
    if (B.classList.contains('thir')) { inner.textContent = text; el.classList.remove('lukano'); return; }
    el.classList.add('lukano');
    setTimeout(function () { inner.textContent = text; el.classList.remove('lukano'); }, 280);
  }
  function dhap(i) {
    if (i < 0 || i >= beats.length) return false;
    var b = beats[i], ag = beats[bi] || {};
    bi = i;
    if (b.c != null && b.c !== ag.c) bosao(niche, np, b.c);
    if (b.u != null && b.u !== ag.u) bosao(upore, uh, b.u);
    return true;
  }
  window.khoborPata = { mot: beats.length, cue: function () { return dhap(bi + 1); },
    jao: function (k) { k = Math.max(0, Math.min(beats.length - 1, k | 0)); if (k !== bi) dhap(k); return bi; },
    ekhon: function () { return bi; }, baki: function () { return Math.max(0, beats.length - 1 - bi); } };
  var sx = 0, sy = 0;
  document.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
  document.addEventListener('pointerup', function (e) { if (Math.abs(e.clientX - sx) < 25 && Math.abs(e.clientY - sy) < 25) window.khoborPata.cue(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'n') window.khoborPata.cue(); });
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  function shuru() { B.classList.remove('dekha'); void B.offsetWidth; B.classList.add('dekha'); if (bi < 0) dhap(0); }
  if (document.visibilityState === 'visible') shuru();
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') shuru(); });
})();
