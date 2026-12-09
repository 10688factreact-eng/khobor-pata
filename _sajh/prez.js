// মঞ্চ ১৯২০×১০৮০ যেকোনো পর্দায় পুরোটা দেখা যায়, অনুপাত না ভেঙে।
(function(){
  function fit(){
    var m=document.getElementById('mancha'); if(!m) return;
    var s=Math.min(window.innerWidth/1920, window.innerHeight/1080);
    m.style.transform='translate(-50%,-50%) scale('+s+')';
  }
  window.addEventListener('resize',fit); window.addEventListener('load',fit); fit();
  // ছবি না এলে ফাঁকা নয়: ক্রিম-বাদামি পটে ছবির নাম
  document.addEventListener('error',function(e){
    var t=e.target; if(t.tagName==='IMG'){ t.style.visibility='hidden'; }
  },true);
})();
