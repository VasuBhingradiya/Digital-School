/* =========================================
   TEACHERS PAGE LOGIC (js/teachers.js)
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    // Only run if we are on the teachers page
    if (!document.getElementById('teachersGrid')) return;

    const teachersGrid = document.getElementById('teachersGrid');
    const searchInput = document.getElementById('searchInput');
    const departmentFilter = document.getElementById('departmentFilter');
    const noResults = document.getElementById('noResults');

    // Initial Render
    renderTeachers(teachersData);

    // Event Listeners
    searchInput.addEventListener('input', handleFilter);
    departmentFilter.addEventListener('change', handleFilter);

    function handleFilter() {
        const searchTerm = searchInput.value.toLowerCase();
        const category = departmentFilter.value;

        const filtered = teachersData.filter(teacher => {
            const matchesSearch = teacher.name.toLowerCase().includes(searchTerm) || 
                                  teacher.subject.toLowerCase().includes(searchTerm);
            const matchesDept = category === 'all' || teacher.department === category;
            
            return matchesSearch && matchesDept;
        });

        renderTeachers(filtered);
    }

    function renderTeachers(data) {
        if (data.length === 0) {
            teachersGrid.style.display = 'none';
            if(noResults) noResults.style.display = 'block';
            return;
        }

        teachersGrid.style.display = 'grid';
        if(noResults) noResults.style.display = 'none';

        teachersGrid.innerHTML = data.map(teacher => `
            <div class="teacher-card">
                <div class="teacher-header">
                    <div class="teacher-avatar">${teacher.avatar}</div>
                    <div class="teacher-name">${teacher.name}</div>
                    <div class="teacher-subject">${teacher.subject}</div>
                </div>
                <div class="teacher-body">
                    <div class="teacher-info">
                        <div class="info-item">
                            <span class="info-icon">🎓</span>
                            <div class="info-text">
                                <span class="info-label">Qualification</span>
                                <span class="info-value">${teacher.qualification}</span>
                            </div>
                        </div>
                        <div class="info-item">
                            <span class="info-icon">📧</span>
                            <div class="info-text">
                                <span class="info-label">Email</span>
                                <span class="info-value">${teacher.email}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="teacher-footer">
                    <button class="contact-btn" onclick="location.href='mailto:${teacher.email}'">
                        ✉️ Contact
                    </button>
                    <button class="profile-btn" onclick="openTeacherModal(${teacher.id})">
                        👤 Profile
                    </button>
                </div>
            </div>
        `).join('');
    }
});

// Modal Logic (Global Scope needed for onclick)
function openTeacherModal(id) {
    const teacher = teachersData.find(t => t.id === id);
    if (!teacher) return;

    const modal = document.getElementById('teacherModal');
    if (!modal) return;

    document.getElementById('modalAvatar').textContent = teacher.avatar;
    document.getElementById('modalName').textContent = teacher.name;
    document.getElementById('modalSubject').textContent = teacher.subject;

    document.getElementById('modalBody').innerHTML = `
        <div class="modal-section">
            <h3>About</h3>
            <p>${teacher.bio}</p>
        </div>
        <div class="modal-section">
            <h3>Skills</h3>
            <div class="skills-tags">
                ${teacher.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
        </div>
    `;

    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('teacherModal').classList.remove('active');
}

// Close on outside click
window.onclick = function(event) {
    const modal = document.getElementById('teacherModal');
    if (event.target == modal) {
        closeModal();
    }
}

