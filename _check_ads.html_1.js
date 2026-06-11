
(function(){
  var KEY='sadafUserBehavior';
  var PROFILE_KEY='sadafProfileData';
  function load(key){try{return JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(e){return {};}}
  function save(key,data){try{localStorage.setItem(key,JSON.stringify(data));}catch(e){}}
  function transactionToSignal(value){
    value=String(value||'');
    if(value.indexOf('خرید')>-1 || value.indexOf('فروش')>-1) return 'buyer';
    if(value.indexOf('رهن')>-1 || value.indexOf('اجاره')>-1) return 'tenant';
    return '';
  }
  function deriveRole(data){
    data=data||load(KEY);
    var owner=Number(data.owner||0)>0;
    var buyer=Number(data.buyer||0)>0;
    var tenant=Number(data.tenant||0)>0;
    if(owner && buyer) return 'owner_buyer';
    if(owner && tenant && !buyer) return 'owner_tenant';
    if(owner) return 'owner';
    if(buyer) return 'buyer';
    if(tenant) return 'tenant';
    return '';
  }
  function roleLabel(role){
    return {owner:'مالک',buyer:'خریدار',tenant:'مستأجر',owner_buyer:'مالک / خریدار',owner_tenant:'مالک / مستأجر'}[role] || 'در حال تشخیص';
  }
  function record(signal){
    signal = signal === 'owner' || signal === 'buyer' || signal === 'tenant' ? signal : transactionToSignal(signal);
    if(!signal) return;
    var data=load(KEY);
    if(!data.firstSignal){data.firstSignal=signal;data.firstAt=Date.now();}
    data[signal]=Number(data[signal]||0)+1;
    data.lastSignal=signal;data.lastAt=Date.now();
    data.role=deriveRole(data);
    save(KEY,data);
    var profile=load(PROFILE_KEY);
    profile.role=data.role;
    profile.roleAuto=true;
    save(PROFILE_KEY,profile);
  }
  window.SadafRole={record:record,derive:deriveRole,label:roleLabel,signalFromTransaction:transactionToSignal,load:function(){return load(KEY);}};
  document.addEventListener('click',function(e){
    var submit=e.target.closest('a[href*="submit-property"], a[href*="expert-status"]');
    if(submit && submit.getAttribute('href') && submit.getAttribute('href').indexOf('submit-property')>-1){record('owner');return;}
    var card=e.target.closest('[data-transaction]');
    if(card){record(card.getAttribute('data-transaction'));}
    var control=e.target.closest('[data-filter], [data-transaction]');
    if(control){record(control.getAttribute('data-filter') || control.getAttribute('data-transaction'));}
  },true);
  try{
    var params=new URLSearchParams(window.location.search);
    if(params.get('transaction')) record(params.get('transaction'));
  }catch(e){}
})();
