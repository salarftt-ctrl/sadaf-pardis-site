
(function(){
  var STORE_KEY='sadafSubmittedProperties';
  var list=document.getElementById('adsList');
  if(!list) return;

  function readSubmitted(){
    try{var data=JSON.parse(localStorage.getItem(STORE_KEY)||'[]');return Array.isArray(data)?data:[];}catch(e){return [];}
  }
  function esc(v){
    return String(v==null?'':v).replace(/[&<>"']/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch];});
  }
  function rawNum(v){return Number(String(v||'').replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d);}).replace(/[^0-9]/g,''))||0;}
  function normDeal(v){
    v=String(v||'');
    return (v.indexOf('رهن')>-1 || v.indexOf('اجاره')>-1) ? 'رهن‌واجاره' : 'خرید';
  }
  function dealBadge(v){return normDeal(v)==='رهن‌واجاره' ? 'رهن و اجاره' : 'فروش';}
  function priceLabel(item){return normDeal(item.dealType)==='رهن‌واجاره' ? 'ودیعه' : 'قیمت کل';}
  function priceText(item){
    if(normDeal(item.dealType)==='رهن‌واجاره') return item.rentAmount || item.price || 'قیمت ثبت نشده';
    return item.price || 'قیمت ثبت نشده';
  }
  function priceNumber(item){
    if(normDeal(item.dealType)==='رهن‌واجاره') return Number(item.rentAmountRaw||0) || rawNum(item.rentAmount) || Number(item.priceRaw||0) || rawNum(item.price);
    return Number(item.priceRaw||0) || rawNum(item.price);
  }
  function toFaDigits(v){return String(v==null?'':v).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}
  function publishTimeText(item){
    var raw=item.publishedAt || item.createdAt || item.updatedAt || '';
    var d=raw?new Date(raw):null;
    if(!d || isNaN(d.getTime())) return 'زمان انتشار: تازه منتشر شده';
    var now=new Date();
    var sameDay=d.toDateString()===now.toDateString();
    var time=toFaDigits(d.toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'}));
    if(sameDay) return 'زمان انتشار: امروز، ساعت '+time;
    var date=toFaDigits(d.toLocaleDateString('fa-IR',{month:'long',day:'numeric'}));
    return 'زمان انتشار: '+date+'، ساعت '+time;
  }
  function roomText(value){
    var text=String(value||'').trim();
    if(!text) return '';
    if(text.indexOf('خواب')>-1) return text;
    return text+' خواب';
  }
  function phaseText(value){
    var text=String(value||'').trim();
    if(!text) return 'پردیس';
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
  function meta(item){
    return [phaseText(item.phase), item.propertyType||'ملک', (item.area?item.area+' متر':''), roomText(item.rooms), parkingText(item.parking)].filter(Boolean);
  }
  function makeCard(item){
    var id=String(item.id||('SP-'+Date.now()));
    var title=item.title||'آگهی جدید صدف';
    var phase=item.phase||'پردیس';
    var displayPhase=phaseText(phase);
    var type=item.propertyType||'ملک';
    var area=String(item.area||'');
    var rooms=String(item.rooms||'');
    var parking=parkingText(item.parking);
    var deal=normDeal(item.dealType);
    var price=priceText(item);
    var pnum=priceNumber(item);
    var img=item.thumbnail||'ad1.jpg';
    var href='property-detail.html?id='+encodeURIComponent(id);
    var m=meta(item);
    var hook=item.advisorValue || item.description || 'فایل تازه منتشرشده در صدف پردیس';
    var code=id.replace(/^SP-/,'');
    return '<article class="ad-card ads-featured-card luxury-property-card sadaf-live-ad" data-id="'+esc(id)+'" data-area="'+esc(area)+'" data-phase="'+esc(phase)+'" data-price="'+esc(pnum)+'" data-transaction="'+esc(deal)+'" data-type="'+esc(type)+'">'+
      '<div class="featured-image-wrap">'+
        '<a aria-label="مشاهده '+esc(title)+'" class="featured-image-link" href="'+esc(href)+'">'+
          '<img alt="'+esc(title)+'" class="listing-image" src="'+esc(img)+'"/>'+
          '<span class="tag '+(deal==='رهن‌واجاره'?'rent':'sale')+'">'+esc(dealBadge(deal))+'</span>'+
        '</a>'+
        '<button aria-label="افزودن '+esc(title)+' به علاقه‌مندی‌ها" class="featured-fav-btn" data-fav-area="'+esc(area)+'" data-fav-href="'+esc(href)+'" data-fav-id="'+esc(id)+'" data-fav-img="'+esc(img)+'" data-fav-location="'+esc(displayPhase)+'" data-fav-meta="'+esc(m.join('|'))+'" data-fav-price="'+esc(price)+'" data-fav-price-num="'+esc(pnum)+'" data-fav-title="'+esc(title)+'" data-fav-transaction="'+esc(deal)+'" type="button"><svg viewBox="0 0 24 24"><path d="M12 20.8s-7.8-4.7-7.8-10.7A4.9 4.9 0 0 1 12 6a4.9 4.9 0 0 1 7.8 4.1c0 6-7.8 10.7-7.8 10.7z"></path></svg></button>'+
      '</div>'+
      '<div class="listing-body">'+
        '<div class="featured-card-head"><h3>'+esc(title)+'</h3><span class="location">'+esc(displayPhase)+'</span></div>'+
        '<div class="meta spec-bar">'+m.slice(1).map(function(x){return '<span>'+esc(x)+'</span>';}).join('')+'</div>'+
        '<p class="featured-hook">'+esc(hook)+'</p>'+
        '<div class="ad-publish-time">'+esc(publishTimeText(item))+'</div>'+
        '<div class="price"><small>'+esc(priceLabel(item))+'</small><strong>'+esc(price)+'</strong></div>'+
        '<div class="ads-card-foot"><span class="ad-code">کد '+esc(code)+'</span><a class="featured-detail-btn" href="'+esc(href)+'">مشاهده فایل</a></div>'+
      '</div>'+
    '</article>';
  }
  function addPublishTimesToStaticCards(){
    Array.prototype.forEach.call(list.querySelectorAll('.ads-featured-card'),function(card){
      if(card.querySelector('.ad-publish-time')) return;
      var price=card.querySelector('.price');
      if(!price) return;
      var line=document.createElement('div');
      line.className='ad-publish-time';
      line.textContent='زمان انتشار: امروز';
      price.parentNode.insertBefore(line,price);
    });
  }
  function renderSubmittedAds(){
    var items=readSubmitted().filter(function(item){
      if(!item || item.isActive===false) return false;
      var isAdvisor = item.source==='advisor' || item.createdByRole==='advisor' || item.fromAdvisor===true || item.advisorPanel===true;
      var isPublished = String(item.adStatus||'')==='published' || item.isPublicAd===true;
      return isAdvisor && isPublished;
    });
    var existing={};
    Array.prototype.forEach.call(list.querySelectorAll('[data-id], .featured-fav-btn[data-fav-id]'),function(el){
      var id=el.getAttribute('data-id') || el.getAttribute('data-fav-id');
      if(id) existing[String(id)]=true;
    });
    var html='';
    items.forEach(function(item){var id=String(item.id||''); if(id && !existing[id]){html+=makeCard(item); existing[id]=true;}});
    if(html){list.insertAdjacentHTML('afterbegin',html);}
    addPublishTimesToStaticCards();
    if(window.SadafAdsFilter && typeof window.SadafAdsFilter.apply==='function') window.SadafAdsFilter.apply();
    document.dispatchEvent(new CustomEvent('sadaf:ads-updated'));
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',renderSubmittedAds); else renderSubmittedAds();
  window.addEventListener('storage',function(e){if(e.key===STORE_KEY) renderSubmittedAds();});
})();
