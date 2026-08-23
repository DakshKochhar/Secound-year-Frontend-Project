// =====================================================
// MAIN SCRIPT FILE
// Handles general functionality across all pages
// =====================================================

// Show the welcome loader only once per browser tab/session, not on every page change.
function showInitialLoader() {
    if (sessionStorage.getItem('spms-loader-seen')) return;
    sessionStorage.setItem('spms-loader-seen', 'true');

    const loader = document.createElement('div');
    loader.className = 'site-loader';
    loader.setAttribute('role', 'status');
    loader.setAttribute('aria-live', 'polite');
    loader.innerHTML = '<div class="simple-loader-card"><div class="simple-loader-spinner"></div><strong>SPMS</strong><p>Loading your student hub…</p></div>';
    document.body.prepend(loader);

    window.setTimeout(function() {
        loader.classList.add('site-loader-leaving');
        window.setTimeout(function() { loader.remove(); }, 450);
    }, 3500);
}

showInitialLoader();

// Scroll to top when page loads
window.addEventListener('load', function() {
    window.scrollTo(0, 0);
});

// Persistent light/dark theme control, injected in every shared navigation bar.
document.addEventListener('DOMContentLoaded', function () {
    // Sync dark-theme from <html> (set by inline anti-flash script) to <body>
    if (document.documentElement.classList.contains('dark-theme')) {
        document.body.classList.add('dark-theme');
    }

    const nav = document.querySelector('.nav-container') || document.querySelector('nav');
    if (!nav || document.querySelector('.theme-toggle')) return;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'theme-toggle';
    toggle.setAttribute('aria-label', 'Switch to dark mode');
    nav.appendChild(toggle);

    function updateThemeButton() {
        const dark = document.body.classList.contains('dark-theme');
        toggle.textContent = dark ? '☀' : '◐';
        toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
        toggle.title = toggle.getAttribute('aria-label');
    }
    toggle.addEventListener('click', function () {
        var isDark = document.body.classList.toggle('dark-theme');
        // Keep <html> in sync so the anti-flash CSS rule stays accurate
        document.documentElement.classList.toggle('dark-theme', isDark);
        localStorage.setItem('spms-theme', isDark ? 'dark' : 'light');
        updateThemeButton();
        document.dispatchEvent(new Event('spms-themechange'));
    });
    updateThemeButton();
    syncNavigation();
});

// Keep one predictable navigation model across the app and adapt it to login state.
function syncNavigation() {
    const menu = document.querySelector('.nav-menu, nav ul');
    if (!menu) return;
    const page = window.location.pathname.split('/').pop() || 'index.html';
    const loggedIn = isUserLoggedIn();
    const publicLinks = [
        ['index.html', 'Home'], ['about.html', 'About'], ['contact.html', 'Contact'],
        ['signup.html', 'Sign Up'], ['login.html', 'Login']
    ];
    const memberLinks = [
        ['index.html', 'Home'], ['about.html', 'About'], ['contact.html', 'Contact'],
        ['dashboard.html', 'Dashboard'], ['login.html', 'Logout']
    ];
    menu.innerHTML = (loggedIn ? memberLinks : publicLinks).map(function(link) {
        const active = link[0] === page ? ' class="active"' : '';
        const logoutId = link[1] === 'Logout' ? ' id="logoutBtn"' : '';
        return '<li><a href="' + link[0] + '"' + active + logoutId + '>' + link[1] + '</a></li>';
    }).join('');
}

// =====================================================
// UTILITY FUNCTIONS
// =====================================================

// Check if user is logged in by checking LocalStorage
function isUserLoggedIn() {
    return localStorage.getItem('currentUser') !== null;
}

// Get current logged-in user from LocalStorage
function getCurrentUser() {
    return localStorage.getItem('currentUser');
}

// Redirect to login page if user is not authenticated
function checkAuthentication() {
    if (!isUserLoggedIn()) {
        window.location.href = 'login.html';
    }
}

// Redirect to dashboard if user is already logged in
function checkAlreadyLoggedIn() {
    if (isUserLoggedIn()) {
        window.location.href = 'dashboard.html';
    }
}

// Display message in message container
function displayMessage(containerId, message, type) {
    const container = document.getElementById(containerId);
    if (container) {
        container.textContent = message;
        container.className = 'message-container ' + type;
        
        // Auto-hide success messages after 3 seconds
        if (type === 'success') {
            setTimeout(function() {
                container.className = 'message-container';
                container.textContent = '';
            }, 3000);
        }
    }
}

// Clear error messages
function clearErrorMessages() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(function(element) {
        element.textContent = '';
    });
}

// Setup logout button functionality
function setupLogoutButton() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Confirm logout
            if (confirm('Are you sure you want to logout?')) {
                logoutUser();
                window.location.href = 'login.html';
            }
        });
    }
}

// Format date to readable string
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
}

// Capitalize first letter of string
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Initialize page based on authentication status
function initializePage(requireAuth = false) {
    if (requireAuth && !isUserLoggedIn()) {
        window.location.href = 'login.html';
    }
    
    if (!requireAuth && isUserLoggedIn()) {
        // If user is logged in and on a public page, they can stay
    }
    
    setupLogoutButton();
}
