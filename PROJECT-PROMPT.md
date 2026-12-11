# Complete E-Commerce Website - Single Prompt

## Master Prompt for LuxeShop Project

Act as a senior front-end developer and UI/UX engineer. Create a complete, production-ready online shopping e-commerce website using ONLY HTML, CSS, and Vanilla JavaScript. Do NOT use any frameworks, libraries, Bootstrap, Tailwind, or React.

---

## Core Requirements

### Technical Standards
- Follow DRY (Don't Repeat Yourself) principles
- Write modular, reusable, clean code
- Add comprehensive comments throughout
- Use semantic HTML5
- Implement efficient CSS with custom properties
- Structure code professionally
- Use high-quality royalty-free images from Unsplash
- All prices in Indian Rupees (₹) below ₹1000
- Shipping cost: ₹50
- GST: 18%

---

## File Structure

Create these files:

### HTML Pages (5 files)
1. **index.html** - Homepage with hero section
2. **products.html** - Complete product catalog
3. **product-details.html** - Individual product view
4. **cart.html** - Shopping cart system
5. **category.html** - Category selection page

### JavaScript Files (6 files)
1. **data.js** - Centralized product database (10 products)
2. **script.js** - Homepage functionality
3. **products.js** - Products page logic
4. **product-details.js** - Product details logic
5. **cart.js** - Cart management system
6. **category.js** - Category navigation

### CSS (1 file)
1. **styles.css** - Complete styling for all pages

---

## Page-by-Page Requirements

### 1. Homepage (index.html)

**Structure:**
- Sticky navigation bar with logo, menu (Home, Products, Categories, Cart), and cart badge
- Hero section with:
  - Parallax background image
  - Large heading: "Discover Your Style"
  - Tagline: "Premium products curated just for you"
  - "Shop Now" CTA button
- Featured Products section (6 products in grid)
  - Each card: image, name, price (₹), rating (stars), "Add to Cart" button
- Categories preview section (3 category cards with hover zoom)
- Footer with quick links, contact info, social icons

**Functionality:**
- "Shop Now" button scrolls to products or redirects to products.html
- Add to Cart updates cart badge and shows toast notification
- Cart badge syncs with localStorage
- Smooth scroll navigation

---

### 2. Products Page (products.html)

**Structure:**
- Same sticky navbar
- Page header with title and subtitle
- Filter bar with buttons: All Products, Electronics, Fashion, Accessories
- Products grid displaying 10 products
  - Each card: image, name, short description, price (₹), rating, "View Details" button

**Functionality:**
- Filter buttons work (highlight active filter)
- Category filtering via URL parameters (?category=electronics)
- "View Details" navigates to product-details.html with product ID
- Cart badge updates from localStorage
- Responsive grid layout

**Products Data (10 items):**
1. Premium Wireless Headphones - ₹899 - Electronics
2. Smart Watch Pro - ₹999 - Electronics
3. Designer Sunglasses - ₹649 - Accessories
4. Leather Backpack - ₹749 - Accessories
5. Minimalist Sneakers - ₹599 - Footwear
6. Classic Denim Jacket - ₹799 - Fashion
7. Wireless Earbuds Pro - ₹699 - Electronics
8. Vintage Camera - ₹949 - Electronics
9. Luxury Wristwatch - ₹849 - Accessories
10. Running Shoes Elite - ₹549 - Footwear

---

### 3. Product Details Page (product-details.html)

**Structure:**
- Same sticky navbar
- 2-column layout:
  - **Left:** Large product image (sticky on scroll)
  - **Right:** 
    - Product name (large heading)
    - Star rating with count
    - Price (₹, large and bold)
    - Stock status (In Stock/Out of Stock with colored badge)
    - Description paragraph
    - Key Features list (with checkmarks)
    - Quantity selector with +/- buttons
    - "Add to Cart" button (large, prominent)
- Related Products section below (4 products in grid with hover effects)

**Functionality:**
- Load product from URL parameter (?id=1)
- Quantity selector: increment/decrement (min 1, max stock)
- Add to Cart saves to localStorage and auto-redirects to cart.html
- Show toast notification on add
- Related products are random (excluding current product)
- Clicking related product navigates to its details

---

### 4. Shopping Cart Page (cart.html)

**Structure:**
- Same sticky navbar
- Page header
- 2-column layout:
  - **Left Column:** Cart items list
    - Each item: image, name, price, quantity controls (+/-), remove button, item total
  - **Right Column:** Order Summary (sticky)
    - Subtotal
    - Shipping: ₹50
    - GST (18%)
    - Total (bold, large)
    - "Proceed to Checkout" button
    - "Continue Shopping" link
- Empty cart message (if cart is empty)

**Functionality:**
- Load cart from localStorage
- Increment/decrement quantity (min 1)
- Remove item from cart
- Real-time price calculations:
  - Subtotal = sum of (price × quantity)
  - GST = subtotal × 0.18
  - Total = subtotal + shipping + GST
- Display prices in Indian format (₹X,XXX)
- Save changes to localStorage
- Update cart badge
- "Proceed to Checkout" shows demo alert
- Empty cart shows message with "Browse Products" button

---

### 5. Categories Page (category.html)

**Structure:**
- Same sticky navbar
- Page header
- 4 large category cards in grid:
  1. Electronics (with image)
  2. Fashion (with image)
  3. Accessories (with image)
  4. Footwear (with image)
- Each card: background image, overlay with category name and description
- Hover zoom effect on images

**Functionality:**
- Clicking category redirects to products.html?category=electronics
- Cart badge updates from localStorage

---

## JavaScript Architecture

### data.js (Centralized Product Database)
```javascript
const allProducts = [
  {
    id: 1,
    name: "Product Name",
    price: 899,
    rating: 5,
    category: "electronics",
    image: "unsplash-url",
    description: "Full description",
    stock: 15,
    features: ["Feature 1", "Feature 2", "Feature 3", "Feature 4"]
  },
  // ... 9 more products
];

// Utility functions:
- getProductById(id)
- getProductsByCategory(category)
- getRandomProducts(count, excludeId)
- generateStars(rating)
```

### script.js (Homepage)
- Render featured products (first 6 from data.js)
- Add to cart functionality
- Update cart badge from localStorage
- Toast notifications
- Smooth scroll
- Navbar scroll effects

### products.js (Products Page)
- Load data.js dynamically
- Render all 10 products
- Filter by category
- Handle URL parameters
- Navigate to product details
- Update cart badge

### product-details.js (Product Details)
- Load data.js dynamically
- Get product from URL parameter
- Render product details
- Quantity controls
- Add to cart and redirect
- Load 4 random related products
- Update cart badge

### cart.js (Cart Page)
- Load cart from localStorage
- Render cart items
- Quantity increment/decrement
- Remove items
- Calculate totals (subtotal, shipping, GST, total)
- Update cart badge
- Save to localStorage
- Proceed to checkout (demo)

### category.js (Categories Page)
- Navigate to filtered products page
- Update cart badge

---

## CSS Design System

### Color Palette
```css
:root {
  --primary-color: #2d3561;    /* Dark Blue */
  --accent-color: #6c5ce7;     /* Purple */
  --text-dark: #2d3436;
  --text-light: #636e72;
  --bg-light: #f8f9fa;
  --white: #ffffff;
  --shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 30px rgba(0, 0, 0, 0.15);
  --transition: all 0.3s ease;
}
```

### Typography
- Font: Segoe UI
- Headings: 700 weight
- Body: 400 weight
- Line height: 1.6

### Key Styles
- Sticky navbar with shadow on scroll
- Hero section with parallax effect
- Product cards with hover lift effect
- Smooth transitions on all interactive elements
- Rounded corners (12px)
- Box shadows for depth
- Toast notifications (slide up from bottom)
- Cart badge (absolute positioned, circular)

### Responsive Breakpoints
- Desktop: 1024px+
- Tablet: 768px - 1023px
- Mobile: < 768px

---

## Navigation Flow

```
Homepage → Products Page → Product Details → Cart → Checkout (Demo)
Homepage → Categories → Products (Filtered) → Product Details → Cart
```

---

## localStorage Structure

```javascript
{
  "cart": [
    {
      "id": 1,
      "name": "Product Name",
      "price": 899,
      "image": "url",
      "quantity": 2
    }
  ]
}
```

---

## Key Features to Implement

1. ✅ Complete e-commerce flow (browse → view → add → checkout)
2. ✅ Persistent shopping cart (localStorage)
3. ✅ Real-time cart badge updates across all pages
4. ✅ Category filtering with URL parameters
5. ✅ Product search by category
6. ✅ Quantity controls (increment/decrement)
7. ✅ Real-time price calculations (subtotal, GST, shipping, total)
8. ✅ Toast notifications for user feedback
9. ✅ Related products recommendations
10. ✅ Responsive design (mobile, tablet, desktop)
11. ✅ Smooth animations and transitions
12. ✅ Hover effects on all interactive elements
13. ✅ Empty cart handling
14. ✅ Stock status display
15. ✅ Star ratings (★★★★★)
16. ✅ Indian currency formatting (₹X,XXX)
17. ✅ Parallax hero section
18. ✅ Sticky navigation
19. ✅ Professional footer
20. ✅ Clean, modular code

---

## Design Guidelines

### Visual Hierarchy
- Large, bold headings
- Clear price display
- Prominent CTA buttons
- Generous whitespace
- Consistent spacing

### User Experience
- Intuitive navigation
- Clear feedback (toasts)
- Smooth transitions
- Fast loading
- No page flicker

### Professional Quality
- Startup-level design
- Modern color palette
- High-quality images
- Consistent branding
- Polished details

---

## Code Quality Standards

### JavaScript
- Use ES6+ features
- Modular functions
- Clear variable names
- Comprehensive comments
- Error handling
- No console errors

### CSS
- Use CSS custom properties
- Efficient selectors
- Mobile-first approach
- Avoid repetition
- Organized structure

### HTML
- Semantic elements
- Proper hierarchy
- Accessibility considerations
- Clean structure

---

## Testing Requirements

Ensure:
- All pages load without errors
- Navigation works between all pages
- Cart persists on page refresh
- Calculations are accurate
- Filters work correctly
- Responsive on all devices
- No console errors
- Images load properly
- Toast notifications appear
- Cart badge updates correctly

---

## Deliverables

Provide COMPLETE code for:
1. index.html
2. products.html
3. product-details.html
4. cart.html
5. category.html
6. styles.css
7. script.js
8. products.js
9. product-details.js
10. cart.js
11. category.js
12. data.js

Plus documentation:
- README.md with project overview
- How to run instructions
- Feature list
- File structure explanation

---

## Success Criteria

The website must:
- Look like a professional startup product
- Have complete e-commerce functionality
- Work perfectly on all devices
- Have clean, maintainable code
- Be competition-ready
- Load in < 1 second
- Have zero dependencies
- Be presentation-ready

---

## Final Notes

- Use realistic product names and descriptions
- All images from Unsplash (high quality)
- Prices below ₹1000 (Indian market)
- GST at 18% (Indian tax)
- Shipping ₹50 (flat rate)
- Professional, modern design
- Production-quality code
- Competition-winning quality

---

**This prompt creates a complete, professional e-commerce website with full shopping cart functionality, category filtering, and responsive design - all using vanilla HTML, CSS, and JavaScript.**
