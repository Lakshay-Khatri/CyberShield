// ============================================
//   CYBERSHIELD - Contact Form & Skills
// ============================================


// ===== ANIMATE SKILL BARS ON SCROLL =====
document.addEventListener('DOMContentLoaded', function () {

    const skillBars = document.querySelectorAll('.skill-bar-fill');

    const skillObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const targetWidth =
                        entry.target.getAttribute('data-width');
                    entry.target.style.width = targetWidth + '%';
                    skillObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.3 }
    );

    skillBars.forEach(function (bar) {
        skillObserver.observe(bar);
    });

});


// ===== FORM VALIDATION & SUBMIT =====
function submitForm() {

    // Grab all values
    const name    = document.getElementById('contactName').value.trim();
    const email   = document.getElementById('contactEmail').value.trim();
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value.trim();

    // Clear previous errors
    clearErrors();

    // Validate each field
    let isValid = true;

    if (name.length < 2) {
        showError('nameError', 'Please enter your name (at least 2 characters).');
        isValid = false;
    }

    if (!isValidEmail(email)) {
        showError('emailError', 'Please enter a valid email address.');
        isValid = false;
    }

    if (subject === '') {
        showError('subjectError', 'Please select a subject.');
        isValid = false;
    }

    if (message.length < 10) {
        showError('messageError',
            'Please enter a message (at least 10 characters).');
        isValid = false;
    }

    // If all valid — show success
    if (isValid) {
        const btn = document.getElementById('submitBtn');
        btn.textContent = 'Sending...';
        btn.disabled    = true;

        // Simulate a send delay (real apps would use fetch/API here)
        setTimeout(function () {
            document.getElementById('formSuccess')
                    .classList.add('show');
            btn.style.display = 'none';

            // Reset the form
            document.getElementById('contactName').value    = '';
            document.getElementById('contactEmail').value   = '';
            document.getElementById('contactSubject').value = '';
            document.getElementById('contactMessage').value = '';
        }, 1200);
    }
}


// ===== EMAIL VALIDATION USING REGEX =====
function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}


// ===== SHOW ERROR MESSAGE =====
function showError(elementId, message) {
    const el = document.getElementById(elementId);
    el.textContent = '⚠️ ' + message;
    el.classList.add('visible');

    // Shake the input above the error
    const input = el.previousElementSibling;
    input.classList.add('input-error');
}


// ===== CLEAR ALL ERRORS =====
function clearErrors() {
    document.querySelectorAll('.form-error').forEach(function (el) {
        el.textContent = '';
        el.classList.remove('visible');
    });
    document.querySelectorAll('.form-input').forEach(function (el) {
        el.classList.remove('input-error');
    });

    // Hide success message if retrying
    const success = document.getElementById('formSuccess');
    success.classList.remove('show');

    const btn     = document.getElementById('submitBtn');
    btn.style.display  = 'block';
    btn.textContent    = 'Send Message 🚀';
    btn.disabled       = false;
}


// ===== REAL TIME VALIDATION ON INPUT =====
document.addEventListener('DOMContentLoaded', function () {

    const nameInput = document.getElementById('contactName');
    const emailInput= document.getElementById('contactEmail');

    if (nameInput) {
        nameInput.addEventListener('input', function () {
            if (this.value.trim().length >= 2) {
                this.classList.remove('input-error');
                this.classList.add('input-valid');
                document.getElementById('nameError').classList
                    .remove('visible');
            }
        });
    }

    if (emailInput) {
        emailInput.addEventListener('input', function () {
            if (isValidEmail(this.value.trim())) {
                this.classList.remove('input-error');
                this.classList.add('input-valid');
                document.getElementById('emailError').classList
                    .remove('visible');
            }
        });
    }

});