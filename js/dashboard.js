// =====================================================
// DASHBOARD PAGE SCRIPT
// Handles dashboard initialization and statistics
// =====================================================

let analyticsCharts = [];

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is authenticated
    checkAuthentication();
    
    // Initialize page
    initializePage(true);
    
    // Display welcome message
    displayWelcomeMessage();
    
    // Update statistics
    updateStatistics();
    renderAnalytics();
    
    // Display recent students
    displayRecentStudents();
});

document.addEventListener('spms-themechange', function() {
    analyticsCharts.forEach(function(chart) { chart.destroy(); });
    analyticsCharts = [];
    renderAnalytics();
});

// Display welcome message with user's name
function displayWelcomeMessage() {
    const userName = getCurrentUser();
    const userNameElement = document.getElementById('userName');
    
    if (userNameElement) {
        userNameElement.textContent = capitalizeFirst(userName);
    }
}

// Update dashboard statistics
function updateStatistics() {
    // Get total students
    const totalCount = getTotalStudentsCount();
    const totalElement = document.getElementById('totalStudents');
    if (totalElement) {
        totalElement.textContent = totalCount;
    }
    
    // Get male students count
    const maleCount = getMaleStudentsCount();
    const maleElement = document.getElementById('maleStudents');
    if (maleElement) {
        maleElement.textContent = maleCount;
    }

    // Get female students count
    const femaleCount = getFemaleStudentsCount();
    const femaleElement = document.getElementById('femaleStudents');
    if (femaleElement) {
        femaleElement.textContent = femaleCount;
    }
    
    const studentsWithCgpa = getAllStudents().filter(function(student) {
        return Number.isFinite(Number(student.cgpa));
    });
    const values = studentsWithCgpa.map(function(student) { return Number(student.cgpa); });
    const highest = values.length ? Math.max.apply(null, values) : null;
    const average = values.length ? values.reduce(function(total, value) { return total + value; }, 0) / values.length : null;
    const highestElement = document.getElementById('highestCgpa');
    const averageElement = document.getElementById('averageCgpa');
    if (highestElement) highestElement.textContent = highest === null ? '—' : highest.toFixed(2);
    if (averageElement) averageElement.textContent = average === null ? '—' : average.toFixed(2);
}

// Build visual insights from the same LocalStorage records used by the student manager.
function renderAnalytics() {
    if (typeof Chart === 'undefined') return;
    const students = getAllStudents();
    const gradedStudents = students.filter(function(student) { return Number.isFinite(Number(student.cgpa)); });
    const colours = ['#7057ff', '#56e2bf', '#ff9d66', '#f46db5', '#5f9cff', '#ffd36b'];
    const textColour = document.body.classList.contains('dark-theme') ? '#aeb7cf' : '#63708a';
    const gridColour = document.body.classList.contains('dark-theme') ? 'rgba(174,183,207,.15)' : 'rgba(99,112,138,.12)';

    const ranges = [
        { label: 'Below 6', min: 0, max: 6 }, { label: '6–7', min: 6, max: 7 },
        { label: '7–8', min: 7, max: 8 }, { label: '8–9', min: 8, max: 9 }, { label: '9–10', min: 9, max: 10.001 }
    ];
    const rangeCounts = ranges.map(function(range, index) {
        return gradedStudents.filter(function(student) {
            const cgpa = Number(student.cgpa);
            return cgpa >= range.min && cgpa < range.max;
        }).length;
    });
    const cgpaCanvas = document.getElementById('cgpaChart');
    const note = document.getElementById('cgpaChartNote');
    if (cgpaCanvas) {
        if (note) note.textContent = gradedStudents.length ? gradedStudents.length + ' graded students' : 'No CGPA data yet';
        analyticsCharts.push(new Chart(cgpaCanvas, {
            type: 'bar',
            data: { labels: ranges.map(function(range) { return range.label; }), datasets: [{ label: 'Students', data: rangeCounts, borderRadius: 9, borderSkipped: false, backgroundColor: ['#f46db5', '#ff9d66', '#ffd36b', '#56e2bf', '#7057ff'], hoverBackgroundColor: '#7057ff' }] },
            options: { maintainAspectRatio: false, animation: { duration: 900 }, plugins: { legend: { display: false }, tooltip: { callbacks: { label: function(context) { return ' ' + context.raw + (context.raw === 1 ? ' student' : ' students'); } } } }, scales: { x: { ticks: { color: textColour }, grid: { display: false } }, y: { beginAtZero: true, ticks: { color: textColour, precision: 0, stepSize: 1 }, grid: { color: gridColour } } } }
        }));
    }
    const departmentCounts = students.reduce(function(counts, student) { const department = student.course || 'Unassigned'; counts[department] = (counts[department] || 0) + 1; return counts; }, {});
    const departmentCanvas = document.getElementById('departmentChart');
    if (departmentCanvas) {
        analyticsCharts.push(new Chart(departmentCanvas, { type: 'doughnut', data: { labels: Object.keys(departmentCounts), datasets: [{ data: Object.values(departmentCounts), backgroundColor: colours, borderWidth: 3, borderColor: document.body.classList.contains('dark-theme') ? '#1b1f3a' : '#ffffff', hoverOffset: 8 }] }, options: { maintainAspectRatio: false, cutout: '70%', animation: { animateRotate: true, duration: 900 }, plugins: { legend: { position: 'bottom', labels: { color: textColour, boxWidth: 10, boxHeight: 10, usePointStyle: true, padding: 16 } } } } }));
    }
}

// Display recent students
function displayRecentStudents() {
    const container = document.getElementById('recentStudentsContainer');
    const recentStudents = getRecentStudents(5);
    
    if (container) {
        if (recentStudents.length === 0) {
            container.innerHTML = '<p class="no-data">No students added yet. <a href="addStudent.html">Add one now!</a></p>';
            return;
        }
        
        // Clear container
        container.innerHTML = '';
        
        // Add each recent student as a card
        recentStudents.forEach(function(student) {
            const card = document.createElement('div');
            card.className = 'recent-student-card';
            card.innerHTML = `
                <div class="student-card-header">
                    <h4 class="student-name">${escapeHtml(student.fullName)}</h4>
                    <span class="student-id-badge">${escapeHtml(student.studentId)}</span>
                </div>
                <div class="student-info">
                    <p><strong>Age:</strong> ${student.age}</p>
                    <p><strong>Gender:</strong> ${student.gender}</p>
                    <p><strong>Course:</strong> ${escapeHtml(student.course)}</p>
                    <p><strong>Semester:</strong> ${student.semester}</p>
                    <p><strong>CGPA:</strong> ${Number.isFinite(Number(student.cgpa)) ? Number(student.cgpa).toFixed(2) : 'Not calculated'}</p>
                    <p><strong>Email:</strong> ${escapeHtml(student.email)}</p>
                </div>
            `;
            container.appendChild(card);
        });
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
