document.addEventListener('DOMContentLoaded', () => {
    updateNavbar();
});

function updateNavbar() {
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;

    if (Auth.isAuthenticated()) {
        navLinks.innerHTML = `
            <a href="index.html" class="nav-link">Home</a>
            <a href="profile.html" class="nav-link">Profile</a>
            <button onclick="Auth.logout()" class="btn btn-outline" style="border:none; padding: 0; color: var(--text-secondary);">Logout</button>
        `;
    } else {
        navLinks.innerHTML = `
            <a href="index.html" class="nav-link">Home</a>
            <a href="login.html" class="nav-link">Login</a>
            <a href="register.html" class="btn btn-primary">Sign Up</a>
        `;
    }
}
