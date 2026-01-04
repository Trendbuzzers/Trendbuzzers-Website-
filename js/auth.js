// Authentication functionality with Admin Support
const ADMIN_CREDENTIALS = {
    email: 'trendbuzzers23@gmail.com',
    password: 'trendbuzzers@adminportal123'
};

class Auth {
    constructor() {
        this.currentUser = this.loadCurrentUser();
    }

    loadCurrentUser() {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    }

    saveCurrentUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.currentUser = user;
    }

    signup(name, email, password) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');

        if (users.find(u => u.email === email)) {
            return { success: false, message: 'Email already registered' };
        }

        const newUser = {
            id: Date.now(),
            name,
            email,
            password,
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        this.saveCurrentUser({ id: newUser.id, name: newUser.name, email: newUser.email });

        return { success: true, user: newUser };
    }

    login(email, password) {
        // Check admin credentials first
        if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
            const adminSession = {
                authenticated: true,
                email: email,
                isAdmin: true,
                timestamp: Date.now()
            };
            sessionStorage.setItem('admin_session', JSON.stringify(adminSession));
            return { success: true, isAdmin: true, user: { email } };
        }

        // Regular user login
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
            return { success: false, message: 'Invalid email or password' };
        }

        this.saveCurrentUser({ id: user.id, name: user.name, email: user.email });
        return { success: true, isAdmin: false, user };
    }

    logout() {
        localStorage.removeItem('currentUser');
        sessionStorage.removeItem('admin_session');
        this.currentUser = null;
    }

    isLoggedIn() {
        return this.currentUser !== null;
    }

    getCurrentUser() {
        return this.currentUser;
    }
}

const auth = new Auth();

// Tab switching
function initTabs() {
    const tabs = document.querySelectorAll('.auth-tab');
    const forms = document.querySelectorAll('.auth-form-container');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.dataset.tab;

            tabs.forEach(t => t.classList.remove('active'));
            forms.forEach(f => f.classList.remove('active'));

            tab.classList.add('active');
            document.getElementById(`${targetTab}-form`).classList.add('active');
        });
    });
}

// Login form
function initLoginForm() {
    const form = document.getElementById('login');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        const result = auth.login(email, password);

        if (result.success) {
            if (result.isAdmin) {
                alert('Admin login successful!');
                window.location.href = '/admin.html';
            } else {
                alert('Login successful!');
                window.location.href = '/';
            }
        } else {
            alert(result.message);
        }
    });
}

// Signup form
function initSignupForm() {
    const form = document.getElementById('signup');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;

        const result = auth.signup(name, email, password);

        if (result.success) {
            alert('Account created successfully!');
            window.location.href = '/';
        } else {
            alert(result.message);
        }
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    initLoginForm();
    initSignupForm();
});

export default auth;
