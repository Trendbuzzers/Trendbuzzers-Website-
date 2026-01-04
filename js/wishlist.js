// Wishlist Management
class Wishlist {
    constructor() {
        this.items = this.loadWishlist();
        this.updateWishlistCount();
    }

    loadWishlist() {
        const saved = localStorage.getItem('wishlist');
        return saved ? JSON.parse(saved) : [];
    }

    saveWishlist() {
        localStorage.setItem('wishlist', JSON.stringify(this.items));
        this.updateWishlistCount();
    }

    addItem(product) {
        if (!this.items.find(item => item.id === product.id)) {
            this.items.push(product);
            this.saveWishlist();
            return true;
        }
        return false;
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveWishlist();
    }

    toggleItem(product) {
        const exists = this.items.find(item => item.id === product.id);
        if (exists) {
            return this.removeItem(product.id);
        } else {
            return this.addItem(product);
        }
    }

    isInWishlist(productId) {
        return this.items.some(item => item.id === productId);
    }

    getItems() {
        return this.items;
    }

    getCount() {
        return this.items.length;
    }

    clear() {
        this.items = [];
        this.saveWishlist();
    }

    updateWishlistCount() {
        // Update by ID (header counter)
        const countElement = document.getElementById('wishlist-count');
        if (countElement) {
            countElement.textContent = this.getCount();
        }

        // Also update any class-based counters
        const countElements = document.querySelectorAll('.wishlist-count');
        countElements.forEach(el => {
            el.textContent = this.getCount();
            el.style.display = this.getCount() > 0 ? 'flex' : 'inline-block';
        });
    }

    dispatchWishlistUpdate() {
        window.dispatchEvent(new CustomEvent('wishlistUpdated', {
            detail: { items: this.items, count: this.getCount() }
        }));
    }
}

// Create singleton instance
const wishlist = new Wishlist();

// Initialize wishlist count on page load
document.addEventListener('DOMContentLoaded', () => {
    wishlist.updateWishlistCount();
});

export default wishlist;
