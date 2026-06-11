
(function(){
  function load(key){try{return JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(e){return {};}}
  function save(key,data){try{localStorage.setItem(key,JSON.stringify(data));}catch(e){}}
  var modal=document.getElementById('logoutModal');
  var cancelBtn=document.getElementById('logoutCancel');
  var confirmBtn=document.getElementById('logoutConfirm');
  function openModal(e){
    if(e) e.preventDefault();
    if(modal){modal.classList.add('show');modal.setAttribute('aria-hidden','false');}
  }
  function closeModal(){
    if(modal){modal.classList.remove('show');modal.setAttribute('aria-hidden','true');}
  }
  function doLogout(){
    try{
      localStorage.removeItem('sadafAdvisorLoggedIn');
      localStorage.removeItem('sadafAdvisorPhone');
      localStorage.removeItem('sadafCustomerLoggedIn');
      localStorage.removeItem('sadafPendingLogin');
      localStorage.removeItem('sadafLoginSession');
      localStorage.removeItem('sadafProfileLoggedIn');
      localStorage.removeItem('sadafUserRole');
      var userProfile=load('sadafUserProfile');
      delete userProfile.advisorLoggedIn;
      delete userProfile.advisorPhone;
      delete userProfile.loggedIn;
      delete userProfile.loginSession;
      if(userProfile.role==='advisor') delete userProfile.role;
      save('sadafUserProfile', userProfile);
      var profileData=load('sadafProfileData');
      delete profileData.loggedIn;
      delete profileData.loginSession;
      if(profileData.role==='advisor'){
        delete profileData.role;
        profileData.roleAuto=false;
      }
      save('sadafProfileData', profileData);
    }catch(err){}
    if(confirmBtn){confirmBtn.textContent='در حال خروج...';confirmBtn.disabled=true;}
    setTimeout(function(){window.location.href='index.html';},350);
  }
  function bind(){
    document.querySelectorAll('.profile-logout, a[href="#logout"]').forEach(function(btn){
      btn.addEventListener('click', openModal);
    });
    if(cancelBtn) cancelBtn.addEventListener('click', closeModal);
    if(confirmBtn) confirmBtn.addEventListener('click', doLogout);
    if(modal){modal.addEventListener('click',function(e){if(e.target===modal) closeModal();});}
    document.addEventListener('keydown',function(e){if(e.key==='Escape') closeModal();});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',bind); else bind();
})();
