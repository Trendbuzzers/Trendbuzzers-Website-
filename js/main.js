// Main application entry point
import cart from './cart.js';

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', () => {
    cart.updateCartCount();
});

export { cart };
