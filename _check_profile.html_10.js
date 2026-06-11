
(function(){
  var KEY='sadafCompareListings';
  function fa(n){return String(n).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[Number(d)]});}
  function read(){try{var d=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(d)?d:[];}catch(e){return []}}
  function refresh(){
    var count=read().length;
    var badge=document.getElementById('compareFilesBadge');
    var hint=document.getElementById('compareFilesHint');
    if(badge){badge.textContent=fa(count);badge.classList.toggle('show',count>0);}
    if(hint){hint.textContent=count>0?fa(count)+' فایل آماده مقایسه دارید':'بررسی ۲ تا ۳ فایل کنار هم با جمع‌بندی صدف';}
  }
  refresh();
  window.addEventListener('storage',refresh);
})();
