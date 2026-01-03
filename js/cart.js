// Shopping cart management
class Cart {
    constructor() {
        this.items = this.loadCart();
        this.updateCartCount();
    }

    loadCart() {
        const saved = localStorage.getItem('cart');
        return saved ? JSON.parse(saved) : [];
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.items));
        this.updateCartCount();
    }

    addItem(product) {
        // Check if item already exists
        const existingItem = this.items.find(item => item.id === product.id);

        if (existingItem) {
            // For digital products, don't increase quantity, just notify
            return { success: false, message: 'Item already in cart' };
        }

        this.items.push({
            id: product.id,
            title: product.title,
            price: product.price,
            quantity: 1
        });

        this.saveCart();
        return { success: true, message: 'Added to cart' };
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
    }

    getItems() {
        return this.items;
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getItemCount() {
        return this.items.length;
    }

    updateCartCount() {
        const countElement = document.getElementById('cart-count');
        if (countElement) {
            countElement.textContent = this.getItemCount();
        }
    }

    clear() {
        this.items = [];
        this.saveCart();
    }
}

// Create global cart instance
const cart = new Cart();

// Export for use in other modules
export default cart;
