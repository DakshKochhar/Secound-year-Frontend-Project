// =====================================================
// EDIT STUDENT PAGE SCRIPT
// Handles student record editing and updates
// =====================================================

// Store current student ID
let currentStudentId = null;

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is authenticated
    checkAuthentication();
    
    // Initialize page
    initializePage(true);
    
    // Get student ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const studentId = urlParams.get('id');
    
    if (!studentId) {
        alert('No student ID provided');
        window.location.href = 'viewStudents.html';
        return;
    }
    
    // Load student data
    loadStudentData(parseInt(studentId));
    
    // Setup form submission
    const editForm = document.getElementById('editStudentForm');
    if (editForm) {
        editForm.addEventListener('submit', handleEditStudent);
    }
    
    // Add validation listeners
    addEditValidationListeners();
});

// Load student data into form
function loadStudentData(studentId) {
    const student = getStudentById(studentId);
    
    if (!student) {
        alert('Student not found');
        window.location.href = 'viewStudents.html';
        return;
    }
    
    currentStudentId = studentId;
    
    // Populate form fields
    document.getElementById('studentId').value = student.studentId;
    document.getElementById('fullName').value = student.fullName;
    document.getElementById('age').value = student.age;
    document.getElementById('gender').value = student.gender;
    document.getElementById('course').value = student.course;
    document.getElementById('semester').value = student.semester;
    document.getElementById('cgpa').value = student.cgpa ?? '';
    document.getElementById('email').value = student.email;
    document.getElementById('phone').value = student.phone;
    document.getElementById('address').value = student.address;
    initializeSubjectPerformance(student.subjects || []);
}

// Handle edit student form submission
function handleEditStudent(e) {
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
        showEditError('studentIdError', 'Student ID is required');
        isValid = false;
    } else if (!isValidStudentId(studentId)) {
        showEditError('studentIdError', 'Please enter a valid student ID');
        isValid = false;
    }
    
    // Validate full name
    if (!fullName) {
        showEditError('fullNameError', 'Full name is required');
        isValid = false;
    }
    
    // Validate age
    if (!age) {
        showEditError('ageError', 'Age is required');
        isValid = false;
    } else if (!isValidAge(age)) {
        showEditError('ageError', 'Age must be between 15 and 80');
        isValid = false;
    }
    
    // Validate gender
    if (!gender) {
        showEditError('genderError', 'Gender is required');
        isValid = false;
    }
    
    // Validate course
    if (!course) {
        showEditError('courseError', 'Course is required');
        isValid = false;
    }
    
    // Validate semester
    if (!semester) {
        showEditError('semesterError', 'Semester is required');
        isValid = false;
    }
    if (!subjectResult.valid) {
        showEditError('cgpaError', 'Add every subject with a name, 1–10 credits, and marks from 0–100.');
        isValid = false;
    }
    
    // Validate email
    if (!email) {
        showEditError('emailError', 'Email is required');
        isValid = false;
    } else if (!isValidStudentEmail(email)) {
        showEditError('emailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate phone
    if (!phone) {
        showEditError('phoneError', 'Phone number is required');
        isValid = false;
    } else if (!isValidStudentPhone(phone)) {
        showEditError('phoneError', 'Please enter a valid phone number (at least 10 digits)');
        isValid = false;
    }
    
    // Validate address
    if (!address) {
        showEditError('addressError', 'Address is required');
        isValid = false;
    }
    
    // If validation passes, attempt to update student
    if (isValid) {
        const result = updateStudent(currentStudentId, studentId, fullName, age, gender, course, semester, cgpa, subjectResult.subjects, email, phone, address);
        
        if (result.success) {
            displayMessage('messageContainer', result.message + ' Redirecting...', 'success');
            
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
function showEditError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

// Add real-time validation listeners
function addEditValidationListeners() {
    const studentIdInput = document.getElementById('studentId');
    const ageInput = document.getElementById('age');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    
    // Student ID validation
    if (studentIdInput) {
        studentIdInput.addEventListener('blur', function() {
            if (this.value.trim() && !isValidStudentId(this.value.trim())) {
                showEditError('studentIdError', 'Please enter a valid student ID');
            } else {
                showEditError('studentIdError', '');
            }
        });
    }
    
    // Age validation
    if (ageInput) {
        ageInput.addEventListener('blur', function() {
            if (this.value && !isValidAge(this.value)) {
                showEditError('ageError', 'Age must be between 15 and 80');
            } else {
                showEditError('ageError', '');
            }
        });
    }
    
    // Email validation
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            if (this.value.trim() && !isValidStudentEmail(this.value.trim())) {
                showEditError('emailError', 'Please enter a valid email address');
            } else {
                showEditError('emailError', '');
            }
        });
    }
    
    // Phone validation
    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            if (this.value.trim() && !isValidStudentPhone(this.value.trim())) {
                showEditError('phoneError', 'Please enter at least 10 digits');
            } else {
                showEditError('phoneError', '');
            }
        });
    }
}
