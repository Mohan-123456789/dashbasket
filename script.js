const products = [
  {id:1,name:'Farm fresh bananas (6 pcs)',category:'Fruits',price:48,oldPrice:60,rating:'4.8',emoji:'🍌',tag:'FRESH PICK',color:'linear-gradient(140deg,#fff1bd,#f8dd83)'},
  {id:2,name:'Alphonso mangoes (500 g)',category:'Fruits',price:149,oldPrice:199,rating:'4.7',emoji:'🥭',tag:'SEASON SPECIAL',color:'linear-gradient(140deg,#ffe2bd,#f8bd79)'},
  {id:3,name:'Farm eggs (6 pieces)',category:'Dairy',price:59,oldPrice:72,rating:'4.9',emoji:'🥚',tag:'FARM FRESH',color:'linear-gradient(140deg,#f4ebd7,#e9d9b8)'},
  {id:4,name:'Full cream milk (1 L)',category:'Dairy',price:68,oldPrice:72,rating:'4.8',emoji:'🥛',tag:'DAILY ESSENTIAL',color:'linear-gradient(140deg,#deeffb,#c5e2f4)'},
  {id:5,name:'Classic salted chips',category:'Snacks',price:20,oldPrice:25,rating:'4.6',emoji:'🥔',tag:'SNACK TIME',color:'linear-gradient(140deg,#f5e0b9,#ebc77d)'},
  {id:6,name:'Orange juice (1 L)',category:'Drinks',price:99,oldPrice:120,rating:'4.5',emoji:'🧃',tag:'REAL FRUIT',color:'linear-gradient(140deg,#ffe5c5,#ffc986)'},
  {id:7,name:'Fresh spinach bunch',category:'Vegetables',price:25,oldPrice:30,rating:'4.7',emoji:'🥬',tag:'PICKED TODAY',color:'linear-gradient(140deg,#dcebcf,#bfdaa8)'},
  {id:8,name:'Sourdough sandwich bread',category:'Dairy',price:65,oldPrice:79,rating:'4.8',emoji:'🍞',tag:'BAKED FRESH',color:'linear-gradient(140deg,#f1dfcb,#dfc3a2)'},
  {id:9,name:'Creamy peanut butter',category:'Snacks',price:129,oldPrice:159,rating:'4.6',emoji:'🥜',tag:'PANTRY FAVOURITE',color:'linear-gradient(140deg,#e8dbc7,#d4bd9a)'},
  {id:10,name:'Sparkling lemon drink',category:'Drinks',price:45,oldPrice:55,rating:'4.5',emoji:'🍋',tag:'CHILL & SIP',color:'linear-gradient(140deg,#f4f0bd,#e9e292)'},
  {id:11,name:'Gentle dish wash liquid',category:'Household',price:89,oldPrice:110,rating:'4.9',emoji:'🧼',tag:'HOME ESSENTIAL',color:'linear-gradient(140deg,#d9eddf,#bce0c9)'},
  {id:12,name:'Aloe vera face wash',category:'Personal care',price:119,oldPrice:149,rating:'4.7',emoji:'🧴',tag:'DAILY CARE',color:'linear-gradient(140deg,#e2ecd6,#cbdfb4)'},
  {id:13,name:'Potatoes (1 kg)',category:'Vegetables',price:35,oldPrice:42,rating:'4.8',emoji:'🥔',tag:'KITCHEN STAPLE',color:'linear-gradient(140deg,#eee1ca,#dec69d)'},
  {id:14,name:'Onions (1 kg)',category:'Vegetables',price:39,oldPrice:49,rating:'4.7',emoji:'🧅',tag:'KITCHEN STAPLE',color:'linear-gradient(140deg,#f0dfdf,#dcbbbb)'},
  {id:15,name:'Tomatoes (500 g)',category:'Vegetables',price:28,oldPrice:35,rating:'4.6',emoji:'🍅',tag:'FRESH PICK',color:'linear-gradient(140deg,#f5d7cf,#eeb5a4)'},
  {id:16,name:'Cucumber (500 g)',category:'Vegetables',price:30,oldPrice:39,rating:'4.6',emoji:'🥒',tag:'PICKED TODAY',color:'linear-gradient(140deg,#deebcd,#c5dca9)'},
  {id:17,name:'Carrots (500 g)',category:'Vegetables',price:32,oldPrice:40,rating:'4.7',emoji:'🥕',tag:'FRESH PICK',color:'linear-gradient(140deg,#f5dfc5,#efc397)'},
  {id:18,name:'Green capsicum (500 g)',category:'Vegetables',price:45,oldPrice:55,rating:'4.6',emoji:'🫑',tag:'FRESH PICK',color:'linear-gradient(140deg,#dce9ce,#bdd39f)'},
  {id:19,name:'Cauliflower (1 pc)',category:'Vegetables',price:39,oldPrice:49,rating:'4.5',emoji:'🥦',tag:'PICKED TODAY',color:'linear-gradient(140deg,#e5edda,#cbdcb8)'},
  {id:20,name:'Broccoli (1 pc)',category:'Vegetables',price:69,oldPrice:85,rating:'4.7',emoji:'🥦',tag:'FRESH PICK',color:'linear-gradient(140deg,#dce9ce,#bdd39f)'},
  {id:21,name:'Green peas (500 g)',category:'Vegetables',price:55,oldPrice:69,rating:'4.6',emoji:'🫛',tag:'SWEET & FRESH',color:'linear-gradient(140deg,#e4edce,#c9dc9f)'},
  {id:22,name:'Garlic (200 g)',category:'Vegetables',price:34,oldPrice:42,rating:'4.7',emoji:'🧄',tag:'KITCHEN STAPLE',color:'linear-gradient(140deg,#efe9dc,#ddd2bd)'},
  {id:23,name:'Ginger (200 g)',category:'Vegetables',price:28,oldPrice:35,rating:'4.7',emoji:'🫚',tag:'FRESH PICK',color:'linear-gradient(140deg,#f0e4d2,#dcc6a5)'},
  {id:24,name:'Green chilli (100 g)',category:'Vegetables',price:15,oldPrice:20,rating:'4.5',emoji:'🌶️',tag:'A LITTLE HEAT',color:'linear-gradient(140deg,#e4edce,#c9dc9f)'},
  {id:25,name:'Lemon (4 pcs)',category:'Vegetables',price:25,oldPrice:32,rating:'4.6',emoji:'🍋',tag:'FRESH PICK',color:'linear-gradient(140deg,#f4f0bd,#e9e292)'},
  {id:26,name:'Brinjal (500 g)',category:'Vegetables',price:35,oldPrice:45,rating:'4.5',emoji:'🍆',tag:'PICKED TODAY',color:'linear-gradient(140deg,#e4d8ed,#cdb7db)'},
  {id:27,name:'Lady finger (500 g)',category:'Vegetables',price:39,oldPrice:49,rating:'4.6',emoji:'🥬',tag:'FRESH PICK',color:'linear-gradient(140deg,#dcebcf,#bfdaa8)'},
  {id:28,name:'Pumpkin (500 g)',category:'Vegetables',price:29,oldPrice:36,rating:'4.5',emoji:'🎃',tag:'FRESH PICK',color:'linear-gradient(140deg,#f5dfc5,#efc397)'},
  {id:29,name:'Green beans (500 g)',category:'Vegetables',price:45,oldPrice:55,rating:'4.6',emoji:'🫛',tag:'PICKED TODAY',color:'linear-gradient(140deg,#dcebcf,#bfdaa8)'},
  {id:30,name:'Sweet corn (2 pcs)',category:'Vegetables',price:35,oldPrice:44,rating:'4.7',emoji:'🌽',tag:'FRESH PICK',color:'linear-gradient(140deg,#fff1bd,#f8dd83)'},
  {id:31,name:'Red bell pepper (2 pcs)',category:'Vegetables',price:69,oldPrice:85,rating:'4.6',emoji:'🫑',tag:'FRESH PICK',color:'linear-gradient(140deg,#f5d7cf,#eeb5a4)'},
  {id:32,name:'Coriander bunch',category:'Vegetables',price:12,oldPrice:15,rating:'4.8',emoji:'🌿',tag:'PICKED TODAY',color:'linear-gradient(140deg,#dcebcf,#bfdaa8)'},
  {id:33,name:'Curry leaves bunch',category:'Vegetables',price:10,oldPrice:12,rating:'4.7',emoji:'🌿',tag:'FRESH PICK',color:'linear-gradient(140deg,#dcebcf,#bfdaa8)'},
  {id:34,name:'Red apples (4 pcs)',category:'Fruits',price:129,oldPrice:159,rating:'4.8',emoji:'🍎',tag:'FRESH PICK',color:'linear-gradient(140deg,#f5d7cf,#eeb5a4)'},
  {id:35,name:'Amul butter (100 g)',category:'Dairy',price:58,oldPrice:62,rating:'4.8',emoji:'🧈',tag:'DAILY ESSENTIAL',color:'linear-gradient(140deg,#fff1bd,#f8dd83)'},
  {id:36,name:'Wireless earbuds',category:'Electronics',price:999,oldPrice:1499,rating:'4.6',emoji:'🎧',tag:'QUICK TECH',color:'linear-gradient(140deg,#e3e8ed,#cbd5df)'},
  {id:37,name:'USB-C fast charger',category:'Electronics',price:499,oldPrice:699,rating:'4.7',emoji:'🔌',tag:'EVERYDAY TECH',color:'linear-gradient(140deg,#e3e8ed,#cbd5df)'},
  {id:38,name:'Power bank (10,000 mAh)',category:'Electronics',price:1299,oldPrice:1699,rating:'4.6',emoji:'🔋',tag:'TOP PICK',color:'linear-gradient(140deg,#e3e8ed,#cbd5df)'},
  {id:39,name:'Bluetooth speaker',category:'Electronics',price:899,oldPrice:1199,rating:'4.5',emoji:'🔊',tag:'GOOD SOUND',color:'linear-gradient(140deg,#e3e8ed,#cbd5df)'},
  {id:40,name:'LED desk lamp',category:'Electronics',price:699,oldPrice:899,rating:'4.7',emoji:'💡',tag:'HOME TECH',color:'linear-gradient(140deg,#fff1bd,#f8dd83)'}
];

