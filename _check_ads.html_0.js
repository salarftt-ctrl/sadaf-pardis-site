
(function(){
  var params = new URLSearchParams(window.location.search);
  var activeTransaction = params.get('transaction') || 'همه';
  var tabs=Array.prototype.slice.call(document.querySelectorAll('.search-tabs button'));
  var count=document.getElementById('adsCount');
  var empty=document.getElementById('emptyState');
  var list=document.getElementById('adsList');
  var sort=document.getElementById('adsSort');

  function getCards(){
    var root=list || document;
    return Array.prototype.slice.call(root.querySelectorAll('.ad-card, .ads-featured-card, .luxury-property-card'));
  }
  function faDigits(str){
    return String(str||'').replace(/[0-9]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[Number(d)]});
  }
  function setSelect(id, value){
    var el = document.getElementById(id); if(!el || !value) return;
    Array.prototype.forEach.call(el.options,function(o){ if(o.text === value || o.value === value) el.value = o.value; });
  }
  setSelect('filterPhase', params.get('phase'));
  setSelect('filterType', params.get('type'));
  setSelect('filterMeter', params.get('meter'));
  setSelect('filterBudget', params.get('budget'));

  function norm(v){
    return String(v||'')
      .replace(/[ي]/g,'ی').replace(/[ك]/g,'ک')
      .replace(/[۰٠]/g,'0').replace(/[۱١]/g,'1').replace(/[۲٢]/g,'2').replace(/[۳٣]/g,'3').replace(/[۴٤]/g,'4')
      .replace(/[۵٥]/g,'5').replace(/[۶٦]/g,'6').replace(/[۷٧]/g,'7').replace(/[۸٨]/g,'8').replace(/[۹٩]/g,'9')
      .replace(/\s+/g,'').trim();
  }
  function neutral(v){return !v || norm(v).indexOf('همه')===0}
  function sameText(a,b){return norm(a)===norm(b)}
  function numberFromText(v){
    var n=norm(v).replace(/[^0-9]/g,'');
    return n ? Number(n) : 0;
  }
  function cardValue(card,key){
    if(!card) return '';
    if(card.dataset && card.dataset[key]) return card.dataset[key];
    var fav=card.querySelector('[data-fav-'+key+']');
    if(fav) return fav.getAttribute('data-fav-'+key) || '';
    var favBtn=card.querySelector('[data-fav-meta]');
    var meta=favBtn ? (favBtn.getAttribute('data-fav-meta')||'') : '';
    if(meta){
      var parts=meta.split('|').map(function(x){return x.trim();});
      if(key==='phase') return parts.find(function(x){return norm(x).indexOf('فاز')>-1;}) || '';
      if(key==='type') return parts.find(function(x){return /آپارتمان|ویلایی|ویلا|تجاری|اداری|زمین/.test(x);}) || '';
      if(key==='area') return numberFromText(parts.find(function(x){return norm(x).indexOf('متر')>-1;}) || '');
    }
    if(key==='price'){
      var priceEl=card.querySelector('[data-fav-price-num], .price strong, .ad-price');
      return priceEl ? (priceEl.getAttribute('data-fav-price-num') || numberFromText(priceEl.textContent)) : '';
    }
    if(key==='transaction'){
      var txt=(card.textContent||'')+' '+(favBtn ? (favBtn.getAttribute('data-fav-transaction')||'') : '');
      if(/رهن|اجاره/.test(txt)) return 'رهن‌واجاره';
      if(/خرید|فروش|قیمت/.test(txt)) return 'خرید';
    }
    return '';
  }
  function transactionOk(cardTransaction, wanted){
    if(sameText(wanted,'همه')) return true;
    var c=norm(cardTransaction);
    var w=norm(wanted);
    if(w.indexOf('خرید')>-1) return c.indexOf('خرید')>-1 || c.indexOf('فروش')>-1;
    if(w.indexOf('رهن')>-1 || w.indexOf('اجاره')>-1) return c.indexOf('رهن')>-1 || c.indexOf('اجاره')>-1;
    return sameText(cardTransaction,wanted);
  }
  function meterOk(label, area){
    area=Number(area||0);
    var l=norm(label);
    if(neutral(label)) return true;
    if(l.indexOf('تا80')>-1) return area<=80;
    if(l.indexOf('80تا120')>-1) return area>=80 && area<=120;
    if(l.indexOf('120تا160')>-1) return area>=120 && area<=160;
    if(l.indexOf('160متربه‌بالا')>-1 || l.indexOf('160متر به بالا'.replace(/\s+/g,''))>-1 || l.indexOf('160بهبالا')>-1) return area>=160;
    return true;
  }
  function budgetOk(label, price){
    price=Number(price||0);
    var l=norm(label);
    if(neutral(label)) return true;
    if(l.indexOf('تا3')>-1) return price<=3000000000;
    if(l.indexOf('3تا5')>-1) return price>=3000000000 && price<=5000000000;
    if(l.indexOf('5تا8')>-1) return price>=5000000000 && price<=8000000000;
    if(l.indexOf('8میلیاردبهبالا')>-1 || l.indexOf('8بهبالا')>-1) return price>=8000000000;
    return true;
  }
  function filter(){
    var phase=document.getElementById('filterPhase').value;
    var type=document.getElementById('filterType').value;
    var meter=document.getElementById('filterMeter').value;
    var budget=document.getElementById('filterBudget').value;
    var shown=0;
    getCards().forEach(function(card){
      var ok=true;
      var cTransaction=cardValue(card,'transaction');
      var cPhase=cardValue(card,'phase');
      var cType=cardValue(card,'type');
      var cArea=cardValue(card,'area');
      var cPrice=cardValue(card,'price');
      if(!transactionOk(cTransaction,activeTransaction)) ok=false;
      if(!neutral(phase) && !sameText(cPhase,phase)) ok=false;
      if(!neutral(type) && !sameText(cType,type)) ok=false;
      if(!meterOk(meter, cArea)) ok=false;
      if(!budgetOk(budget, cPrice)) ok=false;
      card.style.setProperty('display', ok ? 'block' : 'none', 'important');
      card.setAttribute('data-filter-visible', ok ? '1' : '0');
      if(ok) shown++;
    });
    if(count) count.textContent=faDigits(shown)+' آگهی فعال';
    if(empty) empty.style.display=shown?'none':'block';
  }

  tabs.forEach(function(btn){
    var val=btn.dataset.transaction || btn.textContent.trim();
    btn.classList.toggle('active', sameText(val, activeTransaction));
    btn.addEventListener('click',function(){
      activeTransaction=btn.dataset.transaction || btn.textContent.trim();
      tabs.forEach(function(b){b.classList.remove('active')});
      btn.classList.add('active');
      try{
        var url=new URL(window.location.href);
        if(sameText(activeTransaction,'همه')) url.searchParams.delete('transaction');
        else url.searchParams.set('transaction', activeTransaction);
        window.history.replaceState({},'',url.toString());
      }catch(e){}
      filter();
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll('#filterPhase,#filterType,#filterMeter,#filterBudget'), function(sel){
    sel.addEventListener('change',filter);
  });

  var adsSearchBtn=document.getElementById('adsSearchBtn');
  if(adsSearchBtn){
    adsSearchBtn.addEventListener('click',function(){
      filter();
      try{
        var target=document.getElementById('adsList') || document.getElementById('adsCount');
        if(target){target.scrollIntoView({behavior:'smooth',block:'start'});}
      }catch(e){}
    });
  }

  if(sort){
    sort.addEventListener('change',function(){
      var mode=sort.value;
      getCards().sort(function(a,b){
        if(mode==='expensive') return Number(cardValue(b,'price'))-Number(cardValue(a,'price'));
        if(mode==='area') return Number(cardValue(b,'area'))-Number(cardValue(a,'area'));
        return 0;
      }).forEach(function(card){list.appendChild(card)});
      filter();
    });
  }
  if(list && window.MutationObserver){
    new MutationObserver(function(){filter();}).observe(list,{childList:true,subtree:false});
  }
  window.SadafAdsFilter={apply:filter,getCards:getCards,cardValue:cardValue};
  filter();
})();
