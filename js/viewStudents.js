// =====================================================
// VIEW STUDENTS PAGE SCRIPT
// Handles displaying, searching, sorting, and deleting students
// =====================================================

// Store current students list for filtering
let currentStudents = [];
const studentPageMode = new URLSearchParams(window.location.search).get('mode') === 'manage' ? 'manage' : 'view';

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is authenticated
    checkAuthentication();
    
    // Initialize page
    initializePage(true);
    
    // Load and display students
    displayAllStudents();
    
    // Setup search functionality
    setupSearchFunctionality();
    
    // Setup sorting
    setupSorting();
    configureStudentPageMode();
    if (studentPageMode === 'manage') setupBulkDelete();
});

function configureStudentPageMode() {
    const isManaging = studentPageMode === 'manage';
    const title = document.querySelector('.page-title');
    const subtitle = document.querySelector('.page-subtitle');
    const actionHeader = document.getElementById('actionsColumnHeader');
    const addStudentButton = document.getElementById('addStudentButton');
    const deleteAllButton = document.getElementById('deleteAllStudents');
    const switchModeLink = document.getElementById('switchStudentMode');
    if (title) title.textContent = isManaging ? 'Manage Students' : 'View Students';
    if (subtitle) subtitle.textContent = isManaging ? 'Edit or remove student records.' : 'Browse and search student records.';
    if (actionHeader) actionHeader.style.display = isManaging ? '' : 'none';
    if (addStudentButton) addStudentButton.style.display = isManaging ? '' : 'none';
    if (deleteAllButton) deleteAllButton.style.display = isManaging ? '' : 'none';
    if (switchModeLink) {
        switchModeLink.href = isManaging ? 'viewStudents.html?mode=view' : 'viewStudents.html?mode=manage';
        switchModeLink.textContent = isManaging ? 'View-only mode' : 'Manage Students';
    }
}

// Display all students in the table
function displayAllStudents() {
    const students = getAllStudents();
    currentStudents = [...students];
    
    renderStudentsTable(currentStudents);
}

// Render students in table
function renderStudentsTable(students) {
    const tableBody = document.getElementById('studentsTableBody');
    const noStudentsMessage = document.getElementById('noStudentsMessage');
    
    if (!tableBody) return;
    
    // Clear existing rows
    tableBody.innerHTML = '';
    
    if (students.length === 0) {
        noStudentsMessage.style.display = 'block';
        document.querySelector('.table-container').style.display = 'none';
        return;
    }
    
    noStudentsMessage.style.display = 'none';
    document.querySelector('.table-container').style.display = 'block';
    
    // Add each student as a row
    students.forEach(function(student) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${escapeHtml(student.studentId)}</td>
            <td>${escapeHtml(student.fullName)}</td>
            <td>${student.age}</td>
            <td>${student.gender}</td>
            <td>${escapeHtml(student.course)}</td>
            <td>${student.semester}</td>
            <td>${Number.isFinite(Number(student.cgpa)) ? Number(student.cgpa).toFixed(2) : '—'}</td>
            <td>${escapeHtml(student.email)}</td>
            <td>${escapeHtml(student.phone)}</td>
            ${studentPageMode === 'manage' ? `<td><div class="action-buttons-cell"><a href="editStudent.html?id=${student.id}" class="btn-edit">Edit</a><button class="btn-delete" onclick="deleteStudentWithConfirmation(${student.id})">Delete</button></div></td>` : ''}
        `;
        tableBody.appendChild(row);
    });
}

// Setup search functionality
function setupSearchFunctionality() {
    const searchNameInput = document.getElementById('searchName');
    const searchIdInput = document.getElementById('searchId');
    const clearFiltersBtn = document.getElementById('clearFilters');
    
    if (searchNameInput) {
        searchNameInput.addEventListener('input', filterStudents);
    }
    
    if (searchIdInput) {
        searchIdInput.addEventListener('input', filterStudents);
    }
    
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearFilters);
    }
}

// Filter students based on search criteria
function filterStudents() {
    const searchName = document.getElementById('searchName').value.toLowerCase();
    const searchId = document.getElementById('searchId').value.toLowerCase();
    const sortBy = document.getElementById('sortBy').value;
    
    let filtered = getAllStudents();
    
    // Filter by name
    if (searchName) {
        filtered = filtered.filter(s => s.fullName.toLowerCase().includes(searchName));
    }
    
    // Filter by student ID
    if (searchId) {
        filtered = filtered.filter(s => s.studentId.toLowerCase().includes(searchId));
    }
    
    // Apply sorting
    if (sortBy === 'name') {
        filtered = sortStudentsByName(filtered);
    } else if (sortBy === 'course') {
        filtered = sortStudentsByCourse(filtered);
    }
    
    currentStudents = filtered;
    renderStudentsTable(currentStudents);
}

// Setup sorting functionality
function setupSorting() {
    const sortBySelect = document.getElementById('sortBy');
    
    if (sortBySelect) {
        sortBySelect.addEventListener('change', filterStudents);
    }
}

// Clear all filters
function clearFilters() {
    document.getElementById('searchName').value = '';
    document.getElementById('searchId').value = '';
    document.getElementById('sortBy').value = '';
    
    displayAllStudents();
}

// Delete student with confirmation
function deleteStudentWithConfirmation(studentId) {
    if (confirm('Are you sure you want to delete this student? This action cannot be undone.')) {
        const result = deleteStudent(studentId);
        
        if (result.success) {
            // Show success message
            alert(result.message);
            
            // Refresh the table
            displayAllStudents();
        } else {
            alert(result.message);
        }
    }
}

// Escape HTML to prevent XSS attacks
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function(m) { return map[m]; });
}

function setupBulkDelete() {
    const deleteAllButton = document.getElementById('deleteAllStudents');
    if (!deleteAllButton) return;
    deleteAllButton.addEventListener('click', function() {
        const students = getAllStudents();
        if (!students.length) { alert('There are no student records to delete.'); return; }
        const confirmed = confirm('Delete all ' + students.length + ' student records? This cannot be undone.');
        if (!confirmed) return;
        const result = deleteAllStudents();
        if (result.success) { alert(result.message); displayAllStudents(); }
    });
}
