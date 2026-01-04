// Wishlist Page JavaScript
import wishlist from './wishlist.js';
import cart from './cart.js';

function renderWishlist() {
    const content = document.getElementById('wishlist-content');
    if (!content) return;

    const items = wishlist.getItems();

    if (items.length === 0) {
        content.innerHTML = `
            <div class="empty-wishlist">
                <div class="empty-icon">❤️</div>
                <h2>Your wishlist is empty</h2>
                <p>Save your favorite products to buy them later</p>
                <a href="/browse.html" class="btn btn-primary">Browse Products</a>
            </div>
        `;
        return;
    }

    content.innerHTML = `
        <div class="wishlist-actions">
            <span class="wishlist-count-text">${items.length} item${items.length !== 1 ? 's' : ''}</span>
            <button id="clear-wishlist" class="btn btn-secondary">Clear Wishlist</button>
        </div>
        <div class="wishlist-grid">
            ${items.map(product => `
                <div class="wishlist-card" data-id="${product.id}">
                    <button class="remove-wishlist" data-id="${product.id}" title="Remove from wishlist">
                        ✕
                    </button>
                    <div class="product-icon">${product.icon}</div>
                    <h3 class="product-title">${product.title}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-price">₹${product.price}</div>
                    <div class="product-actions">
                        <button class="btn btn-primary add-to-cart" data-id="${product.id}">Add to Cart</button>
                        <a href="/product.html?id=${product.id}" class="btn btn-secondary">View Details</a>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    attachEventListeners();
}

function attachEventListeners() {
    // Remove from wishlist
    document.querySelectorAll('.remove-wishlist').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(btn.dataset.id);
            wishlist.removeItem(productId);
            renderWishlist();
        });
    });

    // Add to cart
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(btn.dataset.id);
            const product = wishlist.getItems().find(p => p.id === productId);

            if (product) {
                const result = cart.addItem(product);
                if (result.success) {
                    btn.textContent = '✓ Added to Cart';
                    btn.style.background = '#10B981';
                    setTimeout(() => {
                        btn.textContent = 'Add to Cart';
                        btn.style.background = '';
                    }, 2000);
                }
            }
        });
    });

    // Clear wishlist
    const clearBtn = document.getElementById('clear-wishlist');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to clear your wishlist?')) {
                wishlist.clear();
                renderWishlist();
            }
        });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', renderWishlist);

// Listen for wishlist updates
window.addEventListener('wishlistUpdated', renderWishlist);
