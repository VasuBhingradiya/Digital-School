/* =========================================
   ADMIN PANEL LOGIC
   ========================================= */

// 1. Admin Login Handler
const loginForm = document.getElementById('adminLoginForm');
const loginSection = document.getElementById('loginSection');
const dashboard = document.getElementById('adminDashboard');

// Check if already logged in 
if (localStorage.getItem('adminLoggedIn') === 'true') {
    showDashboard();
}

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('adminUser').value;
        const pass = document.getElementById('adminPass').value;

        // Demo Credentials
        if (user === 'admin' && pass === 'admin123') {
            localStorage.setItem('adminLoggedIn', 'true');
            showDashboard();
        } else {
            alert('Invalid Username or Password!');
        }
    });
}

function showDashboard() {
    if(loginSection) loginSection.style.display = 'none';
    if(dashboard) dashboard.style.display = 'flex';
}

// 2. Logout Handler
function logout() {
    localStorage.removeItem('adminLoggedIn');
    location.reload(); // Reloads page to show login screen
}

// 3. Tab Switching Logic
function switchTab(tabName) {
    // Hide all tabs
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.style.display = 'none');

    
    if (tabName === 'overview') {
        document.getElementById('overviewTab').style.display = 'block';
        document.getElementById('pageTitle').textContent = 'Overview';
    } else {
        // For demo purposes, showing how to toggle
        document.getElementById('overviewTab').style.display = 'none';
        
        // Find if a placeholder exists or create one dynamically
        let target = document.getElementById(tabName + 'Tab');
        if(!target) {
            target = document.createElement('div');
            target.id = tabName + 'Tab';
            target.className = 'tab-content';
            target.innerHTML = `<h2>${tabName.charAt(0).toUpperCase() + tabName.slice(1)} Management</h2><p>This module is under construction.</p>`;
            document.getElementById('contentArea').appendChild(target);
        }
        target.style.display = 'block';
        document.getElementById('pageTitle').textContent = tabName.charAt(0).toUpperCase() + tabName.slice(1);
    }

    const links = document.querySelectorAll('.sidebar-menu a');
    links.forEach(link => link.classList.remove('active'));
}


