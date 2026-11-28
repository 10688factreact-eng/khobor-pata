// খবর-পাতা ৫ (চেতন, ২৮ নভে ২০২৬ সন্ধ্যা; অনুপ দার নির্দেশ ১৬:৪৫-১৭:৩৪)। সাজ ৪-এর pata.js যেমন ছিল থাকে; এটা নতুন পাতার।
// তিন রকম পাতা: <body class="kagoj-pata | bhidio-pata | chhobi-pata">।
//  • খবরের পাতা: কিছুক্ষণ পরে কাগজ আস্তে নামে; ভেতরে ভিডিও থাকলে (.bhitor-bhidio) সেখানে এসে থামে, ভিডিও নিজে চলে
//    (আগে আওয়াজ ছাড়া, ছুঁলে আওয়াজ)। ছোট ভিডিও পুরোটা, লম্বা হলে আড়াই মিনিট চলার পরে আবার নামা। তারপর শিরোনামে ফেরা।
//  • ভিডিওর পাতা: পাতা এলে ভিডিও নিজে চলে, আওয়াজ ছাড়া; ছুঁলে আওয়াজ; আবার ছুঁলে থামে, আবার ছুঁলে চলে; শেষে শেষ ছবিতে থেমে থাকে।
//  • ছবির পাতা: ছবি ধীরে লাল দাগের দিকে কাছে আসে; ছুঁলে নড়াচড়া থামে, আবার ছুঁলে চলে।
// "#" বা টোকায় খবর বদলায় না; খবর বদল উনার হাতে, পাশে টেনে (অ্যাপের কাজ)। তিন লেখা পালা করে একটু নড়ে।
(function () {
  var B = document.body, Q = new URLSearchParams(location.search);
  var THIR = !!Q.get('thir'); if (THIR) B.classList.add('thir');
  var ab = parseFloat(Q.get('abaran')); if (ab >= 0 && ab <= 0.6) document.documentElement.style.setProperty('--abaran', ab);
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  var BRAND = {anek: '"Anek Bangla"', baloo: '"Baloo Da 2"', serif: '"Noto Serif Bengali"', noto: '"Noto Sans Bengali"'}[Q.get('brand')];
  if (BRAND) document.documentElement.style.setProperty('--brand-harf', BRAND);   // পরখ: ?brand=anek|baloo|serif
  var SEEMA = parseFloat(Q.get('seema') || B.dataset.seema || '150');   // লম্বা ভিডিও কত সেকেন্ড চলার পরে নামা আবার শুরু
  var VH = function () { return innerHeight / 100; };
  var dhire = function (s) { return new Promise(function (r) { setTimeout(r, s * 1000); }); };

  // ───────── ভিডিওর খেলনা ─────────
  var SVG = {
    cho: '<svg class="cho" viewBox="0 0 24 24"><path d="M8 5.2v13.6c0 .8.9 1.3 1.6.9l10.6-6.8c.6-.4.6-1.3 0-1.7L9.6 4.3C8.9 3.9 8 4.4 8 5.2z"/></svg>',
    ta: '<svg class="ta" viewBox="0 0 24 24"><rect x="6" y="4.5" width="4.2" height="15" rx="1.2"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.2"/></svg>',
    off: '<svg class="off" viewBox="0 0 24 24"><path d="M3 9.5v5c0 .6.4 1 1 1h3.2l4.1 3.6c.6.5 1.7.1 1.7-.8V5.7c0-.9-1.1-1.3-1.7-.8L7.2 8.5H4c-.6 0-1 .4-1 1z"/><path d="M16.3 9.1l5.4 5.8M21.7 9.1l-5.4 5.8" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/></svg>',
    on: '<svg class="on" viewBox="0 0 24 24"><path d="M3 9.5v5c0 .6.4 1 1 1h3.2l4.1 3.6c.6.5 1.7.1 1.7-.8V5.7c0-.9-1.1-1.3-1.7-.8L7.2 8.5H4c-.6 0-1 .4-1 1z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.6 6a8.5 8.5 0 0 1 0 12" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/></svg>'
  };
  function Khelna(box) {
    var K = { box: box, shesh: false, choleche: 0, manuThama: false, shuru: false }, L = {};
    K.on = function (n, f) { (L[n] = L[n] || []).push(f); };
    function emit(n) { (L[n] || []).forEach(function (f) { f(); }); }
    box.classList.add('khelna');
    var src = box.dataset.src, iframe = box.dataset.iframe, somoy = parseFloat(box.dataset.somoy || '0');
    if (src) {
      var v = document.createElement('video');
      v.muted = true; v.defaultMuted = true; v.setAttribute('muted', ''); v.playsInline = true; v.setAttribute('playsinline', '');
      v.setAttribute('webkit-playsinline', ''); v.preload = 'auto'; v.controls = false; v.disablePictureInPicture = true;
      v.setAttribute('disableremoteplayback', ''); v.setAttribute('crossorigin', 'anonymous'); v.removeAttribute('crossorigin');
      if (box.dataset.poster) v.poster = box.dataset.poster;
      v.src = src;
      box.appendChild(v);
      var ch = document.createElement('div'); ch.className = 'chhoan';
      ch.innerHTML = '<div class="boro">' + SVG.cho + SVG.ta + '</div><div class="awaj">' + SVG.off + SVG.on + '</div>';
      box.appendChild(ch);
      K.v = v;
      var age = null;
      v.addEventListener('timeupdate', function () {
        var t = v.currentTime; if (age != null && t > age && t - age < 1.5) K.choleche += t - age; age = t;
        if (K.choleche >= SEEMA && !K.seemaBola) { K.seemaBola = true; emit('seema'); }
      });
      v.addEventListener('seeking', function () { age = null; });
      v.addEventListener('playing', function () { box.classList.add('cholche', 'dekha'); box.classList.remove('thama', 'atke'); });
      v.addEventListener('pause', function () { box.classList.remove('cholche'); if (!K.shesh) box.classList.add('thama'); });
      v.addEventListener('ended', function () { K.shesh = true; box.classList.remove('thama', 'cholche'); box.classList.add('shesh'); emit('shesh'); });
      var chupDekhao = function () { box.classList.toggle('chup', v.muted); };
      v.addEventListener('volumechange', chupDekhao); chupDekhao();
      K.chalao = function () {
        if (K.shesh || K.manuThama) return;
        K.shuru = true;
        var p = v.play();
        if (p && p.catch) p.catch(function () { box.classList.add('atke'); });   // অ্যাপ নিজে চালাতে দিল না: বড় ▶, ছুঁলে আওয়াজসহ চলে
      };
      K.thamao = function () { if (!v.paused) v.pause(); box.classList.remove('thama'); };
      ch.addEventListener('click', function (e) {
        e.stopPropagation(); e.preventDefault();
        if (K.shesh) {                                   // শেষে থেমে ছিল: ছুঁলে আবার গোড়া থেকে, আওয়াজসহ
          K.shesh = false; K.seemaBola = false; K.choleche = 0; box.classList.remove('shesh');
          v.currentTime = 0; v.muted = false; v.play(); return;
        }
        if (box.classList.contains('atke') || !K.shuru) { K.shuru = true; v.muted = false; v.play().catch(function () { v.muted = true; v.play(); }); return; }
        if (v.muted) {                                   // প্রথম ছোঁয়া: আওয়াজ
          v.muted = false; box.classList.add('awaj-elo');
          setTimeout(function () { box.classList.add('awaj-gelo'); }, 1500);
          if (v.paused) { K.manuThama = false; v.play(); }
          emit('chhoa'); return;
        }
        if (v.paused) { K.manuThama = false; v.play(); emit('chhoa'); }
        else { K.manuThama = true; v.pause(); emit('chhoa'); }
      });
    } else if (iframe) {                                 // কাগজের নিজের খোপ (X, ব্রাইটকোভ…): ভেতরে ছোঁয়া খোপের নিজের
      var f = document.createElement('iframe');
      f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
      f.setAttribute('allowfullscreen', ''); f.setAttribute('scrolling', 'no'); f.setAttribute('loading', 'eager');
      box.appendChild(f);
      if (box.classList.contains('x-khop')) {             // X-এর খোপ ৫৫০ পিক্সেল চওড়া: ঘরের চওড়ায় বড় করে বসানো
        var gun = function () { box.style.setProperty('--x-gun', (box.clientWidth / 550).toFixed(3)); f.style.height = (box.clientHeight / (box.clientWidth / 550)) + 'px'; };
        gun(); addEventListener('resize', gun);
      }
      K.chalao = function () {
        if (K.shuru) return; K.shuru = true; f.src = iframe;
        if (somoy > 0) setTimeout(function () { K.shesh = true; emit('shesh'); }, (Math.min(somoy, SEEMA) + 2) * 1000);
      };
      K.thamao = function () {};
      if (!box.classList.contains('bhitor-bhidio')) f.src = iframe, K.shuru = true;
    }
    return K;
  }

  // ───────── খবরের পাতা: কাগজ নামা, পথে ভিডিও ─────────
  var frem = document.querySelector('.kagoj'), img = frem && frem.querySelector('.kagoj-bhitor'), chhobi = frem && frem.querySelector('img');
  var GHUR = parseInt(Q.get('ghur') || B.dataset.ghur || '1', 10); if (isNaN(GHUR)) GHUR = 1;
  var SHURU = parseFloat(Q.get('shuru') || B.dataset.shuru || '10');
  var bhitorBox = img && img.querySelector('.bhitor-bhidio'), bhitor = bhitorBox ? Khelna(bhitorBox) : null, bhitorHolo = false;
  var dhap = 0, ekhon = 0;
  function nao(lokkho, gotiVH) {                            // কাগজ lokkho পিক্সেল নামানো, সেকেন্ডে gotiVH% পর্দা
    var my = dhap, d = Math.abs(lokkho - ekhon); if (d < 2) return Promise.resolve();
    var s = Math.max(lokkho > ekhon ? 6 : 4, d / (gotiVH * VH()));
    img.style.transition = 'transform ' + s + 's cubic-bezier(.42,0,.58,1)';
    img.style.transform = 'translateY(' + (-lokkho) + 'px)'; ekhon = lokkho;
    return dhire(s).then(function () { if (my !== dhap) throw 0; });
  }
  function opekkha(s) { var my = dhap; return dhire(s).then(function () { if (my !== dhap) throw 0; }); }
  function bhidioChalao() {                                   // ভিডিও শেষ, বা আড়াই মিনিট চলা, পর্যন্ত অপেক্ষা
    var my = dhap;
    return new Promise(function (res) {
      var gelo = false; function shesh() { if (!gelo) { gelo = true; res(); } }
      bhitor.on('shesh', shesh); bhitor.on('seema', shesh);
      bhitor.chalao();
    }).then(function () { if (my !== dhap) throw 0; return opekkha(2); });
  }
  function thamo() {
    dhap++; ekhon = 0; if (img) { img.style.transition = 'none'; img.style.transform = 'translateY(0)'; }
    if (bhitor) bhitor.thamao();
  }
  function cholo() {
    thamo(); if (!img || THIR) return;
    dhap++; var my = dhap;
    var dist = function () { return Math.max(0, img.getBoundingClientRect().height - frem.clientHeight); };
    var p = opekkha(SHURU);
    for (var i = 0; i < Math.max(GHUR, 1); i++) {
      p = p.then(function () {
        var q = Promise.resolve();
        if (bhitor && !bhitorHolo) {
          q = q.then(function () {
            var top = bhitorBox.offsetTop + bhitorBox.parentElement.offsetTop, h = bhitorBox.offsetHeight;
            var t = Math.min(dist(), Math.max(0, top + h / 2 - frem.clientHeight / 2));
            return nao(t, 5.5);
          }).then(bhidioChalao).then(function () { bhitorHolo = true; bhitor.thamao(); });
        }
        if (GHUR === 0 || dist() < 30) return q;
        return q.then(function () { return nao(dist(), 5.5); })
          .then(function () { return opekkha(3); })
          .then(function () { return nao(0, 13.75); })
          .then(function () { return opekkha(20); });
      });
    }
    p.catch(function () {});
  }

  // ───────── ভিডিওর পাতা ─────────
  var bhidioGhor = document.querySelector('.bhidio-ghor'), bhidio = bhidioGhor ? Khelna(bhidioGhor) : null;
  function bhidioShuru() { if (bhidio && !THIR) setTimeout(function () { if (document.visibilityState === 'visible') bhidio.chalao(); }, 1200); }

  // ───────── ছবির পাতা ─────────
  var chGhor = document.querySelector('.chhobi-ghor'), chNora = chGhor && chGhor.querySelector('.chhobi-nora'), chThama = false, chT = [];
  var CH_BORO = parseFloat(Q.get('kache') || (chGhor && chGhor.dataset.kache) || '1.35'), CH_SOMOY = parseFloat((chGhor && chGhor.dataset.somoy) || '28');
  function chhobiShuru() {
    if (!chGhor || THIR) return;
    chT.forEach(clearTimeout); chT = [];
    chNora.style.transition = 'none'; chNora.style.transform = 'scale(1)'; chGhor.classList.remove('dag'); void chNora.offsetWidth;
    chT.push(setTimeout(function () { chGhor.classList.add('dag'); }, 1600));
    chT.push(setTimeout(function () { if (chThama) return; chNora.style.transition = 'transform ' + CH_SOMOY + 's cubic-bezier(.25,.1,.25,1)'; chNora.style.transform = 'scale(' + CH_BORO + ')'; }, 900));
  }
  if (chGhor) chGhor.addEventListener('click', function () {            // ছুঁলে নড়াচড়া থামে, আবার ছুঁলে চলে
    chThama = !chThama;
    if (chThama) { var m = getComputedStyle(chNora).transform; chNora.style.transition = 'none'; chNora.style.transform = m === 'none' ? 'scale(1)' : m; chGhor.classList.add('thir'); }
    else {
      chGhor.classList.remove('thir'); var m2 = getComputedStyle(chNora).transform, s = 1;
      if (m2 && m2 !== 'none') s = parseFloat(m2.split('(')[1]);
      var baki = Math.max(3, CH_SOMOY * (CH_BORO - s) / Math.max(.01, CH_BORO - 1));
      void chNora.offsetWidth; chNora.style.transition = 'transform ' + baki + 's cubic-bezier(.25,.1,.25,1)'; chNora.style.transform = 'scale(' + CH_BORO + ')';
    }
  });

  // ───────── পালা করে নড়া: ফিতে → নিচের লেখা → মাথার ওপরের লেখা ─────────
  var PALA = ['.kagoj-matha', '.niche', '.brand'].map(function (q) { return document.querySelector(q); }).filter(Boolean);
  var FAK = parseFloat(Q.get('fak') || B.dataset.fak || '3.5'), P = [];
  function palaThamo() { P.forEach(clearTimeout); P = []; PALA.forEach(function (e) { e.classList.remove('nache'); }); }
  function pala() {
    palaThamo(); if (THIR || !PALA.length) return;
    var i = 0;
    function ek() {
      var e = PALA[i % PALA.length]; i++;
      e.classList.remove('nache'); void e.offsetWidth; e.classList.add('nache');
      P.push(setTimeout(function () { e.classList.remove('nache'); P.push(setTimeout(ek, FAK * 1000)); }, 1700));
    }
    P.push(setTimeout(ek, 2500));
  }

  var dekhaHoyeche = false;
  function shuru() {
    B.classList.remove('dekha'); void B.offsetWidth; B.classList.add('dekha');
    pala();
    if (frem) cholo();
    if (bhidio) bhidioShuru();
    if (chGhor && !dekhaHoyeche) chhobiShuru();
    dekhaHoyeche = true;
  }
  function lukano() {
    palaThamo(); if (frem) thamo();
    if (bhidio && bhidio.v && !bhidio.v.paused) bhidio.v.pause();
  }
  if (chhobi && !chhobi.complete) chhobi.addEventListener('load', function () { if (document.visibilityState === 'visible' && frem) cholo(); });
  if (document.visibilityState === 'visible') shuru();
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') shuru(); else lukano(); });
  window.khoborPata5 = { bhitor: bhitor, bhidio: bhidio };
})();
