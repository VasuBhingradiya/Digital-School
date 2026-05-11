/* =========================================
   STUDENTS PORTAL LOGIC (js/students.js)
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    
    // LOGIN HANDLING
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const roll = document.getElementById('rollNumber').value;
            const pass = document.getElementById('password').value;

            const student = studentsData.find(s => s.rollNumber === roll && s.password === pass);

            if (student) {
                // Hide Login, Show Dashboard
                document.getElementById('loginSection').style.display = 'none';
                document.getElementById('dashboardSection').classList.add('active');
                
                loadDashboard(student);
            } else {
                alert('Invalid Credentials! Try Roll: 2024001, Pass: student123');
            }
        });
    }

    // LOGOUT HANDLING
    window.logoutStudent = function() {
        document.getElementById('dashboardSection').classList.remove('active');
        document.getElementById('loginSection').style.display = 'flex';
        document.getElementById('loginForm').reset();
    }

    function loadDashboard(student) {
        // Header
        document.getElementById('studentName').textContent = student.name;

        // Stats
        document.getElementById('totalSubjects').textContent = student.grades.length;
        document.getElementById('attendancePercent').textContent = student.attendance.percentage + "%";
        document.getElementById('classRank').textContent = student.rank;

        // Profile Card
        document.getElementById('profileName').textContent = student.name;
        document.getElementById('profileClass').textContent = student.class;
        document.getElementById('profileRoll').textContent = student.rollNumber;
        document.getElementById('profileEmail').textContent = student.email;
        document.getElementById('profileAvatar').textContent = student.avatar;

        // Attendance Bar Animation
        setTimeout(() => {
            const bar = document.getElementById('attendanceFill');
            if(bar) {
                bar.style.width = student.attendance.percentage + "%";
                bar.textContent = student.attendance.percentage + "%";
            }
        }, 500);

        // Grades Table
        const tbody = document.getElementById('gradesTableBody');
        if(tbody) {
            tbody.innerHTML = student.grades.map(g => `
                <tr>
                    <td><strong>${g.subject}</strong></td>
                    <td>${g.marks}/100</td>
                    <td><span class="grade-badge ${g.marks >= 90 ? 'grade-a' : 'grade-b'}">${g.grade}</span></td>
                    <td>${g.teacher}</td>
                </tr>
            `).join('');
        }

        // Timetable
        const tList = document.getElementById('timetableList');
        if(tList) {
            tList.innerHTML = student.timetable.map(t => `
                <li class="timetable-item">
                    <span class="time-badge">${t.time}</span>
                    <div>
                        <div class="subject-name">${t.subject}</div>
                        <div class="teacher-name">${t.teacher}</div>
                    </div>
                </li>
            `).join('');
        }
    }
});

