/* ==========================================================================
   BARBER PRO STORE - JAVASCRIPT LOGIC
   ========================================================================== */

const WHATSAPP_PHONE = "51900055345";
const STORE_ADDRESS = "Jr.Javier Prado - Morerilla Alta - Bagua Grande, Amazonas";

// Products Data
const products = [
  {
    id: 1,
    name: "Pomada de Peinado Matte High-Hold",
    category: "hair",
    price: 45.00,
    rating: 5.0,
    reviews: 28,
    badge: "Más Vendido",
    image: "images/pomada.jpg",
    description: "Fijación fuerte y acabado mate natural durante todo el día. Ideal para estilos clásicos y modernos."
  },
  {
    id: 2,
    name: "Aceite de Barba Hidratante Premium",
    category: "beard",
    price: 38.00,
    rating: 4.9,
    reviews: 42,
    badge: "Esencial",
    image: "images/aceite.jpg",
    description: "Nutre el folículo, suaviza la barba y elimina la picazón. Con aceites naturales de argán y jojoba."
  },
  {
    id: 3,
    name: "Máquina Clipper Profesional Wireless",
    category: "tools",
    price: 220.00,
    rating: 5.0,
    reviews: 19,
    badge: "Pro Gold",
    image: "images/clipper.jpg",
    description: "Motor soplado de alta velocidad, cuchillas de precisión y batería de litio de 4 horas de autonomía."
  },
  {
    id: 4,
    name: "Kit de Grooming Completo VIP",
    category: "kits",
    price: 140.00,
    rating: 4.9,
    reviews: 35,
    badge: "Combo Oferta",
    image: "images/kit.jpg",
    description: "Incluye tijera de perfilado, cepillo de cerdas de jabalí, navaja barbera y estuche de cuero legítimo."
  },
  {
    id: 5,
    name: "Shampoo Fortificante Men Deep Clean",
    category: "hair",
    price: 32.00,
    rating: 4.8,
    reviews: 15,
    badge: "Nuevo",
    image: "images/pomada.jpg",
    description: "Limpia profundamente el cuero cabelludo, elimina residuos de ceras y promueve el crecimiento fuerte."
  },
  {
    id: 6,
    name: "Bálsamo Acondicionador de Barba",
    category: "beard",
    price: 42.00,
    rating: 4.9,
    reviews: 23,
    badge: "Recomendado",
    image: "images/aceite.jpg",
    description: "Da forma y control a tu barba con un aroma amaderado elegante sin dejar residuos grasos."
  },
  {
    id: 7,
    name: "Navaja de Afeitar Clásica de Precisión",
    category: "tools",
    price: 35.00,
    rating: 5.0,
    reviews: 31,
    badge: "Tradicional",
    image: "images/kit.jpg",
    description: "Navaja de acero inoxidable con mango ergonómico antideslizante para acabados extremadamente limpios."
  },
  {
    id: 8,
    name: "Cera Brilliant Shine - Efecto Húmedo",
    category: "hair",
    price: 40.00,
    rating: 4.7,
    reviews: 18,
    badge: "Brillo VIP",
    image: "images/pomada.jpg",
    description: "Fijación flexible con acabado brillante espejo. Re-moldeable a lo largo del día con agua."
  }
];

// State
let cart = JSON.parse(localStorage.getItem('barber_cart')) || [];
let activeCategory = 'all';

// DOM Elements
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();
  setupEventListeners();
});

// Render Products Grid
function renderProducts(searchQuery = '') {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  const filtered = products.filter(p => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-secondary);">
        <i class="fas fa-search" style="font-size: 3rem; color: var(--border-gold); margin-bottom: 16px;"></i>
        <h3>No encontramos productos</h3>
        <p>Intenta con otra búsqueda o cambia de categoría.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <div class="product-card" data-id="${p.id}">
      <div class="product-image-wrap">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </div>
      <div class="product-details">
        <span class="product-category">${getCategoryName(p.category)}</span>
        <h3 class="product-title">${p.name}</h3>
        <p class="product-desc">${p.description}</p>
        
        <div class="product-rating">
          ${getStarRating(p.rating)}
          <span>(${p.reviews})</span>
        </div>

        <div class="product-footer">
          <div class="product-price">S/ ${p.price.toFixed(2)}</div>
          <div class="product-actions">
            <button class="btn-add-cart" onclick="addToCart(${p.id})" title="Añadir al Carrito">
              <i class="fas fa-shopping-bag"></i>
            </button>
            <button class="btn-buy-wa" onclick="buyNowWhatsApp(${p.id})">
              <i class="fab fa-whatsapp"></i> Pedir
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

function getCategoryName(cat) {
  switch (cat) {
    case 'hair': return 'Cabello';
    case 'beard': return 'Barba';
    case 'tools': return 'Herramientas';
    case 'kits': return 'Kits & Combos';
    default: return 'Producto';
  }
}

function getStarRating(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars += '<i class="fas fa-star"></i>';
    } else if (i - rating < 1) {
      stars += '<i class="fas fa-star-half-alt"></i>';
    } else {
      stars += '<i class="far fa-star"></i>';
    }
  }
  return stars;
}

