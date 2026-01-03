// Dashboard functionality
import auth from './auth.js';
import { products } from './products.js';

function checkAuth() {
    if (!auth.isLoggedIn()) {
        window.location.href = '/login.html';
        return false;
    }
    return true;
}

function loadUserInfo() {
    const user = auth.getCurrentUser();
    if (user) {
        document.getElementById('user-name').textContent = user.name;
    }
}

function loadStats() {
    const purchases = JSON.parse(localStorage.getItem('purchases') || '[]');
    const userEmail = auth.getCurrentUser()?.email;
    const userPurchases = purchases.filter(p => p.email === userEmail);

    const totalPurchases = userPurchases.length;
    const totalSpent = userPurchases.reduce((sum, p) => sum + p.total, 0);
    const totalDownloads = userPurchases.reduce((sum, p) => sum + p.items.length, 0);

    document.getElementById('total-purchases').textContent = totalPurchases;
    document.getElementById('total-spent').textContent = `₹${totalSpent}`;
    document.getElementById('total-downloads').textContent = totalDownloads;
}

function loadPurchasedItems() {
    const purchases = JSON.parse(localStorage.getItem('purchases') || '[]');
    const userEmail = auth.getCurrentUser()?.email;
    const userPurchases = purchases.filter(p => p.email === userEmail);

    const purchasedGrid = document.getElementById('purchased-grid');

    if (userPurchases.length === 0) {
        purchasedGrid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <div class="empty-state-icon">📚</div>
        <h3>No purchases yet</h3>
        <p style="margin-bottom: 1rem;">Start building your library with premium PDFs</p>
        <a href="/" class="btn btn-primary">Browse Products</a>
      </div>
    `;
        return;
    }

    // Get unique items from all purchases
    const uniqueItems = new Map();
    userPurchases.forEach(purchase => {
        purchase.items.forEach(item => {
            if (!uniqueItems.has(item.id)) {
                uniqueItems.set(item.id, {
                    ...item,
                    purchaseDate: purchase.date
                });
            }
        });
    });

    purchasedGrid.innerHTML = Array.from(uniqueItems.values()).map(item => {
        const product = products.find(p => p.id === item.id);
        const date = new Date(item.purchaseDate).toLocaleDateString();

        return `
      <div class="purchased-item">
        <div class="purchased-item-icon">${product?.icon || '📄'}</div>
        <div class="purchased-item-title">${item.title}</div>
        <div class="purchased-item-date">Purchased on ${date}</div>
        <div class="purchased-item-actions">
          <button class="btn btn-primary download-btn" data-id="${item.id}">
            Download PDF
          </button>
          <button class="btn btn-secondary view-btn" data-id="${item.id}">
            View
          </button>
        </div>
      </div>
    `;
    }).join('');

    // Add event listeners
    purchasedGrid.querySelectorAll('.download-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = btn.dataset.id;
            handleDownload(productId);
        });
    });

    purchasedGrid.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = btn.dataset.id;
            window.location.href = `/product.html?id=${productId}`;
        });
    });
}

function handleDownload(productId) {
    // In production, this would be a secure backend endpoint
    // For now, simulate download
    alert('Download started! In production, this would download a secure PDF file.');

    // Update download count
    const currentDownloads = parseInt(document.getElementById('total-downloads').textContent);
    document.getElementById('total-downloads').textContent = currentDownloads + 1;
}

function loadPurchaseHistory() {
    const purchases = JSON.parse(localStorage.getItem('purchases') || '[]');
    const userEmail = auth.getCurrentUser()?.email;
    const userPurchases = purchases.filter(p => p.email === userEmail);

    const historyTable = document.getElementById('history-table');

    if (userPurchases.length === 0) {
        historyTable.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📋</div>
        <h3>No purchase history</h3>
      </div>
    `;
        return;
    }

    historyTable.innerHTML = `
    <div class="history-row header">
      <div>Order Details</div>
      <div>Date</div>
      <div>Items</div>
      <div>Total</div>
    </div>
    ${userPurchases.map(purchase => {
        const date = new Date(purchase.date).toLocaleDateString();
        const itemNames = purchase.items.map(i => i.title).join(', ');

        return `
        <div class="history-row">
          <div class="history-row-item" data-label="Order">${itemNames}</div>
          <div class="history-row-item" data-label="Date">${date}</div>
          <div class="history-row-item" data-label="Items">${purchase.items.length}</div>
          <div class="history-row-item" data-label="Total">₹${purchase.total}</div>
        </div>
      `;
    }).join('')}
  `;
}

function initLogout() {
    document.getElementById('logout-btn').addEventListener('click', () => {
        auth.logout();
        window.location.href = '/login.html';
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    if (!checkAuth()) return;

    loadUserInfo();
    loadStats();
    loadPurchasedItems();
    loadPurchaseHistory();
    initLogout();
});
