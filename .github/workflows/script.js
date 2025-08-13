// Import backend data
import { products, users, orders, db } from './data.js';

// State Management
let cart = [];
let currentCategory = 'all';
let currentSort = 'default';

// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartModal = document.getElementById('cart-modal');
const cartIcon = document.querySelector('.cart-icon');
const cartCount = document.querySelector('.cart-count');
const cartItems = document.querySelector('.cart-items');
const cartTotal = document.getElementById('cart-total');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartShipping = document.getElementById('cart-shipping');
const closeCart = document.querySelector('.close-cart');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.querySelector('.search-bar input');
const featuredSlider = document.getElementById('featured-slider');
const newsletterForm = document.querySelector('.newsletter-form');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const sortSelect = document.getElementById('sort-products');

// API Configuration
const API_URL = 'http://localhost:5000/api';
let token = localStorage.getItem('token');
let currentUser = JSON.parse(localStorage.getItem('user'));

// API Helpers
const api = {
    get: async (endpoint) => {
        try {
            // First try to get from our local db
            if (endpoint.startsWith('/products')) {
                return db.getAllProducts();
            }
            const response = await fetch(`${API_URL}${endpoint}`, {
                headers: token ? { 'Authorization': `Bearer ${token}` } : {}
            });
            if (!response.ok) throw new Error('Network response was not ok');
            return response.json();
        } catch (error) {
            console.error('API Error:', error);
            // Fallback to local db if API fails
            if (endpoint.startsWith('/products')) {
                return db.getAllProducts();
            }
            throw error;
        }
    },
    post: async (endpoint, data) => {
        try {
            const response = await fetch(`${API_URL}${endpoint}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token && { 'Authorization': `Bearer ${token}` })
                },
                body: JSON.stringify(data)
            });
            if (!response.ok) throw new Error('Network response was not ok');
            return response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }
};

// Load products from backend data
async function loadProducts() {
    try {
        console.log('Loading products...');
        
        // Show loading state
        productGrid.innerHTML = Array(8).fill(0).map(() => `
            <div class="product-card loading">
                <div style="height: 250px;"></div>
            </div>
        `).join('');

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Get products from backend
        let filteredProducts = await api.get('/products');
        console.log('Fetched products:', filteredProducts);
        
        if (currentCategory !== 'all') {
            console.log('Filtering by category:', currentCategory);
            filteredProducts = filteredProducts.filter(p => p.category === currentCategory);
            console.log('Filtered products:', filteredProducts);
        }

        // Apply sorting
        if (currentSort !== 'default') {
            console.log('Applying sort:', currentSort);
            switch (currentSort) {
                case 'price-low':
                    filteredProducts.sort((a, b) => a.price - b.price);
                    break;
                case 'price-high':
                    filteredProducts.sort((a, b) => b.price - a.price);
                    break;
                case 'name':
                    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                    break;
            }
            console.log('Sorted products:', filteredProducts);
        }

        return filteredProducts;
    } catch (error) {
        console.error('Error in loadProducts:', error);
        showNotification('Error loading products. Please try again.', 'error');
        return [];
    }
}

// Initialize the product grid
async function initializeProducts() {
    try {
        console.log('Initializing products...');
        const products = await loadProducts();
        console.log('Products loaded:', products);
        
        if (!products || products.length === 0) {
            console.log('No products found');
            productGrid.innerHTML = `
                <div style="text-align: center; grid-column: 1/-1; padding: 2rem;">
                    <h3>No products found</h3>
                    <p>Please try again later or check your connection.</p>
                </div>
            `;
            return;
        }
        
        updateProductDisplay(products);
    } catch (error) {
        console.error('Error in initializeProducts:', error);
        showNotification('Error loading products. Please try again.', 'error');
    }
}

// Filter and sort products
async function filterAndSortProducts() {
    try {
        const products = await loadProducts();
        updateProductDisplay(products);
    } catch (error) {
        console.error('Error filtering products:', error);
        showNotification('Error filtering products. Please try again.', 'error');
    }
}

// Search products using backend data
async function searchProducts(query) {
    if (!query.trim()) {
        return filterAndSortProducts();
    }

    try {
        const products = db.searchProducts(query);
        updateProductDisplay(products);
    } catch (error) {
        console.error('Error searching products:', error);
        showNotification('Error searching products. Please try again.', 'error');
    }
}

// Add modern loading animations
function showLoadingState(element, text = 'Loading...') {
    element.classList.add('loading');
    element.dataset.originalText = element.innerHTML;
    element.innerHTML = `
        <div class="loading-spinner"></div>
        <span>${text}</span>
    `;
}

function hideLoadingState(element) {
    element.classList.remove('loading');
    element.innerHTML = element.dataset.originalText;
}

// Enhanced product display with animations
function updateProductDisplay(products) {
    console.log('Updating product display with:', products);
    
    if (!products || products.length === 0) {
        productGrid.innerHTML = `
            <div class="empty-state" style="text-align: center; grid-column: 1/-1; padding: 3rem;">
                <i class="fas fa-box-open" style="font-size: 4rem; color: #ddd; margin-bottom: 1rem;"></i>
                <h3>No products found</h3>
                <p>Try different filters or check back later for new products.</p>
            </div>
        `;
        return;
    }

    productGrid.innerHTML = products.map((product, index) => `
        <div class="product-card" data-category="${product.category}" 
             style="animation: fadeIn 0.5s ease forwards ${index * 0.1}s; opacity: 0;">
            <div class="product-image-container">
                <img src="${product.image || 'https://via.placeholder.com/300x300.png?text=Product+Image'}" 
                    alt="${product.name}" 
                    class="product-image"
                    loading="lazy"
                    onerror="this.src='https://via.placeholder.com/300x300.png?text=Image+Not+Found'">
                ${product.isOnSale ? '<span class="sale-badge">Sale!</span>' : ''}
                ${product.stock <= 5 && product.stock > 0 ? 
                    `<span class="stock-badge">Only ${product.stock} left!</span>` : ''}
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-details">
                    <p class="product-price">
                        ${product.isOnSale ? 
                            `<span class="original-price">₹${(product.price * 1.2).toFixed(2)}</span>` : ''}
                        <span class="current-price">₹${product.price.toFixed(2)}</span>
                    </p>
                    <p class="product-stock ${product.stock <= 5 ? 'low-stock' : ''}">
                        ${product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                    </p>
                </div>
                <button class="add-to-cart" onclick="addToCart('${product._id}')" ${product.stock <= 0 ? 'disabled' : ''}>
                    <i class="fas fa-shopping-cart"></i>
                    ${product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                </button>
            </div>
        </div>
    `).join('');

    // Add intersection observer for smooth scrolling animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.product-card').forEach(card => {
        observer.observe(card);
    });
}

// Add to cart using backend data
async function addToCart(productId) {
    try {
        if (!currentUser) {
            showLoginModal();
            return;
        }

        const product = db.getProductById(productId);
        if (!product) {
            throw new Error('Product not found');
        }

        const button = document.querySelector(`button[onclick="addToCart('${productId}')"]`);
        showLoadingState(button, 'Adding...');

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));

        const existingItem = cart.find(item => item._id === productId);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }

        updateCart();
        showNotification(`${product.name} added to cart!`);
        
        // Save cart to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));

        hideLoadingState(button);
    } catch (error) {
        console.error('Error adding to cart:', error);
        showNotification('Error adding to cart. Please try again.', 'error');
    }
}

// Create order
async function createOrder() {
    try {
        if (!currentUser) {
            showLoginModal();
            return;
        }

        const orderData = {
            items: cart.map(item => ({
                product: item._id,
                quantity: item.quantity,
                price: item.price
            })),
            shippingAddress: currentUser.address,
            paymentMethod: 'card', // You can make this dynamic based on user selection
            itemsPrice: calculateSubtotal(),
            shippingPrice: calculateShipping(),
            totalPrice: calculateTotal()
        };

        const order = await api.post('/orders', orderData);
        
        // Clear cart after successful order
        cart = [];
        updateCart();
        localStorage.removeItem('cart');
        
        showNotification('Order placed successfully!');
        closeCart();
        
        // Redirect to order confirmation page
        window.location.href = `/order-confirmation.html?id=${order._id}`;
    } catch (error) {
        console.error('Error creating order:', error);
        showNotification('Error placing order. Please try again.', 'error');
    }
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
        <button class="close-notification">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    // Add click handler for close button
    notification.querySelector('.close-notification').addEventListener('click', () => {
        notification.style.animation = 'slideOut 0.5s ease-out';
        setTimeout(() => notification.remove(), 500);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.style.animation = 'slideOut 0.5s ease-out';
            setTimeout(() => notification.remove(), 500);
        }
    }, 5000);
}

// Event Listeners
searchInput.addEventListener('input', (e) => {
    debouncedSearch(e.target.value);
});

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        currentCategory = button.dataset.category;
        filterAndSortProducts();
    });
});

sortSelect.addEventListener('change', (e) => {
    currentSort = e.target.value;
    filterAndSortProducts();
});

// Make functions globally accessible
window.addToCart = addToCart;
window.updateItemQuantity = updateItemQuantity;
window.removeFromCart = removeFromCart;
window.createOrder = createOrder;
window.showLoginModal = showLoginModal;
window.showRegisterModal = showRegisterModal;

// Add debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

const debouncedSearch = debounce((value) => {
    searchProducts(value);
}, 300);

// Initialize the store with enhanced loading
document.addEventListener('DOMContentLoaded', async () => {
    try {
        console.log('Initializing store...');
        showLoadingState(productGrid);
        
        await Promise.all([
            initializeProducts(),
            initializeFeaturedProducts()
        ]);
        
        // Load cart from localStorage
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            try {
                cart = JSON.parse(savedCart);
                updateCart();
            } catch (e) {
                console.error('Error loading cart from localStorage:', e);
                localStorage.removeItem('cart');
                cart = [];
            }
        }
    } catch (error) {
        console.error('Error during initialization:', error);
        showNotification('Error initializing the store. Please refresh the page.', 'error');
    }
});

// Cart functions
function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Animate cart count
    if (totalItems > parseInt(cartCount.textContent || '0')) {
        cartIcon.classList.add('bounce');
        setTimeout(() => cartIcon.classList.remove('bounce'), 500);
    }
    
    cartCount.textContent = totalItems;
    cartCount.style.animation = 'pulse 0.5s ease';
    setTimeout(() => cartCount.style.animation = '', 500);

    // Update cart items with animations
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item" style="animation: slideIn 0.3s ease-out">
            <img src="${item.image || 'https://via.placeholder.com/80x80.png?text=Product'}" 
                alt="${item.name}"
                loading="lazy"
                onerror="this.src='https://via.placeholder.com/80x80.png?text=Not+Found'">
            <div class="cart-item-info">
                <h4 class="cart-item-title">${item.name}</h4>
                <p class="cart-item-price">₹${item.price.toFixed(2)} x ${item.quantity}</p>
            </div>
            <div class="cart-item-actions">
                <button onclick="updateItemQuantity('${item._id}', ${item.quantity - 1})"
                        class="quantity-btn" ${item.quantity <= 1 ? 'disabled' : ''}>
                    <i class="fas fa-minus"></i>
                </button>
                <span class="quantity">${item.quantity}</span>
                <button onclick="updateItemQuantity('${item._id}', ${item.quantity + 1})"
                        class="quantity-btn" ${item.quantity >= item.stock ? 'disabled' : ''}>
                    <i class="fas fa-plus"></i>
                </button>
                <button onclick="removeFromCart('${item._id}')" class="remove-item">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');

    // Update totals with animations
    const subtotal = calculateSubtotal();
    const shipping = calculateShipping();
    const total = calculateTotal();

    animateValue(cartSubtotal, parseFloat(cartSubtotal.textContent), subtotal, 500);
    animateValue(cartShipping, parseFloat(cartShipping.textContent), shipping, 500);
    animateValue(cartTotal, parseFloat(cartTotal.textContent), total, 500);
}

function calculateSubtotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function calculateShipping() {
    const subtotal = calculateSubtotal();
    return subtotal > 3000 ? 0 : 200; // Free shipping over ₹3000
}

function calculateTotal() {
    return calculateSubtotal() + calculateShipping();
}

function updateItemQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }

    const item = cart.find(item => item._id === productId);
    if (item) {
        item.quantity = newQuantity;
        updateCart();
        localStorage.setItem('cart', JSON.stringify(cart));
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item._id !== productId);
    updateCart();
    localStorage.setItem('cart', JSON.stringify(cart));
    showNotification('Item removed from cart');
}

// Add cart event listeners
cartIcon.addEventListener('click', () => {
    cartModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
});

closeCart.addEventListener('click', () => {
    cartModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Close cart when clicking outside
document.addEventListener('click', (e) => {
    if (cartModal && !cartModal.contains(e.target) && !cartIcon.contains(e.target)) {
        cartModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Modal Animation Functions
function fadeIn(element) {
    element.style.opacity = '0';
    element.style.display = 'block';
    setTimeout(() => {
        element.style.opacity = '1';
    }, 10);
}

function fadeOut(element) {
    element.style.opacity = '0';
    setTimeout(() => {
        element.style.display = 'none';
    }, 300);
}

function closeModal(modal) {
    fadeOut(modal);
    document.body.style.overflow = 'auto';
}

// Event listeners for closing modals when clicking outside
document.addEventListener('click', (e) => {
    const loginModal = document.querySelector('#loginModal');
    const registerModal = document.querySelector('#registerModal');
    
    if (e.target === loginModal) {
        closeModal(loginModal);
    }
    if (e.target === registerModal) {
        closeModal(registerModal);
    }
});

// Update showLoginModal and showRegisterModal to use animations
function showLoginModal() {
    const modal = document.createElement('div');
    modal.id = 'loginModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <h2>Welcome Back</h2>
            <div class="social-login">
                <button class="google-login">
                    <i class="fab fa-google"></i> Continue with Google
                </button>
                <button class="facebook-login">
                    <i class="fab fa-facebook"></i> Continue with Facebook
                </button>
            </div>
            <div class="divider">
                <span>or login with email</span>
            </div>
            <form id="loginForm">
                <div class="form-group">
                    <label for="loginEmail">Email Address</label>
                    <input type="email" id="loginEmail" required placeholder="Enter your email">
                </div>
                <div class="form-group">
                    <label for="loginPassword">Password</label>
                    <input type="password" id="loginPassword" required placeholder="Enter your password">
                    <a href="#" class="forgot-password" style="float: right; font-size: 0.9rem; margin-top: 0.5rem;">Forgot Password?</a>
                </div>
                <button type="submit" class="btn">
                    <span>Login</span>
                </button>
            </form>
            <p>Don't have an account? <a href="#" id="switchToRegister">Create one now</a></p>
        </div>
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    fadeIn(modal);

    // Event listeners
    modal.querySelector('.close').addEventListener('click', () => closeModal(modal));
    modal.querySelector('#switchToRegister').addEventListener('click', (e) => {
        e.preventDefault();
        closeModal(modal);
        setTimeout(showRegisterModal, 300);
    });

    // Form submission
    modal.querySelector('#loginForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = e.target.querySelector('button');
        const submitText = submitBtn.querySelector('span');
        submitBtn.classList.add('loading');
        submitText.style.opacity = '0';

        try {
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            await login(email, password);
            closeModal(modal);
            showNotification('Successfully logged in!', 'success');
            updateUI();
        } catch (error) {
            showNotification(error.message, 'error');
        } finally {
            submitBtn.classList.remove('loading');
            submitText.style.opacity = '1';
        }
    });
}

function showRegisterModal() {
    const modal = document.createElement('div');
    modal.id = 'registerModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <h2>Create Account</h2>
            <div class="social-login">
                <button class="google-login">
                    <i class="fab fa-google"></i> Sign up with Google
                </button>
                <button class="facebook-login">
                    <i class="fab fa-facebook"></i> Sign up with Facebook
                </button>
            </div>
            <div class="divider">
                <span>or register with email</span>
            </div>
            <form id="registerForm">
                <div class="form-group">
                    <label for="registerName">Full Name</label>
                    <input type="text" id="registerName" required placeholder="Enter your full name">
                </div>
                <div class="form-group">
                    <label for="registerEmail">Email Address</label>
                    <input type="email" id="registerEmail" required placeholder="Enter your email">
                </div>
                <div class="form-group">
                    <label for="registerPassword">Password</label>
                    <input type="password" id="registerPassword" required placeholder="Choose a strong password"
                           pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                           title="Must contain at least one number and one uppercase and lowercase letter, and at least 8 or more characters">
                    <small style="color: #666; margin-top: 0.5rem; display: block;">
                        Password must be at least 8 characters long and include uppercase, lowercase, and numbers
                    </small>
                </div>
                <div class="form-group">
                    <label for="registerPhone">Phone Number</label>
                    <input type="tel" id="registerPhone" placeholder="Enter your phone number (optional)">
                </div>
                <button type="submit" class="btn">
                    <span>Create Account</span>
                </button>
            </form>
            <p>Already have an account? <a href="#" id="switchToLogin">Login here</a></p>
        </div>
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    fadeIn(modal);

    // Event listeners
    modal.querySelector('.close').addEventListener('click', () => closeModal(modal));
    modal.querySelector('#switchToLogin').addEventListener('click', (e) => {
        e.preventDefault();
        closeModal(modal);
        setTimeout(showLoginModal, 300);
    });

    // Form submission
    modal.querySelector('#registerForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = e.target.querySelector('button');
        const submitText = submitBtn.querySelector('span');
        submitBtn.classList.add('loading');
        submitText.style.opacity = '0';

        try {
            const userData = {
                name: document.getElementById('registerName').value,
                email: document.getElementById('registerEmail').value,
                password: document.getElementById('registerPassword').value,
                phone: document.getElementById('registerPhone').value
            };
            await register(userData);
            closeModal(modal);
            showNotification('Registration successful! Please log in.', 'success');
            setTimeout(showLoginModal, 1000);
        } catch (error) {
            showNotification(error.message, 'error');
        } finally {
            submitBtn.classList.remove('loading');
            submitText.style.opacity = '1';
        }
    });
}

// Add event listeners for auth buttons
document.getElementById('loginBtn').addEventListener('click', showLoginModal);
document.getElementById('registerBtn').addEventListener('click', showRegisterModal);

function updateUI() {
    const authButton = document.querySelector('.auth-button');
    if (currentUser) {
        authButton.textContent = 'Logout';
        authButton.onclick = logout;
    } else {
        authButton.textContent = 'Login';
        authButton.onclick = showLoginModal;
    }
}

// Initialize Featured Products using backend data
async function initializeFeaturedProducts() {
    console.log('Initializing featured products...');
    try {
        const featuredProducts = db.getProductsOnSale();
        console.log('Featured products:', featuredProducts);

        if (!featuredProducts || featuredProducts.length === 0) {
            featuredSlider.innerHTML = `
                <div style="text-align: center; width: 100%; padding: 2rem;">
                    <h3>No featured products available</h3>
                    <p>Check back later for exciting deals!</p>
                </div>
            `;
            return;
        }

        featuredSlider.innerHTML = featuredProducts.map(product => `
            <div class="featured-product">
                <div class="featured-image-container">
                    <img src="${product.image}" alt="${product.name}" 
                        onerror="this.src='https://via.placeholder.com/300x300.png?text=Product+Image'">
                    <span class="sale-badge">Sale!</span>
                </div>
                <div class="featured-product-info">
                    <h3>${product.name}</h3>
                    <p class="featured-description">${product.description}</p>
                    <p class="featured-price">₹${product.price.toFixed(2)}</p>
                    <button class="add-to-cart" onclick="addToCart('${product._id}')" ${product.stock <= 0 ? 'disabled' : ''}>
                        <i class="fas fa-shopping-cart"></i> ${product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading featured products:', error);
        showNotification('Error loading featured products', 'error');
    }
}

// Animate number values
function animateValue(element, start, end, duration) {
    if (isNaN(start)) start = 0;
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const animate = () => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            element.textContent = end.toFixed(2);
            return;
        }
        element.textContent = current.toFixed(2);
        requestAnimationFrame(animate);
    };
    
    animate();
}

// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}); 