// Setup Event Listeners
function setupEventListeners() {
  // Category Tabs
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      tabs.forEach(t => t.classList.remove('active'));
      e.target.classList.add('active');
      activeCategory = e.target.getAttribute('data-category');
      const searchVal = document.getElementById('search-input')?.value || '';
      renderProducts(searchVal);
    });
  });

  // Search Bar
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderProducts(e.target.value);
    });
  }

  // Mobile Menu Toggle
  const toggleBtn = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');
  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // Cart Drawer Toggles
  const cartBtn = document.getElementById('cart-btn');
  const closeCartBtn = document.getElementById('cart-close');
  const overlay = document.getElementById('cart-overlay');
  const drawer = document.getElementById('cart-drawer');

  if (cartBtn) cartBtn.addEventListener('click', openCart);
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
  if (overlay) overlay.addEventListener('click', closeCart);
}

function openCart() {
  document.getElementById('cart-overlay')?.classList.add('active');
  document.getElementById('cart-drawer')?.classList.add('active');
}

function closeCart() {
  document.getElementById('cart-overlay')?.classList.remove('active');
  document.getElementById('cart-drawer')?.classList.remove('active');
}

// Cart Logic
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  updateCartUI();
  showToast(`¡${product.name} añadido al carrito!`);
}

function updateQuantity(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }

  saveCart();
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  updateCartUI();
  showToast('Producto eliminado del carrito');
}

function saveCart() {
  localStorage.setItem('barber_cart', JSON.stringify(cart));
}

function updateCartUI() {
  // Update Total Count Badge
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartBadge = document.getElementById('cart-count');
  if (cartBadge) cartBadge.innerText = totalCount;

  // Render Items inside Drawer
  const cartBody = document.getElementById('cart-body');
  const cartTotalElem = document.getElementById('cart-total');

  if (!cartBody) return;

  if (cart.length === 0) {
    cartBody.innerHTML = `
      <div class="empty-cart">
        <i class="fas fa-shopping-basket"></i>
        <p>Tu carrito está vacío</p>
        <button class="btn-primary" onclick="closeCart()" style="margin-top: 15px; font-size: 0.85rem; padding: 10px 20px;">
          Ver Productos
        </button>
      </div>
    `;
    if (cartTotalElem) cartTotalElem.innerText = 'S/ 0.00';
    return;
  }

  let total = 0;
  cartBody.innerHTML = cart.map(item => {
    const itemTotal = item.price * item.qty;
    total += itemTotal;
    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <div class="item-price">S/ ${item.price.toFixed(2)}</div>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
            <span class="item-qty">${item.qty}</span>
            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="btn-remove-item" onclick="removeFromCart(${item.id})" title="Eliminar">
          <i class="fas fa-trash-alt"></i>
        </button>
      </div>
    `;
  }).join('');

  if (cartTotalElem) cartTotalElem.innerText = `S/ ${total.toFixed(2)}`;
}

// Send Cart Order via WhatsApp
function sendCartWhatsApp() {
  if (cart.length === 0) {
    showToast('Tu carrito está vacío');
    return;
  }

  let text = `*¡Hola Barber Pro Store!* 💈\nDeseo realizar el siguiente pedido:\n\n`;
  let total = 0;

  cart.forEach((item, index) => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    text += `${index + 1}. *${item.name}* (x${item.qty}) - S/ ${subtotal.toFixed(2)}\n`;
  });

  text += `\n*TOTAL:* S/ ${total.toFixed(2)}\n`;
  text += `------------------------------\n`;
  text += `📍 *Dirección de Entrega / Recojo:* ${STORE_ADDRESS}\n`;
  text += `Por favor coordinar método de pago y confirmación. ¡Muchas gracias!`;

  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
}

// Buy Single Product Direct via WhatsApp
function buyNowWhatsApp(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  let text = `*¡Hola Barber Pro Store!* 💈\nMe interesa comprar el siguiente producto:\n\n`;
  text += `📦 *Producto:* ${product.name}\n`;
  text += `💰 *Precio:* S/ ${product.price.toFixed(2)}\n\n`;
  text += `📍 *Ubicación de tienda:* ${STORE_ADDRESS}\n`;
  text += `Deseo coordinar el pedido por WhatsApp.`;

  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
}

// Toast Notifications
function showToast(message) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fas fa-check-circle"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}
