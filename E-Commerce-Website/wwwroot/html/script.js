
const products = [
    { id: 1, name: "Wireless Headphones", price: 79.99, image: "https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=400", description: "Premium wireless headphones with noise cancellation and superior sound quality." },
    { id: 2, name: "Smart Watch", price: 199.99, image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400", description: "Advanced smartwatch with fitness tracking and health monitoring features." },
    { id: 3, name: "Laptop Backpack", price: 49.99, image: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=400", description: "Durable and spacious laptop backpack with multiple compartments." },
    { id: 4, name: "USB-C Hub", price: 34.99, image: "https://images.pexels.com/photos/7233439/pexels-photo-7233439.jpeg?auto=compress&cs=tinysrgb&w=400", description: "Multi-port USB-C hub for connecting all your devices seamlessly." },
    { id: 5, name: "Wireless Mouse", price: 29.99, image: "https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=400", description: "Ergonomic wireless mouse with precision tracking and long battery life." },
    { id: 6, name: "Phone Stand", price: 19.99, image: "https://images.pexels.com/photos/4316731/pexels-photo-4316731.jpeg?auto=compress&cs=tinysrgb&w=400", description: "Adjustable phone stand perfect for video calls and watching content." },
    { id: 7, name: "Bluetooth Speaker", price: 59.99, image: "https://images.pexels.com/photos/8000617/pexels-photo-8000617.jpeg?auto=compress&cs=tinysrgb&w=400", description: "Portable Bluetooth speaker with rich sound and waterproof design." },
    { id: 8, name: "Webcam HD", price: 89.99, image: "https://images.pexels.com/photos/2582928/pexels-photo-2582928.jpeg?auto=compress&cs=tinysrgb&w=400", description: "Full HD webcam with auto-focus and built-in microphone." },
    { id: 9, name: "Desk Lamp", price: 39.99, image: "https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=400", description: "Modern LED desk lamp with adjustable brightness and color temperature." },
    { id: 10, name: "Keyboard Mechanical", price: 129.99, image: "https://images.pexels.com/photos/1772123/pexels-photo-1772123.jpeg?auto=compress&cs=tinysrgb&w=400", description: "Mechanical gaming keyboard with RGB backlighting and tactile switches." },
    { id: 11, name: "Monitor 27 inch", price: 299.99, image: "https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=400", description: "27-inch monitor with 4K resolution and vibrant color display." },
    { id: 12, name: "External SSD", price: 119.99, image: "https://images.pexels.com/photos/4316731/pexels-photo-4316731.jpeg?auto=compress&cs=tinysrgb&w=400", description: "Fast external SSD with 1TB storage and USB 3.0 connectivity." },
    { id: 13, name: "Gaming Chair", price: 249.99, image: "https://images.pexels.com/photos/7974/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=400", description: "Ergonomic gaming chair with lumbar support and adjustable armrests." },
    { id: 14, name: "Tablet 10 inch", price: 349.99, image: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=400", description: "10-inch tablet with powerful processor and stunning display." },
    { id: 15, name: "Wireless Charger", price: 24.99, image: "https://images.pexels.com/photos/4316731/pexels-photo-4316731.jpeg?auto=compress&cs=tinysrgb&w=400", description: "Fast wireless charger compatible with all Qi-enabled devices." },
    { id: 16, name: "Camera Tripod", price: 44.99, image: "https://images.pexels.com/photos/2169434/pexels-photo-2169434.jpeg?auto=compress&cs=tinysrgb&w=400", description: "Sturdy camera tripod with adjustable height and 360-degree rotation." },
    { id: 17, name: "Power Bank", price: 39.99, image: "https://images.pexels.com/photos/4316731/pexels-photo-4316731.jpeg?auto=compress&cs=tinysrgb&w=400", description: "High-capacity power bank with fast charging and multiple USB ports." },
    { id: 18, name: "HDMI Cable", price: 14.99, image: "https://images.pexels.com/photos/4316731/pexels-photo-4316731.jpeg?auto=compress&cs=tinysrgb&w=400", description: "Premium HDMI cable with 4K support and gold-plated connectors." }
];

function initializeProducts() {
    // Ensure localStorage has a usable products array. If missing, empty, or invalid, replace with defaults.
    try {
        const raw = localStorage.getItem('products');
        if (!raw) {
            localStorage.setItem('products', JSON.stringify(products));
            return;
        }

        const stored = JSON.parse(raw);
        if (!Array.isArray(stored) || stored.length === 0) {
            // reset to default list
            localStorage.setItem('products', JSON.stringify(products));
        }
    } catch (err) {
        // if parsing failed, overwrite with defaults
        localStorage.setItem('products', JSON.stringify(products));
    }
}

// Helper: capitalize first letter
function capitalize(s){
    if(!s || typeof s !== 'string') return s;
    return s.charAt(0).toUpperCase() + s.slice(1);
}

// Ensure anonymous users have an empty cart. Called at startup and on logout.
function emptyCartIfNotLoggedIn(){
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if(!currentUser){
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        if(Array.isArray(cart) && cart.length>0){
            localStorage.setItem('cart', JSON.stringify([]));
        }
        updateCartCount();
    }
}

function getProducts() {
    return JSON.parse(localStorage.getItem('products')) || products;
}

function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCounts = document.querySelectorAll('.cart-count');
    cartCounts.forEach(count => {
        count.textContent = totalItems;
    });
}

function addToCart(productId) {
    // Require login before allowing adding to cart
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (!currentUser) {
        // Redirect to login page with a small message
        alert('You must be logged in to add products to the cart. Redirecting to login.');
        showPage('login');
        return;
    }

    const cart = getCart();
    const products = getProducts();
    const product = products.find(p => p.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart(cart);
    alert('Product added to cart!');
}

function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    if (currentPage === 'cart') {
        renderCart();
    }
}

function updateQuantity(productId, change) {
    const cart = getCart();
    const item = cart.find(item => item.id === productId);

    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart(cart);
            if (currentPage === 'cart') {
                renderCart();
            }
        }
    }
}

