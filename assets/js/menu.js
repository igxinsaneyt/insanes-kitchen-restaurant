// Menu data and filtering
(function(){
  const items = [
    { id:1, name:'Puran Poli', price:'₹220', img:'puran_poli.png', cat:'maharashtrian' },
    { id:2, name:'Shrikhand Puri', price:'₹180', img:'shrikhand_puri.png', cat:'maharashtrian' },
    { id:3, name:'Akhha Masur', price:'₹120', img:'akhha_masur.png', cat:'maharashtrian' },
    { id:4, name:'Jhunaka Bhakari', price:'₹150', img:'jhunaka_bhakari.png', cat:'maharashtrian' },
    { id:5, name:'Bharit Dish', price:'₹140', img:'bharit_dish.png', cat:'maharashtrian' },
    { id:6, name:'Kaju Kori', price:'₹320', img:'kaju_kari.png', cat:'punjabi' },
    { id:7, name:'Paneer Masala', price:'₹400', img:'paneer_masala.png', cat:'punjabi' },
    { id:8, name:'Veg Angara', price:'₹340', img:'veg_angara.png', cat:'punjabi' },
    { id:9, name:'Veg Mushroom', price:'₹540', img:'veg_mushroom.png', cat:'punjabi' },
    { id:10, name:'Kadhai Paneer', price:'₹350', img:'kadhai_paneer.png', cat:'punjabi' },
    { id:11, name:'Chicken Malwani', price:'₹400', img:'chicken_malwani.png', cat:'nonveg' },
    { id:12, name:'Butter Chicken Thali', price:'₹600', img:'butter_chicken_thali.png', cat:'nonveg' },
    { id:13, name:'Paplet Thali', price:'₹700', img:'paplet_thali.png', cat:'nonveg' },
    { id:14, name:'Chicken Kolhapuri', price:'₹300', img:'chicken_kolhapuri.png', cat:'nonveg' },
    { id:15, name:'Mutton Handi', price:'₹1400', img:'mutton_handi.png', cat:'nonveg' },
    { id:16, name:'Cocktails', price:'₹140', img:'cocktails.png', cat:'drinks' },
    { id:17, name:'Wines', price:'₹300', img:'wines.png', cat:'drinks' },
    { id:18, name:'Hard Soda', price:'₹200', img:'hard_soda.png', cat:'drinks' },
    { id:19, name:'Liquor', price:'₹280', img:'liquor.png', cat:'drinks' },
    { id:20, name:'Coffee', price:'₹250', img:'coffee.png', cat:'drinks' },
  ];

  const list = document.getElementById('menu-list');
  const filterBtns = Array.from(document.querySelectorAll('.menu__filters .chip'));
  if(!list) return;

  function createRow(item){
    const li = document.createElement('li'); li.className = 'menu__item'; li.setAttribute('data-cat', item.cat);
    const img = new Image(); img.src = `images/menu/${item.img}`; img.alt = `${item.name}`; img.loading = 'lazy';
    const name = document.createElement('div'); name.className = 'menu__name'; name.textContent = item.name;
    const dots = document.createElement('div'); dots.className = 'menu__dots';
    const price = document.createElement('div'); price.className = 'menu__price'; price.textContent = item.price;
    li.appendChild(img); const mid = document.createElement('div'); mid.style.display='flex'; mid.style.alignItems='center'; mid.style.gap='8px'; mid.appendChild(name); mid.appendChild(dots); li.appendChild(mid); li.appendChild(price);
    return li;
  }

  function render(filter){
    const data = filter==='all' ? items : items.filter(i=>i.cat===filter);
    list.innerHTML = '';
    const frag = document.createDocumentFragment();
    data.forEach((it, idx)=>{ const row = createRow(it); frag.appendChild(row); setTimeout(()=>{ row.style.opacity='1'; row.style.transform='translateY(0)'; row.style.transition='opacity .35s ease, transform .35s ease'; }, 20 + idx*25); });
    list.appendChild(frag);
  }

  filterBtns.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      filterBtns.forEach(b=>b.classList.remove('active')); btn.classList.add('active');
      render(btn.dataset.filter||'all');
    });
  });

  render('all');
})();


