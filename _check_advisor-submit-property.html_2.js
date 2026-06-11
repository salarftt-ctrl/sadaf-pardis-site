
(function(){
  var btn=document.querySelector('.topbar .lux-menu-btn');
  var drawer=document.getElementById('homeMenuDrawer');
  if(!btn || !drawer) return;
  var closers=document.querySelectorAll('[data-home-menu-close]');
  function openMenu(){
    document.body.classList.add('home-menu-open');
    btn.setAttribute('aria-expanded','true');
    drawer.setAttribute('aria-hidden','false');
  }
  function closeMenu(){
    document.body.classList.remove('home-menu-open');
    btn.setAttribute('aria-expanded','false');
    drawer.setAttribute('aria-hidden','true');
  }
  btn.addEventListener('click',function(e){e.preventDefault();document.body.classList.contains('home-menu-open')?closeMenu():openMenu();});
  closers.forEach(function(el){el.addEventListener('click',closeMenu);});
  drawer.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeMenu);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape') closeMenu();});
})();
