// =====================================================
// ADD STUDENT PAGE SCRIPT
// Handles student addition form and validation
// =====================================================

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is authenticated
    checkAuthentication();
    
    // Initialize page
    initializePage(true);
    
    // Get form element
    const addStudentForm = document.getElementById('addStudentForm');
    
    // Add form submission listener
    if (addStudentForm) {
        addStudentForm.addEventListener('submit', handleAddStudent);
    }
    
    // Add real-time validation listeners
    addStudentValidationListeners();
    initializeSubjectPerformance();
});

// Handle add student form submission
function handleAddStudent(e) {
    e.preventDefault();
    
    // Clear previous error messages
    clearErrorMessages();
    
    // Get form values
    const studentId = document.getElementById('studentId').value.trim();
    const fullName = document.getElementById('fullName').value.trim();
    const age = document.getElementById('age').value.trim();
    const gender = document.getElementById('gender').value;
    const course = document.getElementById('course').value.trim();
    const semester = document.getElementById('semester').value;
    const subjectResult = collectSubjects(true);
    const cgpa = calculateCgpa(subjectResult.subjects).toFixed(2);
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    
    // Validation
    let isValid = true;
    
    // Validate student ID
    if (!studentId) {
        showStudentError('studentIdError', 'Student ID is required');
        isValid = false;
    } else if (!isValidStudentId(studentId)) {
        showStudentError('studentIdError', 'Please enter a valid student ID');
        isValid = false;
    }
    
    // Validate full name
    if (!fullName) {
        showStudentError('fullNameError', 'Full name is required');
        isValid = false;
    }
    
    // Validate age
    if (!age) {
        showStudentError('ageError', 'Age is required');
        isValid = false;
    } else if (!isValidAge(age)) {
        showStudentError('ageError', 'Age must be between 15 and 80');
        isValid = false;
    }
    
    // Validate gender
    if (!gender) {
        showStudentError('genderError', 'Gender is required');
        isValid = false;
    }
    
    // Validate course
    if (!course) {
        showStudentError('courseError', 'Course is required');
        isValid = false;
    }
    
    // Validate semester
    if (!semester) {
        showStudentError('semesterError', 'Semester is required');
        isValid = false;
    }
    if (!subjectResult.valid) {
        showStudentError('cgpaError', 'Add every subject with a name, 1–10 credits, and marks from 0–100.');
        isValid = false;
    }
    
    // Validate email
    if (!email) {
        showStudentError('emailError', 'Email is required');
        isValid = false;
    } else if (!isValidStudentEmail(email)) {
        showStudentError('emailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate phone
    if (!phone) {
        showStudentError('phoneError', 'Phone number is required');
        isValid = false;
    } else if (!isValidStudentPhone(phone)) {
        showStudentError('phoneError', 'Please enter a valid phone number (at least 10 digits)');
        isValid = false;
    }
    
    // Validate address
    if (!address) {
        showStudentError('addressError', 'Address is required');
        isValid = false;
    }
    
    // If validation passes, attempt to add student
    if (isValid) {
        const result = addStudent(studentId, fullName, age, gender, course, semester, cgpa, subjectResult.subjects, email, phone, address);
        
        if (result.success) {
            displayMessage('messageContainer', result.message + ' Redirecting...', 'success');
            
            // Reset form
            document.getElementById('addStudentForm').reset();
            
            // Redirect to view students after 2 seconds
            setTimeout(function() {
                window.location.href = 'viewStudents.html';
            }, 2000);
        } else {
            displayMessage('messageContainer', result.message, 'error');
        }
    }
}

// Show error message in specific field
function showStudentError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

// Add real-time validation listeners
function addStudentValidationListeners() {
    const studentIdInput = document.getElementById('studentId');
    const ageInput = document.getElementById('age');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    
    // Student ID validation
    if (studentIdInput) {
        studentIdInput.addEventListener('blur', function() {
            if (this.value.trim() && !isValidStudentId(this.value.trim())) {
                showStudentError('studentIdError', 'Please enter a valid student ID');
            } else {
                showStudentError('studentIdError', '');
            }
        });
    }
    
    // Age validation
    if (ageInput) {
        ageInput.addEventListener('blur', function() {
            if (this.value && !isValidAge(this.value)) {
                showStudentError('ageError', 'Age must be between 15 and 80');
            } else {
                showStudentError('ageError', '');
            }
        });
    }
    
    // Email validation
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            if (this.value.trim() && !isValidStudentEmail(this.value.trim())) {
                showStudentError('emailError', 'Please enter a valid email address');
            } else {
                showStudentError('emailError', '');
            }
        });
    }
    
    // Phone validation
    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            if (this.value.trim() && !isValidStudentPhone(this.value.trim())) {
                showStudentError('phoneError', 'Please enter at least 10 digits');
            } else {
                showStudentError('phoneError', '');
            }
        });
    }
}
