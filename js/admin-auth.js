// Admin Authentication Module
const ADMIN_CREDENTIALS = {
    email: 'trendbuzzers23@gmail.com',
    password: 'trendbuzzers@adminportal123'
};

class AdminAuth {
    constructor() {
        this.isAuthenticated = this.checkAuth();
    }

    // Check if user is authenticated
    checkAuth() {
        const session = sessionStorage.getItem('admin_session');
        if (session) {
            try {
                const data = JSON.parse(session);
                return data.authenticated && data.email === ADMIN_CREDENTIALS.email;
            } catch {
                return false;
            }
        }
        return false;
    }

    // Login
    login(email, password) {
        if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
            const session = {
                authenticated: true,
                email: email,
                timestamp: Date.now()
            };
            sessionStorage.setItem('admin_session', JSON.stringify(session));
            this.isAuthenticated = true;
            return { success: true, message: 'Login successful!' };
        }
        return { success: false, message: 'Invalid email or password' };
    }

    // Logout
    logout() {
        sessionStorage.removeItem('admin_session');
        this.isAuthenticated = false;
        window.location.href = '/login.html';
    }

    // Protect admin page
    protectPage() {
        if (!this.isAuthenticated) {
            window.location.href = '/login.html?redirect=admin';
        }
    }

    // Get admin email
    getAdminEmail() {
        if (this.isAuthenticated) {
            const session = JSON.parse(sessionStorage.getItem('admin_session'));
            return session.email;
        }
        return null;
    }
}

// Create singleton instance
const adminAuth = new AdminAuth();

export default adminAuth;
