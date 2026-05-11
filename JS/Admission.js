/* =========================================
   ADMISSION PAGE LOGIC (js/admissions.js)
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    
    const admissionForm = document.getElementById('admissionForm');
    
    // File Upload Name Display 
    const fileInputs = ['photo', 'documents'];
    fileInputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        const nameDisplay = document.getElementById(inputId + 'Name');
        
        if(input && nameDisplay) {
            input.addEventListener('change', function(e) {
                const fileName = e.target.files[0] ? e.target.files[0].name : 'No file chosen';
                nameDisplay.textContent = fileName;
            });
        }
    });

    // Form Submission 
    if (admissionForm) {
        admissionForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Generate Fake Application ID
            const applicationId = 'APP-2025-' + Math.floor(1000 + Math.random() * 9000);

            // Show Success Modal
            const appIdElement = document.getElementById('applicationId');
            const modal = document.getElementById('successModal');
            
            if(appIdElement) appIdElement.textContent = applicationId;
            if(modal) modal.classList.add('active');

            // Reset Form
            admissionForm.reset();
            document.getElementById('photoName').textContent = 'No file chosen';
            document.getElementById('documentsName').textContent = 'No file chosen';
        });
    }

    // Modal Close Logic
    window.closeModal = function() {
        const modal = document.getElementById('successModal');
        if(modal) modal.classList.remove('active');
    }

    // Close on click outside
    const modal = document.getElementById('successModal');
    if(modal) {
        modal.addEventListener('click', function (e) {
            if (e.target === this) {
                closeModal();
            }
        });
    }
});