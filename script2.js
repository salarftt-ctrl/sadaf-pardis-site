
(function(){
  var KEY='sadafAdvisorMessages';
  function toFa(n){return String(n).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}
  function readThreads(){try{var data=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(data)?data:[];}catch(e){return [];}}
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
  window.addEventListener('storage',function(e){if(e.key===KEY) updateBadge();});
  setInterval(updateBadge,1200);
})();
