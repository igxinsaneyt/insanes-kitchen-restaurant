// Smooth scroll and active nav highlighting
(function(){
  const header = document.getElementById('header');
  const links = Array.from(document.querySelectorAll('.nav__link'));
  const navToggle = document.querySelector('.nav__toggle');
  const navMenu = document.getElementById('navMenu');

  // current year
  const yearEl = document.getElementById('year');
  if(yearEl){ yearEl.textContent = new Date().getFullYear(); }

  // sticky header shadow
  const onScroll = () => {
    if(window.scrollY > 8){ header.classList.add('scrolled'); } else { header.classList.remove('scrolled'); }
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // mobile menu toggle
  navToggle?.addEventListener('click', ()=>{
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navMenu.classList.toggle('open');
  });

  // smooth scroll behavior
  function smoothTo(id){
    const el = document.querySelector(id);
    if(!el) return;
    const y = el.getBoundingClientRect().top + window.pageYOffset - 64;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
  links.forEach(a => {
    a.addEventListener('click', (e)=>{
      if(a.hash){ e.preventDefault(); smoothTo(a.hash); }
      if(navMenu.classList.contains('open')){ navMenu.classList.remove('open'); navToggle.setAttribute('aria-expanded','false'); }
      if(a.dataset.triggerTrending === 'true'){
        setTimeout(()=>{ window.dispatchEvent(new CustomEvent('trigger-trending')); }, 400);
      }
      if(a.hash === '#contact'){
        setTimeout(()=>{ document.getElementById('contact-card')?.classList.add('pulse'); setTimeout(()=>{document.getElementById('contact-card')?.classList.remove('pulse');}, 1200); }, 500);
      }
    });
  });

  // observe sections for active nav
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry => {
      const id = entry.target.getAttribute('id');
      if(entry.isIntersecting && id){
        links.forEach(l=> l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-50% 0px -50% 0px', threshold: 0 });
  document.querySelectorAll('main section[id]').forEach(sec => observer.observe(sec));

  // entrance animations
  const riseEls = document.querySelectorAll('[data-animate="rise"]');
  const riseObs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); riseObs.unobserve(e.target); } });
  },{ threshold: 0.2 });
  riseEls.forEach(el=>riseObs.observe(el));
})();

// Booking form AJAX
(function(){
  const form = document.getElementById('booking-form');
  const statusEl = document.getElementById('booking-status');
  if(!form) return;

  function setStatus(msg, ok){
    if(!statusEl) return; statusEl.textContent = msg; statusEl.style.color = ok ? '#117a2d' : '#b00020';
  }

  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    setStatus('Submitting...', true);
    const fd = new FormData(form);

    // basic client-side checks
    const required = ['full_name','email','phone','booking_date','booking_time','guests'];
    for(const k of required){ if(!(fd.get(k)||'').toString().trim()){ setStatus('Please fill all required fields.', false); return; } }

    try{
      const res = await fetch('/api/booking/submit.php', { method: 'POST', body: fd, headers: { 'Accept': 'application/json' } });
      const data = await res.json().catch(()=>({ success:false, message:'Invalid server response'}));
      if(data.success){
        setStatus('Booking confirmed. See you soon!', true);
        form.reset();
      } else {
        const err = data.errors ? Object.values(data.errors).join(' ') : (data.message||'Submission failed.');
        setStatus(err, false);
      }
    }catch(err){
      setStatus('Network error. Please try again.', false);
    }
  });
})();

// Gallery
(function(){
  const grid = document.getElementById('gallery-grid');
  if(!grid) return;
  const images = [
    'images/gallery/chef_plating.jpg',
    'images/gallery/tandoor.jpg',
    'images/gallery/spices.jpg',
    'images/gallery/dining.jpg',
    'images/gallery/dish_closeup.jpg',
    'images/gallery/mocktails.jpg',
    'images/gallery/ingredients.jpg',
    'images/gallery/kitchen_team.jpg'
  ];
  const frag = document.createDocumentFragment();
  images.forEach(src => {
    const img = new Image(); img.loading = 'lazy'; img.src = src; img.alt = 'Gallery image';
    frag.appendChild(img);
  });
  grid.appendChild(frag);

  const dialog = document.getElementById('lightbox');
  const dialogImg = document.getElementById('lightbox-img');
  const dialogClose = document.getElementById('lightbox-close');
  grid.addEventListener('click', (e)=>{
    const t = e.target; if(!(t instanceof HTMLImageElement)) return;
    dialogImg.src = t.src; dialogImg.alt = t.alt;
    if(typeof dialog.showModal === 'function'){ dialog.showModal(); }
  });
  dialogClose?.addEventListener('click', ()=> dialog.close());
})();


