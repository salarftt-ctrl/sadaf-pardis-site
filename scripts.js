
(function(){
  var behaviorKey='sadafUserBehavior', profileKey='sadafProfileData';
  function load(key){try{return JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(e){return {};}}
  function save(key,data){try{localStorage.setItem(key,JSON.stringify(data));}catch(e){}}
  function toEnglishDigits(str){
    var fa='۰۱۲۳۴۵۶۷۸۹', ar='٠١٢٣٤٥٦٧٨٩';
    return String(str||'').replace(/[۰-۹]/g,function(d){return fa.indexOf(d);}).replace(/[٠-٩]/g,function(d){return ar.indexOf(d);});
  }
  function toPersianDigits(str){return String(str||'').replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[Number(d)];});}
  function tomanDigits(str){return toEnglishDigits(str).replace(/[^0-9]/g,'').replace(/^0+(?=\d)/,'');}
  function formatTomanValue(str){
    var digits=tomanDigits(str);
    if(!digits) return '';
    return toPersianDigits(Number(digits).toLocaleString('en-US'))+' تومان';
  }
  function rawTomanValue(id){var el=document.getElementById(id); return el?tomanDigits(el.value):'';}
  function bindTomanInputs(){
    ['price','rentAmount'].forEach(function(id){
      var el=document.getElementById(id); if(!el) return;
      el.addEventListener('input',function(){
        var formatted=formatTomanValue(el.value);
        el.value=formatted;
        try{el.setSelectionRange(el.value.length,el.value.length);}catch(e){}
      });
      el.addEventListener('blur',function(){el.value=formatTomanValue(el.value);});
    });
  }
  function recordOwner(){
    var b=load(behaviorKey); if(!b.firstSignal){b.firstSignal='owner';b.firstAt=Date.now();}
    b.owner=Number(b.owner||0)+1; b.lastSignal='owner'; b.lastAt=Date.now();
    if(Number(b.buyer||0)>0) b.role='owner_buyer'; else if(Number(b.tenant||0)>0) b.role='owner_tenant'; else b.role='owner';
    save(behaviorKey,b);
    var p=load(profileKey); if(p.roleAuto !== false){p.role=b.role;p.roleAuto=true;save(profileKey,p);}
  }
  function updateDealFields(){
    var type=document.getElementById('dealType').value;
    var isRent=type==='رهن‌واجاره';
    var priceLabel=document.getElementById('priceLabel');
    var price=document.getElementById('price');
    var priceErr=document.getElementById('priceErr');
    var rentField=document.getElementById('rentAmountField');
    if(priceLabel){priceLabel.textContent=isRent?'مبلغ ودیعه':'قیمت کل';}
    if(price){price.placeholder=isRent?'مثلاً ۸۰۰,۰۰۰,۰۰۰ تومان':'مثلاً ۶,۰۰۰,۰۰۰,۰۰۰ تومان';}
    if(priceErr){priceErr.textContent=isRent?'مبلغ ودیعه را وارد کنید.':'قیمت کل را وارد کنید.';}
    if(rentField){rentField.style.display=isRent?'block':'none';}
  }
  document.querySelectorAll('.type-chip').forEach(function(btn){
    btn.addEventListener('click',function(){document.querySelectorAll('.type-chip').forEach(function(x){x.classList.remove('active')});btn.classList.add('active');document.getElementById('dealType').value=btn.dataset.type;updateDealFields();});
  });
  updateDealFields();
  bindTomanInputs();
  var preview=document.getElementById('previewRow');
  var selectedThumb='';
  document.getElementById('images').addEventListener('change',function(){
    preview.innerHTML=''; selectedThumb='';
    Array.prototype.slice.call(this.files||[],0,5).forEach(function(file,idx){
      var reader=new FileReader();
      reader.onload=function(e){
        if(idx===0){
          var thumbImg=new Image();
          thumbImg.onload=function(){
            try{
              var max=720, w=thumbImg.width, h=thumbImg.height, ratio=Math.min(1,max/Math.max(w,h));
              var canvas=document.createElement('canvas'); canvas.width=Math.round(w*ratio); canvas.height=Math.round(h*ratio);
              var ctx=canvas.getContext('2d'); ctx.drawImage(thumbImg,0,0,canvas.width,canvas.height);
              selectedThumb=canvas.toDataURL('image/jpeg',0.72);
            }catch(err){selectedThumb='';}
          };
          thumbImg.src=e.target.result;
        }
        var img=document.createElement('img');img.src=e.target.result;preview.appendChild(img)
      };
      reader.readAsDataURL(file);
    });
  });
  function val(id){return document.getElementById(id).value.trim();}
  function showErr(id,show){document.getElementById(id).style.display=show?'block':'none';}
  document.getElementById('propertyForm').addEventListener('submit',function(e){
    e.preventDefault();
    var ok=true; [['title','titleErr'],['phase','phaseErr'],['area','areaErr']].forEach(function(pair){var bad=!val(pair[0]);showErr(pair[1],bad); if(bad) ok=false;});
    var priceBad=!rawTomanValue('price'); showErr('priceErr',priceBad); if(priceBad) ok=false;
    var isRent=val('dealType')==='رهن‌واجاره';
    var rentBad=isRent && !rawTomanValue('rentAmount');
    var rentErr=document.getElementById('rentAmountErr'); if(rentErr) rentErr.style.display=rentBad?'block':'none';
    if(rentBad) ok=false;
    if(!ok) return;
    var items=load('sadafSubmittedProperties'); if(!Array.isArray(items)) items=[];
    var now=new Date().toISOString();
    var item={
      id:'SP-'+Date.now(),
      createdAt:now,
      updatedAt:now,
      status:'در انتظار بررسی اطلاعات ملک',
      adStatus:'review',
      expertStage:2,
      expertStatus:'در انتظار بررسی اطلاعات ملک',
      visitStatus:'در انتظار هماهنگی بازدید',
      documentsStatus:'missing',
      settlementStatus:'open',
      isActive:true,
      dealType:val('dealType'),title:val('title'),phase:val('phase'),propertyType:val('propertyType'),area:val('area'),rooms:val('rooms'),parking:val('parking'),floor:val('floor'),price:formatTomanValue(document.getElementById('price').value),priceRaw:rawTomanValue('price'),rentAmount:formatTomanValue(document.getElementById('rentAmount').value),rentAmountRaw:rawTomanValue('rentAmount'),address:val('address'),description:val('description'),ownerName:val('ownerName'),ownerMobile:val('ownerMobile'),
      thumbnail:selectedThumb||''
    };
    items.unshift(item); save('sadafSubmittedProperties',items); localStorage.setItem('sadafLastPropertyId',item.id); recordOwner();
    var toast=document.getElementById('toast'); toast.classList.add('show');
    setTimeout(function(){window.location.href='expert-status.html';},850);
  });
})();


(function(){
  var btn=document.querySelector('.topbar .lux-menu-btn');
  var drawer=document.getElementById('homeMenuDrawer');
  if(!btn || !drawer) return;
  var closers=document.querySelectorAll('[data-home-menu-close]');
  function openMenu(){
    document.body.classList.add('home-menu-open');
    btn.setAttribute('aria-expanded','true');
    drawer.setAttribute('aria-hidden','false');
  }
  function closeMenu(){
    document.body.classList.remove('home-menu-open');
    btn.setAttribute('aria-expanded','false');
    drawer.setAttribute('aria-hidden','true');
  }
  btn.addEventListener('click',function(e){e.preventDefault();document.body.classList.contains('home-menu-open')?closeMenu():openMenu();});
  closers.forEach(function(el){el.addEventListener('click',closeMenu);});
  drawer.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeMenu);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape') closeMenu();});
})();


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
