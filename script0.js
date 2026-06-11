
(function(){
  function readCount(key){try{const v=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(v)?v.length:0}catch(e){return 0}}
  function fa(n){return String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d])}
  const badge=document.getElementById('privateRequestBadge');
  if(!badge)return;
  const count=readCount('sadafPrivateFileRequests')+readCount('sadafAdvisorFileProposals');
  if(count>0){badge.textContent=fa(Math.min(count,99));badge.classList.add('show')}
})();
