// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav ul li a');
    const sections = document.querySelectorAll('main section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            // Add active class to clicked link
            this.classList.add('active');

            // Show corresponding section
            const targetId = this.id.replace('-link', '');
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });

    // Set overview as default active section
    document.getElementById('overview-link').classList.add('active');
    document.getElementById('overview').classList.add('active');
});

// Student search functionality
const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('student-search-input');
const studentCards = document.querySelectorAll('.student-card');

searchBtn.addEventListener('click', function() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    studentCards.forEach(card => {
        const studentName = card.querySelector('h3').textContent.toLowerCase();
        const studentEmail = card.querySelector('p').textContent.toLowerCase();

        if (studentName.includes(searchTerm) || studentEmail.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});

// Allow search on Enter key press
searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

// Grade filtering functionality
const courseSelect = document.getElementById('course-select');
const assignmentSelect = document.getElementById('assignment-select');
const gradeTableBody = document.getElementById('grade-table-body');

function filterGrades() {
    const selectedCourse = courseSelect.value;
    const selectedAssignment = assignmentSelect.value;

    // This is a simplified example. In a real app, you'd fetch data from a server
    // For now, we'll just show/hide rows based on the selection
    const rows = gradeTableBody.querySelectorAll('tr');

    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length >= 2) {
            const assignment = cells[1].textContent.toLowerCase();

            let showRow = true;

            if (selectedAssignment && !assignment.includes(selectedAssignment.toLowerCase())) {
                showRow = false;
            }

            // Note: Course filtering would require more complex logic in a real app
            // For this demo, we'll just filter by assignment

            row.style.display = showRow ? 'table-row' : 'none';
        }
    });
}

courseSelect.addEventListener('change', filterGrades);
assignmentSelect.addEventListener('change', filterGrades);

// Announcement posting functionality
const postAnnouncementBtn = document.getElementById('post-announcement-btn');
const announcementTitle = document.getElementById('announcement-title');
const announcementContent = document.getElementById('announcement-content');
const announcementList = document.querySelector('.announcement-list');

postAnnouncementBtn.addEventListener('click', function() {
    const title = announcementTitle.value.trim();
    const content = announcementContent.value.trim();

    if (title && content) {
        const currentDate = new Date().toLocaleDateString();

        const newAnnouncement = document.createElement('div');
        newAnnouncement.className = 'announcement-card';
        newAnnouncement.innerHTML = `
            <h3>${title}</h3>
            <p>${content}</p>
            <small>Posted on: ${currentDate}</small>
        `;

        // Insert new announcement at the top
        announcementList.insertBefore(newAnnouncement, announcementList.firstChild);

        // Clear form
        announcementTitle.value = '';
        announcementContent.value = '';

        // Show success message (you could use a more sophisticated notification system)
        alert('Announcement posted successfully!');
    } else {
        alert('Please fill in both title and content.');
    }
});

// Dynamic stats update (simulated)
function updateStats() {
    // In a real app, these would come from an API
    const totalCourses = document.getElementById('total-courses');
    const totalStudents = document.getElementById('total-students');
    const pendingAssignments = document.getElementById('pending-assignments');
    const upcomingDeadlines = document.getElementById('upcoming-deadlines');

    // Simulate some dynamic updates
    setInterval(() => {
        const currentPending = parseInt(pendingAssignments.textContent);
        const newPending = Math.max(0, currentPending + (Math.random() > 0.7 ? -1 : 0));
        pendingAssignments.textContent = newPending;
    }, 5000); // Update every 5 seconds
}

// Initialize dynamic features
updateStats();

// Add some interactive effects
document.querySelectorAll('.course-card, .student-card, .announcement-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.02)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Keyboard navigation for accessibility
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Close any open modals or reset focus
        searchInput.blur();
    }
});