const grid = document.querySelector('#product-grid');
const cartCount = document.querySelector('#cart-count');
const searchInput = document.querySelector('#search-input');
const toast = document.querySelector('#toast');
const drawer = document.querySelector('#cart-drawer');
const cartItems = document.querySelector('#cart-items');
const cartEmpty = document.querySelector('#cart-empty');
const checkoutForm = document.querySelector('#checkout-form');
let selectedCategory = 'All';
const cart = new Map();
let showAll = false;
let toastTimer;

function formatPrice(price) { return `₹${price.toLocaleString('en-IN')}`; }
function cartQuantity() { return [...cart.values()].reduce((sum, quantity) => sum + quantity, 0); }
function cartSubtotal() { return [...cart.entries()].reduce((sum, [id, quantity]) => sum + products.find(item => item.id === id).price * quantity, 0); }

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = products.filter(product => (selectedCategory === 'All' || product.category === selectedCategory) && (!query || `${product.name} ${product.category}`.toLowerCase().includes(query)));
  const visible = showAll || query || selectedCategory !== 'All' ? filtered : filtered.slice(0, 4);
  if (!visible.length) { grid.innerHTML = '<p class="empty-state">No items found. Try another search.</p>'; return; }
  grid.innerHTML = visible.map(product => `
    <article class="product-card"><div class="product-visual" style="background:${product.color}">
      <span class="product-tag">${product.tag}</span><span class="product-emoji" aria-hidden="true">${product.emoji}</span>
      <button class="quick-add" type="button" data-add="${product.id}" aria-label="Add ${product.name} to basket">+</button>
    </div><div class="product-info"><span class="product-category">${product.category}</span><h3>${product.name}</h3>
      <div class="product-bottom"><div class="price">${formatPrice(product.price)} <span class="old-price">${formatPrice(product.oldPrice)}</span></div><span class="rating"><span>★</span> ${product.rating}</span></div>
    </div></article>`).join('');
}