function renderProductCard(product) {
    // If user is not logged in, render a disabled add button and prompt to login
    // Use tryAddToCart so unauthenticated clicks show an alert
    const addBtn = `<button class="btn-primary" onclick="event.stopPropagation(); tryAddToCart(${product.id})">Add to Cart</button>`;

    return `
        <div class="product-card" onclick="viewProduct(${product.id})">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description.substring(0, 80)}...</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                ${addBtn}
            </div>
        </div>
    `;
}

// Attempt to add to cart; show alert if user not logged in
function tryAddToCart(productId){
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if(!currentUser){
        alert('You must be logged in to add products to the cart. Please login.');
        // optionally redirect to login
        setTimeout(()=>{ showPage('login'); }, 200);
        return;
    }
    addToCart(productId);
}

function renderFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;

    const products = getProducts().slice(0, 6);
    container.innerHTML = products.map(renderProductCard).join('');
    // ensure slider images (banner) are the featured product images
    initBannerSlider(products.map(p => p.image));
}

// Banner slider: accepts an array of image URLs and cycles every 2 seconds
let bannerIndex = 0;
let bannerTimer = null;
function initBannerSlider(images) {
    const track = document.querySelector('.banner-track');
    if (!track || !images || images.length === 0) return;
    // build slides
    track.innerHTML = images.map(src => `<div class="banner-slide"><img src="${src}" alt=""></div>`).join('');
    bannerIndex = 0;
    moveBanner();
    if (bannerTimer) clearInterval(bannerTimer);
    bannerTimer = setInterval(() => {
        bannerIndex = (bannerIndex + 1) % images.length;
        moveBanner();
    }, 2000);
}

