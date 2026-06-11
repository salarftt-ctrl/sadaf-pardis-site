
(function(){
  var KEY='sadafCompareListings', MAX=3;
  function read(){try{var d=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(d)?d:[];}catch(e){return []}}
  function write(items){try{localStorage.setItem(KEY,JSON.stringify(items.slice(0,MAX)));}catch(e){}}
  function toast(t){var old=document.querySelector('.sadaf-fav-toast');if(!old){old=document.createElement('div');old.className='sadaf-fav-toast';document.body.appendChild(old);}old.textContent=t;old.classList.add('show');setTimeout(function(){old.classList.remove('show')},1600)}
  function normalizeArea(v){return Number(String(v||'').replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)}).replace(/[^0-9]/g,''))||0;}
  function extract(){
    var h=document.querySelector('.detail-head h1');var price=document.querySelector('.price-spotlight strong');var img=document.querySelector('.hero-img img');
    var meta=Array.prototype.slice.call(document.querySelectorAll('.info-card .meta span')).map(function(x){return x.textContent.trim();}).filter(Boolean);
    var id=(location.search.match(/[?&]id=([^&]+)/)||[])[1]||localStorage.getItem('sadafLastPropertyId')||((h&&h.textContent)||'file').replace(/\s+/g,'-');
    return {id:decodeURIComponent(id),title:h?h.textContent.trim():'فایل صدف',img:img?img.getAttribute('src'):'featured1.jpg',href:'property-detail.html?id='+encodeURIComponent(decodeURIComponent(id)),transaction:(meta.join(' ').indexOf('رهن')>-1||meta.join(' ').indexOf('اجاره')>-1)?'رهن‌واجاره':'خرید',area:normalizeArea(meta.join(' ')),priceNum:0,price:price?price.textContent.trim():'قیمت ثبت نشده',location:meta[0]||'پردیس',meta:meta,addedAt:Date.now()};
  }
  function canUseCompare(){return localStorage.getItem('sadafCustomerLoggedIn')==='1';}
  function refresh(){var btn=document.getElementById('detailCompareBtn');if(!btn)return;if(!canUseCompare()){btn.remove();return;}var item=extract();var selected=read().some(function(x){return String(x&&x.id)===String(item.id)});btn.classList.toggle('selected',selected);var label=selected?'در لیست مقایسه':'افزودن به مقایسه';var sp=btn.querySelector('span');if(sp)sp.textContent=label;btn.setAttribute('aria-label',label);btn.setAttribute('title',label);}
  document.addEventListener('click',function(e){var btn=e.target.closest('#detailCompareBtn');if(!btn)return;e.preventDefault();if(!canUseCompare()){toast('برای استفاده از مقایسه، ابتدا وارد پروفایل مشتری شوید');return;}var item=extract();var items=read();var exists=items.some(function(x){return String(x&&x.id)===String(item.id)});if(exists){items=items.filter(function(x){return String(x&&x.id)!==String(item.id)});write(items);if(typeof adStatsChange==='function') adStatsChange(item.id,'cmp',-1);toast('از مقایسه حذف شد');}else{if(items.length>=MAX){toast('حداکثر ۳ فایل را مقایسه کنید');return;}items.unshift(item);write(items);if(typeof adStatsChange==='function') adStatsChange(item.id,'cmp',1);toast('به مقایسه اضافه شد');}refresh();});
  setTimeout(refresh,120);
})();
