

(function(){
  try{
    var items = JSON.parse(localStorage.getItem('sadafSubmittedProperties') || '[]');
    if(!Array.isArray(items)) items = [];
    if(window.sadafPrivacy && window.sadafPrivacy.belongsToCurrentUser){
      items = items.filter(function(it){ return it && it.source !== 'advisor' && window.sadafPrivacy.belongsToCurrentUser(it); });
    }
    var active = document.getElementById('activeFilesCount');
    var pending = document.getElementById('pendingVisitsCount');
    function pd(n){ return String(n).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];}); }
    if(active) active.textContent = pd(items.length || 0);
    if(pending) pending.textContent = pd(items.length ? 1 : 0);
  }catch(e){}

})();

(function(){
  var propertiesKey='sadafSubmittedProperties', confirmedKey='sadafConfirmedVisits', selectedKey='sadafSelectedExpertVisits';
  function load(key, fallback){try{var v=JSON.parse(localStorage.getItem(key)||'null');return v===null?fallback:v;}catch(e){return fallback;}}
  function pd(v){return String(v||0).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}
  var experts=[
    {name:'آقای اکبری',time:'سه‌شنبه ساعت ۱۷:۳۰'},
    {name:'خانم کیانی',time:'چهارشنبه ساعت ۱۲:۰۰'},
    {name:'آقای ثالث',time:'چهارشنبه ساعت ۱۸:۱۵'},
    {name:'آقای بامی',time:'پنجشنبه ساعت ۱۰:۳۰'},
    {name:'خانم شکیبا',time:'پنجشنبه ساعت ۱۶:۰۰'}
  ];
  function visitKey(name,time){return String(name||'').trim()+'|'+String(time||'').trim();}
  function getProperties(){var items=load(propertiesKey,[]); if(!Array.isArray(items)) items=[]; return items.filter(function(p){return p && p.id && String(p.id).indexOf('demo-')!==0 && p.source !== 'advisor' && (!window.sadafPrivacy || !window.sadafPrivacy.belongsToCurrentUser || window.sadafPrivacy.belongsToCurrentUser(p));});}
  function getSelectedMap(){var v=load(selectedKey,{}); return v && typeof v==='object' && !Array.isArray(v) ? v : {};}
  function isConfirmedOrSelected(p, ex, confirmed, selectedMap){
    var pid=String(p.id||'');
    var key=visitKey(ex.name, ex.time);
    if(selectedMap[pid] && selectedMap[pid].indexOf(key)!==-1) return true;
    return confirmed.some(function(v){
      return String(v.propertyId)===pid && String(v.expertName||'').trim()===ex.name && String(v.time||'').trim()===ex.time && String(v.status||'').indexOf('لغو')===-1;
    });
  }
  function getVisitRequestCounts(){
    var props=getProperties(), confirmed=load(confirmedKey,[]), selectedMap=getSelectedMap();
    if(!Array.isArray(confirmed)) confirmed=[];
    var pending=0;
    props.forEach(function(p){
      experts.forEach(function(ex){ if(!isConfirmedOrSelected(p,ex,confirmed,selectedMap)) pending++; });
    });
    return {total:pending,fresh:pending};
  }
  var counts=getVisitRequestCounts();
  var badge=document.getElementById('visitRequestsBadge'), hint=document.getElementById('visitRequestsHint'), pending=document.getElementById('pendingVisitsCount');
  if(badge){badge.textContent=pd(counts.total); badge.classList.toggle('show', counts.total>0);}
  if(hint){hint.textContent=counts.total>0 ? pd(counts.total)+' درخواست بازدید در انتظار تأیید' : 'درخواست بازدید تأییدنشده‌ای ندارید';}
  if(pending){pending.textContent=pd(counts.total);}
})();

