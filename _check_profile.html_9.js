
(function(){
  var badge=document.getElementById('privateRequestOfferBadge');
  var hint=document.getElementById('privateRequestOfferHint');
  var tile=document.getElementById('privateRequestProfileTile');
  if(!badge) return;
  function pd(v){return String(v||0).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}
  function read(key){try{var v=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(v)?v:[];}catch(e){return [];}}
  var proposals=read('sadafAdvisorFileProposals');
  var count=proposals.filter(function(p){return !p.seen;}).length;
  if(count>0){
    badge.textContent=pd(Math.min(count,99));
    badge.classList.add('show');
    if(tile) tile.classList.add('has-offers');
    if(hint) hint.textContent=pd(count)+' پیشنهاد جدید مشاور برای شما آمده';
  }else{
    badge.textContent='';
    badge.classList.remove('show');
    if(tile) tile.classList.remove('has-offers');
    if(hint) hint.textContent='اگر فایل مناسب پیدا نکردید، خواسته خود را ثبت کنید';
  }
})();