function moveBanner(){
    const track = document.querySelector('.banner-track');
    if(!track) return;
    const slideWidth = track.querySelector('.banner-slide') ? track.querySelector('.banner-slide').clientWidth : track.clientWidth;
    track.style.transform = `translateX(-${bannerIndex * slideWidth}px)`;
}

function renderProducts(page = 1, category = null) {
    // Render all products on the products page by default.
    const container = document.getElementById('products-grid');
    const paginationContainer = document.getElementById('pagination');
    if (!container) return;

    let products = getProducts();
    console.debug('renderProducts: products loaded', products ? products.length : 0);
    // defensive: if products is empty, ensure defaults are initialized and re-read
    if(!Array.isArray(products) || products.length === 0){
        initializeProducts();
        products = getProducts();
    }

    // Apply category filter when provided
    if (category) {
        products = products.filter(p => {
            // basic category mapping by keywords in product name or description
            const text = `${p.name} ${p.description}`.toLowerCase();
            return text.includes(category.toLowerCase());
        });
    }

    // Show products
    const html = products.map(renderProductCard).join('');
    container.innerHTML = html;

    // debug / fallback: if nothing rendered, show message and re-run initialization
    if(container.children.length === 0){
        console.warn('renderProducts: no product cards were rendered, products length =', products.length);
        container.innerHTML = '<p style="padding:24px;color:#666;text-align:center">No products available.</p>';
    }

    // Clear pagination UI since we're showing all items
    if (paginationContainer) {
        paginationContainer.innerHTML = '';
    }
}

let lastViewedProductId = null;
function renderProductDetails(productId) {
    const container = document.getElementById('product-details-content');
    if (!container) return;

    const products = getProducts();
    const product = products.find(p => p.id === productId);

    if (!product) {
        container.innerHTML = '<p>Product not found</p>';
        return;
    }

    lastViewedProductId = productId;

    container.innerHTML = `
        <div>
            <img src="${product.image}" alt="${product.name}" class="product-image-large">
        </div>
        <div class="product-details-info">
            <h1>${product.name}</h1>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <p>${product.description}</p>
            <button class="btn-primary" onclick="tryAddToCart(${product.id})">Add to Cart</button>
        </div>
    `;
}

function renderCart() {
    const emptyContainer = document.getElementById('cart-empty');
    const contentContainer = document.getElementById('cart-content');
    const itemsContainer = document.getElementById('cart-items');

    if (!itemsContainer) return;

    const cart = getCart();

    if (cart.length === 0) {
        emptyContainer.style.display = 'block';
        contentContainer.style.display = 'none';
        return;
    }

    emptyContainer.style.display = 'none';
    contentContainer.style.display = 'grid';

    itemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p>$${item.price.toFixed(2)}</p>
            </div>
            <div class="cart-item-quantity">
                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cart-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('cart-total').textContent = `$${subtotal.toFixed(2)}`;

    // bind checkout button(s) after rendering
    bindCheckoutButtons();
}

// Bind the Proceed to Checkout button(s) to go to the Contact page
function bindCheckoutButtons(){
    document.querySelectorAll('.btn-checkout').forEach(btn=>{
        btn.onclick = (e)=>{ e.preventDefault(); showPage('contact'); };
    });
}

function handleContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const successMessage = document.getElementById('form-success');
        successMessage.style.display = 'block';
        form.reset();
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 3000);
    });
}

function handleLogin() {
    const form = document.getElementById('login-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const errorDiv = document.getElementById('login-error');

        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            alert('Login successful!');
            updateUserNav();
            updateAddButtons();
            showPage('home');
        } else {
            errorDiv.textContent = 'Invalid email or password';
            errorDiv.style.display = 'block';
        }
    });
}

