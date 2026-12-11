// ===== CENTRALIZED PRODUCT DATA =====
// This file contains all product data used across the website

const allProducts = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        price: 899,
        rating: 5,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
        description: "Experience crystal-clear audio with our premium wireless headphones featuring active noise cancellation and 30-hour battery life.",
        stock: 15,
        features: ["Active Noise Cancellation", "30-hour Battery", "Bluetooth 5.0", "Premium Sound Quality"]
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        price: 999,
        rating: 5,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
        description: "Stay connected and track your fitness goals with this advanced smartwatch featuring heart rate monitoring and GPS.",
        stock: 20,
        features: ["Heart Rate Monitor", "GPS Tracking", "Water Resistant", "7-day Battery"]
    },
    {
        id: 3,
        name: "Designer Sunglasses",
        price: 649,
        rating: 4,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80",
        description: "Protect your eyes in style with these premium designer sunglasses featuring UV400 protection and polarized lenses.",
        stock: 30,
        features: ["UV400 Protection", "Polarized Lenses", "Lightweight Frame", "Premium Design"]
    },
    {
        id: 4,
        name: "Leather Backpack",
        price: 749,
        rating: 5,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
        description: "Carry your essentials in style with this premium leather backpack featuring multiple compartments and laptop sleeve.",
        stock: 12,
        features: ["Genuine Leather", "Laptop Compartment", "Water Resistant", "Adjustable Straps"]
    },
    {
        id: 5,
        name: "Minimalist Sneakers",
        price: 599,
        rating: 4,
        category: "footwear",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
        description: "Step out in comfort and style with these minimalist sneakers crafted from premium materials.",
        stock: 25,
        features: ["Premium Materials", "Comfortable Fit", "Breathable Design", "Durable Sole"]
    },
    {
        id: 6,
        name: "Classic Denim Jacket",
        price: 799,
        rating: 5,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
        description: "A timeless wardrobe essential, this classic denim jacket pairs perfectly with any outfit.",
        stock: 18,
        features: ["100% Cotton", "Classic Fit", "Multiple Pockets", "Durable Construction"]
    },
    {
        id: 7,
        name: "Wireless Earbuds Pro",
        price: 699,
        rating: 5,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
        description: "Enjoy premium sound quality with these wireless earbuds featuring active noise cancellation and touch controls.",
        stock: 40,
        features: ["Active Noise Cancellation", "Touch Controls", "24-hour Battery", "IPX4 Water Resistant"]
    },
    {
        id: 8,
        name: "Vintage Camera",
        price: 949,
        rating: 5,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80",
        description: "Capture life's moments with this vintage-inspired camera featuring modern technology and classic design.",
        stock: 8,
        features: ["24MP Sensor", "4K Video", "WiFi Connectivity", "Vintage Design"]
    },
    {
        id: 9,
        name: "Luxury Wristwatch",
        price: 849,
        rating: 5,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&q=80",
        description: "Make a statement with this luxury wristwatch featuring Swiss movement and sapphire crystal.",
        stock: 10,
        features: ["Swiss Movement", "Sapphire Crystal", "Water Resistant", "Leather Strap"]
    },
    {
        id: 10,
        name: "Running Shoes Elite",
        price: 549,
        rating: 4,
        category: "footwear",
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80",
        description: "Achieve your fitness goals with these high-performance running shoes designed for maximum comfort.",
        stock: 35,
        features: ["Cushioned Sole", "Breathable Mesh", "Lightweight", "Enhanced Grip"]
    },
    {
        id: 11,
        name: "Elegant Floral Dress",
        price: 899,
        rating: 5,
        category: "women-fashion",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",
        description: "Look stunning in this elegant floral dress perfect for any occasion. Features a flattering fit and premium fabric.",
        stock: 20,
        features: ["Premium Fabric", "Flattering Fit", "Floral Pattern", "Machine Washable"]
    },
    {
        id: 12,
        name: "Stylish Handbag",
        price: 799,
        rating: 5,
        category: "women-fashion",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",
        description: "Carry your essentials in style with this chic handbag featuring multiple compartments and adjustable strap.",
        stock: 25,
        features: ["Multiple Compartments", "Adjustable Strap", "Premium Material", "Elegant Design"]
    },
    {
        id: 13,
        name: "Designer Heels",
        price: 949,
        rating: 4,
        category: "women-fashion",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80",
        description: "Step out in confidence with these designer heels that combine comfort and style perfectly.",
        stock: 15,
        features: ["Comfortable Fit", "Premium Quality", "Elegant Design", "Durable Sole"]
    },
    {
        id: 14,
        name: "Silk Scarf Collection",
        price: 549,
        rating: 5,
        category: "women-fashion",
        image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80",
        description: "Add a touch of elegance to any outfit with this luxurious silk scarf featuring beautiful patterns.",
        stock: 30,
        features: ["100% Silk", "Beautiful Patterns", "Versatile Style", "Premium Quality"]
    },
    {
        id: 15,
        name: "Women's Blazer",
        price: 999,
        rating: 5,
        category: "women-fashion",
        image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800&q=80",
        description: "Professional and stylish blazer perfect for office wear or formal occasions. Tailored fit with premium fabric.",
        stock: 18,
        features: ["Tailored Fit", "Premium Fabric", "Professional Look", "Versatile Style"]
    }
];

// ===== UTILITY FUNCTIONS =====

// Get product by ID
function getProductById(id) {
    return allProducts.find(product => product.id === parseInt(id));
}

// Get products by category
function getProductsByCategory(category) {
    if (category === 'all') return allProducts;
    return allProducts.filter(product => product.category === category);
}

// Get random products (for related products)
function getRandomProducts(count, excludeId = null) {
    let filtered = allProducts;
    if (excludeId) {
        filtered = allProducts.filter(product => product.id !== parseInt(excludeId));
    }
    
    const shuffled = [...filtered].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

// Generate star rating HTML
function generateStars(rating) {
    const fullStar = '★';
    const emptyStar = '☆';
    let stars = '';
    
    for (let i = 0; i < 5; i++) {
        stars += i < rating ? fullStar : emptyStar;
    }
    
    return stars;
}
