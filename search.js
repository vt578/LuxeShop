// ===== SEARCH FUNCTIONALITY (SHARED ACROSS PAGES) =====

// Load product data
const searchScript = document.createElement('script');
searchScript.src = 'data.js';
document.head.appendChild(searchScript);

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
        const results = allProducts.filter(product => 
            regex.test(product.name) || 
            regex.test(product.category) ||
            regex.test(product.description)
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
    
    if (!searchResultsDiv) return;
    
    if (results.length === 0) {
        searchResultsDiv.innerHTML = '<div class="search-no-results">No products found</div>';
        searchResultsDiv.classList.add('show');
        return;
    }
    
    searchResultsDiv.innerHTML = '';
    
    // Limit to 5 results
    const limitedResults = results.slice(0, 5);
    
    limitedResults.forEach(product => {
        const resultItem = document.createElement('div');
        resultItem.className = 'search-result-item';
        
        // Highlight matching text
        const highlightedName = product.name.replace(
            new RegExp(escapedQuery(query), 'gi'),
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
    
    // Add "View all results" if more than 5
    if (results.length > 5) {
        const viewAllDiv = document.createElement('div');
        viewAllDiv.className = 'search-view-all';
        viewAllDiv.textContent = `View all ${results.length} results`;
        viewAllDiv.onclick = () => {
            window.location.href = `products.html?search=${encodeURIComponent(query)}`;
        };
        searchResultsDiv.appendChild(viewAllDiv);
    }
    
    searchResultsDiv.classList.add('show');
}

// Escape special characters for regex
function escapedQuery(query) {
    return query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Hide search results
function hideSearchResults() {
    const searchResultsDiv = document.getElementById('searchResults');
    if (searchResultsDiv) {
        searchResultsDiv.classList.remove('show');
        searchResultsDiv.innerHTML = '';
    }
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
        
        // Handle Enter key
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && searchInput.value.trim()) {
                window.location.href = `products.html?search=${encodeURIComponent(searchInput.value)}`;
            }
        });
    }
}

// Auto-initialize when script loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSearch);
} else {
    searchScript.onload = initializeSearch;
}
