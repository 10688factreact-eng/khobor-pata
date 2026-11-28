// খবর-পাতা ৩ (চেতন, ২৮ নভে ২০২৬): পাতা চোখে এলে কাগজ উঠে আসে; কিছুক্ষণ পরে কাগজ নিজে আস্তে আস্তে
// খবরের শেষ পর্যন্ত নামে, তারপর আস্তে শিরোনামে ফেরে (১২:৫৭)। কতবার: <body data-ghur="১ বা ২">।
// "#" বা টোকায় কিছু বদলায় না; খবর বদল অনুপ দার হাতে (১২:৫৫)।
(function () {
  var B = document.body, Q = new URLSearchParams(location.search);
  var THIR = !!Q.get('thir'); if (THIR) B.classList.add('thir');
  var ab = parseFloat(Q.get('abaran')); if (ab >= 0 && ab <= 0.6) document.documentElement.style.setProperty('--abaran', ab);
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  var frem = document.querySelector('.kagoj'), img = frem && frem.querySelector('img');
  var GHUR = parseInt(Q.get('ghur') || B.dataset.ghur || '1', 10); if (isNaN(GHUR)) GHUR = 1;   // কতবার নামা-ওঠা (০ = নামা নয়)
  var SHURU = parseFloat(Q.get('shuru') || B.dataset.shuru || '10');        // পাতা আসার কত সেকেন্ড পরে
  var T = [];
  function thamo() { T.forEach(clearTimeout); T = []; if (img) { img.style.transition = 'none'; img.style.transform = 'translateY(0)'; } }
  function cholo() {
    thamo(); if (!img || THIR) return;
    var baki = GHUR;
    function name() {
      var dist = img.getBoundingClientRect().height - frem.clientHeight; if (dist < 30 || baki <= 0) return;
      baki--;
      var vh = innerHeight / 100;
      var niche = Math.max(12, dist / (5.5 * vh));          // নামা: সেকেন্ডে পর্দার ~৫.৫% (আস্তে)
      var upor = Math.max(6, niche / 2.5);                  // ওঠা: আরও একটু তাড়াতাড়ি, তবু আস্তে
      img.style.transition = 'transform ' + niche + 's cubic-bezier(.42,0,.58,1)';
      img.style.transform = 'translateY(' + (-dist) + 'px)';
      T.push(setTimeout(function () {
        img.style.transition = 'transform ' + upor + 's cubic-bezier(.42,0,.58,1)';
        img.style.transform = 'translateY(0)';
        T.push(setTimeout(name, (upor + 20) * 1000));      // দু'বার হলে মাঝে ২০ সেকেন্ড শিরোনামে থাকে
      }, (niche + 3) * 1000));                              // খবরের শেষে ৩ সেকেন্ড থামে
    }
    T.push(setTimeout(name, SHURU * 1000));
  }
  function shuru() { B.classList.remove('dekha'); void B.offsetWidth; B.classList.add('dekha'); cholo(); }
  if (img && !img.complete) img.addEventListener('load', function () { if (document.visibilityState === 'visible') cholo(); });
  if (document.visibilityState === 'visible') shuru();
  document.addEventListener('visibilitychange', function () { document.visibilityState === 'visible' ? shuru() : thamo(); });
})();
