
(function(){
  var META_KEY='sadafDocumentsData';
  var DB_NAME='sadafDocumentsDB';
  var STORE='files';
  var docs=[
    {id:'ownership',title:'سند یا مدرک مالکیت',desc:'مدرک اصلی برای تکمیل پرونده و شروع بررسی ملک.',required:true},
    {id:'national',title:'تصویر کارت ملی مالک',desc:'اختیاری؛ برای کامل‌تر شدن پرونده مالک.',required:false},
    {id:'permit',title:'مدارک تکمیلی ملک',desc:'پایان‌کار، وکالت‌نامه یا مدارک دیگر در صورت نیاز.',required:false}
  ];
  var contracts=[
    {id:'c-1007',title:'قرارداد نمونه فروش',meta:'قابل مشاهده و دانلود',body:'قرارداد نمونه فروش ملک\n\nمالک: نمونه\nخریدار: نمونه\nملک: واحد مسکونی پردیس\n\nاین فایل برای نمایش مسیر قرارداد داخل سایت ساخته شده است.'},
    {id:'r-221',title:'رسید پرداخت کمیسیون',meta:'قابل مشاهده و دانلود',body:'رسید نمونه پرداخت\n\nبابت: کمیسیون و خدمات ملکی\nوضعیت: ثبت‌شده\n\nاین فایل برای نمایش مسیر رسید داخل سایت ساخته شده است.'}
  ];
  function pd(v){return String(v||0).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}
  function esc(s){return String(s||'').replace(/[&<>\"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function formatSize(bytes){
    bytes=Number(bytes||0);
    if(bytes<1024) return pd(bytes)+' بایت';
    if(bytes<1024*1024) return pd(Math.round(bytes/1024))+' کیلوبایت';
    return pd((bytes/1024/1024).toFixed(1))+' مگابایت';
  }
  function loadMeta(){try{return JSON.parse(localStorage.getItem(META_KEY)||'{}')||{};}catch(e){return {};}}
  function saveMeta(data){try{localStorage.setItem(META_KEY,JSON.stringify(data));}catch(e){alert('حافظه مرورگر برای ذخیره اطلاعات مدارک کافی نیست.');}}
  function openDB(){
    return new Promise(function(resolve,reject){
      var req=indexedDB.open(DB_NAME,1);
      req.onupgradeneeded=function(){var db=req.result;if(!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);};
      req.onsuccess=function(){resolve(req.result);};
      req.onerror=function(){reject(req.error);};
    });
  }
  function putFile(id,file){
    return openDB().then(function(db){return new Promise(function(resolve,reject){
      var tx=db.transaction(STORE,'readwrite'); tx.objectStore(STORE).put(file,id);
      tx.oncomplete=function(){db.close();resolve();}; tx.onerror=function(){db.close();reject(tx.error);};
    });});
  }
  function getFile(id){
    return openDB().then(function(db){return new Promise(function(resolve,reject){
      var tx=db.transaction(STORE,'readonly'); var req=tx.objectStore(STORE).get(id);
      req.onsuccess=function(){resolve(req.result||null);}; req.onerror=function(){reject(req.error);};
      tx.oncomplete=function(){db.close();};
    });});
  }
  function deleteFile(id){
    return openDB().then(function(db){return new Promise(function(resolve,reject){
      var tx=db.transaction(STORE,'readwrite'); tx.objectStore(STORE).delete(id);
      tx.oncomplete=function(){db.close();resolve();}; tx.onerror=function(){db.close();reject(tx.error);};
    });});
  }
  function statusOf(doc,meta){var item=meta[doc.id]; if(item&&item.fileName) return item.status||'pending'; return doc.required?'missing':'optional';}
  function statusLabel(st){return st==='ok'?'تأیید شده':(st==='pending'?'ارسال شد':'ارسال نشده');}
  function statusClass(st){return st==='ok'?'status-ok':(st==='pending'?'status-pending':'status-missing');}
  function icon(){return '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6"/></svg>';}
  function renderDocs(){
    var meta=loadMeta(), list=document.getElementById('documentsList');
    var uploaded=0,pending=0,missing=0;
    list.innerHTML=docs.map(function(d){
      var item=meta[d.id]||{}, st=statusOf(d,meta);
      if(item.fileName) uploaded++;
      if(st==='pending') pending++;
      if(st==='missing') missing++;
      var fileLine=item.fileName?('فایل: '+esc(item.fileName)+' · '+formatSize(item.size)+' · '+pd(new Date(item.uploadedAt).toLocaleDateString('fa-IR'))):'';
      return '<article class="doc-card" data-id="'+esc(d.id)+'"><div class="doc-row"><div class="doc-icon">'+icon()+'</div><div class="doc-main"><strong>'+esc(d.title)+(d.required?' <span style="color:#b05a28">*</span>':'')+'</strong><small>'+esc(d.desc)+'</small></div><span class="doc-status '+statusClass(st)+'">'+statusLabel(st)+'</span></div><div class="doc-file-name '+(item.fileName?'show':'')+'">'+fileLine+'</div><div class="doc-actions"><label class="doc-btn primary">'+(item.fileName?'تغییر فایل':'ارسال مدرک')+'<input type="file" accept="image/*,.pdf" hidden data-upload="'+esc(d.id)+'"></label><button class="doc-btn" type="button" data-preview="'+esc(d.id)+'" '+(item.fileName?'':'disabled style="opacity:.45"')+'>مشاهده</button><button class="doc-btn '+(item.fileName?'danger':'')+'" type="button" data-remove="'+esc(d.id)+'">'+(item.fileName?'حذف':'جزئیات')+'</button></div></article>';
    }).join('');
    document.getElementById('uploadedCount').textContent=pd(uploaded);
    document.getElementById('pendingCount').textContent=pd(pending);
    document.getElementById('missingCount').textContent=pd(missing);
  }
  function renderContracts(){
    var list=document.getElementById('contractsList');
    list.innerHTML=contracts.map(function(c){return '<a href="#" class="contract-card" data-contract="'+esc(c.id)+'"><div class="doc-icon">'+icon()+'</div><div><strong>'+esc(c.title)+'</strong><small>'+esc(c.meta)+'</small></div><span>‹</span></a>';}).join('');
  }
  function showModal(title,desc,html,downloadFn){
    document.getElementById('modalTitle').textContent=title;
    document.getElementById('modalDesc').textContent=desc;
    var body=document.getElementById('modalBody'); body.innerHTML=html;
    document.getElementById('previewModal').classList.add('show');
    document.getElementById('previewModal').setAttribute('aria-hidden','false');
    document.getElementById('downloadContract').onclick=downloadFn||function(){};
  }
  function openUploaded(id){
    var meta=loadMeta(), item=meta[id]; if(!item||!item.fileName) return;
    getFile(id).then(function(file){
      if(!file){alert('فایل در حافظه مرورگر پیدا نشد. دوباره آپلود کنید.');return;}
      var url=URL.createObjectURL(file);
      var html='';
      if((file.type||'').indexOf('image/')===0){html='<img src="'+url+'" alt="'+esc(item.fileName)+'" style="width:100%;border-radius:14px;display:block">';}
      else if(file.type==='application/pdf'){html='<iframe src="'+url+'" style="width:100%;height:320px;border:0;border-radius:14px;background:#fff"></iframe>';}
      else {html='<p>پیش‌نمایش این نوع فایل در مرورگر پشتیبانی نمی‌شود، اما دانلود آن فعال است.</p>';}
      showModal(item.fileName, 'حجم: '+formatSize(item.size), html, function(){var a=document.createElement('a');a.href=url;a.download=item.fileName;document.body.appendChild(a);a.click();a.remove();});
    }).catch(function(){alert('خطا در باز کردن فایل.');});
  }
  function openContract(id){
    var c=contracts.find(function(x){return x.id===id;}); if(!c) return;
    showModal(c.title,c.meta,esc(c.body).replace(/\n/g,'<br>'),function(){
      var blob=new Blob([c.body],{type:'text/plain;charset=utf-8'}); var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=c.id+'.txt'; document.body.appendChild(a); a.click(); setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},100);
    });
  }
  document.addEventListener('change',function(e){
    var input=e.target.closest('input[data-upload]'); if(!input||!input.files||!input.files[0]) return;
    var file=input.files[0], id=input.getAttribute('data-upload');
    if(file.size>12*1024*1024){alert('حجم فایل زیاد است. لطفاً فایلی کمتر از ۱۲ مگابایت انتخاب کنید.'); input.value=''; return;}
    putFile(id,file).then(function(){
      var meta=loadMeta(); meta[id]={fileName:file.name,type:file.type,size:file.size,uploadedAt:new Date().toISOString(),status:'pending'}; saveMeta(meta); renderDocs();
    }).catch(function(){alert('ذخیره فایل انجام نشد. مرورگر یا فضای ذخیره‌سازی را بررسی کنید.');});
  });
  document.addEventListener('click',function(e){
    var prev=e.target.closest('[data-preview]'); if(prev){openUploaded(prev.getAttribute('data-preview'));return;}
    var rm=e.target.closest('[data-remove]');
    if(rm){
      var id=rm.getAttribute('data-remove'), meta=loadMeta();
      if(meta[id]&&meta[id].fileName){
        if(confirm('این مدرک حذف شود؟')){deleteFile(id).then(function(){delete meta[id]; saveMeta(meta); renderDocs();});}
      } else {alert('هنوز فایلی برای این مورد ارسال نشده است.');}
      return;
    }
    var contract=e.target.closest('[data-contract]'); if(contract){e.preventDefault(); openContract(contract.getAttribute('data-contract'));}
  });
  document.getElementById('closeModal').addEventListener('click',function(){document.getElementById('previewModal').classList.remove('show');document.getElementById('previewModal').setAttribute('aria-hidden','true');});
  document.getElementById('previewModal').addEventListener('click',function(e){if(e.target.id==='previewModal') document.getElementById('closeModal').click();});
  renderDocs(); renderContracts();
})();
