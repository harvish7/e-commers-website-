const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Global image fallback handler for broken images
document.addEventListener('DOMContentLoaded', function() {
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('error', function() {
      if (!this.src.includes('data:image/svg+xml')) {
        this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjZjNmNGY2Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjEwMCIgcj0iNDAiIGZpbGw9IiNjY2MiLz4KPHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4PSI4MCIgeT0iODAiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJzNC40OCAxMCAxMCAxMCAxMC00LjQ4IDEwLTEwUzE3LjUyIDIgMTIgMnptLTIgMTVsLTUtNSAxLjQxLTEuNDFMMTAgMTQuMTdsNy41OS03LjU5TDE5IDhsLTkgOXoiIGZpbGw9IiM5OTkiLz4KPC9zdmc+Cjwvc3ZnPg==';
      }
    });
  });
});

// Backend API configuration with auto-discovery (handles Eclipse running on a non-8080 port)
let API_BASE_URL = 'http://localhost:8080';
let API_ENDPOINTS = {
  customer: `${API_BASE_URL}/customer`,
  testConnection: `${API_BASE_URL}/customer/test`,
  authLogin: `${API_BASE_URL}/auth/login`,
  authLogins: `${API_BASE_URL}/auth/logins`,
  feedback: `${API_BASE_URL}/feedback`,
  orders: `${API_BASE_URL}/orders`
};

let backendResolved = false;
async function discoverBackendBaseUrl() {
  const candidatePorts = [
    // Default
    8080,
    // Common alternates Eclipse/IntelliJ use
    8081, 8082, 9000
  ];
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);
  try {
    for (const port of candidatePorts) {
      const base = `http://localhost:${port}`;
      try {
        const res = await fetch(`${base}/customer/test`, { signal: controller.signal });
        if (res.ok) {
          API_BASE_URL = base;
          API_ENDPOINTS = {
            customer: `${API_BASE_URL}/customer`,
            testConnection: `${API_BASE_URL}/customer/test`,
            authLogin: `${API_BASE_URL}/auth/login`,
            authLogins: `${API_BASE_URL}/auth/logins`,
            feedback: `${API_BASE_URL}/feedback`,
            orders: `${API_BASE_URL}/orders`
          };
          backendResolved = true;
          console.log('✅ Backend detected at', API_BASE_URL);
          return true;
        }
      } catch (_) {
        // try next port
      }
    }
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

// Test backend connection on page load (will auto-discover port if needed)
async function testBackendConnection() {
  try {
    if (!backendResolved) {
      await discoverBackendBaseUrl();
    }
    const response = await fetch(API_ENDPOINTS.testConnection);
    if (response.ok) {
      const message = await response.text();
      console.log('✅ Backend connected:', message);
      backendResolved = true;
      return true;
    }
  } catch (error) {
    console.warn('⚠️ Backend not reachable. Make sure Spring Boot server is running on port 8080');
    console.warn('Error:', error.message);
    return false;
  }
}

// Test connection when page loads and auto-submit a test customer once per session
(async () => {
  const ok = await testBackendConnection();
  if (ok) {
    try {
      if (!sessionStorage.getItem('autoTestPosted')) {
        const testPayload = {
          cusName: 'Website Auto Test',
          mobileNo: '9999999999',
          email: 'auto@test.local',
          address: '123 Auto Street',
          city: 'AutoCity',
          pincode: '000000'
        };
        const res = await fetch(API_ENDPOINTS.customer, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(testPayload)
        });
        if (res.ok) {
          sessionStorage.setItem('autoTestPosted', '1');
          const port = new URL(API_BASE_URL).port || '80';
          console.log('✅ Auto test customer saved. Backend port:', port);
          alert(`Auto test customer saved. Backend port: ${port}`);
        } else {
          const txt = await res.text();
          console.warn('Auto post failed:', res.status, txt);
        }
      }
    } catch (e) {
      console.warn('Auto post error:', e);
    }
  }
})();

// Cart state
let cart = [];
const cartCountEl = document.getElementById('cartCount');
const cartItemCountEl = document.getElementById('cartItemCount');

