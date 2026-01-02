function validateEmail(email) {
    const re = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    return re.test(String(email).toLowerCase());
}

function checkPasswordStrength(password) {
    if (password.length < 6) return 'Password too short';
    // Add more complex checks if needed
    return 'strong';
}

function showError(elementId, message) {
    const el = document.getElementById(elementId);
    if (el) {
        el.textContent = message;
        el.className = 'feedback error';
        el.style.opacity = 1;
    }
}

function showSuccess(elementId, message) {
    const el = document.getElementById(elementId);
    if (el) {
        el.textContent = message;
        el.className = 'feedback success';
        el.style.opacity = 1;
    }
}

function clearFeedback(elementId) {
    const el = document.getElementById(elementId);
    if (el) {
        el.textContent = '';
        el.style.opacity = 0;
    }
}

// Auth State Management
const Auth = {
    setToken(token) {
        localStorage.setItem('token', token);
    },
    getToken() {
        return localStorage.getItem('token');
    },
    removeToken() {
        localStorage.removeItem('token');
    },
    setUser(user) {
        localStorage.setItem('user', JSON.stringify(user));
    },
    getUser() {
        const u = localStorage.getItem('user');
        return u ? JSON.parse(u) : null;
    },
    logout() {
        this.removeToken();
        localStorage.removeItem('user');
        window.location.href = 'login.html';
    },
    isAuthenticated() {
        return !!this.getToken();
    }
};
