// ===== CATEGORY PAGE SCRIPT =====

// ===== INITIALIZE PAGE =====
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
});

// ===== NAVIGATE TO CATEGORY =====
function navigateToCategory(category) {
    window.location.href = `products.html?category=${category}`;
}

// ===== UPDATE CART BADGE =====
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartBadge').textContent = totalItems;
}
