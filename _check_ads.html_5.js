
(function(){
  var KEY='sadafCompareListings', MAX=3;
  function read(){try{var d=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(d)?d:[];}catch(e){return [];}}
  function write(items){try{localStorage.setItem(KEY,JSON.stringify(items.slice(0,MAX)));}catch(e){}}
  function changeAdStat(id,field,delta){
    id=String(id||''); if(!id) return;
    try{var d=JSON.parse(localStorage.getItem('sadafAdStats')||'{}'); if(!d||typeof d!=='object') d={}; var rec=d[id]||{}; rec[field]=Math.max(0,Number(rec[field]||0)+Number(delta||0)); rec.updatedAt=new Date().toISOString(); d[id]=rec; localStorage.setItem('sadafAdStats',JSON.stringify(d));
      var arr=JSON.parse(localStorage.getItem('sadafSubmittedProperties')||'[]'); if(Array.isArray(arr)){arr=arr.map(function(x){if(x&&String(x.id)===id){x[field]=rec[field];x.stats=Object.assign({},x.stats||{},rec);}return x;});localStorage.setItem('sadafSubmittedProperties',JSON.stringify(arr));}
    }catch(e){}
  }
  function canUseCompare(){return localStorage.getItem('sadafCustomerLoggedIn')==='1';}
  function toast(text){var old=document.querySelector('.sadaf-fav-toast');if(old) old.remove();var el=document.createElement('div');el.className='sadaf-fav-toast';el.textContent=text;document.body.appendChild(el);requestAnimationFrame(function(){el.classList.add('show');});setTimeout(function(){el.classList.remove('show');setTimeout(function(){el.remove();},260);},1500);}
  function escAttr(v){return String(v||'').replace(/"/g,'&quot;');}
  function normalizeNumber(v){return Number(String(v||'').replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d);}).replace(/[^0-9]/g,''))||0;}
  function cardId(card){var fav=card.querySelector('.featured-fav-btn');return (fav&&fav.dataset.favId)||card.getAttribute('data-id')||((card.querySelector('h3')||{}).textContent||'file').trim().replace(/\s+/g,'-');}
  function metaFrom(card){return Array.prototype.slice.call(card.querySelectorAll('.spec-bar span')).map(function(x){return x.textContent.trim();}).filter(Boolean);}
  function itemFrom(card){
    var fav=card.querySelector('.featured-fav-btn');
    var link=card.querySelector('.featured-image-link,.featured-detail-btn');
    var img=card.querySelector('.listing-image,img');
    var title=(card.querySelector('h3')||{}).textContent||'فایل صدف';
    var location=(card.querySelector('.location')||{}).textContent||card.getAttribute('data-phase')||'پردیس';
    var priceEl=card.querySelector('.price strong,.ad-price');
    var meta=(fav&&fav.dataset.favMeta?fav.dataset.favMeta.split('|').filter(Boolean):metaFrom(card));
    return {
      id:cardId(card),
      title:(fav&&fav.dataset.favTitle)||title.trim(),
      img:(fav&&fav.dataset.favImg)||(img?img.getAttribute('src'):''),
      href:(fav&&fav.dataset.favHref)||(link?link.getAttribute('href'):'property-detail.html'),
      transaction:(fav&&fav.dataset.favTransaction)||card.dataset.transaction||'',
      area:normalizeNumber((fav&&fav.dataset.favArea)||card.dataset.area||meta.join(' ')),
      priceNum:normalizeNumber((fav&&fav.dataset.favPriceNum)||card.dataset.price||''),
      price:(fav&&fav.dataset.favPrice)||(priceEl?priceEl.textContent.trim():'قیمت ثبت نشده'),
      location:(fav&&fav.dataset.favLocation)||location.trim(),
      meta:meta,
      addedAt:Date.now()
    };
  }
  function makeBtn(){var btn=document.createElement('button');btn.type='button';btn.className='featured-compare-btn';btn.setAttribute('aria-label','افزودن به مقایسه');btn.setAttribute('title','افزودن به مقایسه');btn.innerHTML='<svg viewBox="0 0 24 24"><path d="M5 5h6v14H5z"></path><path d="M13 8h6v11h-6z"></path></svg><span>مقایسه</span>';return btn;}
  function ensureButtons(){
    if(!canUseCompare()){document.querySelectorAll('.featured-compare-btn').forEach(function(btn){btn.remove();});return;}
    document.querySelectorAll('.ads-featured-card').forEach(function(card){
      if(card.querySelector('.featured-compare-btn')) return;
      var wrap=card.querySelector('.featured-image-wrap,.ad-image-wrap');
      if(!wrap) return;
      wrap.appendChild(makeBtn());
    });
  }
  function refresh(){
    ensureButtons();
    var ids=read().map(function(x){return String(x&&x.id);});
    document.querySelectorAll('.ads-featured-card').forEach(function(card){
      var btn=card.querySelector('.featured-compare-btn');if(!btn)return;
      var selected=ids.indexOf(String(cardId(card)))>-1;
      btn.classList.toggle('selected',selected);
      btn.setAttribute('aria-label',selected?'حذف از مقایسه':'افزودن به مقایسه');
      btn.setAttribute('title',selected?'حذف از مقایسه':'افزودن به مقایسه');
    });
  }
  document.addEventListener('click',function(e){
    var btn=e.target.closest('.featured-compare-btn');if(!btn)return;
    e.preventDefault();e.stopPropagation();
    if(!canUseCompare()){toast('برای استفاده از مقایسه، ابتدا وارد پروفایل مشتری شوید');return;}
    var card=btn.closest('.ads-featured-card');if(!card)return;
    var item=itemFrom(card), items=read();
    var exists=items.some(function(x){return String(x&&x.id)===String(item.id);});
    if(exists){items=items.filter(function(x){return String(x&&x.id)!==String(item.id);});write(items);changeAdStat(item.id,'cmp',-1);toast('از مقایسه حذف شد');}
    else{if(items.length>=MAX){toast('حداکثر ۳ فایل را مقایسه کنید');return;}items.unshift(item);write(items);changeAdStat(item.id,'cmp',1);toast('به مقایسه اضافه شد');}
    refresh();
  },true);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refresh);else refresh();
  window.addEventListener('storage',function(e){if(e.key===KEY||e.key==='sadafCustomerLoggedIn')refresh();});
})();
