// =====================================================
// SIGNUP PAGE SCRIPT
// Handles user registration form and validation
// =====================================================

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in
    checkAlreadyLoggedIn();
    
    // Initialize page
    initializePage(false);
    
    // Get form element
    const signupForm = document.getElementById('signupForm');
    
    // Add form submission listener
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    // Add real-time validation listeners
    addValidationListeners();
});

// Handle signup form submission
function handleSignup(e) {
    e.preventDefault();
    
    // Clear previous error messages
    clearErrorMessages();
    
    // Get form values
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validation
    let isValid = true;
    
    // Validate full name
    if (!fullName) {
        showError('fullNameError', 'Full name is required');
        isValid = false;
    } else if (!isValidFullName(fullName)) {
        showError('fullNameError', 'Please enter a valid full name');
        isValid = false;
    }
    
    // Validate email
    if (!email) {
        showError('emailError', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate phone
    if (!phone) {
        showError('phoneError', 'Phone number is required');
        isValid = false;
    } else if (!isValidPhone(phone)) {
        showError('phoneError', 'Please enter a valid phone number (at least 10 digits)');
        isValid = false;
    }
    
    // Validate username
    if (!username) {
        showError('usernameError', 'Username is required');
        isValid = false;
    } else if (!isValidUsername(username)) {
        showError('usernameError', 'Username must be at least 3 characters (letters, numbers, underscore only)');
        isValid = false;
    }
    
    // Validate password
    if (!password) {
        showError('passwordError', 'Password is required');
        isValid = false;
    } else if (!isValidPassword(password)) {
        showError('passwordError', 'Password must be at least 12 characters, including 1 uppercase, 1 lowercase, 1 number, and 1 special character');
        isValid = false;
    }
    
    // Validate confirm password
    if (!confirmPassword) {
        showError('confirmPasswordError', 'Please confirm your password');
        isValid = false;
    } else if (password !== confirmPassword) {
        showError('confirmPasswordError', 'Passwords do not match');
        isValid = false;
    }
    
    // If validation passes, attempt registration
    if (isValid) {
        const result = registerUser(fullName, email, phone, username, password);
        
        if (result.success) {
            displayMessage('messageContainer', result.message + ' Redirecting...', 'success');
            
            // Redirect to login after 2 seconds
            setTimeout(function() {
                window.location.href = 'login.html';
            }, 2000);
        } else {
            displayMessage('messageContainer', result.message, 'error');
        }
    }
}

// Show error message in specific field
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

// Add real-time validation listeners
function addValidationListeners() {
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    
    // Full name validation
    if (fullNameInput) {
        fullNameInput.addEventListener('blur', function() {
            if (this.value.trim() && !isValidFullName(this.value.trim())) {
                showError('fullNameError', 'Please enter a valid full name');
            } else {
                showError('fullNameError', '');
            }
        });
    }
    
    // Email validation
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            if (this.value.trim() && !isValidEmail(this.value.trim())) {
                showError('emailError', 'Please enter a valid email address');
            } else {
                showError('emailError', '');
            }
        });
    }
    
    // Phone validation
    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            if (this.value.trim() && !isValidPhone(this.value.trim())) {
                showError('phoneError', 'Please enter at least 10 digits');
            } else {
                showError('phoneError', '');
            }
        });
    }
    
    // Username validation
    if (usernameInput) {
        usernameInput.addEventListener('blur', function() {
            if (this.value.trim() && !isValidUsername(this.value.trim())) {
                showError('usernameError', 'Username must be 3+ characters (alphanumeric and underscore)');
            } else {
                showError('usernameError', '');
            }
        });
    }
    
    // Password validation
    if (passwordInput) {
        passwordInput.addEventListener('blur', function() {
            if (this.value && !isValidPassword(this.value)) {
                showError('passwordError', 'Password must be at least 12 characters, including 1 uppercase, 1 lowercase, 1 number, and 1 special character');
            } else {
                showError('passwordError', '');
            }
        });
    }
    
    // Confirm password validation
    if (confirmPasswordInput) {
        confirmPasswordInput.addEventListener('blur', function() {
            const password = document.getElementById('password').value;
            if (this.value && this.value !== password) {
                showError('confirmPasswordError', 'Passwords do not match');
            } else {
                showError('confirmPasswordError', '');
            }
        });
    }
}