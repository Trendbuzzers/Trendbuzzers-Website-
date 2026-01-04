// Search and Filter Functionality
import { products } from './products.js';

let filteredProducts = [...products];
let currentFilters = {
    search: '',
    category: 'all',
    maxPrice: 1000,
    sort: 'default'
};

// Initialize filters
function initializeFilters() {
    // Search input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentFilters.search = e.target.value.toLowerCase();
            applyFilters();
        });
    }

    // Category filters
    const categoryButtons = document.querySelectorAll('.filter-btn[data-category]');
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all buttons
            categoryButtons.forEach(b => b.classList.remove('active'));
            // Add active to clicked button
            btn.classList.add('active');

            currentFilters.category = btn.dataset.category;
            applyFilters();
        });
    });

    // Price range
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');
    if (priceRange && priceValue) {
        priceRange.addEventListener('input', (e) => {
            const value = e.target.value;
            priceValue.textContent = value;
            currentFilters.maxPrice = parseInt(value);
            applyFilters();
        });
    }

    // Sort select
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentFilters.sort = e.target.value;
            applyFilters();
        });
    }

    // Clear filters button
    const clearBtn = document.getElementById('clear-filters');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            resetFilters();
        });
    }
}

// Apply all filters
function applyFilters() {
    filteredProducts = [...products];

    // Apply search filter
    if (currentFilters.search) {
        filteredProducts = filteredProducts.filter(product =>
            product.title.toLowerCase().includes(currentFilters.search) ||
            product.description.toLowerCase().includes(currentFilters.search)
        );
    }

    // Apply category filter
    if (currentFilters.category !== 'all') {
        filteredProducts = filteredProducts.filter(product =>
            product.category === currentFilters.category
        );
    }

    // Apply price filter
    filteredProducts = filteredProducts.filter(product =>
        product.price <= currentFilters.maxPrice
    );

    // Apply sorting
    switch (currentFilters.sort) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => (b.rating || 0) - (a.rating || 0));
            break;
        case 'newest':
            filteredProducts.sort((a, b) => b.id - a.id);
            break;
        default:
            // Default order (by ID)
            filteredProducts.sort((a, b) => a.id - b.id);
    }

    // Update results count
    updateResultsCount();

    // Re-render products
    renderFilteredProducts();
}

// Update results count
function updateResultsCount() {
    const resultsCount = document.getElementById('results-count');
    if (resultsCount) {
        const count = filteredProducts.length;
        resultsCount.textContent = `${count} product${count !== 1 ? 's' : ''}`;
    }
}

// Render filtered products
function renderFilteredProducts() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    if (filteredProducts.length === 0) {
        grid.innerHTML = `
            <div class="no-results">
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filteredProducts.map(product => `
        <div class="product-card category-${product.category}" data-id="${product.id}">
            <button class="wishlist-btn" data-id="${product.id}" title="Add to wishlist"></button>
            <div class="product-icon">${product.icon}</div>
            <h3 class="product-title">${product.title}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">₹${product.price}</div>
            <div class="product-actions">
                <button class="btn btn-secondary view-details" data-id="${product.id}">View Details</button>
                <button class="btn btn-primary add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        </div>
    `).join('');

    // Re-attach event listeners
    attachProductEventListeners();
}

// Attach event listeners to product cards
function attachProductEventListeners() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    // Import wishlist and cart modules dynamically
    Promise.all([
        import('./wishlist.js'),
        import('./cart.js')
    ]).then(([wishlistModule, cartModule]) => {
        const wishlist = wishlistModule.default;
        const cart = cartModule.default;

        // Update wishlist button states
        grid.querySelectorAll('.wishlist-btn').forEach(btn => {
            const productId = parseInt(btn.dataset.id);
            if (wishlist.isInWishlist(productId)) {
                btn.classList.add('active');
            }

            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const product = filteredProducts.find(p => p.id === productId);
                if (product) {
                    wishlist.toggleItem(product);
                    btn.classList.toggle('active');
                }
            });
        });
        // Add to cart buttons
        grid.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = parseInt(btn.dataset.id);
                const product = products.find(p => p.id === productId);

                const result = cart.addItem(product);

                if (result.success) {
                    btn.textContent = '✓ Added';
                    btn.style.background = '#10B981';
                    setTimeout(() => {
                        btn.textContent = 'Add to Cart';
                        btn.style.background = '';
                    }, 2000);
                } else {
                    btn.textContent = 'Already in Cart';
                    setTimeout(() => {
                        btn.textContent = 'Add to Cart';
                    }, 2000);
                }
            });
        });
    });

    // View details buttons
    grid.querySelectorAll('.view-details').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = btn.dataset.id;
            window.location.href = `/product.html?id=${productId}`;
        });
    });

    // Card click
    grid.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', () => {
            const productId = card.dataset.id;
            window.location.href = `/product.html?id=${productId}`;
        });
    });
}

// Reset all filters
function resetFilters() {
    currentFilters = {
        search: '',
        category: 'all',
        maxPrice: 1000,
        sort: 'default'
    };

    // Reset UI
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';

    const categoryButtons = document.querySelectorAll('.filter-btn[data-category]');
    categoryButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === 'all') {
            btn.classList.add('active');
        }
    });

    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');
    if (priceRange && priceValue) {
        priceRange.value = 1000;
        priceValue.textContent = '1000';
    }

    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) sortSelect.value = 'default';

    applyFilters();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeFilters();
    applyFilters(); // Initial render
});

export { applyFilters, resetFilters, filteredProducts };
