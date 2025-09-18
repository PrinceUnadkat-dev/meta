// Global state
let currentUser = null;
let users = JSON.parse(localStorage.getItem('metamart-users') || '[]');

// Demo products data
const products = [
    {
        id: '1',
        name: 'Wireless Bluetooth Headphones',
        description: 'Immersive sound with noise cancellation.',
        price: 8999,
        originalPrice: 12999,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
        category: 'electronics',
        rating: 4.5,
        reviews: 128,
        stock: 25
    },
    {
        id: '2',
        name: 'Smart Fitness Watch',
        description: 'Track your health and fitness seamlessly.',
        price: 15999,
        originalPrice: 22999,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
        category: 'electronics',
        rating: 4.8,
        reviews: 256,
        stock: 15
    },
    {
        id: '3',
        name: 'Organic Cotton T-Shirt',
        description: 'Comfortable and sustainable everyday essential.',
        price: 2499,
        originalPrice: 3499,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
        category: 'fashion',
        rating: 4.2,
        reviews: 89,
        stock: 50
    },
    {
        id: '4',
        name: 'Modern Table Lamp',
        description: 'Stylish LED lamp for any modern room.',
        price: 6999,
        originalPrice: 8000,
        image: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=400&h=400&fit=crop',
        category: 'home',
        rating: 4.6,
        reviews: 45,
        stock: 30
    },
    {
        id: '5',
        name: 'Professional DSLR Camera',
        description: 'Capture stunning photos with this professional DSLR.',
        price: 149999,
        originalPrice: 179999,
        image: 'https://images.unsplash.com/photo-1512756290469-ec264b7fbf87?w=400&h=400&fit=crop',
        category: 'electronics',
        rating: 4.9,
        reviews: 312,
        stock: 10
    },
    {
        id: '6',
        name: 'Leather Weekend Bag',
        description: 'Travel in style with this genuine leather bag.',
        price: 18999,
        originalPrice: 24999,
        image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop',
        category: 'fashion',
        rating: 4.7,
        reviews: 76,
        stock: 22
    }
];

// Initialize default admin user if not exists
if (!users.find(user => user.email === 'admin@metamart.com')) {
    users.push({
        id: 'admin',
        email: 'admin@metamart.com',
        password: 'admin123',
        isAdmin: true
    });
    localStorage.setItem('metamart-users', JSON.stringify(users));
}

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Load products on home page
    loadProducts();
    
    // Set up form event listeners
    setupFormListeners();
    
    // Check if user is already logged in
    checkLoginStatus();
});

// Navigation functions
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Load content based on section
    if (sectionId === 'home') {
        loadProducts();
    } else if (sectionId === 'admin') {
        loadAdminProducts();
    }
}

// Product loading functions
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    // Show first 3 products on home page
    const featuredProducts = products.slice(0, 3);
    
    featuredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function loadAdminProducts() {
    const adminProductsGrid = document.getElementById('adminProductsGrid');
    if (!adminProductsGrid) return;
    
    adminProductsGrid.innerHTML = '';
    
    // Show all products in admin panel
    products.forEach(product => {
        const productCard = createProductCard(product, true);
        adminProductsGrid.appendChild(productCard);
    });
}

function createProductCard(product, isAdmin = false) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDQwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNzUgMTUwSDIyNVYyNTBIMTc1VjE1MFoiIGZpbGw9IiNEMUQ1REIiLz4KPHN2ZyB4PSIxNzUiIHk9IjE1MCIgd2lkdGg9IjUwIiBoZWlnaHQ9IjUwIiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEzIDE3SDExVjE1SDEzVjE3Wk0xMyAxM0gxMVY3SDEzVjEzWiIgZmlsbD0iIzlDQTNBRiIvPgo8L3N2Zz4KPC9zdmc+'">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-price">
            ₹${product.price.toLocaleString('en-IN')}
            <span class="product-original-price">₹${product.originalPrice.toLocaleString('en-IN')}</span>
        </div>
        <div class="product-category">${product.category}</div>
        ${isAdmin ? `<div style="margin-top: 10px; font-size: 0.9rem; color: #666;">Stock: ${product.stock} | Rating: ${product.rating}/5 (${product.reviews} reviews)</div>` : ''}
    `;
    
    return card;
}

// Form setup
function setupFormListeners() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Signup form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
}

// Authentication functions
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Find user
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('metamart-current-user', JSON.stringify(user));
        
        // Show success message
        showMessage('Login successful! Welcome back!', 'success');
        
        // Update navigation
        updateNavigation();
        
        // Redirect to home
        setTimeout(() => {
            showSection('home');
        }, 1000);
        
        // Clear form
        document.getElementById('loginForm').reset();
    } else {
        showMessage('Invalid email or password. Please try again.', 'error');
    }
}

function handleSignup(e) {
    e.preventDefault();
    
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
        showMessage('User with this email already exists. Please login instead.', 'error');
        return;
    }
    
    // Validate password length
    if (password.length < 6) {
        showMessage('Password must be at least 6 characters long.', 'error');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now().toString(),
        email: email,
        password: password,
        isAdmin: false
    };
    
    users.push(newUser);
    localStorage.setItem('metamart-users', JSON.stringify(users));
    
    // Show success message
    showMessage('Account created successfully! Please login to continue.', 'success');
    
    // Clear form and redirect to login
    document.getElementById('signupForm').reset();
    setTimeout(() => {
        showSection('login');
    }, 1500);
}

function logout() {
    currentUser = null;
    localStorage.removeItem('metamart-current-user');
    
    // Update navigation
    updateNavigation();
    
    // Show message
    showMessage('Logged out successfully!', 'success');
    
    // Redirect to home
    setTimeout(() => {
        showSection('home');
    }, 1000);
}

function checkLoginStatus() {
    const savedUser = localStorage.getItem('metamart-current-user');
    if (savedUser) {
        try {
            currentUser = JSON.parse(savedUser);
            updateNavigation();
        } catch (e) {
            console.error('Error parsing saved user:', e);
            localStorage.removeItem('metamart-current-user');
        }
    }
}

function updateNavigation() {
    const adminBtn = document.querySelector('.admin-btn');
    const logoutBtn = document.querySelector('.logout-btn');
    
    if (currentUser) {
        if (currentUser.isAdmin && adminBtn) {
            adminBtn.style.display = 'block';
        }
        if (logoutBtn) {
            logoutBtn.style.display = 'block';
        }
    } else {
        if (adminBtn) adminBtn.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'none';
    }
}

// Utility functions
function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.error, .success');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = type;
    messageDiv.textContent = message;
    
    // Insert message at the top of the current section
    const activeSection = document.querySelector('.section.active');
    if (activeSection) {
        const container = activeSection.querySelector('.container');
        if (container) {
            container.insertBefore(messageDiv, container.firstChild);
            
            // Auto-remove message after 5 seconds
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.remove();
                }
            }, 5000);
        }
    }
}

// Admin access check
function checkAdminAccess() {
    if (!currentUser || !currentUser.isAdmin) {
        showMessage('Access denied. Admin privileges required.', 'error');
        showSection('home');
        return false;
    }
    return true;
}

// Override showSection to check admin access
const originalShowSection = showSection;
showSection = function(sectionId) {
    if (sectionId === 'admin' && !checkAdminAccess()) {
        return;
    }
    originalShowSection(sectionId);
};
