// Authentication functionality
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
        // Get existing users
        const users = JSON.parse(localStorage.getItem('users') || '[]');

        // Check if user exists
        if (users.find(u => u.email === email)) {
            return { success: false, message: 'Email already registered' };
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            name,
            email,
            password, // In production, this would be hashed
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        // Auto login
        this.saveCurrentUser({ id: newUser.id, name: newUser.name, email: newUser.email });

        return { success: true, user: newUser };
    }

    login(email, password) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
            return { success: false, message: 'Invalid email or password' };
        }

        this.saveCurrentUser({ id: user.id, name: user.name, email: user.email });
        return { success: true, user };
    }

    logout() {
        localStorage.removeItem('currentUser');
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
            alert('Login successful!');
            window.location.href = '/dashboard.html';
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
            window.location.href = '/dashboard.html';
        } else {
            alert(result.message);
        }
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Redirect if already logged in
    if (auth.isLoggedIn()) {
        window.location.href = '/dashboard.html';
        return;
    }

    initTabs();
    initLoginForm();
    initSignupForm();
});

export default auth;
