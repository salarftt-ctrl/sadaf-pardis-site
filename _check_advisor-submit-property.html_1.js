
(function(){
  var behaviorKey='sadafUserBehavior', profileKey='sadafProfileData', draftKey='sadafPendingPropertyAfterLogin';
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
  function threeDigitWords(num){
    var ones=['','یک','دو','سه','چهار','پنج','شش','هفت','هشت','نه'];
    var teens=['ده','یازده','دوازده','سیزده','چهارده','پانزده','شانزده','هفده','هجده','نوزده'];
    var tens=['','','بیست','سی','چهل','پنجاه','شصت','هفتاد','هشتاد','نود'];
    var hundreds=['','صد','دویست','سیصد','چهارصد','پانصد','ششصد','هفتصد','هشتصد','نهصد'];
    var n=Number(num)||0, parts=[];
    var h=Math.floor(n/100), r=n%100;
    if(h) parts.push(hundreds[h]);
    if(r>=10 && r<20){parts.push(teens[r-10]);}
    else{var t=Math.floor(r/10), o=r%10; if(t) parts.push(tens[t]); if(o) parts.push(ones[o]);}
    return parts.join(' و ');
  }
  function numberToPersianWords(str){
    var digits=tomanDigits(str);
    if(!digits) return '';
    if(digits.length>18) return 'عدد واردشده خیلی بزرگ است';
    var scales=['','هزار','میلیون','میلیارد','هزار میلیارد','میلیون میلیارد'];
    var groups=[];
    while(digits.length){groups.unshift(digits.slice(-3)); digits=digits.slice(0,-3);}
    var words=[];
    groups.forEach(function(g,i){
      var n=Number(g); if(!n) return;
      var scale=scales[groups.length-1-i]||'';
      words.push(threeDigitWords(n)+(scale?' '+scale:''));
    });
    return words.length?words.join(' و ')+' تومان':'';
  }
  function updateAmountWords(id){
    var el=document.getElementById(id), box=document.getElementById(id+'Words'); if(!el||!box) return;
    var words=numberToPersianWords(el.value);
    box.textContent=words;
    box.classList.toggle('show',!!words);
  }
  function rawTomanValue(id){var el=document.getElementById(id); return el?tomanDigits(el.value):'';}
  function bindTomanInputs(){
    ['price','rentAmount'].forEach(function(id){
      var el=document.getElementById(id); if(!el) return;
      el.addEventListener('input',function(){
        var formatted=formatTomanValue(el.value);
        el.value=formatted;
        updateAmountWords(id);
        try{el.setSelectionRange(el.value.length,el.value.length);}catch(e){}
      });
      el.addEventListener('blur',function(){el.value=formatTomanValue(el.value);updateAmountWords(id);});
      updateAmountWords(id);
    });
  }
  function recordOwner(){
    var isAdvisor=localStorage.getItem('sadafAdvisorLoggedIn')==='1' || localStorage.getItem('sadafUserRole')==='advisor';
    var b=load(behaviorKey);
    if(isAdvisor){
      if(!b.firstSignal){b.firstSignal='advisorAd';b.firstAt=Date.now();}
      b.advisorAd=Number(b.advisorAd||0)+1; b.lastSignal='advisorAd'; b.lastAt=Date.now();
      save(behaviorKey,b);
      return;
    }
    if(!b.firstSignal){b.firstSignal='owner';b.firstAt=Date.now();}
    b.owner=Number(b.owner||0)+1; b.lastSignal='owner'; b.lastAt=Date.now();
    b.role='owner';
    save(behaviorKey,b);
    var p=load(profileKey);
    p.role='owner';
    p.roleAuto=true;
    p.roleSource='property';
    save(profileKey,p);
    localStorage.removeItem('sadafPendingOwnerFlow');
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

  function initFloorStrip(){
    var hidden=document.getElementById('floor');
    var field=document.querySelector('.floor-field');
    var trigger=document.getElementById('floorTrigger');
    var options=document.querySelectorAll('.floor-option');
    if(!hidden || !field || !trigger || !options.length) return;
    function labelFor(value){return value==='همکف' ? 'همکف' : 'طبقه '+toFa(value);}
    function closeList(){field.classList.remove('open'); trigger.setAttribute('aria-expanded','false');}
    function toggleList(){var open=!field.classList.contains('open'); field.classList.toggle('open',open); trigger.setAttribute('aria-expanded',open?'true':'false');}
    function setFloor(value){
      hidden.value=value;
      trigger.textContent=labelFor(value);
      options.forEach(function(btn){btn.classList.toggle('active',btn.getAttribute('data-floor')===value);});
    }
    trigger.addEventListener('click',function(e){e.preventDefault(); toggleList();});
    options.forEach(function(btn){
      btn.addEventListener('click',function(e){e.preventDefault(); setFloor(btn.getAttribute('data-floor')||'همکف'); closeList();});
    });
    document.addEventListener('click',function(e){ if(!field.contains(e.target)) closeList(); });
    setFloor(hidden.value || 'همکف');
  }
  initFloorStrip();
  function val(id){var el=document.getElementById(id);return el?el.value.trim():'';}
  function profileOwner(){var p=load(profileKey);var advisorPhone=String(localStorage.getItem('sadafAdvisorPhone')||p.advisorPhone||p.phone||p.mobile||'').replace(/\D/g,'');return {name:(p.fullname||p.name||p.fullName||''), mobile:(p.mobile||p.phone||''), advisorPhone:advisorPhone};}
  function showErr(id,show){var el=document.getElementById(id); if(el) el.style.display=show?'block':'none';}
  function showPublishValidationSummary(items){
    var box=document.getElementById('publishValidationSummary'); if(!box) return;
    if(!items || !items.length){box.classList.remove('show');box.innerHTML='';return;}
    box.innerHTML='<b>آگهی منتشر نشد؛ این موارد را کامل کنید:</b><span>'+items.join('، ')+'</span>';
    box.classList.add('show');
  }
  function clearPublishValidationOnChange(){
    var form=document.getElementById('propertyForm'); if(!form) return;
    form.addEventListener('input',function(){showPublishValidationSummary([]);},true);
    form.addEventListener('change',function(){showPublishValidationSummary([]);},true);
  }
  clearPublishValidationOnChange();
  function isProfileLoggedIn(){return localStorage.getItem('sadafCustomerLoggedIn')==='1' || localStorage.getItem('sadafAdvisorLoggedIn')==='1';}
  function currentFormData(){return {dealType:val('dealType'),title:val('title'),phase:val('phase'),propertyType:val('propertyType'),area:val('area'),rooms:val('rooms'),parking:val('parking'),floor:val('floor'),price:formatTomanValue(document.getElementById('price').value),priceRaw:rawTomanValue('price'),rentAmount:formatTomanValue(document.getElementById('rentAmount').value),rentAmountRaw:rawTomanValue('rentAmount'),address:'',description:val('description'),advisorValue:val('advisorValue'),thumbnail:selectedThumb||''};}
  function savePropertyData(data){
    var items=load('sadafSubmittedProperties'); if(!Array.isArray(items)) items=[];
    var owner=profileOwner();
    var now=new Date().toISOString();
    var item={
      id:'SP-'+Date.now(),
      createdAt:now,
      publishedAt:now,
      updatedAt:now,
      status:'فعال',
      adStatus:'published',
      expertStage:5,
      expertStatus:'منتشر شده',
      visitStatus:'در انتظار هماهنگی بازدید',
      documentsStatus:'missing',
      settlementStatus:'open',
      isActive:true,
      dealType:data.dealType,title:data.title,phase:data.phase,propertyType:data.propertyType,area:data.area,rooms:data.rooms,parking:data.parking,floor:data.floor,price:data.price,priceRaw:data.priceRaw,rentAmount:data.rentAmount,rentAmountRaw:data.rentAmountRaw,address:data.address,description:data.description,completeText:data.description,advisorValue:data.advisorValue,advisorNote:data.advisorValue,ownerName:owner.name,ownerMobile:owner.mobile,advisorPhone:owner.advisorPhone,createdByRole:'advisor',source:'advisor',fromAdvisor:true,advisorPanel:true,
      thumbnail:data.thumbnail||''
    };
    items.unshift(item); save('sadafSubmittedProperties',items); localStorage.setItem('sadafLastPropertyId',item.id); recordOwner();
    var toast=document.getElementById('toast'); if(toast) toast.classList.add('show');
    setTimeout(function(){window.location.href='property-detail.html?id='+encodeURIComponent(item.id);},850);
  }
  function validatePropertyForm(){
    var ok=true, missing=[];
    [['title','titleErr','عنوان آگهی'],['phase','phaseErr','موقعیت / فاز'],['area','areaErr','متراژ'],['floor','floorErr','طبقه']].forEach(function(pair){
      var bad=!val(pair[0]); showErr(pair[1],bad); if(bad){ok=false; missing.push(pair[2]);}
    });
    var priceBad=!rawTomanValue('price'); showErr('priceErr',priceBad); if(priceBad){ok=false; missing.push(val('dealType')==='رهن‌واجاره'?'مبلغ ودیعه':'قیمت کل');}
    var isRent=val('dealType')==='رهن‌واجاره';
    var rentBad=isRent && !rawTomanValue('rentAmount');
    showErr('rentAmountErr',rentBad);
    if(rentBad){ok=false; missing.push('مبلغ اجاره');}
    showPublishValidationSummary(missing);
    return ok;
  }
  function checkAutoSaveAfterLogin(){
    try{
      var params=new URLSearchParams(location.search);
      if(params.get('autosaveProperty')!=='1' || !isProfileLoggedIn()) return;
      var draft=JSON.parse(localStorage.getItem(draftKey)||'null');
      if(!draft || !draft.title) return;
      localStorage.removeItem(draftKey);
      savePropertyData(draft);
    }catch(e){}
  }
  checkAutoSaveAfterLogin();
  document.getElementById('propertyForm').addEventListener('submit',function(e){
    e.preventDefault();
    if(!validatePropertyForm()) return;
    var data=currentFormData();
    if(!isProfileLoggedIn()){
      try{localStorage.setItem(draftKey,JSON.stringify(data));}catch(err){}
      window.location.href='advisor-login.html?next='+encodeURIComponent('advisor-submit-property.html?autosaveProperty=1');
      return;
    }
    savePropertyData(data);
  });
})();
