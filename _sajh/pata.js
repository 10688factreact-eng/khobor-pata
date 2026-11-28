// খবর-পাতা ৩ (চেতন, ২৮ নভে ২০২৬): শুধু পাতা চোখে এলে কাগজ উঠে আসে। "#" বা টোকায় কিছু বদলায় না;
// খবর বদল অনুপ দা নিজের হাতে টেনে করেন (উনার নির্দেশ ১২:৫৫), প্রতি খবরের লেখা তার নিজের পাতায়।
(function () {
  var B = document.body, Q = new URLSearchParams(location.search);
  if (Q.get('thir')) B.classList.add('thir');
  var ab = parseFloat(Q.get('abaran')); if (ab >= 0 && ab <= 0.6) document.documentElement.style.setProperty('--abaran', ab);
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  function shuru() { B.classList.remove('dekha'); void B.offsetWidth; B.classList.add('dekha'); }
  if (document.visibilityState === 'visible') shuru();
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') shuru(); });
})();