function announce(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function renderCart() {
  const quantity = cartQuantity();
  cartCount.textContent = quantity;
  cartEmpty.hidden = quantity > 0;
  checkoutForm.hidden = quantity === 0;
  cartItems.innerHTML = [...cart.entries()].map(([id, count]) => {
    const product = products.find(item => item.id === id);
    return `<div class="cart-line"><span class="cart-product-emoji">${product.emoji}</span><div class="cart-product-name"><b>${product.name}</b><small>${formatPrice(product.price)} each</small></div><div class="quantity-control"><button type="button" data-quantity="${id}" data-change="-1" aria-label="Remove one ${product.name}">−</button><span>${count}</span><button type="button" data-quantity="${id}" data-change="1" aria-label="Add one ${product.name}">+</button></div><strong>${formatPrice(product.price * count)}</strong></div>`;
  }).join('');
  document.querySelector('#cart-total').textContent = formatPrice(cartSubtotal());
}

function openCart() {
  renderCart();
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  document.querySelector('#drawer-backdrop').classList.add('visible');
  document.body.classList.add('cart-open');
}

function closeCart() {
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  document.querySelector('#drawer-backdrop').classList.remove('visible');
  document.body.classList.remove('cart-open');
}

grid.addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (!button) return;
  const id = Number(button.dataset.add);
  cart.set(id, (cart.get(id) || 0) + 1);
  renderCart();
  announce(`${products.find(item => item.id === id).name} added to your basket`);
});

