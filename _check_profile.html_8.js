
(function(){
  document.addEventListener('click',function(e){
    var item=e.target.closest('[data-disabled-feature]');
    if(!item) return;
    e.preventDefault();
  });
})();
