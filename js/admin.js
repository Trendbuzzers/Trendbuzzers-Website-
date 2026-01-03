// Admin Portal JavaScript
import { products } from './products.js';

// Check admin authentication
function checkAdminAuth() {
    const adminEmail = localStorage.getItem('adminEmail');
    const allowedAdmins = ['admin@trendbuzzers.com', 'udhru@trendbuzzers.com']; // Configure in .env

    if (!adminEmail || !allowedAdmins.includes(adminEmail)) {
        // Redirect to login if not admin
        // window.location.href = '/login.html';
        // For now, set a default admin email for testing
        localStorage.setItem('adminEmail', 'admin@trendbuzzers.com');
    }

    document.getElementById('admin-email').textContent = localStorage.getItem('adminEmail');
}

// Page Navigation
function setupNavigation() {
    const sidebarLinks = document.querySelectorAll('.sidebar-link[data-page]');
    const pages = document.querySelectorAll('.admin-page');

    sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageName = link.dataset.page;

            // Update active link
            sidebarLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Show corresponding page
            pages.forEach(page => page.classList.remove('active'));
            document.getElementById(`${pageName}-page`).classList.add('active');

            // Update page title
            document.getElementById('page-title').textContent =
                link.querySelector('span:last-child').textContent;
        });
    });
}

// Initialize Charts
function initializeCharts() {
    // Revenue Overview Chart
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Revenue (₹)',
                    data: [12000, 19000, 15000, 25000, 22000, 30000],
                    borderColor: '#000000',
                    backgroundColor: 'rgba(0, 0, 0, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    // Categories Chart
    const categoriesCtx = document.getElementById('categoriesChart');
    if (categoriesCtx) {
        new Chart(categoriesCtx, {
            type: 'doughnut',
            data: {
                labels: ['AI Tools', 'Business', 'Development', 'Design', 'Academic'],
                datasets: [{
                    data: [30, 25, 20, 15, 10],
                    backgroundColor: [
                        '#8b5cf6',
                        '#3b82f6',
                        '#10b981',
                        '#f59e0b',
                        '#ef4444'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // Sales Trend Chart
    const salesTrendCtx = document.getElementById('salesTrendChart');
    if (salesTrendCtx) {
        new Chart(salesTrendCtx, {
            type: 'bar',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'Sales',
                    data: [45, 62, 58, 75],
                    backgroundColor: '#000000'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    // User Growth Chart
    const userGrowthCtx = document.getElementById('userGrowthChart');
    if (userGrowthCtx) {
        new Chart(userGrowthCtx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'New Users',
                    data: [120, 180, 150, 200],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true
            }
        });
    }

    // Revenue by Category Chart
    const revenueByCategoryCtx = document.getElementById('revenueByCategoryChart');
    if (revenueByCategoryCtx) {
        new Chart(revenueByCategoryCtx, {
            type: 'bar',
            data: {
                labels: ['AI Tools', 'Business', 'Development', 'Design', 'Academic'],
                datasets: [{
                    label: 'Revenue (₹)',
                    data: [45000, 38000, 32000, 25000, 18000],
                    backgroundColor: [
                        '#8b5cf6',
                        '#3b82f6',
                        '#10b981',
                        '#f59e0b',
                        '#ef4444'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    // Top Products Chart
    const topProductsCtx = document.getElementById('topProductsChart');
    if (topProductsCtx) {
        new Chart(topProductsCtx, {
            type: 'horizontalBar',
            data: {
                labels: ['Full-Stack Dev', 'AI Tools', 'Marketing', 'UI/UX Design', 'Python'],
                datasets: [{
                    label: 'Sales',
                    data: [85, 78, 65, 58, 52],
                    backgroundColor: '#000000'
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
}

// Populate Products Table
function populateProductsTable() {
    const tbody = document.getElementById('products-table-body');
    if (!tbody) return;

    tbody.innerHTML = products.map(product => `
        <tr>
            <td>#${product.id}</td>
            <td>${product.title}</td>
            <td><span class="status-badge ${product.category}">${getCategoryName(product.category)}</span></td>
            <td>₹${product.price}</td>
            <td>${Math.floor(Math.random() * 100) + 20}</td>
            <td>⭐ ${product.rating}</td>
            <td>
                <button class="btn-icon" onclick="editProduct(${product.id})">✏️</button>
                <button class="btn-icon" onclick="deleteProduct(${product.id})">🗑️</button>
            </td>
        </tr>
    `).join('');
}

function getCategoryName(category) {
    const categoryNames = {
        'ai': 'AI Tools',
        'business': 'Business',
        'dev': 'Development',
        'design': 'Design',
        'academic': 'Academic'
    };
    return categoryNames[category] || category;
}

// Product Management Functions
window.editProduct = function (id) {
    alert(`Edit product #${id} - Feature coming soon!`);
};

window.deleteProduct = function (id) {
    if (confirm(`Are you sure you want to delete product #${id}?`)) {
        alert('Product deleted successfully!');
        populateProductsTable();
    }
};

// Add Product Button
document.addEventListener('DOMContentLoaded', () => {
    const addProductBtn = document.getElementById('add-product-btn');
    if (addProductBtn) {
        addProductBtn.addEventListener('click', () => {
            alert('Add Product form - Feature coming soon!');
        });
    }
});

// Initialize Admin Portal
function initAdmin() {
    checkAdminAuth();
    setupNavigation();
    initializeCharts();
    populateProductsTable();
}

// Run on page load
document.addEventListener('DOMContentLoaded', initAdmin);

export { checkAdminAuth, populateProductsTable };