// Fresh Picks - Premium curated items
const freshPicks = [
  { id: 101, name: 'Organic Avocados', category: 'Fruits', price: 499, rating: 4.8, ratingCount: 342, img: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=800&auto=format&fit=crop', badge: 'Organic' },
  { id: 102, name: 'Fresh Strawberries', category: 'Fruits', price: 539, rating: 4.9, ratingCount: 528, img: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?q=80&w=800&auto=format&fit=crop', badge: 'Best Seller' },
  { id: 103, name: 'Baby Spinach', category: 'Vegetables', price: 273, rating: 4.7, ratingCount: 215, img: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=800&auto=format&fit=crop', badge: 'Fresh' },
  { id: 104, name: 'Cherry Tomatoes', category: 'Vegetables', price: 398, rating: 4.6, ratingCount: 189, img: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?q=80&w=800&auto=format&fit=crop', badge: 'Local' },
  { id: 105, name: 'Fresh Milk', category: 'Dairy', price: 331, rating: 4.8, ratingCount: 612, img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop', badge: 'Farm Fresh' },
  { id: 106, name: 'Artisan Cheese', category: 'Dairy', price: 746, rating: 4.9, ratingCount: 276, img: 'https://images.unsplash.com/photo-1604908177522-0401a2c6927e?q=80&w=800&auto=format&fit=crop', badge: 'Premium' },
  { id: 107, name: 'Multigrain Bread', category: 'Bakery', price: 456, rating: 4.7, ratingCount: 334, img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop', badge: 'Healthy' },
  { id: 108, name: 'Organic Eggs', category: 'Dairy', price: 580, rating: 4.8, ratingCount: 567, img: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?q=80&w=800&auto=format&fit=crop', badge: 'Farm Fresh' },
  { id: 109, name: 'Mixed Berries', category: 'Fruits', price: 663, rating: 4.9, ratingCount: 445, img: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?q=80&w=800&auto=format&fit=crop', badge: 'Seasonal' },
  { id: 110, name: 'Fresh Salmon', category: 'Meat & Fish', price: 1244, rating: 4.7, ratingCount: 298, img: 'https://images.unsplash.com/photo-1604908554043-3963e7c1e4e7?q=80&w=800&auto=format&fit=crop', badge: 'Wild Caught' },
];

const products = [
  // Fruits (8 items)
  { id: 1, title: 'Honeycrisp Apples', cat: 'fruits', unit: '1kg', price: 414, img: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?q=80&w=800&auto=format&fit=crop', tag: 'Fresh' },
  { id: 2, title: 'Organic Bananas', cat: 'fruits', unit: '1kg', price: 207, img: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?q=80&w=800&auto=format&fit=crop', tag: 'Organic' },
  { id: 3, title: 'Navel Oranges', cat: 'fruits', unit: '1kg', price: 331, img: 'https://images.unsplash.com/photo-1547514701-42782101795e?q=80&w=800&auto=format&fit=crop', tag: 'Sweet' },
  { id: 4, title: 'Red Grapes', cat: 'fruits', unit: '500g', price: 456, img: 'https://images.unsplash.com/photo-1599819177423-7e1c57c2c86f?q=80&w=800&auto=format&fit=crop', tag: 'Seedless' },
  { id: 5, title: 'Fresh Mangoes', cat: 'fruits', unit: '3 pack', price: 580, img: 'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=800&auto=format&fit=crop', tag: 'Tropical' },
  { id: 6, title: 'Blueberries', cat: 'fruits', unit: '250g', price: 373, img: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?q=80&w=800&auto=format&fit=crop', tag: 'Antioxidant' },
  { id: 7, title: 'Watermelon', cat: 'fruits', unit: '1 whole', price: 663, img: 'https://images.unsplash.com/photo-1587049352846-4a222e784acc?q=80&w=800&auto=format&fit=crop', tag: 'Juicy' },
  { id: 8, title: 'Kiwi Fruit', cat: 'fruits', unit: '6 pack', price: 315, img: 'https://images.unsplash.com/photo-1618897996318-5a901fa6ca71?q=80&w=800&auto=format&fit=crop', tag: 'Vitamin C' },
  
  // Vegetables (8 items)
  { id: 9, title: 'Broccoli Crown', cat: 'vegetables', unit: '500g', price: 149, img: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?q=80&w=800&auto=format&fit=crop', tag: 'Fresh' },
  { id: 10, title: 'Heirloom Tomatoes', cat: 'vegetables', unit: '1kg', price: 331, img: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?q=80&w=800&auto=format&fit=crop', tag: 'New' },
  { id: 11, title: 'Baby Carrots', cat: 'vegetables', unit: '500g', price: 190, img: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?q=80&w=800&auto=format&fit=crop', tag: 'Crunchy' },
  { id: 12, title: 'Bell Peppers Mix', cat: 'vegetables', unit: '3 pack', price: 373, img: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?q=80&w=800&auto=format&fit=crop', tag: 'Colorful' },
  { id: 13, title: 'Fresh Lettuce', cat: 'vegetables', unit: '1 head', price: 165, img: 'https://images.unsplash.com/photo-1556801712-76c8eb07bbc9?q=80&w=800&auto=format&fit=crop', tag: 'Crisp' },
  { id: 14, title: 'Cucumber', cat: 'vegetables', unit: '3 pack', price: 232, img: 'https://images.unsplash.com/photo-1568584711271-e88a6c8b9479?q=80&w=800&auto=format&fit=crop', tag: 'Hydrating' },
  { id: 15, title: 'Sweet Potatoes', cat: 'vegetables', unit: '1kg', price: 290, img: 'https://images.unsplash.com/photo-1596097635780-36e8f00f5c5e?q=80&w=800&auto=format&fit=crop', tag: 'Nutritious' },
  { id: 16, title: 'Zucchini', cat: 'vegetables', unit: '500g', price: 248, img: 'https://images.unsplash.com/photo-1589927986089-35812378d7e4?q=80&w=800&auto=format&fit=crop', tag: 'Versatile' },
  
  // Dairy (8 items)
  { id: 17, title: 'Whole Milk', cat: 'dairy', unit: '1L', price: 290, img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop', tag: 'Fresh' },
  { id: 18, title: 'Greek Yogurt', cat: 'dairy', unit: '500g', price: 356, img: 'https://images.unsplash.com/photo-1585238342020-96629aafbbb3?q=80&w=800&auto=format&fit=crop', tag: 'Protein' },
  { id: 19, title: 'Cheddar Cheese', cat: 'dairy', unit: '400g', price: 580, img: 'https://images.unsplash.com/photo-1604908177522-0401a2c6927e?q=80&w=800&auto=format&fit=crop', tag: 'Sharp' },
  { id: 20, title: 'Butter', cat: 'dairy', unit: '250g', price: 373, img: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?q=80&w=800&auto=format&fit=crop', tag: 'Creamy' },
  { id: 21, title: 'Heavy Cream', cat: 'dairy', unit: '500ml', price: 331, img: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?q=80&w=800&auto=format&fit=crop', tag: 'Rich' },
  { id: 22, title: 'Mozzarella', cat: 'dairy', unit: '250g', price: 456, img: 'https://images.unsplash.com/photo-1618164436241-4473940d1f5c?q=80&w=800&auto=format&fit=crop', tag: 'Fresh' },
  { id: 23, title: 'Sour Cream', cat: 'dairy', unit: '300g', price: 315, img: 'https://images.unsplash.com/photo-1628088061981-e5aee1b5e49f?q=80&w=800&auto=format&fit=crop', tag: 'Tangy' },
  { id: 24, title: 'Cottage Cheese', cat: 'dairy', unit: '500g', price: 414, img: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?q=80&w=800&auto=format&fit=crop', tag: 'Low Fat' },
  
  // Bakery (6 items)
  { id: 25, title: 'Sourdough Bread', cat: 'bakery', unit: '1 loaf', price: 373, img: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=800&auto=format&fit=crop', tag: 'Fresh' },
  { id: 26, title: 'Whole Wheat Bread', cat: 'bakery', unit: '1 loaf', price: 331, img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop', tag: 'Healthy' },
  { id: 27, title: 'Croissants', cat: 'bakery', unit: '4 pack', price: 497, img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop', tag: 'Buttery' },
  { id: 28, title: 'Bagels', cat: 'bakery', unit: '6 pack', price: 398, img: 'https://images.unsplash.com/photo-1612182062631-5e0d1f2c2c5f?q=80&w=800&auto=format&fit=crop', tag: 'Chewy' },
  { id: 29, title: 'Baguette', cat: 'bakery', unit: '1 loaf', price: 290, img: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=800&auto=format&fit=crop', tag: 'Crispy' },
  { id: 30, title: 'Dinner Rolls', cat: 'bakery', unit: '12 pack', price: 331, img: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?q=80&w=800&auto=format&fit=crop', tag: 'Soft' },
  
  // Meat & Fish (6 items)
  { id: 31, title: 'Fresh Salmon', cat: 'meat', unit: '500g', price: 1244, img: 'https://images.unsplash.com/photo-1604908554043-3963e7c1e4e7?q=80&w=800&auto=format&fit=crop', tag: 'Wild' },
  { id: 32, title: 'Chicken Breast', cat: 'meat', unit: '1kg', price: 829, img: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=800&auto=format&fit=crop', tag: 'Lean' },
  { id: 33, title: 'Ground Beef', cat: 'meat', unit: '500g', price: 663, img: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?q=80&w=800&auto=format&fit=crop', tag: 'Premium' },
  { id: 34, title: 'Shrimp', cat: 'meat', unit: '400g', price: 1078, img: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?q=80&w=800&auto=format&fit=crop', tag: 'Fresh' },
  { id: 35, title: 'Pork Chops', cat: 'meat', unit: '600g', price: 746, img: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=800&auto=format&fit=crop', tag: 'Tender' },
  { id: 36, title: 'Tuna Steaks', cat: 'meat', unit: '400g', price: 1120, img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop', tag: 'Sushi Grade' },
  
  // Snacks (6 items)
  { id: 37, title: 'Sea Salt Chips', cat: 'snacks', unit: '200g', price: 248, img: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?q=80&w=800&auto=format&fit=crop', tag: 'Crispy' },
  { id: 38, title: 'Mixed Nuts', cat: 'snacks', unit: '300g', price: 539, img: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?q=80&w=800&auto=format&fit=crop', tag: 'Protein' },
  { id: 39, title: 'Granola Bars', cat: 'snacks', unit: '10 pack', price: 414, img: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?q=80&w=800&auto=format&fit=crop', tag: 'Energy' },
  { id: 40, title: 'Popcorn', cat: 'snacks', unit: '250g', price: 290, img: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?q=80&w=800&auto=format&fit=crop', tag: 'Light' },
  { id: 41, title: 'Trail Mix', cat: 'snacks', unit: '400g', price: 497, img: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?q=80&w=800&auto=format&fit=crop', tag: 'Healthy' },
  { id: 42, title: 'Pretzels', cat: 'snacks', unit: '300g', price: 315, img: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?q=80&w=800&auto=format&fit=crop', tag: 'Crunchy' },
];

// Load admin-added products from localStorage
function loadAdminProducts() {
  try {
    const adminProducts = localStorage.getItem('adminProducts');
    return adminProducts ? JSON.parse(adminProducts) : [];
  } catch (error) {
    console.error('Error loading admin products:', error);
    return [];
  }
}

// Combine original products with admin-added products
function getAllProducts() {
  const adminProducts = loadAdminProducts();
  return [...products, ...adminProducts];
}

// Render Fresh Picks
const freshGrid = document.getElementById('freshGrid');
function renderFreshPicks() {
  const stars = (rating) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return '★'.repeat(full) + (half ? '⯨' : '') + '☆'.repeat(empty);
  };

  freshGrid.innerHTML = freshPicks.map(item => `
    <article class="fresh-card" data-id="${item.id}">
      <div class="fresh-img-wrap">
        <img src="${item.img}" alt="${item.name}" class="fresh-img">
        <span class="fresh-badge">${item.badge}</span>
      </div>
      <div class="fresh-body">
        <div class="fresh-category">${item.category}</div>
        <h3 class="fresh-title">${item.name}</h3>
        <div class="fresh-rating">
          <span class="stars-fresh">${stars(item.rating)}</span>
          <span class="rating-count">(${item.ratingCount})</span>
        </div>
      </div>
      <div class="fresh-foot">
        <div class="fresh-price">₹${item.price}</div>
        <button class="fresh-add" data-id="${item.id}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 12.39a2 2 0 0 0 2 1.61h7.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          Add
        </button>
      </div>
    </article>
  `).join('');
  
  // Trigger staggered animation
  setTimeout(() => {
    const cards = document.querySelectorAll('.fresh-card');
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.add('animate-in');
      }, index * 100);
    });
  }, 100);
}
renderFreshPicks();

// Add fresh picks to cart
freshGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.fresh-add');
  if (!btn) return;
  const id = parseInt(btn.dataset.id);
  const item = freshPicks.find(p => p.id === id);
  if (!item) return;
  
  // Convert to cart format
  const cartItem = {
    id: item.id,
    title: item.name,
    unit: item.category,
    price: item.price,
    img: item.img
  };
  
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...cartItem, qty: 1 });
  }
  updateCartUI();
  
  // Visual feedback
  const originalText = btn.innerHTML;
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Added';
  btn.disabled = true;
  setTimeout(() => { 
    btn.innerHTML = originalText;
    btn.disabled = false; 
  }, 1200);
});

const grid = document.getElementById('productGrid');
function render(list) {
  grid.innerHTML = list.map(p => `
    <article class="p-card" data-cat="${p.cat}" data-title="${p.title.toLowerCase()}">
      <div class="p-media">
        <img src="${p.img}" alt="${p.title}">
        <span class="tag">${p.tag}</span>
      </div>
      <div class="p-body">
        <h3 class="p-title">${p.title}</h3>
        <div class="p-meta">${p.unit}</div>
      </div>
      <div class="p-foot">
        <div class="price">₹${p.price}</div>
        <button class="add" data-id="${p.id}">Add</button>
      </div>
    </article>
  `).join('');
}
// Make render available globally for animations
window.render = render;
render(getAllProducts());

// Cart functions
function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = count;
  cartItemCountEl.textContent = count;
  
  const cartItemsEl = document.getElementById('cartItems');
  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="empty-state">
        <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 12.39a2 2 0 0 0 2 1.61h7.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
        <p>Your cart is empty</p>
      </div>
    `;
  } else {
    cartItemsEl.innerHTML = cart.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <img src="${item.img}" alt="${item.title}" class="cart-item-img">
        <div class="cart-item-info">
          <h4 class="cart-item-title">${item.title}</h4>
          <div class="cart-item-meta">${item.unit} • ₹${item.price}</div>
          <div class="cart-item-controls">
            <button class="qty-btn dec" data-id="${item.id}">−</button>
            <span class="qty">${item.qty}</span>
            <button class="qty-btn inc" data-id="${item.id}">+</button>
            <button class="remove-btn" data-id="${item.id}">Remove</button>
          </div>
        </div>
      </div>
    `).join('');
  }
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const delivery = subtotal >= 2000 ? 0 : 50;
  const total = subtotal + delivery;
  
  document.getElementById('cartSubtotal').textContent = `₹${subtotal}`;
  document.getElementById('cartDelivery').textContent = delivery === 0 ? 'Free' : `₹${delivery}`;
  document.getElementById('cartTotal').textContent = `₹${total}`;
}

function addToCart(productId) {
  const allProducts = getAllProducts();
  const product = allProducts.find(p => p.id === productId);
  if (!product) return;
  
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
}

// Add to cart
grid.addEventListener('click', (e) => {
  const btn = e.target.closest('.add');
  if (!btn) return;
  const id = parseInt(btn.dataset.id);
  addToCart(id);
  btn.textContent = 'Added';
  btn.disabled = true;
  setTimeout(() => { btn.textContent = 'Add'; btn.disabled = false; }, 800);
});

// Cart controls
document.getElementById('cartItems').addEventListener('click', (e) => {
  const id = parseInt(e.target.dataset.id);
  if (!id) return;
  
  if (e.target.classList.contains('inc')) {
    const item = cart.find(i => i.id === id);
    if (item) item.qty += 1;
  } else if (e.target.classList.contains('dec')) {
    const item = cart.find(i => i.id === id);
    if (item && item.qty > 1) item.qty -= 1;
  } else if (e.target.classList.contains('remove-btn')) {
    cart = cart.filter(i => i.id !== id);
  }
  updateCartUI();
});

// Category chips
const chips = document.querySelectorAll('.chip');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  const f = chip.dataset.filter;
  const allProducts = getAllProducts();
  const list = f === 'all' ? allProducts : allProducts.filter(p => p.cat === f);
  render(list);
  
  // Re-trigger staggered animation after filter
  setTimeout(() => {
    const cards = document.querySelectorAll('.p-card');
    cards.forEach((card, index) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      setTimeout(() => {
        card.style.animation = 'slideUp 0.4s cubic-bezier(0.25, 1, 0.5, 1) forwards';
      }, index * 50);
    });
  }, 10);
}));

// Category cards
const cats = document.querySelectorAll('.cat');
cats.forEach(c => c.addEventListener('click', () => {
  const f = c.dataset.filter;
  const chip = Array.from(chips).find(ch => ch.dataset.filter === f);
  if (chip) chip.click();
  window.location.hash = '#products';
}));

// Search
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const q = searchInput.value.trim().toLowerCase();
  const allProducts = getAllProducts();
  const list = q ? allProducts.filter(p => p.title.toLowerCase().includes(q)) : allProducts;
  render(list);
  window.location.hash = '#products';
});

// Search overlay
const searchOverlay = document.getElementById('searchOverlay');
const searchFormOverlay = document.getElementById('searchFormOverlay');
const searchInputOverlay = document.getElementById('searchInputOverlay');
const searchResults = document.getElementById('searchResults');

document.getElementById('openSearch').addEventListener('click', () => {
  searchOverlay.classList.add('active');
  searchInputOverlay.focus();
});

document.getElementById('closeSearch').addEventListener('click', () => {
  searchOverlay.classList.remove('active');
  searchInputOverlay.value = '';
  searchResults.innerHTML = '';
});

searchInputOverlay.addEventListener('input', (e) => {
  const q = e.target.value.trim().toLowerCase();
  if (!q) {
    searchResults.innerHTML = '';
    return;
  }
  const results = products.filter(p => p.title.toLowerCase().includes(q));
  searchResults.innerHTML = results.map(p => `
    <div class="search-result-item" data-id="${p.id}">
      <img src="${p.img}" alt="${p.title}">
      <div class="search-result-info">
        <h4>${p.title}</h4>
        <p>${p.unit} • $${p.price.toFixed(2)}</p>
      </div>
    </div>
  `).join('');
});

searchResults.addEventListener('click', (e) => {
  const item = e.target.closest('.search-result-item');
  if (!item) return;
  const id = parseInt(item.dataset.id);
  addToCart(id);
  searchOverlay.classList.remove('active');
  cartDrawer.classList.add('active');
});

searchFormOverlay.addEventListener('submit', (e) => {
  e.preventDefault();
  const q = searchInputOverlay.value.trim().toLowerCase();
  const allProducts = getAllProducts();
  const list = q ? allProducts.filter(p => p.title.toLowerCase().includes(q)) : allProducts;
  render(list);
  searchOverlay.classList.remove('active');
  window.location.hash = '#products';
});

// Cart drawer
const cartDrawer = document.getElementById('cartDrawer');
document.getElementById('cartBtn').addEventListener('click', () => {
  cartDrawer.classList.add('active');
});
document.getElementById('closeCart').addEventListener('click', () => {
  cartDrawer.classList.remove('active');
});

// Checkout functionality
const checkoutOverlay = document.getElementById('checkoutOverlay');
const checkoutForm = document.getElementById('checkoutForm');
let currentStep = 3;

// Purchase history helpers
function getSignedInEmail() {
  try { return localStorage.getItem('authEmail') || ''; } catch (_) { return ''; }
}
function getHistoryKey(email) { return `orders:${email.toLowerCase()}`; }
function loadOrderHistory(email) {
  if (!email) return [];
  try {
    const raw = localStorage.getItem(getHistoryKey(email));
    return raw ? JSON.parse(raw) : [];
  } catch (_) { return []; }
}
function saveOrderHistory(email, order) {
  if (!email) return;
  const list = loadOrderHistory(email);
  list.unshift(order);
  try { localStorage.setItem(getHistoryKey(email), JSON.stringify(list.slice(0, 50))); } catch (_) {}
}

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) return;
  checkoutOverlay.classList.add('active');
  cartDrawer.classList.remove('active');
  currentStep = 3;
  generateOrderReview();
  updateCheckoutStep(3);
  
  // Auto-fill user name from email (part before @)
  const userEmail = getSignedInEmail();
  if (userEmail) {
    const userName = userEmail.split('@')[0];
    const userNameField = document.getElementById('userName');
    if (userNameField && !userNameField.value) {
      userNameField.value = userName;
    }
  }
});

document.getElementById('closeCheckout').addEventListener('click', () => {
  checkoutOverlay.classList.remove('active');
  checkoutForm.reset();
  currentStep = 3;
  updateCheckoutStep(3);
});

function updateCheckoutStep(step) {
  // Update step indicators (reversed order: step 3 is index 0, step 2 is index 1, step 1 is index 2)
  document.querySelectorAll('.step').forEach((s, i) => {
    const stepNum = parseInt(s.getAttribute('data-step'));
    if ((step === 3 && stepNum === 3) ||
        (step === 2 && (stepNum === 3 || stepNum === 2)) ||
        (step === 1 && (stepNum === 3 || stepNum === 2 || stepNum === 1))) {
      s.classList.add('active');
    } else {
      s.classList.remove('active');
    }
  });
  
  // Update step content
  document.querySelectorAll('.checkout-step-content').forEach((content) => {
    if (content.id === `step${step}`) {
      content.classList.add('active');
    } else {
      content.classList.remove('active');
    }
  });
  
  currentStep = step;
}

// Step 3 to Step 2 (Confirm to Details)
document.getElementById('nextToDetails').addEventListener('click', () => {
  updateCheckoutStep(2);
});

// Step 2 to Step 1 (Details to Payment)
document.getElementById('nextToPayment').addEventListener('click', () => {
  // Validate user details
  const userName = document.getElementById('userName').value.trim();
  const userPhone = document.getElementById('userPhone').value.trim();
  const userAddress = document.getElementById('userAddress').value.trim();
  
  if (!userName || !userPhone || !userAddress) {
    alert('❌ Please fill in all delivery information fields');
    return;
  }
  
  if (userPhone.length !== 10 || !/^[0-9]+$/.test(userPhone)) {
    alert('❌ Please enter a valid 10-digit phone number');
    return;
  }
  
  updateCheckoutStep(1);
});

// Step 2 back to Step 3 (Details back to Confirm)
document.getElementById('backToConfirm').addEventListener('click', () => {
  updateCheckoutStep(3);
});

// Step 1 back to Step 2 (Payment back to Details)
document.getElementById('backToDetails').addEventListener('click', () => {
  updateCheckoutStep(2);
});

function generateOrderReview() {
  const reviewEl = document.getElementById('orderReview');
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const delivery = subtotal >= 2000 ? 0 : 50;
  const total = subtotal + delivery;
  
  const paymentLabels = {
    'cod': 'Cash on Delivery',
    'gpay': 'Google Pay / UPI',
    'card': 'Credit/Debit Card'
  };
  
  reviewEl.innerHTML = `
    <div class="review-section">
      <h5>Order Items</h5>
      <div class="review-items">
        ${cart.map(item => `
          <div class="review-item">
            <img src="${item.img}" alt="${item.title}">
            <div class="review-item-info">
              <strong>${item.title}</strong>
              <span>${item.qty} x ₹${item.price} = ₹${item.qty * item.price}</span>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="review-total">
        <span>Total Amount:</span>
        <span>₹${total}</span>
      </div>
    </div>
  `;
}

// Place Order
checkoutForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  // Generate order number
  const orderNumber = 'GRO' + Date.now().toString().slice(-8);
  const orderDate = new Date().toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const delivery = subtotal >= 2000 ? 0 : 50;
  const total = subtotal + delivery;
  
  const paymentLabels = {
    'cod': 'Cash on Delivery',
    'gpay': 'Google Pay / UPI',
    'card': 'Credit/Debit Card'
  };
  
  // Get user details from form
  const userName = document.getElementById('userName').value.trim();
  const userPhone = document.getElementById('userPhone').value.trim();
  const userAddress = document.getElementById('userAddress').value.trim();
  const userEmail = getSignedInEmail();
  
  // Generate customer information section
  let customerSection = `
    <div class="order-info">
      <h4>📍 Delivery Information</h4>
      <p><strong>Name:</strong> <span>${userName}</span></p>
      <p><strong>Phone:</strong> <span>${userPhone}</span></p>
      <p><strong>Address:</strong> <span>${userAddress}</span></p>
      ${userEmail ? `<p><strong>Email:</strong> <span>${userEmail}</span></p>` : ''}
    </div>
  `;
  
  // Generate order details for printing
  const orderDetailsEl = document.getElementById('orderDetails');
  orderDetailsEl.innerHTML = `
    <div style="text-align: center; margin-bottom: 32px; padding-bottom: 24px; border-bottom: 2px solid rgba(46,204,113,0.3);">
      <div style="display: inline-flex; align-items: center; gap: 12px; margin-bottom: 12px;">
        <span style="font-size: 48px; filter: drop-shadow(0 4px 8px rgba(46,204,113,0.4));">🥬</span>
        <h1 style="margin: 0; font-size: 36px; font-weight: 700; background: linear-gradient(135deg, #2ecc71, #16a34a); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">Gromuse</h1>
      </div>
      <p style="margin: 0; color: #98a2b3; font-size: 14px; letter-spacing: 0.5px;">Fresh Groceries Delivered to Your Doorstep</p>
      <div style="margin-top: 16px; display: inline-flex; gap: 16px; font-size: 12px; color: var(--muted);">
        <span>📞 1800-123-4567</span>
        <span>✉️ support@gromuse.com</span>
      </div>
    </div>
    
    ${customerSection}
    
    <div class="order-info">
      <h4>📋 Order Information</h4>
      <p><strong>Order Number:</strong> <span style="color: #2ecc71; font-family: monospace; font-size: 15px;">${orderNumber}</span></p>
      <p><strong>Order Date:</strong> <span>${orderDate}</span></p>
      <p><strong>Payment Method:</strong> <span>${paymentLabels[document.querySelector('input[name="paymentMethod"]:checked').value]}</span></p>
      <p><strong>Status:</strong> <span style="color: #fbbf24; font-weight: 600;">⏳ Processing</span></p>
    </div>
    
    <div class="order-info">
      <h4>🛒 Order Items</h4>
      <div style="margin-top: 12px;">
        ${cart.map((item, index) => `
          <div style="display: flex; justify-content: space-between; align-items: center; margin: 12px 0; padding: 12px; background: rgba(0,0,0,0.2); border-radius: 10px; border-left: 3px solid #2ecc71; transition: all 0.2s ease;">
            <div style="flex: 1;">
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
                <span style="background: rgba(46,204,113,0.2); color: #2ecc71; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 700;">#${index + 1}</span>
                <strong style="font-size: 15px;">${item.title}</strong>
              </div>
              <small style="color: #98a2b3; font-size: 12px;">📦 ${item.unit}</small>
            </div>
            <div style="text-align: right;">
              <div style="color: #98a2b3; font-size: 13px; margin-bottom: 4px;">${item.qty} × ₹${item.price}</div>
              <strong style="font-size: 16px; color: #2ecc71;">₹${item.qty * item.price}</strong>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
    
    <div class="order-info" style="background: linear-gradient(135deg, rgba(46,204,113,0.1), rgba(46,204,113,0.05)); border: 1px solid rgba(46,204,113,0.3);">
      <h4>💰 Payment Summary</h4>
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; margin: 8px 0; background: rgba(0,0,0,0.15); border-radius: 8px;">
        <span style="color: #e6f2ec;">Subtotal</span>
        <strong style="font-size: 15px;">₹${subtotal}</strong>
      </div>
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; margin: 8px 0; background: rgba(0,0,0,0.15); border-radius: 8px;">
        <span style="color: #e6f2ec;">Delivery Charges</span>
        <strong style="font-size: 15px; color: ${delivery === 0 ? '#2ecc71' : '#e6f2ec'};">${delivery === 0 ? '🎉 Free' : '₹' + delivery}</strong>
      </div>
      <div style="display: flex; justify-content: space-between; align-items: center; margin: 16px 0 0 0; padding: 16px 12px; background: linear-gradient(135deg, rgba(46,204,113,0.2), rgba(46,204,113,0.1)); border-radius: 10px; border: 2px solid #2ecc71; box-shadow: 0 4px 12px rgba(46,204,113,0.2);">
        <span style="font-size: 18px; font-weight: 700; color: #fff;">Total Amount</span>
        <strong style="font-size: 24px; color: #2ecc71; text-shadow: 0 2px 8px rgba(46,204,113,0.3);">₹${total}</strong>
      </div>
      ${subtotal >= 2000 ? '<div style="text-align: center; margin-top: 12px; padding: 8px; background: rgba(46,204,113,0.15); border-radius: 8px; color: #2ecc71; font-size: 13px; font-weight: 600;">🎊 You saved ₹50 on delivery!</div>' : ''}
    </div>
    
    <div style="text-align: center; margin-top: 28px; padding: 20px; background: rgba(255,255,255,0.03); border-radius: 12px; border: 1px solid rgba(255,255,255,0.08);">
      <p style="margin: 0 0 8px 0; color: #2ecc71; font-size: 16px; font-weight: 600;">✨ Thank you for shopping with Gromuse!</p>
      <p style="margin: 0; color: #98a2b3; font-size: 13px; line-height: 1.6;">Your order will be delivered within 24-48 hours.<br>Track your order status in the Purchase History section.</p>
    </div>
  `;
  
  // Save complete bill details to database
  const selectedPaymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
  const billData = {
    orderNumber: orderNumber,
    orderDate: new Date().toISOString(),
    customerEmail: userEmail || '',
    customerName: userName,
    customerPhone: userPhone,
    customerAddress: userAddress,
    paymentMethod: paymentLabels[selectedPaymentMethod],
    subtotal: subtotal,
    deliveryCharge: delivery,
    totalAmount: total,
    items: cart.map(item => ({
      productId: item.id,
      productTitle: item.title,
      productUnit: item.unit,
      productPrice: item.price,
      productImage: item.img || '',
      quantity: item.qty,
      itemTotal: item.price * item.qty
    }))
  };

  console.log('💾 Saving bill to database...', billData);

  // Send to backend
  fetch(API_ENDPOINTS.orders, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(billData)
  })
  .then(response => {
    console.log('Response status:', response.status);
    if (response.ok) {
      return response.json();
    } else {
      throw new Error('Failed to save to database');
    }
  })
  .then(savedOrder => {
    console.log('✅ Bill saved to database successfully!', savedOrder);
    alert('✅ Order placed and saved to database!\nOrder ID: ' + savedOrder.id + '\nOrder Number: ' + savedOrder.orderNumber);
  })
  .catch(error => {
    console.error('❌ Error saving bill to database:', error);
    alert('⚠️ Order placed but failed to save to database.\nOrder Number: ' + orderNumber + '\nPlease save this for your records.');
  });

  // Show confirmation modal
  checkoutOverlay.classList.remove('active');
  document.getElementById('orderConfirmationOverlay').classList.add('active');

  // Save order to purchase history for signed-in user (localStorage backup)
  const signedInEmail = getSignedInEmail();
  if (signedInEmail) {
    const orderPayload = {
      orderNumber,
      orderDate: new Date().toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      paymentMethod: paymentLabels[selectedPaymentMethod],
      customerName: userName,
      customerPhone: userPhone,
      customerAddress: userAddress,
      items: cart.map(item => ({ id: item.id, title: item.title, unit: item.unit, price: item.price, qty: item.qty, img: item.img })),
      subtotal,
      delivery,
      total
    };
    saveOrderHistory(signedInEmail, orderPayload);
  }
  
  // Clear cart
  cart = [];
  updateCartUI();
  
  // Reset form
  checkoutForm.reset();
  currentStep = 3;
  updateCheckoutStep(3);
});

// Save Order
document.getElementById('saveOrder').addEventListener('click', () => {
  const orderDetailsEl = document.getElementById('orderDetails');
  const orderContent = orderDetailsEl.innerText || orderDetailsEl.textContent;
  
  // Create a blob with the order details
  const blob = new Blob([orderContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  
  // Create a temporary link and trigger download
  const a = document.createElement('a');
  a.href = url;
  a.download = `Gromuse_Order_${Date.now()}.txt`;
  document.body.appendChild(a);
  a.click();
  
  // Clean up
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  // Show success message
  alert('✅ Order details saved successfully!');
});

// Close confirmation
document.getElementById('closeConfirmation').addEventListener('click', () => {
  document.getElementById('orderConfirmationOverlay').classList.remove('active');
});

// Mobile menu
const mobileMenu = document.getElementById('mobileMenu');
document.getElementById('menuBtn').addEventListener('click', () => {
  mobileMenu.classList.add('active');
});
document.getElementById('closeMenu').addEventListener('click', () => {
  mobileMenu.classList.remove('active');
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
  });
});

// Close overlays on escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    searchOverlay.classList.remove('active');
    cartDrawer.classList.remove('active');
    mobileMenu.classList.remove('active');
    checkoutOverlay.classList.remove('active');
    document.getElementById('orderConfirmationOverlay').classList.remove('active');
    const loginOverlay = document.getElementById('loginOverlay');
    if (loginOverlay) loginOverlay.classList.remove('active');
    const historyOverlay = document.getElementById('historyOverlay');
    if (historyOverlay) historyOverlay.classList.remove('active');
  }
});

// Auth UI (User and Admin)
(function initAuth() {
  const openLogin = document.getElementById('openLogin');
  const loginOverlay = document.getElementById('loginOverlay');
  const closeLogin = document.getElementById('closeLogin');
  const userForm = document.getElementById('userLogin');
  const adminForm = document.getElementById('adminLogin');
  const authStatus = document.getElementById('authStatus');
  const logoutBtn = document.getElementById('logoutBtn');
  const historyBtn = document.getElementById('historyBtn');
  const mainContent = document.getElementById('main-content');
  const mainNav = document.getElementById('mainNav');
  const openSearch = document.getElementById('openSearch');
  const cartBtn = document.getElementById('cartBtn');
  const menuBtn = document.getElementById('menuBtn');
  const authTabs = document.querySelectorAll('.auth-tab');
  const authPanels = document.querySelectorAll('.auth-panel');

  // Tab switching
  authTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const tabType = tab.getAttribute('data-tab');
      
      // Update tabs
      authTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Update panels
      authPanels.forEach(panel => {
        panel.classList.remove('active');
        if ((tabType === 'user' && panel.id === 'userLogin') ||
            (tabType === 'admin' && panel.id === 'adminLogin')) {
          panel.classList.add('active');
        }
      });
      
      // Focus on first input
      setTimeout(() => {
        const activePanel = document.querySelector('.auth-panel.active');
        const firstInput = activePanel?.querySelector('input[type="email"], input[type="text"]');
        if (firstInput) firstInput.focus();
      }, 100);
    });
  });

  function setAuthState(state) {
    try {
      if (state) {
        localStorage.setItem('authRole', state.role);
        localStorage.setItem('authEmail', state.email || '');
      }
      const role = localStorage.getItem('authRole');
      const email = localStorage.getItem('authEmail');
      if (role) {
        if (openLogin) openLogin.style.display = 'none';
        if (authStatus) {
          authStatus.style.display = 'inline';
          if (role === 'admin') {
            authStatus.textContent = '👑 Admin (Harshita)';
          } else {
            authStatus.textContent = `User${email ? ' (' + email + ')' : ''}`;
          }
        }
        if (logoutBtn) logoutBtn.style.display = 'inline-flex';
        if (historyBtn && role === 'user') historyBtn.style.display = 'inline-flex';
        
        // For admin: hide main page and shopping elements (they'll be redirected to dashboard)
        // For user: show main page and shopping elements
        if (role === 'admin') {
          if (mainContent) {
            mainContent.style.display = 'none';
            mainContent.style.opacity = '0';
          }
          // Hide shopping-related elements for admin
          if (mainNav) mainNav.style.display = 'none';
          if (openSearch) openSearch.style.display = 'none';
          if (cartBtn) cartBtn.style.display = 'none';
          if (menuBtn) menuBtn.style.display = 'none';
        } else {
          if (mainContent) {
            mainContent.style.display = 'block';
            mainContent.style.opacity = '1';
          }
          // Show shopping-related elements for users
          if (mainNav) mainNav.style.display = 'flex';
          if (openSearch) openSearch.style.display = 'inline-flex';
          if (cartBtn) cartBtn.style.display = 'inline-flex';
          if (menuBtn) menuBtn.style.display = 'inline-flex';
        }
      } else {
        // Not logged in - show shopping interface
        if (openLogin) openLogin.style.display = 'inline-flex';
        if (authStatus) authStatus.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'none';
        if (historyBtn) historyBtn.style.display = 'none';
        if (mainContent) {
          mainContent.style.display = 'block';
          mainContent.style.opacity = '1';
        }
        // Show shopping elements for non-logged in users
        if (mainNav) mainNav.style.display = 'flex';
        if (openSearch) openSearch.style.display = 'inline-flex';
        if (cartBtn) cartBtn.style.display = 'inline-flex';
        if (menuBtn) menuBtn.style.display = 'inline-flex';
      }
    } catch (_) {
      // ignore
    }
  }
  
  if (openLogin) openLogin.addEventListener('click', () => { 
    loginOverlay.classList.add('active'); 
    const e = document.getElementById('userEmail'); 
    if (e) e.focus(); 
  });
  
  if (closeLogin) closeLogin.addEventListener('click', () => { 
    loginOverlay.classList.remove('active'); 
  });

  // User Login
  if (userForm) userForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('userEmail').value.trim();
    const pass = document.getElementById('userPassword').value;
    if (!email || pass.length < 4) {
      alert('Enter a valid email and a password with at least 4 characters.');
      return;
    }
    // Persist login event to backend
    try {
      fetch(API_ENDPOINTS.authLogin, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass })
      }).then(r => r.text()).then(() => {
        console.log('User login saved to backend');
      }).catch(() => {});
    } catch (_) {}

    // Set auth state
    setAuthState({ role: 'user', email });
    loginOverlay.classList.remove('active');
    alert('✅ Logged in successfully!');
  });

  // Admin Login
  if (adminForm) adminForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('adminUsername').value.trim();
    const pass = document.getElementById('adminPassword').value;
    
    // Hardcoded admin credentials validation
    const ADMIN_USERNAME = 'harshita';
    const ADMIN_PASSWORD = '032703';
    
    if (username !== ADMIN_USERNAME || pass !== ADMIN_PASSWORD) {
      alert('❌ Invalid admin credentials! Access denied.');
      // Clear the password field
      document.getElementById('adminPassword').value = '';
      return;
    }
    
    setAuthState({ role: 'admin', email: username });
    
    // Persist admin login to backend
    try {
      fetch(API_ENDPOINTS.authLogin, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: username, password: pass, role: 'admin' })
      }).then(r => r.text()).then(() => {
        console.log('Admin login saved to backend');
      }).catch(() => {});
    } catch (_) {}
    
    // Redirect to admin dashboard page
    alert('👑 Logged in as Admin - Redirecting to dashboard...');
    setTimeout(() => {
      window.location.href = 'admin-dashboard.html';
    }, 500);
  });

  if (logoutBtn) logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('authRole');
    localStorage.removeItem('authEmail');
    setAuthState(null);
    alert('Logged out successfully');
  });

  // Initialize on load - restore auth state if user was logged in
  const currentRole = localStorage.getItem('authRole');
  const currentEmail = localStorage.getItem('authEmail');
  
  if (currentRole) {
    // User was previously logged in, restore their session
    setAuthState({ role: currentRole, email: currentEmail });
    
    // If admin is already logged in, redirect to dashboard
    if (currentRole === 'admin') {
      window.location.href = 'admin-dashboard.html';
    }
  } else {
    // No existing session
    setAuthState(null);
  }
})();

