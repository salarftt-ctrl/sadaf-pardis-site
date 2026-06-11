(function(){
  const carousel = document.getElementById('featuredCarousel');
  if(!carousel) return;
  const slides = Array.from(carousel.children);
  const dots = Array.from(document.querySelectorAll('#carouselDots span'));
  let current = 0; // start from first featured property
  let timer;
  let reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function updateClasses(){
    const total = slides.length;
    slides.forEach((slide, i) => {
      slide.classList.remove('is-active','is-near');
      if(i === current){
        slide.classList.add('is-active');
      }
      if(i === (current - 1 + total) % total || i === (current + 1) % total){
        slide.classList.add('is-near');
      }
    });
    dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
  }

  function centerCurrent(animate = true){
    const viewport = carousel.parentElement;
    const active = slides[current];
    const viewportWidth = viewport.clientWidth;
    const cardCenter = active.offsetLeft + active.offsetWidth / 2;
    let target = cardCenter - viewportWidth / 2;
    const max = Math.max(0, carousel.scrollWidth - viewportWidth);
    target = Math.max(0, Math.min(target, max));
    if(!animate) carousel.style.transition = 'none';
    carousel.style.transform = `translateX(${-target}px)`;
    if(!animate){
      carousel.offsetHeight;
      carousel.style.transition = '';
    }
  }

  function goTo(index, animate = true){
    current = (index + slides.length) % slides.length;
    updateClasses();
    centerCurrent(animate);
  }

  function next(){ goTo(current + 1); }

  function start(){
    if(reduced) return;
    stop();
    timer = setInterval(next, 2800);
  }

  function stop(){ if(timer) clearInterval(timer); }

  let startX = 0;
  let dragging = false;

  carousel.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    dragging = true;
    stop();
  }, {passive:true});

  carousel.addEventListener('touchend', (e) => {
    if(!dragging) return;
    const delta = e.changedTouches[0].clientX - startX;
    if(Math.abs(delta) > 35){
      if(delta < 0) next(); else goTo(current - 1);
    } else {
      goTo(current);
    }
    dragging = false;
    start();
  }, {passive:true});

  dots.forEach((dot, i) => dot.addEventListener('click', () => { goTo(i); start(); }));
  window.addEventListener('resize', () => goTo(current,false));
  carousel.addEventListener('mouseenter', stop);
  carousel.addEventListener('mouseleave', start);

  goTo(current, false);
  start();
})();


/* working search filters for hero */
(function(){
  const controls = Array.from(document.querySelectorAll('.filter-control'));
  const tabs = Array.from(document.querySelectorAll('.search-tabs button'));
  const searchBtn = document.getElementById('heroSearchBtn');
  if(!controls.length) return;

  let transaction = 'همه';
  const state = {};
  controls.forEach(btn => {
    const value = btn.querySelector('.filter-value b')?.textContent?.trim() || '';
    state[btn.dataset.filter] = value;
  });

  let backdrop = document.querySelector('.filter-sheet-backdrop');
  let sheet = document.querySelector('.filter-sheet');
  if(!backdrop){
    backdrop = document.createElement('div');
    backdrop.className = 'filter-sheet-backdrop';
    document.body.appendChild(backdrop);
  }
  if(!sheet){
    sheet = document.createElement('div');
    sheet.className = 'filter-sheet';
    sheet.innerHTML = '<div class="filter-sheet-head"><div class="filter-sheet-title"></div><button class="filter-sheet-close" type="button" aria-label="بستن">×</button></div><div class="filter-sheet-options"></div>';
    document.body.appendChild(sheet);
  }
  const titleEl = sheet.querySelector('.filter-sheet-title');
  const optionsEl = sheet.querySelector('.filter-sheet-options');
  const closeBtn = sheet.querySelector('.filter-sheet-close');

  function closeSheet(){
    sheet.classList.remove('show');
    backdrop.classList.remove('show');
  }

  function openSheet(control){
    const title = control.querySelector('label')?.textContent?.trim() || 'انتخاب';
    const filter = control.dataset.filter;
    const current = state[filter];
    const options = (control.dataset.options || '').split('|').filter(Boolean);
    titleEl.textContent = title;
    optionsEl.innerHTML = '';
    options.forEach(opt => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'filter-option' + (opt === current ? ' selected' : '');
      button.textContent = opt;
      button.addEventListener('click', () => {
        state[filter] = opt;
        const b = control.querySelector('.filter-value b');
        if(b) b.textContent = opt;
        closeSheet();
      });
      optionsEl.appendChild(button);
    });
    backdrop.classList.add('show');
    sheet.classList.add('show');
  }

  controls.forEach(control => control.addEventListener('click', () => openSheet(control)));
  backdrop.addEventListener('click', closeSheet);
  closeBtn.addEventListener('click', closeSheet);

  tabs.forEach(tab => tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    transaction = tab.dataset.transaction || tab.textContent.trim();
  }));

  if(searchBtn){
    searchBtn.addEventListener('click', () => {
      const params = new URLSearchParams({
        transaction,
        phase: state.phase || '',
        type: state.type || '',
        meter: state.meter || '',
        budget: state.budget || ''
      });
      window.location.href = 'search.html?' + params.toString();
    });
  }
})();
