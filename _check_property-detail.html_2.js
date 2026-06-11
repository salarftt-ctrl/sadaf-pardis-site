
(function(){
  var KEY='sadafFavoriteListings';
  function read(){try{var data=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(data)?data:[];}catch(e){return []}}
  function write(items){try{localStorage.setItem(KEY,JSON.stringify(items));}catch(e){}}
  function exists(items,id){return items.some(function(x){return String(x&&x.id)===String(id);});}
  function setState(btn,saved){
    if(!btn) return;
    btn.classList.toggle('saved',!!saved);
    btn.setAttribute('aria-pressed',saved?'true':'false');
    btn.setAttribute('aria-label',(saved?'حذف از علاقه‌مندی‌ها: ':'افزودن به علاقه‌مندی‌ها: ')+(btn.dataset.favTitle||'فایل'));
  }
  function itemFrom(btn){
    return {
      id:btn.dataset.favId,title:btn.dataset.favTitle,img:btn.dataset.favImg,href:btn.dataset.favHref,
      transaction:btn.dataset.favTransaction,area:Number(btn.dataset.favArea||0),priceNum:Number(btn.dataset.favPriceNum||0),
      price:btn.dataset.favPrice,location:btn.dataset.favLocation,meta:(btn.dataset.favMeta||'').split('|').filter(Boolean),savedAt:Date.now()
    };
  }
  function toast(text){
    var old=document.querySelector('.sadaf-fav-toast'); if(old) old.remove();
    var el=document.createElement('div'); el.className='sadaf-fav-toast'; el.textContent=text; document.body.appendChild(el);
    requestAnimationFrame(function(){el.classList.add('show');});
    setTimeout(function(){el.classList.remove('show');setTimeout(function(){el.remove();},240);},1400);
  }
  function refresh(){var btn=document.querySelector('.detail-fav-btn'); if(btn) setState(btn,exists(read(),btn.dataset.favId));}
  document.addEventListener('click',function(e){
    var btn=e.target.closest('.detail-fav-btn'); if(!btn) return;
    e.preventDefault(); e.stopPropagation();
    var items=read(), id=btn.dataset.favId;
    if(exists(items,id)){items=items.filter(function(x){return String(x&&x.id)!==String(id);}); write(items); if(typeof adStatsChange==='function') adStatsChange(id,'favs',-1); setState(btn,false); toast('از علاقه‌مندی‌ها حذف شد');}
    else{items.unshift(itemFrom(btn)); write(items); if(typeof adStatsChange==='function') adStatsChange(id,'favs',1); setState(btn,true); toast('به علاقه‌مندی‌ها اضافه شد');}
  },true);
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',refresh); else refresh();
  window.addEventListener('storage',function(e){if(e.key===KEY) refresh();});
})();