(function(){
  var card=document.getElementById('expertVisitReminder');
  var text=document.getElementById('expertVisitReminderText');
  if(!card || !text) return;
  var confirmedKey='sadafConfirmedVisits', propertiesKey='sadafSubmittedProperties';
  function load(key, fallback){try{var v=JSON.parse(localStorage.getItem(key)||'null');return v===null?fallback:v;}catch(e){return fallback;}}
  function pd(v){return String(v||'').replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}
  var visits=load(confirmedKey,[]);
  if(!Array.isArray(visits)) visits=[];
  var activeVisits=visits.filter(function(v){
    var status=String(v.status||'').trim();
    return status!=='done' && status!=='completed' && status!=='cancelled' && status!=='canceled' && status!=='لغو شده' && status!=='انجام شد';
  });
  var props=load(propertiesKey,[]);
  if(!Array.isArray(props)) props=[];
  props.forEach(function(p){
    var pVisits=[];
    if(Array.isArray(p.confirmedVisits)) pVisits=p.confirmedVisits;
    else if(p.confirmedVisit) pVisits=[p.confirmedVisit];
    pVisits.forEach(function(v){
      if(!activeVisits.some(function(x){return String(x.propertyId||'')===String(v.propertyId||p.id||'') && String(x.expertName||'')===String(v.expertName||'') && String(x.time||'')===String(v.time||'');})){
        activeVisits.push(Object.assign({}, v, {propertyId:v.propertyId||p.id, propertyTitle:v.propertyTitle||p.title}));
      }
    });
  });
  if(!activeVisits.length){
    card.style.display='none';
    return;
  }
  var visit=activeVisits[0];
  var title=visit.propertyTitle || 'ملک شما';
  var time=visit.time || visit.date || 'زمان تأیید شده';
  var expert=visit.expertName ? ' · '+visit.expertName : '';
  text.textContent = pd(time)+' · '+title+expert;
  card.href = visit.propertyId ? 'my-visits.html?property='+encodeURIComponent(visit.propertyId) : 'my-visits.html';
  card.style.display='flex';
})();

