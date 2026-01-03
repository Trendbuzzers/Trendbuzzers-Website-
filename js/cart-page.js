// Cart page functionality
import cart from './cart.js';
import { products } from './products.js';

function renderCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const items = cart.getItems();

    if (items.length === 0) {
        cartItemsContainer.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p style="margin-bottom: 1rem;">Add some PDFs to get started!</p>
        <a href="/" class="btn btn-primary">Browse Products</a>
      </div>
    `;
        updateSummary();
        return;
    }

    cartItemsContainer.innerHTML = items.map(item => {
        const product = products.find(p => p.id === item.id);
        return `
      <div class="cart-item">
        <div class="cart-item-icon">${product?.icon || '📄'}</div>
        <div class="cart-item-info">
          <div class="cart-item-title">${item.title}</div>
          <div class="cart-item-price">₹${item.price}</div>
        </div>
        <button class="cart-item-remove" data-id="${item.id}">Remove</button>
      </div>
    `;
    }).join('');

    // Add remove listeners
    cartItemsContainer.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.dataset.id);
            cart.removeItem(productId);
            renderCartItems();
        });
    });

    updateSummary();
}

function updateSummary() {
    const total = cart.getTotal();
    document.getElementById('subtotal').textContent = `₹${total}`;
    document.getElementById('total').textContent = `₹${total}`;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderCartItems();

    document.getElementById('checkout-btn').addEventListener('click', () => {
        if (cart.getItemCount() === 0) {
            alert('Your cart is empty!');
            return;
        }
        window.location.href = '/checkout.html';
    });
});
