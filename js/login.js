// =====================================================
// LOGIN PAGE SCRIPT
// Handles user login form and authentication
// =====================================================

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in
    checkAlreadyLoggedIn();
    
    // Initialize page
    initializePage(false);
    
    // Get form element
    const loginForm = document.getElementById('loginForm');
    
    // Add form submission listener
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Add real-time validation listeners
    addLoginValidationListeners();
});

// Handle login form submission
function handleLogin(e) {
    e.preventDefault();
    
    // Clear previous error messages
    clearErrorMessages();
    
    // Get form values
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    
    // Validation
    let isValid = true;
    
    // Validate username
    if (!username) {
        showLoginError('usernameError', 'Username is required');
        isValid = false;
    }
    
    // Validate password
    if (!password) {
        showLoginError('passwordError', 'Password is required');
        isValid = false;
    }
    
    // If validation passes, attempt login
    if (isValid) {
        const result = loginUser(username, password);
        
        if (result.success) {
            displayMessage('messageContainer', result.message + ' Redirecting...', 'success');
            
            // Redirect to dashboard after 1 second
            setTimeout(function() {
                window.location.href = 'dashboard.html';
            }, 1000);
        } else {
            displayMessage('messageContainer', result.message, 'error');
        }
    }
}

// Show error message in specific field
function showLoginError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

// Add real-time validation listeners
function addLoginValidationListeners() {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    
    // Username validation
    if (usernameInput) {
        usernameInput.addEventListener('blur', function() {
            if (this.value.trim()) {
                showLoginError('usernameError', '');
            }
        });
        
        usernameInput.addEventListener('focus', function() {
            showLoginError('usernameError', '');
        });
    }
    
    // Password validation
    if (passwordInput) {
        passwordInput.addEventListener('blur', function() {
            if (this.value) {
                showLoginError('passwordError', '');
            }
        });
        
        passwordInput.addEventListener('focus', function() {
            showLoginError('passwordError', '');
        });
    }
}