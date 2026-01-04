// Login Page Handler
import adminAuth from './admin-auth.js';

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const emailInput = document.getElementById('login-email');
    const passwordInput = document.getElementById('login-password');
    const errorMessage = document.getElementById('error-message');
    const adminLoginBtn = document.getElementById('admin-login-btn');

    // Check if already logged in
    if (adminAuth.isAuthenticated) {
        const urlParams = new URLSearchParams(window.location.search);
        const redirect = urlParams.get('redirect');
        if (redirect === 'admin') {
            window.location.href = '/admin.html';
        }
    }

    // Add admin login button if not exists
    if (!adminLoginBtn && loginForm) {
        const adminBtn = document.createElement('button');
        adminBtn.type = 'button';
        adminBtn.id = 'admin-login-btn';
        adminBtn.className = 'admin-access-btn';
        adminBtn.textContent = '🔐 Admin Access';
        adminBtn.style.cssText = `
            margin-top: 20px;
            width: 100%;
            padding: 12px;
            background: linear-gradient(135deg, #7c3aed, #a78bfa);
            color: white;
            border: none;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            transition: transform 0.2s;
        `;
        adminBtn.addEventListener('mouseover', () => {
            adminBtn.style.transform = 'scale(1.02)';
        });
        adminBtn.addEventListener('mouseout', () => {
            adminBtn.style.transform = 'scale(1)';
        });
        adminBtn.addEventListener('click', showAdminLogin);

        loginForm.parentElement.appendChild(adminBtn);
    }

    // Show admin login
    function showAdminLogin() {
        // Change form title
        const formTitle = document.querySelector('.auth-tabs h2') || document.querySelector('h2');
        if (formTitle) {
            formTitle.textContent = 'Admin Login';
        }

        // Clear and focus email
        if (emailInput) emailInput.value = '';
        if (passwordInput) passwordInput.value = '';
        if (emailInput) emailInput.focus();

        // Show hint
        if (errorMessage) {
            errorMessage.textContent = 'Enter admin credentials to continue';
            errorMessage.style.color = '#7c3aed';
            errorMessage.style.display = 'block';
        }
    }

    // Handle login form submission
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = emailInput?.value.trim();
            const password = passwordInput?.value;

            if (!email || !password) {
                showError('Please enter both email and password');
                return;
            }

            // Try admin login
            const result = adminAuth.login(email, password);

            if (result.success) {
                showSuccess('Login successful! Redirecting...');
                setTimeout(() => {
                    window.location.href = '/admin.html';
                }, 1000);
            } else {
                showError(result.message);
            }
        });
    }

    function showError(message) {
        if (errorMessage) {
            errorMessage.textContent = message;
            errorMessage.style.color = '#ef4444';
            errorMessage.style.display = 'block';
        }
    }

    function showSuccess(message) {
        if (errorMessage) {
            errorMessage.textContent = message;
            errorMessage.style.color = '#10b981';
            errorMessage.style.display = 'block';
        }
    }
});
