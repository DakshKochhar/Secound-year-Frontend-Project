// =====================================================
// AUTHENTICATION MODULE
// Handles user registration, login, and logout
// =====================================================

// Initialize users storage if it doesn't exist
function initializeUsersStorage() {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }
}

// Get all registered users from LocalStorage
function getAllUsers() {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
}

// Register a new user with validation
function registerUser(fullName, email, phone, username, password) {
    // Initialize users storage
    initializeUsersStorage();

    // Get all users
    const users = getAllUsers();

    // Check if username already exists
    const userExists = users.some(user => user.username === username);
    if (userExists) {
        return {
            success: false,
            message: 'Username already exists. Please choose a different username.'
        };
    }

    // Create new user object
    const newUser = {
        id: Date.now(),
        fullName: fullName,
        email: email,
        phone: phone,
        username: username,
        password: password,
        createdAt: new Date().toLocaleString()
    };

    // Add user to array
    users.push(newUser);

    // Save updated users array to LocalStorage
    localStorage.setItem('users', JSON.stringify(users));

    return {
        success: true,
        message: 'Registration successful! Please login.'
    };
}

// Login user with username and password validation
function loginUser(username, password) {
    // Initialize users storage
    initializeUsersStorage();

    // Get all users
    const users = getAllUsers();

    // Find user with matching username and password
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        // Save current user session to LocalStorage
        localStorage.setItem('currentUser', username);
        localStorage.setItem('loginTime', new Date().toLocaleString());
        
        return {
            success: true,
            message: 'Login successful!'
        };
    } else {
        return {
            success: false,
            message: 'Invalid username or password.'
        };
    }
}

// Logout current user - clears the current user session
function logoutUser() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('loginTime');
}

// Check if user is logged in
function isUserLoggedIn() {
    return localStorage.getItem('currentUser') !== null;
}

// Get current logged-in user
function getCurrentUser() {
    return localStorage.getItem('currentUser');
}

// Validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate password strength (minimum 8 characters)
function isValidPassword(password) {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{12,}$/;
    return regex.test(password);
}

// Validate phone number (at least 10 digits)
function isValidPhone(phone) {
    const phoneRegex = /^\d{10,}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
}

// Validate full name (not empty)
function isValidFullName(fullName) {
    return fullName.trim().length > 0;
}

// Validate username (not empty, at least 3 characters)
function isValidUsername(username) {
    return username.length >= 3 && /^[a-zA-Z0-9_]+$/.test(username);
}
