
(function(){
  var KEY='sadafFavoriteListings';
  function readFavs(){
    try{var d=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(d)?d:[];}catch(e){return [];}
  }
  function updateFavNav(){
    var has=readFavs().length>0;
    document.querySelectorAll('.bottom-nav .nav-item[href*="favorites.html"]').forEach(function(item){
      item.classList.toggle('has-favorites',has);
      if(has){item.setAttribute('aria-label','علاقه‌مندی‌ها؛ فایل ذخیره‌شده دارید');}
      else{item.removeAttribute('aria-label');}
    });
  }
  function delayed(){setTimeout(updateFavNav,80);setTimeout(updateFavNav,260);}
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',updateFavNav); else updateFavNav();
  window.addEventListener('storage',function(e){if(e.key===KEY) updateFavNav();});
  document.addEventListener('click',function(e){
    if(e.target.closest('.featured-fav-btn,.detail-fav-btn,.fav-remove,#clearFavs')) delayed();
  },true);
})();
