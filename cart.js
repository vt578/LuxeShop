// ===== CART PAGE SCRIPT =====

let cart = [];
const SHIPPING_COST = 50;
const TAX_RATE = 0.18;

// ===== INITIALIZE PAGE =====
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    updateCartBadge();
    renderCart();
});

// ===== LOAD CART FROM LOCALSTORAGE =====
function loadCart() {
    cart = JSON.parse(localStorage.getItem('cart')) || [];
}

// ===== SAVE CART TO LOCALSTORAGE =====
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// ===== RENDER CART =====
function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCartMessage = document.getElementById('emptyCart');
    const cartLayout = document.querySelector('.cart-layout');
    
    if (cart.length === 0) {
        cartLayout.style.display = 'none';
        emptyCartMessage.style.display = 'flex';
        return;
    }
    
    cartLayout.style.display = 'grid';
    emptyCartMessage.style.display = 'none';
    cartItemsContainer.innerHTML = '';
    
    cart.forEach((item, index) => {
        const cartItem = createCartItem(item, index);
        cartItemsContainer.appendChild(cartItem);
    });
    
    updateCartSummary();
}

// ===== CREATE CART ITEM =====
function createCartItem(item, index) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'cart-item';
    
    const itemTotal = (item.price * item.quantity).toFixed(2);
    
    itemDiv.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-details">
            <h3 class="cart-item-name">${item.name}</h3>
            <p class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</p>
        </div>
        <div class="cart-item-quantity">
            <button class="qty-btn" onclick="decrementQuantity(${index})">-</button>
            <span class="qty-display">${item.quantity}</span>
            <button class="qty-btn" onclick="incrementQuantity(${index})">+</button>
        </div>
        <div class="cart-item-total">
            <p class="item-total-price">₹${parseFloat(itemTotal).toLocaleString('en-IN')}</p>
            <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
        </div>
    `;
    
    return itemDiv;
}

// ===== INCREMENT QUANTITY =====
function incrementQuantity(index) {
    cart[index].quantity++;
    saveCart();
    renderCart();
    updateCartBadge();
}

// ===== DECREMENT QUANTITY =====
function decrementQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
        saveCart();
        renderCart();
        updateCartBadge();
    }
}

// ===== REMOVE ITEM =====
function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
    updateCartBadge();
    showToast('Item removed from cart');
}

// ===== UPDATE CART SUMMARY =====
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = cart.length > 0 ? SHIPPING_COST : 0;
    const tax = subtotal * TAX_RATE;
    const total = subtotal + shipping + tax;
    
    document.getElementById('subtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    document.getElementById('shipping').textContent = `₹${shipping.toLocaleString('en-IN')}`;
    document.getElementById('tax').textContent = `₹${Math.round(tax).toLocaleString('en-IN')}`;
    document.getElementById('total').textContent = `₹${Math.round(total).toLocaleString('en-IN')}`;
}

// ===== UPDATE CART BADGE =====
function updateCartBadge() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartBadge').textContent = totalItems;
}

// ===== PROCEED TO CHECKOUT =====
function proceedToCheckout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
    }
    
    showToast('Proceeding to checkout...');
    
    // In a real application, this would redirect to a checkout page
    setTimeout(() => {
        alert('Thank you for shopping with LuxeShop! This is a demo, so no actual payment will be processed.');
        
        // Clear cart after "checkout"
        cart = [];
        saveCart();
        renderCart();
        updateCartBadge();
    }, 1500);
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
