const PRODUCTS = [
  { id: 1, name: 'NovaPods Wireless Headphones', category: 'electronics', price: 79, old: 129, rating: 4.9, reviews: 2314, emoji: '🎧', bg: 'linear-gradient(140deg,#ede9fe,#ddd6fe)' },
  { id: 2, name: 'AirFlex Running Sneakers', category: 'fashion', price: 64, old: 99, rating: 4.8, reviews: 1876, emoji: '👟', bg: 'linear-gradient(140deg,#ffedd5,#fed7aa)' },
  { id: 3, name: 'Pulse Smart Watch Series 5', category: 'electronics', price: 149, old: 199, rating: 4.9, reviews: 3201, emoji: '⌚', bg: 'linear-gradient(140deg,#dbeafe,#bfdbfe)' },
  { id: 4, name: 'Retro Sunglasses — Amber', category: 'fashion', price: 29, old: 49, rating: 4.7, reviews: 842, emoji: '🕶️', bg: 'linear-gradient(140deg,#fef9c3,#fde68a)' },
  { id: 5, name: 'Aroma Ceramic Table Lamp', category: 'home', price: 45, old: 69, rating: 4.8, reviews: 611, emoji: '🛋️', bg: 'linear-gradient(140deg,#fce7f3,#fbcfe8)' },
  { id: 6, name: 'Glow Vitamin C Serum', category: 'beauty', price: 24, old: 39, rating: 4.9, reviews: 4102, emoji: '🧴', bg: 'linear-gradient(140deg,#dcfce7,#bbf7d0)' },
  { id: 7, name: 'Urban Travel Backpack', category: 'fashion', price: 54, old: 84, rating: 4.8, reviews: 1290, emoji: '🎒', bg: 'linear-gradient(140deg,#e0e7ff,#c7d2fe)' },
  { id: 8, name: 'BrewMaster Pour-Over Set', category: 'home', price: 38, old: 59, rating: 4.7, reviews: 733, emoji: '☕', bg: 'linear-gradient(140deg,#fef3c7,#fcd34d)' },
];

const grid = document.getElementById('productGrid');
const emptyMsg = document.getElementById('emptyMsg');
const cartCount = document.getElementById('cartCount');
const toast = document.getElementById('toast');
let cart = 0;
let filter = 'all';
let query = '';
let sort = 'featured';
let toastTimer;

function showToast(text) {
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function render() {
  let items = PRODUCTS.filter(p =>
    (filter === 'all' || p.category === filter) &&
    p.name.toLowerCase().includes(query)
  );
  if (sort === 'low') items = [...items].sort((a, b) => a.price - b.price);
  if (sort === 'high') items = [...items].sort((a, b) => b.price - a.price);
  if (sort === 'rating') items = [...items].sort((a, b) => b.rating - a.rating);

  grid.innerHTML = items.map(p => {
    const off = Math.round((1 - p.price / p.old) * 100);
    return `
    <article class="card">
      <div class="thumb" style="background:${p.bg}">
        <span class="sale">-${off}%</span>
        <button class="wish" type="button" aria-label="Add ${p.name} to wishlist">♡</button>
        <span aria-hidden="true">${p.emoji}</span>
      </div>
      <div class="card-body">
        <span class="cat">${p.category}</span>
        <h3>${p.name}</h3>
        <div class="rating">★★★★★ ${p.rating} <span>(${p.reviews.toLocaleString()} reviews)</span></div>
        <div class="price-row"><span class="price">$${p.price}</span><span class="old">$${p.old}</span></div>
        <button class="add" type="button" data-add="${p.id}">Add to cart</button>
      </div>
    </article>`;
  }).join('');
  emptyMsg.hidden = items.length > 0;

  grid.querySelectorAll('[data-add]').forEach(btn => {
    btn.addEventListener('click', () => {
      const product = PRODUCTS.find(p => p.id === Number(btn.dataset.add));
      cart += 1;
      cartCount.textContent = String(cart);
      showToast(`Added to cart: ${product.name} ($${product.price})`);
    });
  });
  grid.querySelectorAll('.wish').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('on');
      btn.textContent = btn.classList.contains('on') ? '♥' : '♡';
    });
  });
}

document.getElementById('filters').addEventListener('click', e => {
  const btn = e.target.closest('[data-filter]');
  if (!btn) return;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  filter = btn.dataset.filter;
  render();
});

document.getElementById('searchInput').addEventListener('input', e => {
  query = e.target.value.trim().toLowerCase();
  render();
});

document.getElementById('sortSelect').addEventListener('change', e => {
  sort = e.target.value;
  render();
});

document.getElementById('cartBtn').addEventListener('click', () => {
  showToast(cart === 0 ? 'Your cart is empty — add something you love.' : `Cart: ${cart} item${cart > 1 ? 's' : ''} (demo checkout)`);
});

document.getElementById('newsletterForm').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('newsletterMsg').textContent = 'Welcome aboard! Your 10% code is NOVA10.';
  e.target.reset();
});

// Deal countdown to midnight
function tick() {
  const now = new Date();
  const end = new Date(now); end.setHours(23, 59, 59, 999);
  const diff = Math.max(0, end - now);
  const h = Math.floor(diff / 3.6e6), m = Math.floor(diff % 3.6e6 / 6e4), s = Math.floor(diff % 6e4 / 1e3);
  document.getElementById('cdH').textContent = String(h).padStart(2, '0');
  document.getElementById('cdM').textContent = String(m).padStart(2, '0');
  document.getElementById('cdS').textContent = String(s).padStart(2, '0');
}
setInterval(tick, 1000);
tick();
render();