cartItems.addEventListener('click', event => {
  const button = event.target.closest('[data-quantity]');
  if (!button) return;
  const id = Number(button.dataset.quantity);
  const next = (cart.get(id) || 0) + Number(button.dataset.change);
  if (next <= 0) cart.delete(id); else cart.set(id, next);
  renderCart();
});

document.querySelectorAll('.category-link').forEach(link => link.addEventListener('click', () => {
  selectedCategory = link.dataset.category;
  showAll = true;
  document.querySelectorAll('.category-link').forEach(item => item.classList.toggle('active', item === link));
  renderProducts();
}));

document.querySelector('#search-form').addEventListener('submit', event => {
  event.preventDefault(); showAll = true; renderProducts();
  document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
});
searchInput.addEventListener('input', renderProducts);
document.querySelector('#view-all').addEventListener('click', event => {
  showAll = !showAll;
  event.currentTarget.innerHTML = showAll ? 'Show less <span>↑</span>' : 'View all <span>→</span>';
  renderProducts();
});
document.querySelector('#cart-button').addEventListener('click', openCart);
document.querySelector('#close-cart').addEventListener('click', closeCart);
document.querySelector('#drawer-backdrop').addEventListener('click', closeCart);
document.querySelector('#shop-now').addEventListener('click', () => { closeCart(); document.querySelector('#products').scrollIntoView({ behavior: 'smooth' }); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeCart(); });
document.querySelector('.login-btn').addEventListener('click', () => announce('Sign in is coming soon'));

checkoutForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!checkoutForm.reportValidity() || cartQuantity() === 0) return;
  const name = new FormData(checkoutForm).get('customerName').trim();
  const orderNumber = `DD${Date.now().toString().slice(-6)}`;
  cart.clear();
  checkoutForm.reset();
  renderCart();
  closeCart();
  announce(`Thanks, ${name}! Demo order ${orderNumber} is confirmed.`);
});

document.querySelector('#newsletter-form').addEventListener('submit', event => {
  event.preventDefault(); announce('You’re on the list. Check your inbox soon!'); event.currentTarget.reset();
});

renderProducts();
renderCart();
