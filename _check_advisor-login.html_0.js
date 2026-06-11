
(function(){
  function cleanDigits(v){return String(v||'').replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d);}).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d);}).replace(/\D/g,'');}
  function normalizePhone(v){var d=cleanDigits(v); if(d.indexOf('0098')===0)d='0'+d.slice(4); if(d.indexOf('98')===0)d='0'+d.slice(2); return d;}
  function showError(msg){var el=document.getElementById('advisorLoginError'); if(el){el.textContent=msg; el.classList.add('show');}}
  function save(key,val){try{localStorage.setItem(key, JSON.stringify(val));}catch(e){}}
  var form=document.getElementById('advisorLoginForm'); if(!form) return;
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var phone=normalizePhone(document.getElementById('advisorPhone').value);
    var code=cleanDigits(document.getElementById('advisorCode').value);
    if(!/^09\d{9}$/.test(phone)){showError('شماره موبایل مشاور را درست وارد کنید؛ مثلاً 09123456789');return;}
    if(code.length<4){showError('کد ورود باید حداقل ۴ رقم باشد. برای تست می‌توانید 1234 بزنید.');return;}
    var advisor={role:'advisor',roleAuto:false,advisorLoggedIn:true,advisorPhone:phone,phone:phone,name:'مشاور صدف',updatedAt:Date.now()};
    save('sadafUserProfile', advisor);
    try{
      localStorage.setItem('sadafUserRole','advisor');
      localStorage.setItem('sadafAdvisorLoggedIn','1');
      localStorage.setItem('sadafAdvisorPhone',phone);
      var advisorPhones=[];
      try{advisorPhones=JSON.parse(localStorage.getItem('sadafAdvisorPhones')||'[]')||[];}catch(e){advisorPhones=[];}
      if(advisorPhones.indexOf(phone)===-1) advisorPhones.push(phone);
      localStorage.setItem('sadafAdvisorPhones',JSON.stringify(advisorPhones));
    }catch(err){}
    window.location.href='advisor-profile.html';
  });
})();
