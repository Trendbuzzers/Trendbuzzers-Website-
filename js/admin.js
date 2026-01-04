// Admin Dashboard JavaScript
import { products } from './products.js';

// Check admin authentication
const session = sessionStorage.getItem('admin_session');
if (!session) {
    window.location.href = '/login.html';
} else {
    try {
        const data = JSON.parse(session);
        if (!data.authenticated || !data.isAdmin) {
            window.location.href = '/login.html';
        }
        // Update admin email display
        const adminEmailEl = document.getElementById('admin-email');
        if (adminEmailEl) {
            adminEmailEl.textContent = data.email;
        }
    } catch {
        window.location.href = '/login.html';
    }
}

// Page navigation
const sidebarLinks = document.querySelectorAll('.sidebar-link[data-page]');
const pages = document.querySelectorAll('.admin-page');
const pageTitle = document.getElementById('page-title');

sidebarLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageName = link.dataset.page;

        // Update active link
        sidebarLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');

        // Update active page
        pages.forEach(p => p.classList.remove('active'));
        const targetPage = document.getElementById(`${pageName}-page`);
        if (targetPage) {
            targetPage.classList.add('active');
        }

        // Update page title
        const titles = {
            'dashboard': 'Dashboard',
            'products': 'Product Management',
            'users': 'User Management',
            'orders': 'Order Management',
            'analytics': 'Analytics & Reports'
        };
        pageTitle.textContent = titles[pageName] || 'Dashboard';
    });
});

// Initialize Charts
function initCharts() {
    // Revenue Chart
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Revenue',
                    data: [12000, 19000, 15000, 25000, 22000, 30000],
                    borderColor: '#7c3aed',
                    backgroundColor: 'rgba(124, 58, 237, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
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
                    backgroundColor: ['#7c3aed', '#3b82f6', '#10b981', '#f59e0b', '#ef4444']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    if (typeof Chart !== 'undefined') {
        initCharts();
    }
});
