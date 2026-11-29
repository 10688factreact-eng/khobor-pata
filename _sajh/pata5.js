// খবর-পাতা ৫.২ (চেতন; ৫.১ ২৮ নভে ২০২৬ সন্ধ্যা, অনুপ দার নির্দেশ ১৬:৪৫-১৮:২১; ৫.২ ২৯ নভে সকাল: কাগজ যতক্ষণ বোর্ডে ততক্ষণ ছন্দে ঘোরে)। সাজ ৪-এর pata.js যেমন ছিল থাকে; এটা নতুন পাতার।
// তিন রকম পাতা: <body class="kagoj-pata | bhidio-pata | chhobi-pata">।
//  • খবরের পাতা: কাগজ ছন্দে নামে — এক অনুচ্ছেদ মসৃণ গড়িয়ে থামে (চেতনের যন্ত্র আগেই অনুচ্ছেদের ফাঁক মেপে থামার জায়গা দেয়),
//    পড়ার সময়, আবার। চলা বোর্ডের ছবি-যন্ত্রে (Web Animations, শুধু transform), থামা পুরো পিক্সেলে, তাই ঝাঁকুনি নেই।
//    ভেতরে ভিডিও থাকলে সেখানে এসে থামে, ভিডিও নিজে চলে (আগে আওয়াজ ছাড়া, ছুঁলে আওয়াজ); ছোট হলে পুরোটা, আড়াই মিনিট চললে আবার নামা।
//  • ভিডিওর পাতা: পাতা এলে ভিডিও নিজে চলে আওয়াজ ছাড়া; ছুঁলে আওয়াজ; ছবিতে ছুঁলে থামা/চলা; নিচের সারিতে পিছোনো-এগোনো-আওয়াজ; শেষে থেমে থাকে।
//  • ছবির পাতা: ছবি ধীরে লাল দাগের দিকে কাছে আসে; ছুঁলে নড়াচড়া থামে, আবার ছুঁলে চলে।
// ছোঁয়া ধরা হয় আঙুল তোলার মুহূর্তে (pointerup), আঙুল ৫০ পিক্সেল পর্যন্ত নড়লেও — বোর্ডের ছোঁয়া কাঁপে, তাই ক্লিক আসত না (১৮:২১)।
// পাশে টানা অ্যাপের কাজ (খবর বদল); অ্যাপ ছোঁয়া নিয়ে নিলে pointercancel আসে, তখন কিছু হয় না।
(function () {
  var B = document.body, Q = new URLSearchParams(location.search), D = document.documentElement;
  var THIR = !!Q.get('thir'); if (THIR) B.classList.add('thir');
  var GATI = parseFloat(Q.get('gati') || '1') || 1;                       // পরখে সময় দ্রুত করতে
  var BRAND = {anek: '"Anek Bangla"', baloo: '"Baloo Da 2"', serif: '"Noto Serif Bengali"', noto: '"Noto Sans Bengali"'}[Q.get('brand')];
  if (BRAND) D.style.setProperty('--brand-harf', BRAND);
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  var SEEMA = parseFloat(Q.get('seema') || B.dataset.seema || '150');   // লম্বা ভিডিও কত সেকেন্ড চলার পরে নামা আবার শুরু
  var ms = function (x) { return x / GATI; };
  var dhire = function (s) { return new Promise(function (r) { setTimeout(r, ms(s * 1000)); }); };
  var DPR = window.devicePixelRatio || 1;
  var purno = function (y) { return Math.round(y * DPR) / DPR; };          // পুরো পিক্সেলে থামা: থামলে লেখা ঝকঝকে

  // পরখের জন্য: কী চলছে
  var DEKHAO = !!Q.get('dekhao'), dk = null, dkLekha = {};
  function bol(k, v) {
    if (!DEKHAO) return; dkLekha[k] = v;
    if (!dk) { dk = document.createElement('div'); dk.className = 'dekhao'; B.appendChild(dk); }
    dk.textContent = Object.keys(dkLekha).map(function (x) { return x + ': ' + dkLekha[x]; }).join('\n');
  }
  bol('dpr', DPR + ' · ' + innerWidth + '×' + innerHeight);

  // ───────── ছোঁয়া ধরা ─────────
  function chhoyao(el, fn) {
    var d = null;
    el.addEventListener('pointerdown', function (e) { if (e.isPrimary === false) return; d = { x: e.clientX, y: e.clientY, t: Date.now(), id: e.pointerId }; });
    el.addEventListener('pointercancel', function () { d = null; });
    el.addEventListener('pointerup', function (e) {
      if (!d || e.pointerId !== d.id) return;
      var ok = Math.hypot(e.clientX - d.x, e.clientY - d.y) < 50 && Date.now() - d.t < 1500; d = null;
      if (ok) { e.preventDefault(); e.stopPropagation(); fn(e); }
    });
    el.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); });
  }

  // ───────── ভিডিওর খেলনা ─────────
  var SVG = {
    cho: '<svg class="cho" viewBox="0 0 24 24"><path d="M8 5.2v13.6c0 .8.9 1.3 1.6.9l10.6-6.8c.6-.4.6-1.3 0-1.7L9.6 4.3C8.9 3.9 8 4.4 8 5.2z"/></svg>',
    ta: '<svg class="ta" viewBox="0 0 24 24"><rect x="6" y="4.5" width="4.2" height="15" rx="1.2"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.2"/></svg>',
    off: '<svg class="off" viewBox="0 0 24 24"><path d="M3 9.5v5c0 .6.4 1 1 1h3.2l4.1 3.6c.6.5 1.7.1 1.7-.8V5.7c0-.9-1.1-1.3-1.7-.8L7.2 8.5H4c-.6 0-1 .4-1 1z"/><path d="M16.3 9.1l5.4 5.8M21.7 9.1l-5.4 5.8" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/></svg>',
    on: '<svg class="on" viewBox="0 0 24 24"><path d="M3 9.5v5c0 .6.4 1 1 1h3.2l4.1 3.6c.6.5 1.7.1 1.7-.8V5.7c0-.9-1.1-1.3-1.7-.8L7.2 8.5H4c-.6 0-1 .4-1 1z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.6 6a8.5 8.5 0 0 1 0 12" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/></svg>',
    pichhe: '<svg viewBox="0 0 24 24"><path d="M11.5 6.2v11.6c0 .7-.8 1.1-1.3.7L3.3 13c-.5-.4-.5-1.2 0-1.6l6.9-5.5c.5-.4 1.3 0 1.3.7z"/><path d="M20.5 6.2v11.6c0 .7-.8 1.1-1.3.7L12.3 13c-.5-.4-.5-1.2 0-1.6l6.9-5.5c.5-.4 1.3 0 1.3.7z"/></svg>',
    age: '<svg viewBox="0 0 24 24"><path d="M12.5 6.2v11.6c0 .7.8 1.1 1.3.7l6.9-5.5c.5-.4.5-1.2 0-1.6l-6.9-5.5c-.5-.4-1.3 0-1.3.7z"/><path d="M3.5 6.2v11.6c0 .7.8 1.1 1.3.7l6.9-5.5c.5-.4.5-1.2 0-1.6L4.8 5.9c-.5-.4-1.3 0-1.3.7z"/></svg>'
  };
  function Khelna(box) {
    var K = { box: box, shesh: false, choleche: 0, manuThama: false, shuru: false }, L = {};
    K.on = function (n, f) { (L[n] = L[n] || []).push(f); };
    K.off = function () { L = {}; };
    function emit(n) { (L[n] || []).slice().forEach(function (f) { f(); }); }
    box.classList.add('khelna');
    var src = box.dataset.src, iframe = box.dataset.iframe, somoy = parseFloat(box.dataset.somoy || '0');
    if (src) {
      var v = document.createElement('video');
      v.muted = true; v.defaultMuted = true; v.setAttribute('muted', ''); v.playsInline = true; v.setAttribute('playsinline', '');
      v.preload = 'auto'; v.controls = false; v.disablePictureInPicture = true; v.setAttribute('disableremoteplayback', '');
      if (box.dataset.poster) v.poster = box.dataset.poster;
      v.src = src; box.appendChild(v); K.v = v;
      var ch = document.createElement('div'); ch.className = 'chhoan';
      ch.innerHTML = '<div class="boro">' + SVG.cho + '</div><div class="awaj">' + SVG.off + '</div>';
      box.appendChild(ch);
      var dn = document.createElement('div'); dn.className = 'dondo';
      dn.innerHTML = '<button class="b-pichhe">' + SVG.pichhe + '</button><button class="b-cholo">' + SVG.cho + SVG.ta + '</button><button class="b-age">' + SVG.age +
        '</button><div class="patha"><i></i><b></b></div><button class="b-awaj">' + SVG.off + SVG.on + '</button>';
      box.appendChild(dn);
      var dT = null;
      function dondoDekhao(thakbe) {
        box.classList.add('dondo-ase'); clearTimeout(dT);
        if (!thakbe) dT = setTimeout(function () { if (!v.paused) box.classList.remove('dondo-ase'); }, 3500);
      }
      var age = null;
      v.addEventListener('timeupdate', function () {
        var t = v.currentTime; if (age != null && t > age && t - age < 1.5) K.choleche += t - age; age = t;
        if (v.duration) dn.style.setProperty('--p', (t / v.duration * 100).toFixed(2) + '%');
        if (K.choleche >= SEEMA && !K.seemaBola) { K.seemaBola = true; emit('seema'); }
      });
      v.addEventListener('seeking', function () { age = null; });
      v.addEventListener('playing', function () { box.classList.add('cholche', 'dekha'); box.classList.remove('thama', 'atke', 'shesh'); K.shesh = false; bol('ভিডিও', 'চলছে' + (v.muted ? ' (আওয়াজ ছাড়া)' : ' (আওয়াজসহ)')); });
      v.addEventListener('pause', function () { box.classList.remove('cholche'); if (!K.shesh && !v.ended) box.classList.add('thama'); bol('ভিডিও', 'থামা'); });
      v.addEventListener('ended', function () { K.shesh = true; box.classList.remove('thama', 'cholche'); box.classList.add('shesh'); bol('ভিডিও', 'শেষ'); emit('shesh'); });
      v.addEventListener('error', function () { bol('ভিডিও', 'চলেনি (error ' + (v.error && v.error.code) + ')'); emit('bhul'); });
      var chupDekhao = function () { box.classList.toggle('chup', v.muted); };
      v.addEventListener('volumechange', function () { chupDekhao(); if (!v.paused) bol('ভিডিও', 'চলছে' + (v.muted ? ' (আওয়াজ ছাড়া)' : ' (আওয়াজসহ)')); }); chupDekhao();
      function chalaoAwaj() {                         // ছোঁয়ার ভেতর থেকে: আওয়াজসহ চালানো
        K.shuru = true; K.manuThama = false; v.muted = false;
        var p = v.play(); if (p && p.catch) p.catch(function () { v.muted = true; v.play().catch(function () {}); });
      }
      K.chalao = function () {
        if (K.shesh || K.manuThama) return;
        K.shuru = true;
        var p = v.play();
        if (p && p.catch) p.catch(function (e) { box.classList.add('atke'); bol('ভিডিও', 'নিজে চলেনি: ' + (e && e.name)); });
      };
      K.thamao = function () { if (!v.paused) v.pause(); box.classList.remove('thama'); };
      chhoyao(ch, function () {
        dondoDekhao();
        if (K.shesh) { v.currentTime = 0; K.choleche = 0; K.seemaBola = false; chalaoAwaj(); emit('chhoa'); return; }   // শেষে থেমে ছিল: গোড়া থেকে
        if (box.classList.contains('atke') || !K.shuru || (v.paused && !K.manuThama && v.muted)) { chalaoAwaj(); emit('chhoa'); return; }
        if (v.muted) { v.muted = false; if (v.paused) chalaoAwaj(); emit('chhoa'); return; }    // প্রথম ছোঁয়া: আওয়াজ
        if (v.paused) { chalaoAwaj(); } else { K.manuThama = true; v.pause(); dondoDekhao(true); }
        emit('chhoa');
      });
      chhoyao(dn.querySelector('.b-cholo'), function () { if (v.paused || v.ended) { if (v.ended) v.currentTime = 0; chalaoAwaj(); dondoDekhao(); } else { K.manuThama = true; v.pause(); dondoDekhao(true); } emit('chhoa'); });
      chhoyao(dn.querySelector('.b-pichhe'), function () { v.currentTime = Math.max(0, v.currentTime - 5); dondoDekhao(v.paused); emit('chhoa'); });
      chhoyao(dn.querySelector('.b-age'), function () { v.currentTime = Math.min((v.duration || 1e9) - .05, v.currentTime + 5); dondoDekhao(v.paused); emit('chhoa'); });
      chhoyao(dn.querySelector('.b-awaj'), function () { v.muted = !v.muted; if (!v.muted && v.paused && !K.manuThama) chalaoAwaj(); dondoDekhao(v.paused); emit('chhoa'); });
      var patha = dn.querySelector('.patha');
      chhoyao(patha, function (e) { var r = patha.getBoundingClientRect(); if (v.duration) v.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * v.duration; dondoDekhao(v.paused); emit('chhoa'); });
    } else if (iframe) {                                 // কাগজের নিজের খোপ (X, ব্রাইটকোভ…): ভেতরের ছোঁয়া খোপের নিজের
      var f = document.createElement('iframe');
      f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
      f.setAttribute('allowfullscreen', ''); f.setAttribute('scrolling', 'no');
      box.appendChild(f);
      if (box.classList.contains('x-khop')) {
        var gun = function () { box.style.setProperty('--x-gun', (box.clientWidth / 550).toFixed(3)); f.style.height = (box.clientHeight / (box.clientWidth / 550)) + 'px'; };
        gun(); addEventListener('resize', gun);
      }
      K.chalao = function () {
        if (K.shuru) return; K.shuru = true; if (!f.src) f.src = iframe;
        if (somoy > 0) setTimeout(function () { K.shesh = true; emit('shesh'); }, ms((Math.min(somoy, SEEMA) + 2) * 1000));
      };
      K.thamao = function () {};
      if (!box.classList.contains('bhitor-bhidio')) { f.src = iframe; K.shuru = true; }
    }
    return K;
  }

  // ───────── খবরের পাতা: ছন্দের চাকা (৫.২, ২৯ নভে সকাল, উনার কথা: "একবারই স্ক্রল হচ্ছে… নির্দিষ্ট টাইম অনুযায়ী স্ক্রল হতে থাকবে") ─────────
  // পাতা যতক্ষণ বোর্ডে, ততক্ষণ ঘোরা চলে, দু'মিনিট হোক বা দশ মিনিট:
  //   ১ম ঘোরা «পড়া»   : ১০ সেকেন্ড শিরোনামে, তারপর অনুচ্ছেদে অনুচ্ছেদে নামা (২.৬ সেকেন্ড পড়া), শেষে ৩ সেকেন্ড, শিরোনামে ফেরা।
  //   জিরোনো           : শিরোনাম-ছবিতে ১৬ সেকেন্ড (মাথার লেখা পালা করে নড়তে থাকে, তাই পাতা স্থির লাগে না)।
  //   ২য় ঘোরা «দাগে»  : শুধু রঙের দাগে দাগে থেমে থেমে (দাগ খোপের ওপর থেকে ~৩৮%-এ, ৪.৫ সেকেন্ড), শিরোনামে ফেরা। দাগ না থাকলে «ধীরে»।
  //   ৩য় ঘোরা «ধীরে»  : পুরো খবর আবার, আরও ধীরে (পড়া ৩.৯ সেকেন্ড, গড়ানো ১.২৫ গুণ লম্বা)।
  //   তারপর দাগে → ধীরে → দাগে …, প্রতিটার পরে জিরোনো। পাতা সরালে থামে, ফিরলে আবার গোড়া থেকে।
  var frem = document.querySelector('.kagoj'), bhitor = frem && frem.querySelector('.kagoj-bhitor'), dhakon = frem && frem.querySelector('.dhakon');
  var SIMA = Q.get('ghur') ? Math.max(1, parseInt(Q.get('ghur'), 10) || 1) : Infinity;   // পরখে কতবার ঘুরবে; না দিলে যতক্ষণ পাতা আছে
  var SHURU = parseFloat(Q.get('shuru') || B.dataset.shuru || '10');
  var BIRAM = parseFloat(Q.get('biram') || (dhakon && dhakon.dataset.biram) || '2.6');   // প্রতি থামায় পড়ার সময় (সেকেন্ড)
  var BISRAM = parseFloat(Q.get('bisram') || B.dataset.bisram || '16');                  // প্রতি ঘোরার পরে শিরোনামে জিরোনো
  var DAG_THAM = parseFloat(Q.get('dagtham') || '4.5');                                   // দাগের ঘোরায় প্রতি দাগে থামা
  var vBox = bhitor && bhitor.querySelector('.bhitor-bhidio'), vK = vBox ? Khelna(vBox) : null, vHolo = false;
  var agro = frem && frem.querySelector('.agrogoti i');
  var dhap = 0, ekhon = 0, chalu = null, chaluA = null;
  var GOR = 'cubic-bezier(.42,0,.18,1)';                 // গড়ানো: আলতো শুরু, লম্বা নরম থামা
  function sesh() { return Math.max(0, purno(bhitor.getBoundingClientRect().height - frem.clientHeight)); }
  function gun() { return dhakon.clientWidth / parseFloat(dhakon.dataset.w || dhakon.clientWidth); }
  function bosao(y) {                                     // সোজা বসানো, চলা ছাড়া
    if (chalu) { chalu.cancel(); chalu = null; } if (chaluA) { chaluA.cancel(); chaluA = null; }
    ekhon = y; bhitor.style.transform = 'translate3d(0,' + (-y) + 'px,0)'; frem.classList.toggle('nemeche', y > 2);
    if (agro) { var s = sesh(); agro.style.transform = 'scaleY(' + (s ? y / s : 0).toFixed(4) + ')'; }
    frem.classList.toggle('sheshe', y >= sesh() - 2);
  }
  function garao(y, somoy, gor) {                         // y পর্যন্ত মসৃণ গড়ানো (বোর্ডের ছবি-যন্ত্রে)
    var my = dhap, theke = ekhon; y = purno(y);
    if (Math.abs(y - theke) < 1) return Promise.resolve();
    var s = sesh(), d = ms(somoy * 1000), opt = { duration: d, easing: gor || GOR, fill: 'forwards' };
    chalu = bhitor.animate([{ transform: 'translate3d(0,' + (-theke) + 'px,0)' }, { transform: 'translate3d(0,' + (-y) + 'px,0)' }], opt);
    if (agro && s) chaluA = agro.animate([{ transform: 'scaleY(' + (theke / s).toFixed(4) + ')' }, { transform: 'scaleY(' + (y / s).toFixed(4) + ')' }], opt);
    bol('কাগজ', Math.round(theke) + ' → ' + Math.round(y) + ' / ' + Math.round(s));
    if (y > 2) frem.classList.add('nemeche');
    var a = chalu;
    return a.finished.then(function () { if (my !== dhap) throw 0; bosao(y); });
  }
  function opekkha(s) { var my = dhap; return dhire(s).then(function () { if (my !== dhap) throw 0; }); }
  function thamaGulo() {                                  // থামার জায়গা, পর্দার পিক্সেলে (যন্ত্র অনুচ্ছেদের ফাঁক মেপে দেয়)
    var F = frem.clientHeight, S = sesh(), k = gun(), raw = [];
    (dhakon.dataset.thama || '').split(',').forEach(function (x) { var y = parseFloat(x); if (!isNaN(y) && y * k > F * .12) raw.push({ y: Math.min(S, y * k) }); });
    if (vBox) {
      var vy = parseFloat(vBox.dataset.y) * k, vh = parseFloat(vBox.dataset.h) * k;
      if (isNaN(vy)) { vy = vBox.offsetTop; vh = vBox.offsetHeight; }
      raw.push({ y: Math.min(S, Math.max(0, vy + vh / 2 - F / 2)), bhidio: true });
    }
    raw.push({ y: S, sesh: true });
    raw.sort(function (a, b) { return a.y - b.y || (b.bhidio ? 1 : 0) - (a.bhidio ? 1 : 0); });
    var out = [], prev = 0;
    raw.forEach(function (t) {
      var last = out[out.length - 1];
      if (last && Math.abs(t.y - last.y) <= 1) { if (t.bhidio) last.bhidio = true; if (t.sesh) last.sesh = true; return; }
      if (!t.bhidio && !t.sesh && t.y - prev < F * .2) return;              // খুব কাছে: বাদ
      if (t.bhidio && last && !last.bhidio && t.y - prev < F * .2) { out.pop(); prev = out.length ? out[out.length - 1].y : 0; }
      var gap = t.y - prev, n = Math.ceil(gap / (F * .58));                   // খুব দূরে: মাঝে সমান ভাগে আরও থামা
      for (var i = 1; i < n; i++) out.push({ y: prev + gap * i / n });
      out.push(t); prev = t.y;
    });
    return out;
  }
  function bhidioChalao() {
    var my = dhap;
    bol('থামা', 'ভিডিওর কাছে');
    return new Promise(function (res) {
      var gelo = false, T = []; function ses() { if (!gelo) { gelo = true; T.forEach(clearTimeout); res(); } }
      vK.off(); vK.on('shesh', ses); vK.on('seema', ses); vK.on('bhul', ses);
      if (vK.v && vK.v.error) { bol('ভিডিও', 'আসেনি, এগোনো'); return ses(); }        // আগেই ভুল হয়ে আছে: দাঁড়িয়ে থাকা নয়
      vK.chalao();
      // কাগজ কখনো আটকে থাকে না (৫.২): ১২ সেকেন্ডে চলা শুরু না হলে এগোনো; আর সীমা + ১৫ সেকেন্ড পেরোলে এগোনো,
      // শুধু উনি নিজে থামিয়ে রাখলে (manuThama) অপেক্ষা চলে, কারণ তখন উনি ছবিটা দেখিয়ে কথা বলছেন।
      if (vK.v) T.push(setTimeout(function () { if (vK.v.currentTime < .2 && !vK.manuThama) { bol('ভিডিও', 'চলা শুরু হলো না, এগোনো'); ses(); } }, ms(12000)));
      (function pahara() { T.push(setTimeout(function () { if (vK.manuThama) pahara(); else ses(); }, ms((SEEMA + 15) * 1000))); })();
    }).then(function () { if (my !== dhap) throw 0; vHolo = true; return opekkha(1.5); })
      .then(function () { if (vK.v && !vK.v.paused) vK.v.pause(); });
  }
  function dagGulo() {                                    // দাগের থামা, পর্দার পিক্সেলে: দাগটা খোপের ওপর থেকে ~৩৮%-এ আসে
    var F = frem.clientHeight, S = sesh(), k = gun(), out = [];
    (dhakon.dataset.dag || '').split(',').forEach(function (x) {
      var y = parseFloat(x); if (isNaN(y)) return;
      var t = purno(Math.min(S, Math.max(0, y * k - F * .38)));
      if (t < F * .15) return;                                                 // প্রথম পর্দার দাগ জিরোনোর সময়েই দেখা যায়
      if (out.length && t - out[out.length - 1].y < F * .3) return;
      out.push({ y: t, dag: true });
    });
    return out;
  }
  function ghora(list, pora, gGun) {                      // এক ঘোরা: থামায় থামায় নামা, তারপর আস্তে শিরোনামে ফেরা
    var q = Promise.resolve();
    list.forEach(function (t) {
      q = q.then(function () {
        var F = frem.clientHeight, gap = Math.abs(t.y - ekhon);
        return garao(t.y, (1.15 + 1.35 * Math.min(t.dag ? 2 : 1.2, gap / F)) * gGun);
      }).then(function () {
        if (t.bhidio && !vHolo) return bhidioChalao();
        if (t.dag) return opekkha(DAG_THAM);
        return opekkha(t.y >= sesh() - 1 ? 3 : pora);
      });
    });
    return q.then(function () { var s = sesh(); return garao(0, Math.min(6, Math.max(2.6, s / 1500)) * gGun, 'cubic-bezier(.65,0,.35,1)'); });
  }
  function thamo() { dhap++; if (bhitor) bosao(0); if (vK) vK.thamao(); }
  function cholo() {
    thamo(); if (!bhitor || THIR) return;
    var my = dhap, n = 0;
    var imgs = [].slice.call(dhakon.querySelectorAll('img'));
    var tayri = Promise.all(imgs.map(function (im) {   // ছবি আসা আর খোলা (decode) শেষ হলে তবে মাপ
      return (im.decode ? im.decode() : Promise.resolve()).catch(function () {});
    }));
    function ekGhora() {
      if (my !== dhap || n >= SIMA) return;
      if (sesh() < 2) { bol('ঘোরা', 'নামার মতো খবর নেই'); return; }
      var dg = dagGulo(), nam = n === 0 ? 'পড়া' : (n % 2 === 1 && dg.length ? 'দাগে' : 'ধীরে'), q;
      n++;
      if (nam === 'দাগে') q = ghora(dg, 0, 1.1);
      else q = ghora(thamaGulo(), nam === 'পড়া' ? BIRAM : BIRAM * 1.5, nam === 'পড়া' ? 1 : 1.25);
      bol('ঘোরা', n + ' (' + nam + ')' + (dg.length ? ', দাগ ' + dg.length + 'টা' : ', দাগ নেই') + (vBox ? ', ভিডিও: ' + (vHolo ? 'দেখা হয়ে গেছে' : 'আছে') : ''));
      return q.then(function () { bol('ঘোরা', n + ' শেষ, শিরোনামে জিরোনো'); return opekkha(BISRAM); }).then(ekGhora);
    }
    Promise.race([tayri, dhire(8)]).then(function () { return opekkha(SHURU); }).then(ekGhora).catch(function () {});
  }

  // ───────── ভিডিওর পাতা ─────────
  var bhidioGhor = document.querySelector('.bhidio-ghor'), bhidio = bhidioGhor ? Khelna(bhidioGhor) : null;
  function bhidioShuru() { if (bhidio && !THIR) setTimeout(function () { if (document.visibilityState === 'visible') bhidio.chalao(); }, 1200); }

  // ───────── ছবির পাতা ─────────
  var chGhor = document.querySelector('.chhobi-ghor'), chNora = chGhor && chGhor.querySelector('.chhobi-nora'), chA = null, chT = [];
  var CH_BORO = parseFloat(Q.get('kache') || (chGhor && chGhor.dataset.kache) || '1.35'), CH_SOMOY = parseFloat((chGhor && chGhor.dataset.somoy) || '28');
  function chhobiShuru() {
    if (!chGhor || THIR) return;
    chT.forEach(clearTimeout); chT = []; if (chA) chA.cancel(); chGhor.classList.remove('dag', 'thama');
    chA = chNora.animate([{ transform: 'scale(1)' }, { transform: 'scale(' + CH_BORO + ')' }],
      { duration: ms(CH_SOMOY * 1000), delay: ms(900), easing: 'cubic-bezier(.3,.05,.25,1)', fill: 'both' });
    chT.push(setTimeout(function () { chGhor.classList.add('dag'); }, ms(1600)));
  }
  if (chGhor) chhoyao(chGhor, function () {                // ছুঁলে নড়াচড়া থামে, আবার ছুঁলে চলে
    if (!chA) return;
    if (chA.playState === 'running') { chA.pause(); chGhor.classList.add('thama'); }
    else if (chA.playState === 'paused') { chA.play(); chGhor.classList.remove('thama'); }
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
    if (chGhor && !dekhaHoyeche) chhobiShuru(); else if (chA && !chGhor.classList.contains('thama')) chA.play();
    dekhaHoyeche = true;
    bol('পাতা', 'দেখা যাচ্ছে');
  }
  function lukano() {
    palaThamo(); if (frem) thamo();
    if (bhidio && bhidio.v && !bhidio.v.paused) bhidio.v.pause();
    if (chA && chA.playState === 'running') chA.pause();
    bol('পাতা', 'লুকোনো');
  }
  if (document.visibilityState === 'visible') shuru(); else bol('পাতা', 'লুকোনো (শুরুতে)');
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') shuru(); else lukano(); });
  window.khoborPata5 = { vK: vK, bhidio: bhidio, thamaGulo: thamaGulo, dagGulo: dagGulo };
})();
