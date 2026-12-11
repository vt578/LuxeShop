// ===== PRODUCTS PAGE SCRIPT =====

// Load product data
const script = document.createElement('script');
script.src = 'data.js';
document.head.appendChild(script);

let currentFilter = 'all';

// ===== INITIALIZE PAGE =====
script.onload = function() {
    initializePage();
};

function initializePage() {
    updateCartBadge();
    loadProducts();
    
    // Check if category filter is passed via URL
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    if (category) {
        filterProducts(category);
        highlightFilterButton(category);
    }
}

// ===== LOAD AND RENDER PRODUCTS =====
function loadProducts(category = 'all') {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    const products = getProductsByCategory(category);
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// ===== CREATE PRODUCT CARD =====
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card-detailed';
    
    const stars = generateStars(product.rating);
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description-short">${product.description.substring(0, 80)}...</p>
            <p class="product-price">₹${product.price.toLocaleString('en-IN')}</p>
            <div class="product-rating">${stars}</div>
            <button class="view-details-btn" onclick="viewProductDetails(${product.id})">
                View Details
            </button>
        </div>
    `;
    
    return card;
}

// ===== FILTER PRODUCTS =====
function filterProducts(category) {
    currentFilter = category;
    loadProducts(category);
    highlightFilterButton(category);
}

// ===== HIGHLIGHT ACTIVE FILTER BUTTON =====
function highlightFilterButton(category) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    const activeButton = Array.from(buttons).find(btn => 
        btn.textContent.toLowerCase().includes(category) || 
        (category === 'all' && btn.textContent.includes('All'))
    );
    
    if (activeButton) {
        activeButton.classList.add('active');
    }
}

// ===== NAVIGATE TO PRODUCT DETAILS =====
function viewProductDetails(productId) {
    window.location.href = `product-details.html?id=${productId}`;
}

// ===== UPDATE CART BADGE =====
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartBadge').textContent = totalItems;
}
