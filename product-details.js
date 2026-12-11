// ===== PRODUCT DETAILS PAGE SCRIPT =====

// Load product data
const script = document.createElement('script');
script.src = 'data.js';
document.head.appendChild(script);

let currentProduct = null;
let selectedQuantity = 1;

// ===== INITIALIZE PAGE =====
script.onload = function() {
    initializePage();
};

function initializePage() {
    updateCartBadge();
    loadProductDetails();
    loadRelatedProducts();
}

// ===== LOAD PRODUCT DETAILS =====
function loadProductDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) {
        window.location.href = 'products.html';
        return;
    }
    
    currentProduct = getProductById(productId);
    
    if (!currentProduct) {
        window.location.href = 'products.html';
        return;
    }
    
    renderProductDetails();
}

// ===== RENDER PRODUCT DETAILS =====
function renderProductDetails() {
    const detailsGrid = document.getElementById('productDetailsGrid');
    const stars = generateStars(currentProduct.rating);
    const stockStatus = currentProduct.stock > 0 ? 'In Stock' : 'Out of Stock';
    const stockClass = currentProduct.stock > 0 ? 'in-stock' : 'out-of-stock';
    
    detailsGrid.innerHTML = `
        <div class="product-image-container">
            <img src="${currentProduct.image}" alt="${currentProduct.name}" class="product-detail-image">
        </div>
        
        <div class="product-info-container">
            <h1 class="product-detail-name">${currentProduct.name}</h1>
            <div class="product-rating-large">${stars} <span class="rating-count">(${currentProduct.rating}.0)</span></div>
            <p class="product-detail-price">₹${currentProduct.price.toLocaleString('en-IN')}</p>
            
            <div class="stock-status ${stockClass}">
                <span>●</span> ${stockStatus} (${currentProduct.stock} available)
            </div>
            
            <p class="product-detail-description">${currentProduct.description}</p>
            
            <div class="product-features">
                <h3>Key Features:</h3>
                <ul>
                    ${currentProduct.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
            
            <div class="quantity-selector">
                <label>Quantity:</label>
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="decrementQuantity()">-</button>
                    <input type="number" id="quantityInput" value="1" min="1" max="${currentProduct.stock}" readonly>
                    <button class="qty-btn" onclick="incrementQuantity()">+</button>
                </div>
            </div>
            
            <button class="add-to-cart-btn-large" onclick="addToCartAndRedirect()" ${currentProduct.stock === 0 ? 'disabled' : ''}>
                Add to Cart
            </button>
        </div>
    `;
}

// ===== QUANTITY CONTROLS =====
function incrementQuantity() {
    const input = document.getElementById('quantityInput');
    const max = parseInt(input.max);
    if (selectedQuantity < max) {
        selectedQuantity++;
        input.value = selectedQuantity;
    }
}

function decrementQuantity() {
    const input = document.getElementById('quantityInput');
    if (selectedQuantity > 1) {
        selectedQuantity--;
        input.value = selectedQuantity;
    }
}

// ===== ADD TO CART AND REDIRECT =====
function addToCartAndRedirect() {
    if (!currentProduct || currentProduct.stock === 0) return;
    
    // Get existing cart
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if product already exists in cart
    const existingItemIndex = cart.findIndex(item => item.id === currentProduct.id);
    
    if (existingItemIndex > -1) {
        // Update quantity
        cart[existingItemIndex].quantity += selectedQuantity;
    } else {
        // Add new item
        cart.push({
            id: currentProduct.id,
            name: currentProduct.name,
            price: currentProduct.price,
            image: currentProduct.image,
            quantity: selectedQuantity
        });
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Show toast and redirect
    showToast(`${currentProduct.name} added to cart!`);
    
    setTimeout(() => {
        window.location.href = 'cart.html';
    }, 1000);
}

// ===== LOAD RELATED PRODUCTS =====
function loadRelatedProducts() {
    const relatedGrid = document.getElementById('relatedProductsGrid');
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    const relatedProducts = getRandomProducts(4, productId);
    
    relatedProducts.forEach(product => {
        const card = createRelatedProductCard(product);
        relatedGrid.appendChild(card);
    });
}

// ===== CREATE RELATED PRODUCT CARD =====
function createRelatedProductCard(product) {
    const card = document.createElement('div');
    card.className = 'related-product-card';
    
    const stars = generateStars(product.rating);
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="related-product-image">
        <div class="related-product-info">
            <h4 class="related-product-name">${product.name}</h4>
            <p class="related-product-price">₹${product.price.toLocaleString('en-IN')}</p>
            <div class="product-rating">${stars}</div>
        </div>
    `;
    
    card.onclick = () => {
        window.location.href = `product-details.html?id=${product.id}`;
    };
    
    return card;
}

// ===== UPDATE CART BADGE =====
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartBadge').textContent = totalItems;
}

// ===== SHOW TOAST NOTIFICATION =====
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
