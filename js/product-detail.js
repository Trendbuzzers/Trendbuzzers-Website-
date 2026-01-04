// Product detail page
import cart from './cart.js';
import wishlist from './wishlist.js';
import { products } from './products.js';

function getProductIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get('id'));
}

function renderProductDetail() {
  const productId = getProductIdFromUrl();
  const product = products.find(p => p.id === productId);

  if (!product) {
    document.getElementById('product-content').innerHTML = `
      <div style="text-align: center; padding: 4rem;">
        <h2>Product not found</h2>
        <a href="/" class="btn btn-primary" style="margin-top: 1rem;">Back to Home</a>
      </div>
    `;
    return;
  }

  const benefitsList = product.benefits.map(benefit =>
    `<li>${benefit}</li>`
  ).join('');

  const isInWishlist = wishlist.isInWishlist(productId);

  document.getElementById('product-content').innerHTML = `
    <div class="product-image-section">
      <div class="product-icon-large">${product.icon}</div>
      <button class="wishlist-btn-large ${isInWishlist ? 'active' : ''}" id="wishlist-btn" title="Add to wishlist">
        ${isInWishlist ? '❤️' : '🤍'}
      </button>
    </div>
    
    <div class="product-info-section">
      <h1>${product.title}</h1>
      <div class="product-meta">
        <div class="product-rating">
          <span class="stars">${'⭐'.repeat(Math.floor(product.rating || 4.5))}</span>
          <span class="rating-text">${product.rating || 4.5} (${product.reviews || 0} reviews)</span>
        </div>
      </div>
      <div class="product-price">₹${product.price}</div>
      <p class="product-description-full">${product.description}</p>
      
      <div class="product-benefits">
        <h3>What You'll Learn</h3>
        <ul class="benefits-list">
          ${benefitsList}
        </ul>
      </div>
      
      <div class="product-actions-detail">
        <button class="btn btn-primary" id="add-to-cart-btn">Add to Cart</button>
        <button class="btn btn-secondary" id="buy-now-btn">Buy Now</button>
      </div>
    </div>
  `;

  // Add event listeners
  const wishlistBtn = document.getElementById('wishlist-btn');
  if (wishlistBtn) {
    wishlistBtn.addEventListener('click', () => {
      wishlist.toggleItem(product);
      wishlistBtn.classList.toggle('active');
      // Toggle heart emoji
      wishlistBtn.textContent = wishlistBtn.classList.contains('active') ? '❤️' : '🤍';
    });
  }

  document.getElementById('add-to-cart-btn').addEventListener('click', () => {
    const result = cart.addItem(product);
    const btn = document.getElementById('add-to-cart-btn');

    if (result.success) {
      btn.textContent = '✓ Added to Cart';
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

  document.getElementById('buy-now-btn').addEventListener('click', () => {
    cart.addItem(product);
    window.location.href = '/checkout.html';
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  cart.updateCartCount();
  renderProductDetail();
});
