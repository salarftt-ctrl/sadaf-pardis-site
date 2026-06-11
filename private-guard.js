(function(){
  var path=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  var advisorPages=['advisor-profile.html','advisor-submit-property.html','followups-today.html'];
  var privatePages=['profile.html','account-settings.html','active-files.html','compare.html','deposit-payment.html','documents.html','edit-profile.html','expert-status.html','my-ads.html','my-visits.html','notifications.html','settlement.html','support.html','visit-requests.html'];
  var publicPagePrivateData=['favorites.html','messages.html','submit-property.html','private-request.html'];
  
  // این صفحات از نظر مسیر قابل باز شدن هستند، اما داده داخلشان شخصی و کاربرمحور است:
  // علاقه‌مندی‌ها، پیام‌ها، درخواست فایل اختصاصی و ثبت ملک من نباید داده کاربران دیگر را نشان دهند.
  function flag(k){return localStorage.getItem(k)==='1' || localStorage.getItem(k)==='true';}
  function readProfile(){try{return JSON.parse(localStorage.getItem('sadafUserProfile')||'{}')||{};}catch(e){return {};}}
  function isAdvisor(){var p=readProfile();return flag('sadafAdvisorLoggedIn') || localStorage.getItem('sadafUserRole')==='advisor' || p.role==='advisor' || p.advisorLoggedIn===true;}
  function isAnyUser(){
    var p=readProfile();
    return isAdvisor() || flag('sadafCustomerLoggedIn') || flag('sadafProfileLoggedIn') || !!localStorage.getItem('sadafLoginSession') || !!localStorage.getItem('sadafPendingLogin') || !!p.phone || !!p.mobile || !!p.fullname || !!p.name;
  }

  function normPhone(v){return String(v||'').replace(/\D/g,'');}
  function currentAccountKey(){
    var p=readProfile();
    var phone=normPhone(localStorage.getItem('sadafAdvisorPhone')||p.advisorPhone||p.phone||p.mobile||p.userMobile||p.ownerMobile||localStorage.getItem('sadafUserPhone')||'');
    if(phone) return phone;
    var session=localStorage.getItem('sadafLoginSession')||localStorage.getItem('sadafPendingLogin')||'';
    return String(session||'guest').replace(/[^a-zA-Z0-9_\-]/g,'') || 'guest';
  }
  function itemOwnerKey(item){
    if(!item) return '';
    return normPhone(item.ownerPhone||item.ownerMobile||item.userPhone||item.userMobile||item.customerPhone||item.mobile||item.phone||item.accountPhone||item.accountKey||item.createdByPhone||'');
  }
  function advisorOwnerKey(item){
    if(!item) return '';
    return normPhone(item.advisorPhone||item.consultantPhone||item.agentPhone||item.createdByPhone||item.accountPhone||'');
  }
  function belongsToCurrentUser(item){
    var me=currentAccountKey();
    if(!me || me==='guest') return false;
    var owner=itemOwnerKey(item);
    return !!owner && owner===me;
  }
  function belongsToCurrentAdvisor(item){
    var me=normPhone(localStorage.getItem('sadafAdvisorPhone')||readProfile().advisorPhone||readProfile().phone||'');
    if(!me) return false;
    var owner=advisorOwnerKey(item);
    return !!owner && owner===me;
  }
  window.sadafPrivacy={
    currentAccountKey:currentAccountKey,
    belongsToCurrentUser:belongsToCurrentUser,
    belongsToCurrentAdvisor:belongsToCurrentAdvisor,
    isAdvisor:isAdvisor,
    isAnyUser:isAnyUser
  };

  function block(to,msg){
    try{sessionStorage.setItem('sadafPrivateRedirectReason',msg||'این بخش خصوصی است.');}catch(e){}
    if(document.documentElement){document.documentElement.classList.add('sadaf-private-blocked');}
    if(document.body){
      document.body.innerHTML='<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;background:#fffdf8;direction:rtl;font-family:Tahoma,Arial,sans-serif;padding:22px;box-sizing:border-box"><div style="max-width:360px;width:100%;border:1px solid rgba(220,201,176,.8);border-radius:24px;background:#fff;box-shadow:0 14px 34px rgba(70,44,17,.08);padding:22px;text-align:center"><strong style="display:block;color:#2c241e;font-size:18px;margin-bottom:8px">این بخش عمومی نیست</strong><p style="margin:0;color:#806b58;font-size:13px;line-height:1.9">'+(msg||'برای دیدن این صفحه باید وارد حساب مربوط به همین مسیر شوید.')+'</p></div></div>';
    }
    setTimeout(function(){location.replace(to);},450);
  }
  if(advisorPages.indexOf(path)>-1 && !isAdvisor()){
    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',function(){block('advisor-login.html','برای ورود به پنل مشاور باید با حساب مشاور وارد شوید.');}); else block('advisor-login.html','برای ورود به پنل مشاور باید با حساب مشاور وارد شوید.');
    return;
  }
  if(privatePages.indexOf(path)>-1 && !isAnyUser()){
    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',function(){block('profile-login.html','این قسمت مربوط به پروفایل و اطلاعات خصوصی کاربر است.');}); else block('profile-login.html','این قسمت مربوط به پروفایل و اطلاعات خصوصی کاربر است.');
  }
})();
