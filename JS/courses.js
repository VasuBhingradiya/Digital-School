/* =========================================
   COURSES PAGE LOGIC (js/courses.js)
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    
    // Check if we are on the courses page
    const coursesGrid = document.getElementById('coursesGrid');
    if (!coursesGrid) return;

    const noResults = document.getElementById('noResults');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // 1. Initial Render (All Courses)
    renderCourses('all');

    // 2. Filter Click Events
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked
            button.classList.add('active');
            
            // Get filter value
            const filter = button.getAttribute('data-grade');
            renderCourses(filter);
        });
    });

    // 3. Render Function
    function renderCourses(filter) {
        let filteredCourses = coursesData;
        
        if (filter !== 'all') {
            filteredCourses = coursesData.filter(course => course.category === filter);
        }
        
        if (filteredCourses.length === 0) {
            coursesGrid.style.display = 'none';
            if(noResults) noResults.style.display = 'block';
            return;
        }
        
        coursesGrid.style.display = 'grid';
        if(noResults) noResults.style.display = 'none';
        
        coursesGrid.innerHTML = filteredCourses.map(course => `
            <div class="course-card">
                <div class="course-header">
                    <div class="course-icon">${course.icon}</div>
                    <div class="course-name">${course.name}</div>
                    <div class="course-grade">${course.grade}</div>
                </div>
                <div class="course-body">
                    <div class="course-info">
                        <div class="info-row">
                            <span class="info-label">Teacher:</span>
                            <span class="info-value">${course.teacher}</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Duration:</span>
                            <span class="info-value">${course.duration}</span>
                        </div>
                    </div>
                    <div class="course-topics">
                        <div class="topics-title">Topics Covered:</div>
                        <div class="topics-list">
                            ${course.topics.map(topic => `<span class="topic-tag">${topic}</span>`).join('')}
                        </div>
                    </div>
                </div>
                <div class="course-footer">
                    <span class="course-duration">📅 ${course.duration}</span>
                    <button class="view-details-btn" onclick="alert('Course Details: ${course.name}')">View Details</button>
                </div>
            </div>
        `).join('');
    }
});