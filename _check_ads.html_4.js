
(function(){
  var KEY='sadafFavoriteListings';
  function read(){try{var data=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(data)?data:[];}catch(e){return [];}}
  function write(items){try{localStorage.setItem(KEY,JSON.stringify(items));}catch(e){}}
  function changeAdStat(id,field,delta){
    id=String(id||''); if(!id) return;
    try{var d=JSON.parse(localStorage.getItem('sadafAdStats')||'{}'); if(!d||typeof d!=='object') d={}; var rec=d[id]||{}; rec[field]=Math.max(0,Number(rec[field]||0)+Number(delta||0)); rec.updatedAt=new Date().toISOString(); d[id]=rec; localStorage.setItem('sadafAdStats',JSON.stringify(d));
      var arr=JSON.parse(localStorage.getItem('sadafSubmittedProperties')||'[]'); if(Array.isArray(arr)){arr=arr.map(function(x){if(x&&String(x.id)===id){x[field]=rec[field];x.stats=Object.assign({},x.stats||{},rec);}return x;});localStorage.setItem('sadafSubmittedProperties',JSON.stringify(arr));}
    }catch(e){}
  }
  function byId(items,id){return items.some(function(x){return String(x&&x.id)===String(id);});}
  function setBtn(btn,saved){btn.classList.toggle('saved',!!saved);btn.setAttribute('aria-pressed',saved?'true':'false');btn.setAttribute('aria-label',(saved?'حذف از علاقه‌مندی‌ها: ':'افزودن به علاقه‌مندی‌ها: ')+(btn.dataset.favTitle||'فایل'));}
  function itemFrom(btn){return {id:btn.dataset.favId,title:btn.dataset.favTitle,img:btn.dataset.favImg,href:btn.dataset.favHref,transaction:btn.dataset.favTransaction,area:Number(btn.dataset.favArea||0),priceNum:Number(btn.dataset.favPriceNum||0),price:btn.dataset.favPrice,location:btn.dataset.favLocation,meta:(btn.dataset.favMeta||'').split('|').filter(Boolean),savedAt:Date.now()};}
  function toast(text){var old=document.querySelector('.sadaf-fav-toast');if(old) old.remove();var el=document.createElement('div');el.className='sadaf-fav-toast';el.textContent=text;document.body.appendChild(el);requestAnimationFrame(function(){el.classList.add('show');});setTimeout(function(){el.classList.remove('show');setTimeout(function(){el.remove();},260);},1500);}
  function refresh(){var items=read();document.querySelectorAll('.featured-fav-btn').forEach(function(btn){setBtn(btn,byId(items,btn.dataset.favId));});}
  document.addEventListener('click',function(e){var btn=e.target.closest('.featured-fav-btn');if(!btn) return;e.preventDefault();e.stopPropagation();var items=read(),id=btn.dataset.favId;if(byId(items,id)){items=items.filter(function(x){return String(x&&x.id)!==String(id);});write(items);changeAdStat(id,'favs',-1);setBtn(btn,false);toast('از علاقه‌مندی‌ها حذف شد');}else{items.unshift(itemFrom(btn));write(items);changeAdStat(id,'favs',1);setBtn(btn,true);toast('به علاقه‌مندی‌ها اضافه شد');}},true);
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',refresh); else refresh();
  window.addEventListener('storage',function(e){if(e.key===KEY) refresh();});
})();
