
(function(){
  try{
    var advisor = localStorage.getItem('sadafAdvisorLoggedIn') === '1' || localStorage.getItem('sadafUserRole') === 'advisor';
    if(!advisor){
      var next = encodeURIComponent('advisor-profile.html' + (window.location.search || ''));
      window.location.replace('advisor-login.html?next=' + next);
    }
  }catch(e){
    window.location.replace('advisor-login.html?next=advisor-profile.html');
  }
})();
