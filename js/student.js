// =====================================================
// STUDENT MANAGEMENT MODULE
// Handles CRUD operations for student records
// =====================================================

// Initialize students storage if it doesn't exist
function initializeStudentsStorage() {
    const existing = localStorage.getItem('students');
    if (!existing || JSON.parse(existing).length === 0) {
        const sampleStudents = [
            {
                id: Date.now() - 50000,
                studentId: 'STU1001',
                fullName: 'Emily Chen',
                age: 21,
                gender: 'Female',
                course: 'Computer Science',
                semester: '5th',
                cgpa: 9.15,
                subjects: [
                    { name: 'Database Management Systems', credits: 4, marks: 92 },
                    { name: 'Design & Analysis of Algorithms', credits: 4, marks: 88 },
                    { name: 'Web Engineering', credits: 3, marks: 95 }
                ],
                email: 'emily.chen@university.edu',
                phone: '9876543210',
                address: '123 Academic Ave, Campus Town',
                createdAt: new Date(Date.now() - 50000).toLocaleString()
            },
            {
                id: Date.now() - 40000,
                studentId: 'STU1002',
                fullName: 'Liam Martinez',
                age: 22,
                gender: 'Male',
                course: 'Electrical Engineering',
                semester: '7th',
                cgpa: 8.42,
                subjects: [
                    { name: 'Microprocessors & IoT', credits: 4, marks: 84 },
                    { name: 'Control Systems', credits: 4, marks: 81 },
                    { name: 'Embedded Systems', credits: 4, marks: 87.5 }
                ],
                email: 'liam.martinez@university.edu',
                phone: '9876543211',
                address: '456 Circuit Lane, Campus Town',
                createdAt: new Date(Date.now() - 40000).toLocaleString()
            },
            {
                id: Date.now() - 30000,
                studentId: 'STU1003',
                fullName: 'Sofia Rodriguez',
                age: 20,
                gender: 'Female',
                course: 'Data Science',
                semester: '3rd',
                cgpa: 9.60,
                subjects: [
                    { name: 'Statistical Methods', credits: 4, marks: 98 },
                    { name: 'Python for Data Analysis', credits: 3, marks: 96 },
                    { name: 'Linear Algebra', credits: 3, marks: 93 }
                ],
                email: 'sofia.rod@university.edu',
                phone: '9876543212',
                address: '789 Matrix Blvd, Campus Town',
                createdAt: new Date(Date.now() - 30000).toLocaleString()
            },
            {
                id: Date.now() - 20000,
                studentId: 'STU1004',
                fullName: 'Jackson Cole',
                age: 23,
                gender: 'Male',
                course: 'Mechanical Engineering',
                semester: '8th',
                cgpa: 7.85,
                subjects: [
                    { name: 'Thermodynamics', credits: 4, marks: 76 },
                    { name: 'Fluid Mechanics', credits: 4, marks: 79 },
                    { name: 'Machine Design', credits: 4, marks: 80.5 }
                ],
                email: 'jackson.cole@university.edu',
                phone: '9876543213',
                address: '101 Turbine Court, Campus Town',
                createdAt: new Date(Date.now() - 20000).toLocaleString()
            },
            {
                id: Date.now() - 10000,
                studentId: 'STU1005',
                fullName: 'Aria Thorne',
                age: 19,
                gender: 'Female',
                course: 'Computer Science',
                semester: '1st',
                cgpa: 8.85,
                subjects: [
                    { name: 'Introduction to Programming', credits: 4, marks: 91 },
                    { name: 'Discrete Mathematics', credits: 4, marks: 86 }
                ],
                email: 'aria.thorne@university.edu',
                phone: '9876543214',
                address: '202 Binary Street, Campus Town',
                createdAt: new Date(Date.now() - 10000).toLocaleString()
            }
        ];
        localStorage.setItem('students', JSON.stringify(sampleStudents));
    }
}

// Get all students from LocalStorage
function getAllStudents() {
    const students = localStorage.getItem('students');
    return students ? JSON.parse(students) : [];
}

