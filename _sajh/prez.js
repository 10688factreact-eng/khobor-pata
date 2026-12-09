// মঞ্চ ১৯২০×১০৮০ যেকোনো পর্দায় পুরোটা দেখা যায়, অনুপাত না ভেঙে।
// সারাই ৯ ডিসে ১৩:০৪ (অনুপ দার বোর্ডে চারদিক কেটে যাচ্ছিল): বোর্ডের অ্যাপে innerWidth মঞ্চের বাড়তি
// চওড়া ধরে বড় হয়ে যেত, তাই মঞ্চ ~১৭% বড় হত। এখন মাপ নেওয়া হয় পাতার আসল চওড়া-উঁচু
// (documentElement.clientWidth/Height) থেকে, আর মঞ্চ position:fixed, তাই পাতা কখনো চওড়া হয় না।
// অ্যাপের A− / A+ (লেখা ছোট-বড়, setTextZoom) এখন গোটা বোর্ড ছোট-বড় করে, মাঝখান ধরে;
// বোর্ডের লেখা নিজে দু'বার বড় হয় না। পরীক্ষার জন্য ?tz=1.3 দিলে A+ চাপার মতো দেখায়।
(function(){
  var root = document.documentElement, m = null, probe = null, base = null, lastZ = 0;
  var Q = new URLSearchParams(location.search), TZ = parseFloat(Q.get('tz'));

  // অ্যাপ লেখা কত বড় করেছে: ১০০px হরফে ১em চওড়া মেপে
  function textZoom(){
    if (TZ > 0.3 && TZ < 4) return TZ;
    if (!probe) return 1;
    var z = probe.getBoundingClientRect().width / 100;
    return (z > 0.3 && z < 4) ? z : 1;
  }
  // বোর্ডের লেখা (তারিখ, পট্টি, নম্বর) যেন A+ চাপলে দু'বার বড় না হয়: যত বড় করল, ততটা ছোট করে রাখি
  function lekhaThik(z){
    if (!m) return;
    if (!base){
      base = [];
      var els = m.querySelectorAll('*'), z0 = TZ > 0.3 ? 1 : z;
      for (var i = 0; i < els.length; i++){
        var f = parseFloat(getComputedStyle(els[i]).fontSize);
        if (f > 0) base.push([els[i], f / z0]);
      }
    }
    for (var j = 0; j < base.length; j++) base[j][0].style.fontSize = (base[j][1] / (TZ > 0.3 ? 1 : z)) + 'px';
  }
  function fit(){
    m = m || document.getElementById('mancha'); if (!m) return;
    var W = root.clientWidth || window.innerWidth, H = root.clientHeight || window.innerHeight;
    if (!W || !H) return;
    var z = textZoom();
    if (z !== lastZ){ lekhaThik(z); lastZ = z; }
    var s = Math.min(W / 1920, H / 1080) * z;
    m.style.transform = 'translate(-50%,-50%) scale(' + s + ')';
  }

  probe = document.createElement('div');
  probe.setAttribute('aria-hidden', 'true');
  probe.style.cssText = 'position:fixed;left:0;top:0;width:1em;height:1px;font-size:100px;line-height:1;visibility:hidden;pointer-events:none';
  (document.body || root).appendChild(probe);

  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
  window.addEventListener('pageshow', fit);
  if (window.visualViewport) visualViewport.addEventListener('resize', fit);
  if (window.ResizeObserver){ var ro = new ResizeObserver(fit); ro.observe(probe); ro.observe(root); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  setInterval(fit, 1000);   // কোনো খবর না এলেও এক সেকেন্ডে নিজে ঠিক হয়ে যায়

  // ছবি না এলে ভাঙা ছবির চিহ্ন নয়, শুধু ক্রিম-বাদামি পট
  document.addEventListener('error', function(e){
    var t = e.target; if (t.tagName === 'IMG') t.style.visibility = 'hidden';
  }, true);
})();
