/* =========================================
   GLOBAL LOGIC (js/main.js)
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Handle Hamburger Menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // 2. Highlight Active Link based on URL
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        // Reset active class
        link.classList.remove('active');
        // Add active class if href matches current page
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
});


// 3. Animated Counter Logic
const statsSection = document.querySelector('.stats');
const counters = document.querySelectorAll('.stat-number');

if (statsSection && counters.length > 0) {
    const observerOptions = {
        threshold: 0.5 // Jab section 50% dikhega tab animation start hoga
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                counters.forEach(counter => {
                    const updateCount = () => {
                        const target = +counter.getAttribute('data-target');
                        const count = +counter.innerText;
                        
                        // Speed calculation
                        const increment = target / 100;

                        if (count < target) {
                            counter.innerText = Math.ceil(count + increment);
                            setTimeout(updateCount, 20);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    updateCount();
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    observer.observe(statsSection);
}
