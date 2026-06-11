
(function(){
  var badge=document.getElementById('privateRequestOfferBadge');
  var hint=document.getElementById('privateRequestOfferHint');
  var tile=document.getElementById('privateRequestProfileTile');
  if(!badge) return;
  function pd(v){return String(v||0).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}

  function readProfile(){try{return JSON.parse(localStorage.getItem('sadafUserProfile')||'{}')||{};}catch(e){return {};}}
  function cleanKey(v){return String(v||'').replace(/[^0-9A-Za-zآ-ی_-]/g,'');}
  function accountSuffix(){
    var p=readProfile();
    var isAdvisor=localStorage.getItem('sadafAdvisorLoggedIn')==='1'||localStorage.getItem('sadafUserRole')==='advisor'||p.role==='advisor'||p.advisorLoggedIn===true;
    var phone=String(localStorage.getItem('sadafAdvisorPhone')||p.advisorPhone||p.phone||p.mobile||p.userMobile||p.ownerMobile||localStorage.getItem('sadafUserPhone')||'').replace(/\D/g,'');
    if(phone) return (isAdvisor?'advisor:':'user:')+phone;
    var session=localStorage.getItem('sadafLoginSession')||localStorage.getItem('sadafPendingLogin')||sessionStorage.getItem('sadafGuestSession')||'';
    if(!session){session='guest-'+Date.now()+'-'+Math.random().toString(16).slice(2);sessionStorage.setItem('sadafGuestSession',session);}
    return 'session:'+cleanKey(session).slice(0,48);
  }
  function scopedKey(base){return base+':'+accountSuffix();}

  function read(key){try{var v=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(v)?v:[];}catch(e){return [];}}
  var proposals=read(scopedKey('sadafAdvisorFileProposals'));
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