// History UI
(function initHistory() {
  const historyBtn = document.getElementById('historyBtn');
  const historyOverlay = document.getElementById('historyOverlay');
  const closeHistory = document.getElementById('closeHistory');
  const historyContent = document.getElementById('historyContent');

  function renderHistory() {
    const email = getSignedInEmail();
    const orders = loadOrderHistory(email);
    if (!orders.length) {
      historyContent.innerHTML = `<div class="history-empty">No orders yet. Place your first order to see it here.</div>`;
      return;
    }
    historyContent.innerHTML = orders.map((o, index) => `
      <div class="history-order">
        <div class="history-head">
          <div><strong>${o.orderNumber}</strong></div>
          <div class="history-meta">${o.orderDate} • ${o.paymentMethod}</div>
        </div>
        ${o.customerName ? `
        <div class="history-items" style="padding: 12px 16px; background: rgba(46,204,113,0.05); border-bottom: 1px solid rgba(255,255,255,0.08);">
          <div style="font-size: 13px; color: var(--muted); margin-bottom: 4px;">Delivery Information</div>
          <div style="font-size: 14px;"><strong>Name:</strong> ${o.customerName}</div>
          <div style="font-size: 14px;"><strong>Phone:</strong> ${o.customerPhone}</div>
          <div style="font-size: 14px;"><strong>Address:</strong> ${o.customerAddress}</div>
        </div>
        ` : ''}
        <div class="history-items">
          ${o.items.map(it => `
            <div class="history-item">
              <img src="${it.img}" alt="${it.title}">
              <div class="history-item-info">
                <div><strong>${it.title}</strong></div>
                <div class="history-meta">${it.qty} x ₹${it.price}${it.unit ? ' • ' + it.unit : ''}</div>
              </div>
              <div>₹${it.qty * it.price}</div>
            </div>
          `).join('')}
        </div>
        <div class="history-total">
          <span>Total</span>
          <span>₹${o.total}</span>
        </div>
        <div style="padding: 12px 16px; border-top: 1px solid rgba(255,255,255,0.08); display: flex; justify-content: space-between; align-items: center;">
          ${o.received ? `
            <div style="display: flex; align-items: center; gap: 8px; color: var(--primary);">
              <span style="font-size: 20px;">✓</span>
              <span style="font-weight: 600;">Order Received</span>
            </div>
          ` : `
            <button class="btn btn-primary" onclick="markAsReceived(${index})" style="padding: 8px 16px; font-size: 14px;">
              ✓ Mark as Received
            </button>
          `}
        </div>
      </div>
    `).join('');
  }

  // Function to mark order as received
  window.markAsReceived = function(orderIndex) {
    const email = getSignedInEmail();
    if (!email) return;
    
    const orders = loadOrderHistory(email);
    if (orders[orderIndex]) {
      orders[orderIndex].received = true;
      orders[orderIndex].receivedDate = new Date().toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
      
      // Save updated orders
      try {
        localStorage.setItem(getHistoryKey(email), JSON.stringify(orders));
      } catch (_) {}
      
      // Re-render history
      renderHistory();
      
      alert('✅ Order marked as received!');
    }
  };

  if (historyBtn) historyBtn.addEventListener('click', () => { renderHistory(); historyOverlay.classList.add('active'); });
  if (closeHistory) closeHistory.addEventListener('click', () => { historyOverlay.classList.remove('active'); });
})();

// Admin Dashboard UI
(function initAdminDashboard() {
  const adminDashboardBtn = document.getElementById('adminDashboardBtn');
  const adminDashboard = document.getElementById('adminDashboard');
  const closeAdminDashboard = document.getElementById('closeAdminDashboard');

  if (adminDashboardBtn) {
    adminDashboardBtn.addEventListener('click', () => {
      adminDashboard.classList.add('active');
    });
  }

  if (closeAdminDashboard) {
    closeAdminDashboard.addEventListener('click', () => {
      adminDashboard.classList.remove('active');
    });
  }
})();

