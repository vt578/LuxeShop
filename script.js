// ===== PRODUCT DATA =====
const products = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        price: 899,
        rating: 5,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80"
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        price: 999,
        rating: 5,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"
    },
    {
        id: 3,
        name: "Designer Sunglasses",
        price: 649,
        rating: 4,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80"
    },
    {
        id: 4,
        name: "Leather Backpack",
        price: 749,
        rating: 5,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80"
    },
    {
        id: 5,
        name: "Minimalist Sneakers",
        price: 599,
        rating: 4,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80"
    },
    {
        id: 6,
        name: "Classic Denim Jacket",
        price: 799,
        rating: 5,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80"
    }
];

// ===== CART STATE =====
let cartCount = 0;

// ===== INITIALIZE APP =====
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    initializeNavbar();
});

// ===== RENDER PRODUCTS =====
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// ===== CREATE PRODUCT CARD =====
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const stars = generateStars(product.rating);
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image clickable-image" onclick="viewProductDetails(${product.id})">
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-price">₹${product.price.toLocaleString('en-IN')}</p>
            <div class="product-rating">${stars}</div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id}, '${product.name}')">
                Add to Cart
            </button>
        </div>
    `;
    
    return card;
}

// ===== NAVIGATE TO PRODUCT DETAILS =====
function viewProductDetails(productId) {
    window.location.href = `product-details.html?id=${productId}`;
}

// ===== GENERATE STAR RATING =====
function generateStars(rating) {
    const fullStar = '★';
    const emptyStar = '☆';
    let stars = '';
    
    for (let i = 0; i < 5; i++) {
        stars += i < rating ? fullStar : emptyStar;
    }
    
    return stars;
}

// ===== ADD TO CART FUNCTIONALITY =====
function addToCart(productId, productName) {
    // Get product details
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Get existing cart
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if product already exists in cart
    const existingItemIndex = cart.findIndex(item => item.id === productId);
    
    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    updateCartBadge();
    showToast(`${productName} added to cart!`);
    animateCartBadge();
}

// ===== UPDATE CART BADGE =====
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartBadge = document.getElementById('cartBadge');
    cartBadge.textContent = totalItems;
}

// ===== ANIMATE CART BADGE =====
function animateCartBadge() {
    const cartBadge = document.getElementById('cartBadge');
    cartBadge.style.transform = 'scale(1.5)';
    
    setTimeout(() => {
        cartBadge.style.transform = 'scale(1)';
    }, 300);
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

// ===== SMOOTH SCROLL TO PRODUCTS =====
function scrollToProducts() {
    const productsSection = document.getElementById('products');
    productsSection.scrollIntoView({ behavior: 'smooth' });
}

// ===== NAVBAR SCROLL EFFECT =====
function initializeNavbar() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });
}

// ===== UTILITY: DEBOUNCE FUNCTION =====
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


// ===== SEARCH FUNCTIONALITY WITH REGEX AND DEBOUNCE =====

// Debounce function to limit search execution
function debounceSearch(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Search products using regex
function searchProducts(query) {
    if (!query || query.trim() === '') {
        hideSearchResults();
        return;
    }
    
    try {
        // Create regex pattern (case-insensitive, escape special characters)
        const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(escapedQuery, 'gi');
        
        // Filter products that match the search query
        const results = products.filter(product => 
            regex.test(product.name) || regex.test(product.category)
        );
        
        displaySearchResults(results, query);
    } catch (error) {
        console.error('Search error:', error);
        hideSearchResults();
    }
}

// Display search results
function displaySearchResults(results, query) {
    const searchResultsDiv = document.getElementById('searchResults');
    
    if (results.length === 0) {
        searchResultsDiv.innerHTML = '<div class="search-no-results">No products found</div>';
        searchResultsDiv.classList.add('show');
        return;
    }
    
    searchResultsDiv.innerHTML = '';
    
    results.forEach(product => {
        const resultItem = document.createElement('div');
        resultItem.className = 'search-result-item';
        
        // Highlight matching text
        const highlightedName = product.name.replace(
            new RegExp(query, 'gi'),
            match => `<mark>${match}</mark>`
        );
        
        resultItem.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="search-result-image">
            <div class="search-result-info">
                <div class="search-result-name">${highlightedName}</div>
                <div class="search-result-price">₹${product.price.toLocaleString('en-IN')}</div>
            </div>
        `;
        
        resultItem.onclick = () => {
            window.location.href = `product-details.html?id=${product.id}`;
        };
        
        searchResultsDiv.appendChild(resultItem);
    });
    
    searchResultsDiv.classList.add('show');
}

// Hide search results
function hideSearchResults() {
    const searchResultsDiv = document.getElementById('searchResults');
    searchResultsDiv.classList.remove('show');
    searchResultsDiv.innerHTML = '';
}

// Initialize search functionality
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    
    if (searchInput) {
        // Apply debounce to search function (300ms delay)
        const debouncedSearch = debounceSearch(searchProducts, 300);
        
        searchInput.addEventListener('input', (e) => {
            debouncedSearch(e.target.value);
        });
        
        // Hide results when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-container')) {
                hideSearchResults();
            }
        });
        
        // Prevent hiding when clicking inside search container
        searchInput.addEventListener('click', (e) => {
            e.stopPropagation();
            if (searchInput.value.trim()) {
                searchProducts(searchInput.value);
            }
        });
    }
}

// Update initialization
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    initializeNavbar();
    initializeSearch();
});