function handleRegister() {
    const form = document.getElementById('register-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const confirm = document.getElementById('register-confirm').value;
        const errorDiv = document.getElementById('register-error');
        const successDiv = document.getElementById('register-success');

        errorDiv.style.display = 'none';
        successDiv.style.display = 'none';

        if (password !== confirm) {
            errorDiv.textContent = 'Passwords do not match';
            errorDiv.style.display = 'block';
            return;
        }

        const users = JSON.parse(localStorage.getItem('users')) || [];

        if (users.find(u => u.email === email)) {
            errorDiv.textContent = 'Email already registered';
            errorDiv.style.display = 'block';
            return;
        }

        users.push({ name, email, password });
        localStorage.setItem('users', JSON.stringify(users));

        successDiv.textContent = 'Registration successful! Redirecting to login...';
        successDiv.style.display = 'block';

        updateUserNav();
        setTimeout(() => {
            showPage('login');
        }, 1200);
    });
}

function updateUserNav(){
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    const loginLink = Array.from(document.querySelectorAll('.nav-link')).find(a=>a.dataset.target==='login');
    if(!loginLink) return;
    if(currentUser){
        loginLink.textContent = 'Logout';
        loginLink.onclick = (e)=>{ e.preventDefault(); doLogout(); };
    } else {
        loginLink.textContent = 'Login';
        loginLink.onclick = (e)=>{ e.preventDefault(); showPage('login'); };
    }
}

function doLogout(){
    localStorage.removeItem('currentUser');
    alert('Logged out');
    updateUserNav();
    updateAddButtons();
    // clear cart for anonymous user
    emptyCartIfNotLoggedIn();
    showPage('home');
}

