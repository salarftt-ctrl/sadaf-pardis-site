
(function(){
  var BASE_KEY='sadafAdvisorMessages';
  function toFa(n){return String(n).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}
  function readProfile(){try{return JSON.parse(localStorage.getItem('sadafUserProfile')||'{}')||{};}catch(e){return {};}}
  function normalizePhone(v){return String(v||'').replace(/[^0-9۰-۹]/g,'').replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d);});}
  function key(){var p=readProfile();var phone=normalizePhone(localStorage.getItem('sadafAdvisorPhone')||p.advisorPhone||p.mobile||p.phone||p.ownerMobile||p.userMobile||'');if(phone){return BASE_KEY+':'+((p.role==='advisor'||localStorage.getItem('sadafUserRole')==='advisor'||localStorage.getItem('sadafAdvisorLoggedIn')==='1')?'advisor:':'user:')+phone;}var session=localStorage.getItem('sadafLoginSession')||'';return session?BASE_KEY+':session:'+session.slice(0,32):'';}
  function readThreads(){try{var k=key(); if(!k) return []; var data=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(data)?data:[];}catch(e){return [];}}
  function unreadCount(){return readThreads().reduce(function(sum,t){return sum+Number(t&&t.unread||0);},0);}
  function updateBadge(){
    var item=document.querySelector('.bottom-nav .nav-item[href*="messages.html"]');
    if(!item) return;
    var badge=item.querySelector('.bottom-message-badge');
    if(!badge){badge=document.createElement('span');badge.className='bottom-message-badge';item.appendChild(badge);}
    var count=unreadCount();
    if(count>0){badge.textContent=toFa(count>99?'99+':count);badge.classList.add('show');item.setAttribute('aria-label','پیام‌ها، '+count+' پیام خوانده‌نشده');}
    else{badge.textContent='';badge.classList.remove('show');item.removeAttribute('aria-label');}
  }
  window.SadafUpdateBottomMessageBadge=updateBadge;
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',updateBadge); else updateBadge();
  window.addEventListener('storage',function(e){if(e.key && e.key.indexOf(BASE_KEY)===0) updateBadge();});
  setInterval(updateBadge,1200);
})();