// Add a new student record
function addStudent(studentId, fullName, age, gender, course, semester, cgpa, subjects, email, phone, address) {
    // Initialize students storage
    initializeStudentsStorage();

    // Get all students
    const students = getAllStudents();

    // Check if student ID already exists
    const studentExists = students.some(s => s.studentId === studentId);
    if (studentExists) {
        return {
            success: false,
            message: 'Student ID already exists. Please use a different ID.'
        };
    }

    // Create new student object
    const newStudent = {
        id: Date.now(),
        studentId: studentId,
        fullName: fullName,
        age: parseInt(age),
        gender: gender,
        course: course,
        semester: semester,
        cgpa: Number(cgpa),
        subjects: subjects,
        email: email,
        phone: phone,
        address: address,
        createdAt: new Date().toLocaleString()
    };

    // Add student to array
    students.push(newStudent);

    // Save updated students array to LocalStorage
    localStorage.setItem('students', JSON.stringify(students));

    return {
        success: true,
        message: 'Student added successfully!'
    };
}

// Get a student by internal ID
function getStudentById(id) {
    const students = getAllStudents();
    return students.find(s => s.id === id) || null;
}

// Get a student by Student ID
function getStudentByStudentId(studentId) {
    const students = getAllStudents();
    return students.find(s => s.studentId === studentId) || null;
}

// Update an existing student record
function updateStudent(id, studentId, fullName, age, gender, course, semester, cgpa, subjects, email, phone, address) {
    // Get all students
    const students = getAllStudents();

    // Find student index
    const studentIndex = students.findIndex(s => s.id === id);
    if (studentIndex === -1) {
        return {
            success: false,
            message: 'Student not found.'
        };
    }

    // Check if new student ID is already used by another student
    if (studentId !== students[studentIndex].studentId) {
        const idExists = students.some(s => s.studentId === studentId);
        if (idExists) {
            return {
                success: false,
                message: 'Student ID already exists. Please use a different ID.'
            };
        }
    }

    // Update student data
    students[studentIndex] = {
        id: students[studentIndex].id,
        studentId: studentId,
        fullName: fullName,
        age: parseInt(age),
        gender: gender,
        course: course,
        semester: semester,
        cgpa: Number(cgpa),
        subjects: subjects,
        email: email,
        phone: phone,
        address: address,
        createdAt: students[studentIndex].createdAt,
        updatedAt: new Date().toLocaleString()
    };

    // Save updated students array to LocalStorage
    localStorage.setItem('students', JSON.stringify(students));

    return {
        success: true,
        message: 'Student updated successfully!'
    };
}

// Delete a student record
function deleteStudent(id) {
    // Get all students
    const students = getAllStudents();

    // Find student index
    const studentIndex = students.findIndex(s => s.id === id);
    if (studentIndex === -1) {
        return {
            success: false,
            message: 'Student not found.'
        };
    }

    // Remove student from array
    students.splice(studentIndex, 1);

    // Save updated students array to LocalStorage
    localStorage.setItem('students', JSON.stringify(students));

    return {
        success: true,
        message: 'Student deleted successfully!'
    };
}

// Search students by name (partial match)
function searchStudentsByName(name) {
    const students = getAllStudents();
    const searchTerm = name.toLowerCase();
    return students.filter(s => s.fullName.toLowerCase().includes(searchTerm));
}

// Search students by Student ID
function searchStudentsByStudentId(studentId) {
    const students = getAllStudents();
    return students.filter(s => s.studentId.toLowerCase().includes(studentId.toLowerCase()));
}

// Sort students by name
function sortStudentsByName(students) {
    return [...students].sort((a, b) => a.fullName.localeCompare(b.fullName));
}

// Sort students by course
function sortStudentsByCourse(students) {
    return [...students].sort((a, b) => a.course.localeCompare(b.course));
}

// Get recent students (last 5)
function getRecentStudents(count = 5) {
    const students = getAllStudents();
    return students.slice(-count).reverse();
}

// Get total count of students
function getTotalStudentsCount() {
    return getAllStudents().length;
}

// Get count of male students
function getMaleStudentsCount() {
    const students = getAllStudents();
    return students.filter(s => s.gender === 'Male').length;
}

// Get count of female students
function getFemaleStudentsCount() {
    const students = getAllStudents();
    return students.filter(s => s.gender === 'Female').length;
}

// Get unique courses count
function getCoursesCount() {
    const students = getAllStudents();
    const courses = new Set(students.map(s => s.course));
    return courses.size;
}

function deleteAllStudents() {
    localStorage.setItem('students', JSON.stringify([]));
    return { success: true, message: 'All student records have been deleted.' };
}

function isValidCgpa(cgpa) {
    const value = Number(cgpa);
    return Number.isFinite(value) && value >= 0 && value <= 10;
}