let currentPage = 'home';
function showPage(page) {
    currentPage = page;
    document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
    const el = document.getElementById(page);
    if (el) el.classList.add('active');

    document.querySelectorAll('.nav-link').forEach(a=>a.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(a=>{ if(a.dataset.target===page) a.classList.add('active'); });

    // page-specific render
    if (page === 'home') { renderFeaturedProducts(); }
    if (page === 'products') { renderProducts(1); }
    if (page === 'product-details' && lastViewedProductId) { renderProductDetails(lastViewedProductId); }
    if (page === 'cart') { renderCart(); }

    // ensure add buttons reflect login state when changing pages
    updateAddButtons();
}

function updateAddButtons(){
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    // do not disable buttons (we handle login in tryAddToCart). Only update title for UX
    document.querySelectorAll('.product-card .btn-primary').forEach(btn=>{
        if(currentUser){ btn.title = ''; }
        else { btn.title = 'Login required'; }
    });
}

function viewProduct(id){
    // open sidebar and show the product summary there for quick view
    renderSidebarProduct(id);
    openSidebar();
}

initializeProducts();
updateCartCount();
handleContactForm();
handleLogin();
handleRegister();
renderFeaturedProducts();
// ensure products grid is populated immediately as well
renderProducts(1);
updateAddButtons();
// ensure anonymous users do not retain cart items
emptyCartIfNotLoggedIn();

// Setup on DOM ready
document.addEventListener('DOMContentLoaded', ()=>{
    renderFeaturedProducts();
    renderProducts(1);
    updateCartCount();
    updateAddButtons();
    updateUserNav();
    bindCheckoutButtons();
});

window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
// expose safe addToCart that respects login
window.addToCart = tryAddToCart;
window.renderProducts = (page)=>{ showPage('products'); renderProducts(page); };

// adjust banner slide on resize to keep transform correct
window.addEventListener('resize', ()=>{ moveBanner(); });

/* Sidebar: render product list and toggle open/close */
function renderSidebarCategories(){
    const container = document.getElementById('sidebar-products');
    if(!container) return;
    const products = getProducts();
    // derive categories from product names/descriptions (simple keywords)
    const categorySet = new Set();
    const mapping = {
        'electronics': ['headphone','smart','usb','webcam','monitor','ssd','camera','hdmi','keyboard','mouse','charger','speaker'],
        'accessories': ['backpack','stand','tripod','case','hub'],
        'home': ['lamp'],
        'gaming': ['gaming','chair','keyboard'],
        'wearables': ['watch'],
        'mobile': ['phone','charger','power bank']
    };

    products.forEach(p=>{
        const text = `${p.name} ${p.description}`.toLowerCase();
        Object.keys(mapping).forEach(cat=>{
            mapping[cat].forEach(keyword=>{ if(text.includes(keyword)) categorySet.add(capitalize(cat)); });
        });
    });

    // fallback: if none found, put 'All'
    const categories = categorySet.size ? Array.from(categorySet) : ['All'];

    container.innerHTML = categories.map(cat=>`
        <div class="sidebar-product-item sidebar-category-item" data-cat="${cat}" onclick="onSidebarCategoryClick(event, '${cat}')">
            <div class="title">${cat}</div>
        </div>
    `).join('');
}

function onSidebarCategoryClick(e, category){
    e.stopPropagation();
    closeSidebar();
    // navigate to products page and render filtered products
    showPage('products');
    // small timeout to ensure page is visible
    setTimeout(()=>{ renderProducts(1, category); }, 80);
}

// Render a single product into the sidebar (used when clicking a product card)
function renderSidebarProduct(productId){
    const container = document.getElementById('sidebar-products');
    const header = document.querySelector('#product-sidebar .sidebar-header h3');
    if(!container) return;
    const products = getProducts();
    const p = products.find(x=>x.id===productId);
    if(!p){ container.innerHTML = '<p style="padding:12px">Product not found</p>'; return; }
    if(header) header.textContent = p.name;
    container.innerHTML = `
        <div class="sidebar-product-item" style="flex-direction:column;align-items:flex-start;gap:12px;padding:16px;">
            <img src="${p.image}" alt="${p.name}" style="width:100%;height:140px;object-fit:cover;border-radius:6px;">
            <div class="title" style="font-size:16px;font-weight:700">${p.name}</div>
            <div style="color:var(--text-light);font-size:14px">${p.description}</div>
            <div class="price" style="font-size:18px;color:var(--primary-color);font-weight:700">$${p.price.toFixed(2)}</div>
            <div>
                <button class="btn-primary" onclick="tryAddToCart(${p.id})">Add to Cart</button>
            </div>
        </div>
    `;
}

function openSidebar(){
    const aside = document.getElementById('product-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if(!aside || !overlay) return;
    aside.classList.add('open');
    overlay.hidden = false;
    overlay.style.pointerEvents = 'auto';
}

function closeSidebar(){
    const aside = document.getElementById('product-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if(!aside || !overlay) return;
    aside.classList.remove('open');
    overlay.hidden = true;
    overlay.style.pointerEvents = 'none';
}

function toggleSidebar(){
    const aside = document.getElementById('product-sidebar');
    if(!aside) return;
    if(aside.classList.contains('open')) closeSidebar(); else openSidebar();
}

// wire burger and overlay
document.addEventListener('DOMContentLoaded', ()=>{
    const burger = document.getElementById('burger-btn');
    const closeBtn = document.getElementById('sidebar-close');
    const overlay = document.getElementById('sidebar-overlay');
    if(burger) burger.addEventListener('click', (e)=>{ e.stopPropagation();
        // if sidebar is closed, prepare categories view; if open, simply toggle
        const aside = document.getElementById('product-sidebar');
        if(!aside.classList.contains('open')) renderSidebarCategories();
        toggleSidebar();
    });
    if(closeBtn) closeBtn.addEventListener('click', (e)=>{ e.stopPropagation(); closeSidebar(); });
    if(overlay) overlay.addEventListener('click', ()=>{ closeSidebar(); });
    // close sidebar when navigating via nav links
    document.querySelectorAll('.nav-link').forEach(a=> a.addEventListener('click', ()=> closeSidebar()));
});