(function(){
  var KEY = 'sadafProfileData';
  var roleLabel = {owner:'مالک', buyer:'متقاضی خرید', tenant:'متقاضی اجاره', owner_buyer:'مالک / متقاضی خرید', owner_tenant:'مالک / متقاضی اجاره', both:'مالک / متقاضی خرید'};
  function toEnglishDigits(value){
    return String(value || '')
      .replace(/[۰-۹]/g, function(d){ return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); })
      .replace(/[٠-٩]/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
  }
  function toPersianDigits(value){ return String(value || '').replace(/\d/g, function(d){ return '۰۱۲۳۴۵۶۷۸۹'[d]; }); }
  function normalizePhone(value){
    var raw = toEnglishDigits(value).trim();
    var hasPlus = raw.indexOf('+') === 0;
    var digits = raw.replace(/\D/g,'');
    if(digits.indexOf('0098') === 0) digits = '0' + digits.slice(4);
    else if(digits.indexOf('98') === 0 && (hasPlus || digits.length === 12 || digits.length === 13)) digits = '0' + digits.slice(2);
    return digits;
  }
  function escapeHtml(value){
    return String(value || '').replace(/[&<>"']/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch];});
  }
  function formatMobile(mobile){
    var digits = normalizePhone(mobile || '09120000045');
    if(digits.length === 11 && digits.indexOf('09') === 0) return toPersianDigits(digits.slice(0,4) + ' ' + digits.slice(4,7) + ' ' + digits.slice(7));
    if(digits.length === 11 && digits.indexOf('021') === 0) return toPersianDigits(digits.slice(0,3) + ' ' + digits.slice(3,7) + ' ' + digits.slice(7));
    if(digits.length > 4) return toPersianDigits(digits.replace(/(.{4})/g, '$1 ').trim());
    return toPersianDigits(digits);
  }
  function readRegisteredMobile(data){
    return data.mobile || data.phone || data.tel || data.userMobile || data.ownerMobile || '09120000045';
  }
  try{
    var data = JSON.parse(localStorage.getItem(KEY) || '{}');
    if(data.fullname) document.getElementById('profileName').textContent = data.fullname;
    if(data.avatar) document.getElementById('profileAvatar').src = data.avatar;
    var mobileText = formatMobile(readRegisteredMobile(data));
    // فقط شماره موبایل زیر نام نمایش داده شود؛ آدرس/فاز نباید کنار شماره بیاید.
    document.getElementById('profileMeta').innerHTML = '<span class="profile-phone" dir="ltr">' + escapeHtml(mobileText) + '</span>';
    // نقش در پروفایل فقط از منبع معتبر خوانده می‌شود؛ ورود ساده یا رفتارهای قدیمی نباید کاربر را مالک/خریدار کند.
    var finalRole = '';
    if(data.roleAuto === false || data.roleSource === 'manual' || data.roleSource === 'property'){
      finalRole = data.role || '';
    }
    document.getElementById('profileStatus').lastChild.textContent = roleLabel[finalRole] || 'نقش نامشخص';
    var roleHintCard = document.getElementById('roleHintCard');
    if(roleHintCard && !finalRole){ roleHintCard.classList.add('show'); }
    // نمایش بخش‌های پروفایل بر اساس نقش کاربر
    // مالک: فقط پروفایل مالک + تنظیمات و پشتیبانی
    // متقاضی خرید و متقاضی اجاره: فقط پروفایل مشتریان + تنظیمات و پشتیبانی
    document.querySelectorAll('.profile-section').forEach(function(section){
      var title = section.querySelector('.section-title h2');
      if(!title) return;
      var sectionName = title.textContent.trim();
      if(!finalRole && (sectionName === 'املاک و مدیریت' || sectionName === 'امکانات مشتری')){
        section.style.display = 'none';
        section.setAttribute('data-hidden-for-role','unknown');
      }
      if(finalRole === 'owner' && sectionName === 'امکانات مشتری'){
        section.style.display = 'none';
        section.setAttribute('data-hidden-for-role','owner');
      }
      if((finalRole === 'buyer' || finalRole === 'tenant') && sectionName === 'املاک و مدیریت'){
        section.style.display = 'none';
        section.setAttribute('data-hidden-for-role', finalRole);
      }
    });
  }catch(e){}
})();

(function(){
  var threadsKey='sadafAdvisorMessages', confirmedKey='sadafConfirmedVisits', propertiesKey='sadafSubmittedProperties';
  var accountKey=(window.sadafPrivacy&&window.sadafPrivacy.currentAccountKey)?window.sadafPrivacy.currentAccountKey():'guest';
  threadsKey=threadsKey+'__'+accountKey;
  function load(key, fallback){try{var v=JSON.parse(localStorage.getItem(key)||'null');return v===null?fallback:v;}catch(e){return fallback;}}
  function save(key, data){try{localStorage.setItem(key, JSON.stringify(data));}catch(e){}}
  function pd(v){return String(v||0).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}
  function baseThreads(){return [];}
  function addTestMessages(threads){ return false; }
  function getThreads(){
    var threads=load(threadsKey,null);
    if(!Array.isArray(threads)){threads=baseThreads();save(threadsKey,threads);}
    var changed=addTestMessages(threads);
    var visits=load(confirmedKey,[]); if(Array.isArray(visits)) visits.forEach(function(v,i){
      var id='confirmed-'+(v.propertyId||'p')+'-'+(v.expertName||'x').replace(/\s+/g,'')+'-'+i;
      if(!threads.some(function(t){return t.id===id;})){
        threads.unshift({id:id,type:'visit',advisor:v.expertName||'مشاور صدف',initial:(v.expertName||'ص').charAt(0),subject:'بازدید تأیید شده برای '+(v.propertyTitle||'ملک شما'),time:'جدید',unread:1,messages:[{from:'advisor',text:'زمان بازدید '+(v.time||'')+' برای '+(v.propertyTitle||'ملک شما')+' تأیید شد.',time:'جدید'}]});
        changed=true;
      }
    });
    var props=load(propertiesKey,[]); if(Array.isArray(props)) props.filter(function(p){return p && p.source !== 'advisor' && (!window.sadafPrivacy || !window.sadafPrivacy.belongsToCurrentUser || window.sadafPrivacy.belongsToCurrentUser(p));}).forEach(function(p){
      var id='property-'+(p.id||'new');
      if(!threads.some(function(t){return t.id===id;})){
        threads.unshift({id:id,type:'general',advisor:'پشتیبانی صدف',initial:'ص',subject:'ملک جدید شما ثبت شد',time:'جدید',unread:1,messages:[{from:'advisor',text:'فایل '+(p.title||'ملک شما')+' ثبت و در سایت فعال شد.',time:'جدید'}]});
        changed=true;
      }
    });
    if(changed) save(threadsKey,threads);
    return threads;
  }
  function renderAdvisorMessageBadge(){
    var badge=document.getElementById('advisorMessagesBadge');
    var hint=document.getElementById('advisorMessagesHint');
    if(!badge) return;
    var count=getThreads().reduce(function(sum,t){return sum+Number(t.unread||0);},0);
    badge.textContent=pd(count);
    badge.classList.toggle('show', count>0);
    if(hint) hint.textContent=count>0 ? pd(count)+' پیام خوانده‌نشده' : 'گفتگو و پیگیری مستقیم';
  }
  renderAdvisorMessageBadge();
})();

(function(){
  document.querySelectorAll('a[href^="#"]').forEach(function(link){
    link.addEventListener('click', function(e){
      var id = link.getAttribute('href').slice(1);
      if(id && document.getElementById(id)){ return; }
      e.preventDefault();
      var old = link.querySelector('.coming-soon');
      if(old){ old.remove(); }
      var badge = document.createElement('small');
      badge.className = 'coming-soon';
      badge.textContent = 'به‌زودی فعال می‌شود';
      badge.style.color = '#a66e24';
      badge.style.fontWeight = '950';
      badge.style.marginTop = '3px';
      var box = link.querySelector('div') || link;
      box.appendChild(badge);
      setTimeout(function(){ badge.remove(); }, 1800);
    });
  });
})();


(function(){
  var badge=document.getElementById('settlementBadge'), hint=document.getElementById('settlementHint');
  if(!badge) return;
  function pd(v){return String(v||0).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}
  function load(){try{return JSON.parse(localStorage.getItem('sadafSettlementsData')||'null');}catch(e){return null;}}
  var data=load();
  var openCount=0, debt=0;
  if(data&&Array.isArray(data.cases)){
    data.cases.forEach(function(c){
      var remain=Math.max(0,Number(c.total||0)-Number(c.paid||0));
      if(remain>0){openCount++; debt+=remain;}
      if(Array.isArray(c.followups)) openCount+=c.followups.filter(function(f){return f.status!=='done';}).length;
    });
  } else { openCount=2; }
  badge.textContent=pd(openCount);
  badge.classList.toggle('show', openCount>0);
  if(hint) hint.textContent=openCount>0 ? pd(openCount)+' مورد نیازمند پیگیری' : 'همه موارد تسویه شده';
})();

(function(){
  var badge=document.getElementById('documentsBadge'), hint=document.getElementById('documentsHint');
  if(!badge) return;
  function pd(v){return String(v||0).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}
  try{
    var data=JSON.parse(localStorage.getItem('sadafDocumentsData')||'{}')||{};
    var props=JSON.parse(localStorage.getItem('sadafSubmittedProperties')||'[]')||[];
    if(!Array.isArray(props)) props=[];
    if(window.sadafPrivacy && window.sadafPrivacy.belongsToCurrentUser){props=props.filter(function(p){return p && p.source !== 'advisor' && window.sadafPrivacy.belongsToCurrentUser(p);});}
    var missing=props.length?0:1;
    props.forEach(function(p){
      var key=String(p.id||'')+'__ownership';
      if(!(data[key]&&data[key].fileName)) missing++;
    });
    badge.textContent=pd(missing);
    badge.classList.toggle('show', missing>0);
    if(hint) hint.textContent=missing>0?pd(missing)+' مدرک لازم':'مدارک تکمیل شده';
  }catch(e){}
})();