// Subject-grade helpers. CGPA is calculated as the credit-weighted average of marks / 10.
function initializeSubjectPerformance(existingSubjects) {
    const countSelect = document.getElementById('subjectCount');
    if (!countSelect) return;
    const subjects = Array.isArray(existingSubjects) ? existingSubjects : [];
    if (subjects.length) {
        countSelect.value = String(subjects.length);
        renderSubjectInputs(subjects.length, subjects);
    }
    countSelect.addEventListener('change', function() {
        renderSubjectInputs(Number(this.value));
    });
}

function renderSubjectInputs(count, savedSubjects) {
    const container = document.getElementById('subjectsContainer');
    if (!container) return;
    const currentSubjects = savedSubjects || collectSubjects(false);
    container.innerHTML = '';
    for (let index = 0; index < count; index++) {
        const subject = currentSubjects[index] || {};
        const entry = document.createElement('div');
        entry.className = 'subject-entry';
        entry.innerHTML = '<div class="form-group"><label class="form-label" for="subjectName' + index + '">Subject ' + (index + 1) + '</label><input id="subjectName' + index + '" class="form-input subject-name" value="' + escapeSubjectValue(subject.name || '') + '" placeholder="Subject name" required></div>' +
            '<div class="form-group"><label class="form-label" for="subjectCredit' + index + '">Credits</label><input id="subjectCredit' + index + '" class="form-input subject-credit" type="number" min="1" max="10" step="1" value="' + (subject.credits || '') + '" placeholder="4" required></div>' +
            '<div class="form-group"><label class="form-label" for="subjectMarks' + index + '">Marks / 100</label><input id="subjectMarks' + index + '" class="form-input subject-marks" type="number" min="0" max="100" step="0.01" value="' + (subject.marks ?? '') + '" placeholder="86" required></div>' +
            '<div class="form-group"><label class="form-label">Grade point</label><output class="grade-point">—</output></div>';
        container.appendChild(entry);
    }
    container.querySelectorAll('input').forEach(function(input) { input.addEventListener('input', updateCgpaPreview); });
    updateCgpaPreview();
}

function escapeSubjectValue(value) {
    return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function collectSubjects(requireComplete) {
    const entries = Array.from(document.querySelectorAll('.subject-entry'));
    const subjects = [];
    let valid = entries.length > 0;
    entries.forEach(function(entry) {
        const name = entry.querySelector('.subject-name').value.trim();
        const credits = Number(entry.querySelector('.subject-credit').value);
        const marks = Number(entry.querySelector('.subject-marks').value);
        const filled = name || entry.querySelector('.subject-credit').value || entry.querySelector('.subject-marks').value;
        if (!filled && !requireComplete) return;
        if (!name || !Number.isFinite(credits) || credits < 1 || credits > 10 || !Number.isFinite(marks) || marks < 0 || marks > 100) { valid = false; return; }
        subjects.push({ name: name, credits: credits, marks: marks });
    });
    return requireComplete ? { subjects: subjects, valid: valid && subjects.length === entries.length } : subjects;
}

function calculateCgpa(subjects) {
    const totalCredits = subjects.reduce(function(total, subject) { return total + subject.credits; }, 0);
    if (!totalCredits) return 0;
    return subjects.reduce(function(total, subject) { return total + ((subject.marks / 10) * subject.credits); }, 0) / totalCredits;
}

function updateCgpaPreview() {
    const result = collectSubjects(true);
    const cgpa = result.valid ? calculateCgpa(result.subjects) : 0;
    const preview = document.getElementById('cgpaPreview');
    const input = document.getElementById('cgpa');
    const points = document.querySelectorAll('.subject-entry');
    if (preview) preview.textContent = cgpa.toFixed(2);
    if (input) input.value = cgpa.toFixed(2);
    points.forEach(function(entry) {
        const marks = Number(entry.querySelector('.subject-marks').value);
        entry.querySelector('.grade-point').textContent = Number.isFinite(marks) && marks >= 0 && marks <= 100 ? (marks / 10).toFixed(1) : '—';
    });
}

// Validate email format
function isValidStudentEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate age (should be between 15 and 80)
function isValidAge(age) {
    const ageNum = parseInt(age);
    return ageNum >= 15 && ageNum <= 80;
}

// Validate phone number (at least 10 digits)
function isValidStudentPhone(phone) {
    const phoneRegex = /^\d{10,}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
}

// Validate student ID (not empty)
function isValidStudentId(studentId) {
    return studentId.trim().length > 0;
}
