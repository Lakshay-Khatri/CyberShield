// ============================================
//   CYBERSHIELD - Main JavaScript File
// ============================================


// ===== 1. WAIT FOR PAGE TO FULLY LOAD =====
document.addEventListener('DOMContentLoaded', function () {


    // ===== 2. HAMBURGER MENU TOGGLE =====
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', function () {
            navLinks.classList.toggle('open');
            hamburger.classList.toggle('active');
        });
    }

    // Close menu when a nav link is clicked (mobile UX)
    const allNavLinks = document.querySelectorAll('.nav-links a');
    allNavLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            navLinks.classList.remove('open');
            hamburger.classList.remove('active');
        });
    });


    // ===== 3. SCROLL REVEAL ANIMATION =====
    const revealElements = document.querySelectorAll(
        '.feature-card, .hero-content, .hero-visual, ' +
        '.tip-card, .stat-box, .quiz-card, .contact-card'
    );

    const revealObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        },
        { threshold: 0.1 }
    );

    revealElements.forEach(function (el) {
        el.classList.add('hidden');
        revealObserver.observe(el);
    });


    // ===== 4. ACTIVE NAV LINK HIGHLIGHTER =====
    const currentPage = window.location.pathname.split('/').pop();
    const navAnchors  = document.querySelectorAll('.nav-links a');

    navAnchors.forEach(function (link) {
        link.classList.remove('active');
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage ||
           (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });


    // ===== 5. TYPING EFFECT (Hero title on index page) =====
    const typingTarget = document.querySelector('.hero-badge');

    if (typingTarget) {
        const originalText = typingTarget.textContent;
        typingTarget.textContent = '';
        let charIndex = 0;

        function typeNextChar() {
            if (charIndex < originalText.length) {
                typingTarget.textContent += originalText[charIndex];
                charIndex++;
                setTimeout(typeNextChar, 60);
            }
        }

        setTimeout(typeNextChar, 500);
    }


    // ===== 6. CURRENT YEAR IN FOOTER =====
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }


}); // END DOMContentLoaded