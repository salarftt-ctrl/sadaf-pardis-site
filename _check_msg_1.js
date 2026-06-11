
(function(){
  var baseThreadsKey='sadafAdvisorMessages', confirmedKey='sadafConfirmedVisits', propertiesKey='sadafSubmittedProperties';
  var activeFilter='all', activeThreadId=null;
  function load(key, fallback){try{var v=JSON.parse(localStorage.getItem(key)||'null');return v===null?fallback:v;}catch(e){return fallback;}}
  function save(key, data){try{localStorage.setItem(key, JSON.stringify(data));}catch(e){}}
  function readProfile(){try{return JSON.parse(localStorage.getItem('sadafUserProfile')||'{}')||{};}catch(e){return {};}}
  function normalizePhone(v){return String(v||'').replace(/[^0-9۰-۹]/g,'').replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d);});}
  function userIdentity(){
    var p=readProfile();
    var phone=normalizePhone(localStorage.getItem('sadafAdvisorPhone')||p.advisorPhone||p.mobile||p.phone||p.ownerMobile||p.userMobile||'');
    if(phone) return ((p.role==='advisor'||localStorage.getItem('sadafUserRole')==='advisor'||localStorage.getItem('sadafAdvisorLoggedIn')==='1')?'advisor:':'user:')+phone;
    var session=localStorage.getItem('sadafLoginSession')||'';
    if(session) return 'session:'+session.slice(0,32);
    return '';
  }
  function threadsKey(){var id=userIdentity(); return id?baseThreadsKey+':'+id:'';}
  function isLoggedPersonal(){return !!userIdentity();}
  function sameOwner(item){
    var id=userIdentity(); if(!id) return false;
    var phone=id.split(':').pop();
    var candidates=[item&&item.ownerMobile,item&&item.mobile,item&&item.phone,item&&item.userMobile,item&&item.advisorPhone,item&&item.createdByPhone];
    for(var i=0;i<candidates.length;i++){if(normalizePhone(candidates[i])===phone) return true;}
    return !candidates.some(function(x){return normalizePhone(x);});
  }
  function pd(v){return String(v||'0').replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}
  function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function nowLabel(){var d=new Date();return pd(String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'));}
  function seedThreads(){
    var key=threadsKey();
    if(!key) return [];
    var stored=load(key,null);
    return Array.isArray(stored)?stored:[];
  }

  function ensureDirectThreadFromQuery(threads){
    var params=new URLSearchParams(location.search);
    var advisor=params.get('advisor'), propertyId=params.get('propertyId'), propertyTitle=params.get('propertyTitle'), phone=params.get('phone');
    if(!advisor && !propertyId) return null;
    advisor=advisor||'مشاور صدف'; propertyTitle=propertyTitle||'ملک شما';
    var safe=(propertyId||propertyTitle||advisor).replace(/[^\w؀-ۿ]+/g,'-');
    var id='owner-follow-'+safe+'-'+advisor.replace(/\s+/g,'-');
    var found=threads.find(function(t){return t.id===id;});
    if(!found){
      found={id:id,type:'visit',advisor:advisor,initial:advisor.replace(/^آقای\s+|^خانم\s+/,'').charAt(0)||'ص',subject:'پیگیری کارشناسی '+propertyTitle,time:'الان',unread:0,phone:phone||'',propertyId:propertyId||'',messages:[{from:'advisor',text:'سلام، این گفتگو برای پیگیری کارشناسی '+propertyTitle+' ایجاد شده است. می‌توانید هماهنگی زمان بازدید، مدارک یا توضیحات تکمیلی یا تصویر را همین‌جا ارسال کنید.',time:'الان'}]};
      threads.unshift(found); save(threadsKey(),threads);
    }
    return found.id;
  }
  function addTestMessages(threads){ return false; }
  function syncAutoMessages(){
    var threads=seedThreads(), changed=addTestMessages(threads); if(!isLoggedPersonal()) return threads;
    var visits=load(confirmedKey,[]); if(Array.isArray(visits)) visits.filter(sameOwner).forEach(function(v,i){
      var id='confirmed-'+(v.propertyId||'p')+'-'+(v.expertName||'x').replace(/\s+/g,'')+'-'+i;
      if(!threads.some(function(t){return t.id===id;})){
        threads.unshift({id:id,type:'visit',advisor:v.expertName||'مشاور صدف',initial:(v.expertName||'ص').charAt(0),subject:'بازدید تأیید شده برای '+(v.propertyTitle||'ملک شما'),time:'جدید',unread:1,messages:[{from:'advisor',text:'زمان بازدید '+(v.time||'')+' برای '+(v.propertyTitle||'ملک شما')+' تأیید شد. در صورت نیاز می‌توانید از بخش درخواست‌های بازدید آن را لغو یا زمان‌های دیگر را هم تأیید کنید.',time:'جدید'}]});
        changed=true;
      }
    });
    var props=load(propertiesKey,[]); if(Array.isArray(props)) props.filter(sameOwner).forEach(function(p){
      var id='property-'+(p.id||'new');
      if(!threads.some(function(t){return t.id===id;})){
        threads.unshift({id:id,type:'general',advisor:'پشتیبانی صدف',initial:'ص',subject:'ملک جدید شما ثبت شد',time:'جدید',unread:1,messages:[{from:'advisor',text:'فایل '+(p.title||'ملک شما')+' ثبت شد و برای بررسی اولیه در صف کارشناسی قرار گرفت.',time:'جدید'}]});
        changed=true;
      }
    });
    if(changed) save(key,threads); return threads;
  }
  function renderList(){
    var threads=syncAutoMessages();
    var list=document.getElementById('messagesList');
    var filtered=threads.filter(function(t){return activeFilter==='all' || (activeFilter==='unread'?Number(t.unread||0)>0:t.type===activeFilter);});
    if(!isLoggedPersonal()){list.innerHTML='<section class="empty-card"><strong>پیام‌ها شخصی است</strong><small>این صفحه قابل باز شدن است، اما محتوای پیام‌ها فقط برای همان کاربر واردشده نمایش داده می‌شود.</small></section>';return;}
    if(!filtered.length){list.innerHTML='<section class="empty-card"><strong>پیامی وجود ندارد</strong><small>وقتی مشاور یا دفتر برای شما پیامی ارسال کند، فقط در حساب خودتان نمایش داده می‌شود.</small></section>';return;}
    list.innerHTML=filtered.map(function(t){var last=(t.messages&&t.messages[t.messages.length-1])||{};return '<a href="#" class="message-card '+(t.unread?'':'read')+'" data-id="'+esc(t.id)+'"><div class="advisor-avatar">'+esc(t.initial||'ص')+'</div><div class="message-main"><strong>'+esc(t.advisor||'مشاور صدف')+'</strong><small>'+esc(t.subject||'پیام')+' · '+esc(last.text||'')+'</small></div><div class="msg-meta"><span class="msg-time">'+esc(t.time||'')+'</span><span class="unread-dot">'+pd(t.unread||0)+'</span></div></a>';}).join('');
  }
  function openThread(id){
    var threads=syncAutoMessages(), t=threads.find(function(x){return x.id===id;}); if(!t) return;
    activeThreadId=id; t.unread=0; save(threadsKey(),threads);
    document.getElementById('threadAvatar').textContent=t.initial||'ص';
    document.getElementById('threadName').textContent=t.advisor||'مشاور صدف';
    document.getElementById('threadSubject').textContent=t.subject||'گفتگو';
    renderThread(t);
    document.getElementById('threadPanel').classList.add('show');
    document.getElementById('threadPanel').setAttribute('aria-hidden','false');
    if(window.SadafUpdateBottomMessageBadge) window.SadafUpdateBottomMessageBadge();
    
  }
  function renderThread(t){
    var body=document.getElementById('threadBody');
    var msgs=t.messages||[];
    body.innerHTML='<div class="thread-day">امروز</div>'+msgs.map(function(m){var side=(m.from==='user'?'user':'advisor'); var cls='bubble '+side+(m.image?' image-bubble':''); var content=m.image?'<span class="chat-image-wrap"><img class="chat-image" src="'+esc(m.image)+'" alt="تصویر ارسالی" loading="lazy"/></span>'+(m.text?'<span class="image-caption">'+esc(m.text)+'</span>':''):esc(m.text); return '<div class="msg-row '+side+'"><div class="'+cls+'">'+content+'<small>'+esc(m.time||'')+'</small></div></div>';}).join('');
    setTimeout(function(){body.scrollTop=body.scrollHeight;},0);
  }
  document.addEventListener('click',function(e){
    var tab=e.target.closest('.msg-tab'); if(tab){document.querySelectorAll('.msg-tab').forEach(function(x){x.classList.remove('active');});tab.classList.add('active');activeFilter=tab.dataset.filter||'all';renderList();return;}
    var card=e.target.closest('.message-card'); if(card){e.preventDefault();openThread(card.dataset.id);return;}
  });
  document.getElementById('closeThread').addEventListener('click',function(){document.getElementById('threadPanel').classList.remove('show');document.getElementById('threadPanel').setAttribute('aria-hidden','true');activeThreadId=null;});
  document.getElementById('messageForm').addEventListener('submit',function(e){
    e.preventDefault(); var input=document.getElementById('messageInput'), text=input.value.trim(); if(!text || !activeThreadId) return;
    var threads=syncAutoMessages(), t=threads.find(function(x){return x.id===activeThreadId;}); if(!t) return;
    t.messages=t.messages||[]; t.messages.push({from:'user',text:text,time:nowLabel()}); t.time='الان'; input.value=''; save(threadsKey(),threads); renderThread(t); renderList();
  });

  var attachBtn=document.getElementById('attachImageBtn'), imageInput=document.getElementById('messageImageInput');
  if(attachBtn && imageInput){
    attachBtn.addEventListener('click',function(){ if(activeThreadId) imageInput.click(); });
    imageInput.addEventListener('change',function(){
      var file=imageInput.files && imageInput.files[0]; if(!file || !activeThreadId) return;
      if(!file.type || !file.type.match(/^image\//)){ alert('لطفاً فقط فایل تصویر انتخاب کنید.'); imageInput.value=''; return; }
      function saveImageMessage(dataUrl){
        var threads=syncAutoMessages(), t=threads.find(function(x){return x.id===activeThreadId;}); if(!t) return;
        t.messages=t.messages||[];
        t.messages.push({from:'user',text:'تصویر ارسالی',image:dataUrl,time:nowLabel()});
        t.time='الان'; save(threadsKey(),threads); renderThread(t); renderList(); imageInput.value='';
      }
      var reader=new FileReader();
      reader.onload=function(){
        var img=new Image();
        img.onload=function(){
          try{
            var maxSide=1200, w=img.naturalWidth||img.width, h=img.naturalHeight||img.height;
            var scale=Math.min(1, maxSide/Math.max(w,h));
            var canvas=document.createElement('canvas');
            canvas.width=Math.round(w*scale); canvas.height=Math.round(h*scale);
            var ctx=canvas.getContext('2d');
            ctx.drawImage(img,0,0,canvas.width,canvas.height);
            saveImageMessage(canvas.toDataURL('image/jpeg',0.86));
          }catch(err){
            saveImageMessage(reader.result);
          }
        };
        img.onerror=function(){saveImageMessage(reader.result);};
        img.src=reader.result;
      };
      reader.readAsDataURL(file);
    });
  }
  var directId=ensureDirectThreadFromQuery(syncAutoMessages());
  renderList();
  if(directId){setTimeout(function(){openThread(directId);},80);}
})();
