
(function(){
  try{
    var advisor = localStorage.getItem('sadafAdvisorLoggedIn') === '1' || localStorage.getItem('sadafUserRole') === 'advisor';
    if(advisor){ window.location.replace('advisor-profile.html'); return; }
    var customer = localStorage.getItem('sadafCustomerLoggedIn') === '1';
    if(!customer){
      var next = encodeURIComponent('profile.html' + (window.location.search || ''));
      window.location.replace('profile-login.html?next=' + next);
    }
  }catch(e){
    window.location.replace('profile-login.html?next=profile.html');
  }
})();
