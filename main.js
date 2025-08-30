const categories = [
  { id: "telescopes", title: "Telescopes" },
  { id: "compasses", title: "Compasses" },
  { id: "sundials", title: "Sundials" },
  { id: "tableclocks", title: "Table Clocks" },
  { id: "walkingsticks", title: "Walking Sticks" },
  { id: "binoculars", title: "Binoculars" }
];


const productsData = {};
categories.forEach((cat, ci) => {
  productsData[cat.id] = [];
  for (let i = 1; i <= 6; i++) {
    const productId = `${cat.id}-p${i}`;
    productsData[cat.id].push({
      id: productId,
      title: `${cat.title} Model ${100 + i}`,
      price: `₹${(5000 + ci * 2000 + i * 250).toLocaleString('en-IN')}`,
      img: `assets/img/${cat.id}/${cat.id}-${i}.jpg`, // Correct path
      desc: `This is a sample description for ${cat.title} Model ${100 + i}. Engineered for accuracy and durability.`
    });
  }
});

console.log(productsData);


const categoryList = document.getElementById('category-list');
const productGrid = document.getElementById('product-grid');
const activeTitle = document.getElementById('active-category-title');
const activeDesc = document.getElementById('active-category-desc');

const modal = document.getElementById('product-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalPrice = document.getElementById('modal-price');
const modalClose = document.getElementById('modal-close');


function renderCategories() {
  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'category-btn';
    btn.textContent = cat.title;
    btn.setAttribute('data-cat', cat.id);
    btn.addEventListener('click', () => selectCategory(cat.id));
    categoryList.appendChild(btn);
  });
}


function selectCategory(catId) {
  const cat = categories.find(c => c.id === catId);
  activeTitle.textContent = cat.title;
  activeDesc.textContent = cat.desc || '';
  productGrid.innerHTML = '';

  const list = productsData[catId] || [];
  list.forEach(prod => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${prod.img}" alt="${prod.title}" />
      <div class="product-meta">
        <div class="product-title">${prod.title}</div>
        <div class="product-desc">${prod.desc}</div>
        <div class="product-price">${prod.price}</div>
      </div>
    `;
    card.addEventListener('click', () => openModal(prod));
    productGrid.appendChild(card);
  });


  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}


function openModal(prod) {
  modalImg.src = prod.img;
  modalTitle.textContent = prod.title;
  modalDesc.textContent = prod.desc;
  modalPrice.textContent = prod.price;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}


modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});


const menuToggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');
menuToggle.addEventListener('click', () => {
  navbar.classList.toggle('open');
});


const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });
sections.forEach(s => observer.observe(s));


document.getElementById('year').textContent = new Date().getFullYear();


renderCategories();
selectCategory(categories[0].id);

