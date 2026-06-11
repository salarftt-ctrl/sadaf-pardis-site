
(function(){
  function loadProfile(){try{return JSON.parse(localStorage.getItem('sadafUserProfile')||'{}')||{};}catch(e){return {};}}
  function isAdvisor(){
    var q=''; try{q=(new URLSearchParams(location.search)).get('role')||'';}catch(e){}
    var profile=loadProfile();
    return q==='advisor' || localStorage.getItem('sadafUserRole')==='advisor' || localStorage.getItem('sadafAdvisorLoggedIn')==='1' || profile.role==='advisor' || profile.advisorLoggedIn===true;
  }
  function toFaPhone(phone){
    var d=String(phone||'').replace(/\D/g,'');
    if(d.indexOf('98')===0)d='0'+d.slice(2);
    return d.replace(/\d/g,function(x){return '۰۱۲۳۴۵۶۷۸۹'[x];});
  }
  function icon(path){return '<span class="tile-icon"><svg viewBox="0 0 24 24">'+path+'</svg></span>';}
  function toFa(n){return String(n).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}
  function toFaPrice(v){return String(v||'').replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}
  function phaseText(value){
    var text=String(value||'').trim();
    if(!text) return 'فاز نامشخص';
    text=text.replace(/،/g,'').replace(/\s+/g,' ');
    if(text.indexOf('پردیس')>-1) return text;
    if(text.indexOf('فاز')>-1) return 'پردیس '+text;
    return text;
  }
  function parkingText(value){
    var text=String(value||'').trim();
    if(!text) return '';
    if(text.indexOf('پارکینگ')>-1) return text;
    if(text==='دارد' || text==='ندارد') return 'پارکینگ '+text;
    return text;
  }
  var advisorAdSamples=[
    {id:'sa-101',title:'آپارتمان ۱۲۵ متری فاز ۲',status:'active',date:'امروز',image:'ad1.jpg',price:'۸ میلیارد و ۹۰۰ میلیون تومان',phase:'فاز ۲',area:'۱۲۵ متر',beds:'۳ خواب',type:'آپارتمان',views:124,calls:18,msgs:7,favs:12,cmp:4,warning:'آگهی فعال است؛ برای بازده بهتر، یک عکس از نمای ساختمان اضافه شود.'},
    {id:'sa-102',title:'واحد ۹۸ متری فاز ۸',status:'active',date:'دیروز',image:'ad2.jpg',price:'۷ میلیارد و ۴۰۰ میلیون تومان',phase:'فاز ۸',area:'۹۸ متر',beds:'۲ خواب',type:'مسکونی',views:86,calls:9,msgs:3,favs:8,cmp:2,warning:'آگهی فعال است؛ توضیح «چرا این فایل ارزش دیدن دارد؟» می‌تواند کامل‌تر شود.'},
    {id:'sa-103',title:'فایل رهن و اجاره فاز ۳',status:'expired',date:'۲ روز پیش',image:'ad3.jpg',price:'ودیعه ۹۰۰ میلیون / اجاره ۱۸ میلیون',phase:'فاز ۳',area:'۱۰۵ متر',beds:'۲ خواب',type:'اجاره',views:43,calls:5,msgs:2,favs:3,cmp:1,warning:'این آگهی منقضی شده؛ برای نمایش دوباره آن را تمدید کنید.'}
  ];
  function readStore(key, fallback){try{var data=JSON.parse(localStorage.getItem(key)||'null');return data===null?fallback:data;}catch(e){return fallback;}}
  function currentAdvisorPhone(){
    var profile=loadProfile();
    return String(localStorage.getItem('sadafAdvisorPhone') || profile.advisorPhone || profile.phone || '').replace(/\D/g,'');
  }
  function adDateText(item){
    if(!item || !item.createdAt) return 'امروز';
    try{
      var t=new Date(item.createdAt).getTime();
      if(!t) return 'امروز';
      var diff=Math.max(0,Date.now()-t);
      var days=Math.floor(diff/86400000);
      if(days===0) return 'امروز';
      if(days===1) return 'دیروز';
      return toFa(days)+' روز پیش';
    }catch(e){return 'امروز';}
  }
  function priceOf(item){
    if(!item) return 'قیمت توافقی';
    if(String(item.dealType||'').indexOf('اجاره')>-1){
      var p=item.price||item.deposit||'';
      var r=item.rentAmount||item.rent||'';
      if(p && r) return 'ودیعه '+p+' / اجاره '+r;
      if(p) return 'ودیعه '+p;
      if(r) return 'اجاره '+r;
    }
    return item.price || 'قیمت توافقی';
  }
  function readAdStats(){try{var d=JSON.parse(localStorage.getItem('sadafAdStats')||'{}');return d&&typeof d==='object'?d:{};}catch(e){return {};}}
  function statsOf(id,item){
    var key=String(id||'');
    var d=readAdStats();
    var rec=Object.assign({}, (item&&item.stats)||{}, d[key]||{});
    ['views','calls','msgs','favs','cmp'].forEach(function(k){rec[k]=Number(rec[k]||0);});
    return rec;
  }
  function normalizeSubmittedAd(item){
    var st=statsOf(item.id,item);
    return {
      id:item.id||('SP-'+Date.now()),
      title:item.title||'آگهی منتشرشده مشاور',
      status:(item.isActive===false || item.status==='منقضی‌شده')?'expired':'active',
      date:adDateText(item),
      image:item.thumbnail||item.image||'ad1.jpg',
      price:priceOf(item),
      phase:phaseText(item.phase||'فاز نامشخص'),
      area:item.area?toFa(String(item.area).replace(/[^0-9۰-۹]/g,''))+' متر':'متراژ نامشخص',
      beds:item.rooms?(String(item.rooms).indexOf('خواب')>-1?toFa(String(item.rooms)):toFa(String(item.rooms).replace(/[^0-9۰-۹]/g,''))+' خواب'):'خواب نامشخص',
      type:item.propertyType||item.type||'نوع ملک',
      parking:parkingText(item.parking),
      views:Number(st.views||item.views||0),
      calls:Number(st.calls||item.calls||0),
      msgs:Number(st.msgs||item.msgs||0),
      favs:Number(st.favs||item.favs||0),
      cmp:Number(st.cmp||item.cmp||0),
      warning:'این آگهی توسط شما ثبت و مستقیم در سایت منتشر شده است.'
    };
  }
  function readSubmittedAdvisorAds(){
    var buckets=[];
    ['sadafSubmittedProperties','sadafPublishedAds','sadafProperties','sadafAds'].forEach(function(key){
      var arr=readStore(key,[]);
      if(Array.isArray(arr)) buckets=buckets.concat(arr);
    });
    var phone=currentAdvisorPhone();
    function isAdvisorSource(item){
      return item && (item.source==='advisor' || item.createdByRole==='advisor' || item.fromAdvisor===true || item.advisorPanel===true);
    }
    function belongsToThisAdvisor(item){
      if(!isAdvisorSource(item)) return false;
      var advisor=String(item.advisorPhone||item.consultantPhone||item.agentPhone||'').replace(/\D/g,'');
      if(phone && advisor) return advisor===phone;
      return false;
    }
    var seen={};
    var mine=buckets.filter(function(item){
      if(!item || !belongsToThisAdvisor(item)) return false;
      var id=String(item.id||item.propertyId||item.slug||'');
      if(id && seen[id]) return false;
      if(id && readDeletedAdIds().indexOf(String(id))>-1) return false;
      if(id) seen[id]=true;
      if(String(item.adStatus||'published')==='draft') return false;
      if(item.isActive===false) return false;
      return true;
    });
    return mine.map(normalizeSubmittedAd);
  }
  function readAdvisorAds(){
    var submitted=readSubmittedAdvisorAds();
    try{
      var manual=JSON.parse(localStorage.getItem('sadafAdvisorAds')||'[]');
      if(Array.isArray(manual) && manual.length){
        manual=manual.filter(function(x){return x && !x.sample;}).map(function(x){return x.createdAt||x.advisorPhone?normalizeSubmittedAd(x):x;});
        submitted=submitted.concat(manual);
      }
    }catch(e){}
    var seen={};
    submitted=submitted.filter(function(ad){var id=String(ad&&ad.id||''); if(id&&seen[id]) return false; if(id) seen[id]=true; return !!ad;});
    // اگر مشاور آگهی واقعی داشته باشد، همه همان آگهی‌ها نمایش داده می‌شود؛ نه فقط سه کارت نمونه.
    return submitted.length ? submitted : advisorAdSamples;
  }

  function readDeletedAdIds(){try{var d=JSON.parse(localStorage.getItem('sadafDeletedAdIds')||'[]');return Array.isArray(d)?d.map(String):[];}catch(e){return [];}}
  function writeDeletedAdIds(ids){try{localStorage.setItem('sadafDeletedAdIds',JSON.stringify(Array.from(new Set((ids||[]).map(String)))));}catch(e){}}
  function removeAdFromArrayKey(key,id){
    try{
      var arr=JSON.parse(localStorage.getItem(key)||'[]');
      if(!Array.isArray(arr)) return;
      arr=arr.filter(function(x){return !(x && String(x.id||x.propertyId||x.slug||'')===String(id));});
      localStorage.setItem(key,JSON.stringify(arr));
    }catch(e){}
  }
  function deleteAdvisorAd(id){
    id=String(id||''); if(!id) return;
    if(!confirm('این آگهی حذف شود؟\nبا حذف، از صفحه آگهی‌ها هم برداشته می‌شود.')) return;
    var deleted=readDeletedAdIds(); deleted.push(id); writeDeletedAdIds(deleted);
    ['sadafSubmittedProperties','sadafPublishedAds','sadafProperties','sadafAds','sadafAdvisorAds'].forEach(function(key){removeAdFromArrayKey(key,id);});
    try{var stats=readAdStats(); delete stats[id]; localStorage.setItem('sadafAdStats',JSON.stringify(stats));}catch(e){}
    try{var favs=JSON.parse(localStorage.getItem('sadafFavorites')||'[]'); if(Array.isArray(favs)){favs=favs.filter(function(x){return String(x.id||x.propertyId||x.href||'').indexOf(id)===-1;}); localStorage.setItem('sadafFavorites',JSON.stringify(favs));}}catch(e){}
    try{var cmp=JSON.parse(localStorage.getItem('sadafCompareFiles')||'[]'); if(Array.isArray(cmp)){cmp=cmp.filter(function(x){return String(x.id||x.propertyId||x.href||'').indexOf(id)===-1;}); localStorage.setItem('sadafCompareFiles',JSON.stringify(cmp));}}catch(e){}
    document.dispatchEvent(new CustomEvent('sadaf:ads-updated'));
    setTimeout(function(){location.reload();},80);
  }

  function isToday(item){
    if(!item || !item.createdAt) return true;
    try{
      var d=new Date(item.createdAt), n=new Date();
      return d.getFullYear()===n.getFullYear() && d.getMonth()===n.getMonth() && d.getDate()===n.getDate();
    }catch(e){return true;}
  }
  function advisorAdSummary(ads){
    var submitted=readSubmittedAdvisorAds();
    var base=submitted.length?submitted:ads;
    var total=base.length;
    var active=base.filter(function(x){return String(x.status||'active')==='active';}).length;
    var expired=base.filter(function(x){return String(x.status||'')==='expired';}).length;
    var today=submitted.length?submitted.filter(isToday).length:ads.filter(function(x){return String(x.date||'')==='امروز';}).length;
    var quota=3;
    return {total:total, active:active, expired:expired, today:today, quota:quota, remain:Math.max(0,quota-today), progress:Math.min(100,Math.round((today/quota)*100))};
  }
  function statusLabel(st){return {active:'فعال',expired:'منقضی‌شده',sold:'فروخته / اجاره رفت'}[st]||'فعال';}
  function statusClass(st){return st==='expired'?'expired':st==='sold'?'expired':'active';}
  function advisorMiniAction(href,title,small,path){
    return '<a class="advisor-mini-action" href="'+href+'"><svg viewBox="0 0 24 24">'+path+'</svg><div><strong>'+title+'</strong><small>'+small+'</small></div></a>';
  }
  function advisorAdCard(ad){
    var stats=[['views','بازدید',ad.views||0],['calls','تماس',ad.calls||0],['msgs','پیام',ad.msgs||0],['favs','ذخیره',ad.favs||0],['cmp','مقایسه',ad.cmp||0]];
    return '<article class="advisor-ad-card" data-ad-id="'+(ad.id||'')+'" data-status="'+(ad.status||'active')+'">'+
      '<div class="advisor-ad-top">'+
        '<img class="advisor-ad-img" src="'+(ad.image||'ad1.jpg')+'" alt="'+(ad.title||'آگهی مشاور')+'">'+
        '<div class="advisor-ad-main">'+
          '<div class="advisor-ad-meta"><span class="advisor-status '+statusClass(ad.status)+'">'+statusLabel(ad.status)+'</span><span class="advisor-ad-date">'+(ad.date||'امروز')+'</span></div>'+
          '<h3>'+(ad.title||'فایل مشاور')+'</h3>'+
          '<div class="advisor-ad-price">'+(ad.price||'قیمت توافقی')+'</div>'+
          '<div class="advisor-ad-tags"><span>'+(ad.phase||'فاز نامشخص')+'</span><span>'+(ad.area||'متراژ نامشخص')+'</span><span>'+(ad.beds||'خواب نامشخص')+'</span>'+ (ad.parking?'<span>'+ad.parking+'</span>':'') +'<span>'+(ad.type||'نوع ملک')+'</span></div>'+ 
        '</div>'+
      '</div>'+
      '<div class="advisor-stat-row">'+stats.map(function(x){return '<div class="advisor-stat"><b data-stat-field="'+x[0]+'">'+toFa(x[2])+'</b><span>'+x[1]+'</span></div>';}).join('')+'</div>'+
      '<div class="advisor-warning">'+(ad.warning||'این آگهی از نظر اطلاعات اصلی کامل است.')+'</div>'+
      '<div class="advisor-card-actions"><a href="property-detail.html?id='+encodeURIComponent(ad.id||'')+'">مشاهده</a><a href="advisor-submit-property.html?edit='+encodeURIComponent(ad.id||'')+'">ویرایش</a><button type="button" class="advisor-delete-btn" data-delete-ad-id="'+(ad.id||'')+'">حذف</button><button type="button" class="advisor-more-btn">بیشتر</button></div>'+
      '<div class="advisor-more-panel"><button type="button">نردبان</button><button type="button">ویترین</button><button type="button">تغییر وضعیت</button></div>'+
    '</article>';
  }
  function buildManagementTab(){
    var ads=readAdvisorAds();
    var sum=advisorAdSummary(ads);
    return '<div class="advisor-manage-hero">'+
      '<div class="advisor-manage-title"><div><h2>مدیریت آگهی</h2><small>تعداد فایل‌های ثبت‌شده، سهمیه امروز و وضعیت آگهی‌های شما</small></div><span class="advisor-live-pill">فعال امروز</span></div>'+ 
      '<div class="advisor-quota-row">'+
        '<div class="advisor-quota-card" style="--p:'+sum.progress+'%"><b>'+toFa(sum.today)+' از '+toFa(sum.quota)+'</b><span>ثبت آگهی امروز</span><div class="advisor-progress"><i></i></div></div>'+ 
        '<div class="advisor-quota-card" style="--p:50%"><b>'+toFa('۱ از ۲')+'</b><span>نردبان امروز</span><div class="advisor-progress"><i></i></div></div>'+ 
        '<div class="advisor-quota-card" style="--p:0%"><b>'+toFa('۰ از ۱')+'</b><span>ویترین امروز</span><div class="advisor-progress"><i></i></div></div>'+ 
      '</div>'+ 
      '<div class="advisor-count-row">'+
        '<div class="advisor-count-card"><b>'+toFa(sum.total)+'</b><span>کل فایل‌های من</span></div>'+
        '<div class="advisor-count-card"><b>'+toFa(sum.active)+'</b><span>فعال</span></div>'+
        '<div class="advisor-count-card"><b>'+toFa(sum.expired)+'</b><span>منقضی‌شده</span></div>'+
        '<div class="advisor-count-card"><b>'+toFa(sum.remain)+'</b><span>باقی‌مانده امروز</span></div>'+
      '</div>'+
    '</div>'+ 
    '<div class="advisor-actions-strip">'+
      advisorMiniAction('advisor-submit-property.html','ثبت آگهی جدید','ثبت و انتشار فایل جدید','<path d="M12 5v14"></path><path d="M5 12h14"></path>')+
      advisorMiniAction('messages.html','پیام‌های من','پیام‌های مشتریان و مالکین','<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"></path>')+
      advisorMiniAction('followups-today.html','پیگیری‌های امروز','تماس‌ها و کارهای مهم امروز','<path d="M8 7h10"></path><path d="M8 12h8"></path><path d="M8 17h6"></path>')+
    '</div>'+ 
    '<div class="advisor-filter-wrap" aria-label="فیلتر وضعیت آگهی‌ها">'+
      '<button class="advisor-filter-chip active" type="button" data-advisor-filter="all">همه</button>'+ 
      '<button class="advisor-filter-chip" type="button" data-advisor-filter="active">فعال</button>'+ 
      '<button class="advisor-filter-chip" type="button" data-advisor-filter="expired">منقضی‌شده</button>'+ 
    '</div>'+ 
    '<div class="advisor-inline-note">کارت‌های پایین فقط آگهی‌هایی هستند که از مسیر ثبت آگهی مشاور ثبت شده‌اند.</div>'+ 
    '<div class="advisor-ads-list">'+ads.map(advisorAdCard).join('')+'</div>'+ 
    '<div class="advisor-empty">در این وضعیت آگهی‌ای وجود ندارد.</div>';
  }
  function buildAdvisorPanel(){
    return '<section class="advisor-tabs-panel" id="advisorProfileTabs">'+
      '<div class="advisor-tabs" role="tablist" aria-label="تب‌های پروفایل مشاور">'+
        '<button class="advisor-tab active" type="button">مدیریت آگهی</button>'+ 
        '<button class="advisor-tab disabled" type="button" aria-disabled="true">گزارشات و آمارهای خودم<small>به‌زودی</small></button>'+ 
        '<button class="advisor-tab disabled" type="button" aria-disabled="true">بی‌نام<small>غیرفعال</small></button>'+ 
        '<button class="advisor-tab disabled" type="button" aria-disabled="true">صدف چه خبر<small>به‌زودی</small></button>'+ 
      '</div>'+ 
      '<div class="advisor-tab-content">'+buildManagementTab()+'<p class="advisor-soon-note">تب‌های دیگر فعلاً نمایشی هستند و بعداً فعال می‌شوند.</p></div>'+ 
    '</section>';
  }
  function readSubmittedItemMap(){
    var arr=readStore('sadafSubmittedProperties',[]), map={};
    if(Array.isArray(arr)){arr.forEach(function(x){if(x&&x.id) map[String(x.id)]=x;});}
    return map;
  }
  function refreshAdvisorCardStats(){
    var root=document.getElementById('advisorProfileTabs'); if(!root) return;
    var all=readAdStats(), submitted=readSubmittedItemMap();
    root.querySelectorAll('.advisor-ad-card[data-ad-id]').forEach(function(card){
      var id=String(card.getAttribute('data-ad-id')||''); if(!id) return;
      var item=submitted[id]||{};
      var rec=Object.assign({}, item.stats||{}, all[id]||{});
      ['views','calls','msgs','favs','cmp'].forEach(function(field){
        var el=card.querySelector('[data-stat-field="'+field+'"]');
        if(el) el.textContent=toFa(Number(rec[field]||item[field]||0));
      });
    });
  }
  function initAdvisorAdManager(){
    var root=document.getElementById('advisorProfileTabs'); if(!root || root.dataset.ready==='1') return; root.dataset.ready='1';
    var chips=root.querySelectorAll('[data-advisor-filter]');
    var cards=root.querySelectorAll('.advisor-ad-card');
    var empty=root.querySelector('.advisor-empty');
    function setFilter(f){
      chips.forEach(function(c){c.classList.toggle('active',c.getAttribute('data-advisor-filter')===f);});
      var shown=0; cards.forEach(function(card){var ok=f==='all'||card.getAttribute('data-status')===f; card.style.display=ok?'block':'none'; if(ok) shown++;});
      if(empty) empty.classList.toggle('show',shown===0);
    }
    chips.forEach(function(c){c.addEventListener('click',function(){setFilter(c.getAttribute('data-advisor-filter')||'all');});});
    root.querySelectorAll('.advisor-more-btn').forEach(function(btn){btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var card=btn.closest('.advisor-ad-card'); if(card) card.classList.toggle('more-open');});});
    root.querySelectorAll('[data-delete-ad-id]').forEach(function(btn){btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();deleteAdvisorAd(btn.getAttribute('data-delete-ad-id'));});});
    refreshAdvisorCardStats();
    window.addEventListener('storage',function(e){if(e.key==='sadafAdStats'||e.key==='sadafSubmittedProperties') refreshAdvisorCardStats();});
    window.addEventListener('focus',refreshAdvisorCardStats);
    document.addEventListener('visibilitychange',function(){if(!document.hidden) refreshAdvisorCardStats();});
    document.addEventListener('sadaf:ad-stats-updated',refreshAdvisorCardStats);
    setInterval(refreshAdvisorCardStats,1200);
  }
  function applyAdvisorProfile(){
    try{localStorage.setItem('sadafUserRole','advisor');localStorage.setItem('sadafAdvisorLoggedIn','1');}catch(e){}
    if(!isAdvisor()) return;
    document.body.classList.add('advisor-profile-mode');
    var profile=loadProfile();
    var name=(profile.name && profile.name!=='سالار فتحی') ? profile.name : 'مشاور صدف';
    var phone=localStorage.getItem('sadafAdvisorPhone') || profile.advisorPhone || profile.phone || '';
    var h=document.querySelector('.profile-info h1'); if(h) h.textContent=name;
    var ph=document.querySelector('.profile-info p'); if(ph) ph.innerHTML=phone?'<span class="profile-phone" dir="ltr">'+toFaPhone(phone)+'</span>':'پروفایل مشاور صدف';
    var status=document.querySelector('.profile-status');
    if(status){status.innerHTML='<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"></path></svg>مشاور صدف';}
    var edit=document.querySelector('.edit-profile'); if(edit){ edit.textContent='ویرایش پروفایل مشاور'; edit.href='edit-profile.html?mode=advisor'; }
    var head=document.querySelector('.profile-head');
    if(head && !document.getElementById('advisorProfileTabs')) head.insertAdjacentHTML('afterend', buildAdvisorPanel());
    initAdvisorAdManager();
    document.querySelectorAll('.profile-section').forEach(function(sec){sec.style.display='none';});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',applyAdvisorProfile); else applyAdvisorProfile();
})();
