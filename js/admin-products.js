// Admin Product CRUD Management
import { products } from './products.js';

// Product Management
let productsData = [...products]; // Clone products array for manipulation
let editingProductId = null;

// Modal Elements
const modal = document.getElementById('product-modal');
const modalTitle = document.getElementById('modal-title');
const productForm = document.getElementById('product-form');
const addProductBtn = document.getElementById('add-product-btn');
const closeModalBtn = document.getElementById('close-modal');
const cancelBtn = document.getElementById('cancel-btn');

// Form Fields
const productIdField = document.getElementById('product-id');
const titleField = document.getElementById('product-title');
const descriptionField = document.getElementById('product-description');
const priceField = document.getElementById('product-price');
const categoryField = document.getElementById('product-category');
const iconField = document.getElementById('product-icon');
const ratingField = document.getElementById('product-rating');
const reviewsField = document.getElementById('product-reviews');
const benefitsField = document.getElementById('product-benefits');

// Initialize
function initProductManagement() {
    renderProductsTable();
    attachEventListeners();
}

// Render Products Table
function renderProductsTable() {
    const tbody = document.getElementById('products-table-body');
    if (!tbody) return;

    tbody.innerHTML = productsData.map(product => `
        <tr>
            <td>#${product.id}</td>
            <td>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 24px;">${product.icon}</span>
                    <span>${product.title}</span>
                </div>
            </td>
            <td><span class="category-badge category-${product.category}">${getCategoryName(product.category)}</span></td>
            <td>₹${product.price}</td>
            <td>${Math.floor(Math.random() * 100) + 20}</td>
            <td>
                <span class="rating-stars">${'⭐'.repeat(Math.floor(product.rating || 4.5))}</span>
                <span>${product.rating || 4.5}</span>
            </td>
            <td>
                <button class="btn-icon edit-product" data-id="${product.id}" title="Edit">✏️</button>
                <button class="btn-icon delete-product" data-id="${product.id}" title="Delete">🗑️</button>
            </td>
        </tr>
    `).join('');

    // Attach event listeners to action buttons
    attachTableEventListeners();
}

// Get Category Name
function getCategoryName(category) {
    const names = {
        'ai': 'AI Tools',
        'business': 'Business',
        'dev': 'Development',
        'design': 'Design',
        'academic': 'Academic'
    };
    return names[category] || category;
}

// Attach Event Listeners
function attachEventListeners() {
    // Add Product Button
    if (addProductBtn) {
        addProductBtn.addEventListener('click', openAddModal);
    }

    // Close Modal
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeModal);
    }

    // Close modal on outside click
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Form Submit
    if (productForm) {
        productForm.addEventListener('submit', handleFormSubmit);
    }
}

// Attach Table Event Listeners
function attachTableEventListeners() {
    // Edit buttons
    document.querySelectorAll('.edit-product').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.dataset.id);
            openEditModal(productId);
        });
    });

    // Delete buttons
    document.querySelectorAll('.delete-product').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.dataset.id);
            deleteProduct(productId);
        });
    });
}

// Open Add Modal
function openAddModal() {
    editingProductId = null;
    modalTitle.textContent = 'Add New Product';
    productForm.reset();
    modal.classList.add('active');
}

// Open Edit Modal
function openEditModal(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    editingProductId = productId;
    modalTitle.textContent = 'Edit Product';

    // Populate form
    productIdField.value = product.id;
    titleField.value = product.title;
    descriptionField.value = product.description;
    priceField.value = product.price;
    categoryField.value = product.category;
    iconField.value = product.icon || '';
    ratingField.value = product.rating || '';
    reviewsField.value = product.reviews || '';
    benefitsField.value = product.benefits ? product.benefits.join('\n') : '';

    modal.classList.add('active');
}

// Close Modal
function closeModal() {
    modal.classList.remove('active');
    productForm.reset();
    editingProductId = null;
}

// Handle Form Submit
function handleFormSubmit(e) {
    e.preventDefault();

    const formData = {
        title: titleField.value.trim(),
        description: descriptionField.value.trim(),
        price: parseInt(priceField.value),
        category: categoryField.value,
        icon: iconField.value.trim() || '📄',
        rating: parseFloat(ratingField.value) || 4.5,
        reviews: parseInt(reviewsField.value) || 0,
        benefits: benefitsField.value.trim().split('\n').filter(b => b.trim())
    };

    if (editingProductId) {
        // Update existing product
        updateProduct(editingProductId, formData);
    } else {
        // Add new product
        addProduct(formData);
    }

    closeModal();
}

// Add Product
function addProduct(formData) {
    const newId = Math.max(...productsData.map(p => p.id)) + 1;
    const newProduct = {
        id: newId,
        ...formData
    };

    productsData.push(newProduct);
    saveToLocalStorage();
    renderProductsTable();
    showNotification('Product added successfully!', 'success');
}

// Update Product
function updateProduct(productId, formData) {
    const index = productsData.findIndex(p => p.id === productId);
    if (index !== -1) {
        productsData[index] = {
            ...productsData[index],
            ...formData
        };
        saveToLocalStorage();
        renderProductsTable();
        showNotification('Product updated successfully!', 'success');
    }
}

// Delete Product
function deleteProduct(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    if (confirm(`Are you sure you want to delete "${product.title}"?`)) {
        productsData = productsData.filter(p => p.id !== productId);
        saveToLocalStorage();
        renderProductsTable();
        showNotification('Product deleted successfully!', 'success');
    }
}

// Save to LocalStorage
function saveToLocalStorage() {
    localStorage.setItem('trendbuzzers_products', JSON.stringify(productsData));
    // Dispatch event to update products on frontend
    window.dispatchEvent(new CustomEvent('productsUpdated', {
        detail: { products: productsData }
    }));
}

// Show Notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#10B981' : '#EF4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        font-weight: 600;
        animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Load from LocalStorage on init
function loadFromLocalStorage() {
    const saved = localStorage.getItem('trendbuzzers_products');
    if (saved) {
        productsData = JSON.parse(saved);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    initProductManagement();
});

export { productsData, renderProductsTable };
