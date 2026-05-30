// ============================================
//   CYBERSHIELD - Password Strength Checker
// ============================================

// ===== COMMON PASSWORDS BLACKLIST =====
const commonPasswords = [
    'password', '123456', '12345678', 'qwerty', 'abc123',
    'monkey', '1234567', 'letmein', 'trustno1', 'dragon',
    'baseball', 'iloveyou', 'master', 'sunshine', 'ashley',
    'bailey', 'passw0rd', 'shadow', '123123', '654321',
    'superman', 'qazwsx', 'michael', 'football', 'password1'
];

// ===== GRAB ALL ELEMENTS FROM THE PAGE =====
const passwordInput  = document.getElementById('passwordInput');
const togglePassword = document.getElementById('togglePassword');
const strengthBar    = document.getElementById('strengthBar');
const strengthLabel  = document.getElementById('strengthLabel');
const scoreNumber    = document.getElementById('scoreNumber');
const scoreTitle     = document.getElementById('scoreTitle');
const scoreDesc      = document.getElementById('scoreDesc');
const scoreCircle    = document.getElementById('scoreCircle');
const suggestionsList= document.getElementById('suggestionsList');
const crackTime      = document.getElementById('crackTime');


// ===== TOGGLE PASSWORD VISIBILITY =====
togglePassword.addEventListener('click', function () {
    const type = passwordInput.getAttribute('type');
    if (type === 'password') {
        passwordInput.setAttribute('type', 'text');
        togglePassword.textContent = '🙈';
    } else {
        passwordInput.setAttribute('type', 'password');
        togglePassword.textContent = '👁️';
    }
});


// ===== MAIN ANALYSIS FUNCTION =====
passwordInput.addEventListener('input', function () {
    const password = this.value;
    analyzePassword(password);
});


function analyzePassword(password) {

    // --- STEP 1: Run all checks ---
    const checks = {
        length8    : password.length >= 8,
        length12   : password.length >= 12,
        hasUpper   : /[A-Z]/.test(password),
        hasLower   : /[a-z]/.test(password),
        hasNumber  : /[0-9]/.test(password),
        hasSpecial : /[^A-Za-z0-9]/.test(password),
        notCommon  : !commonPasswords.includes(password.toLowerCase()),
        noRepeats  : !/(.)\1\1/.test(password)
    };

    // --- STEP 2: Calculate score ---
    let score = 0;
    if (password.length === 0) { resetDisplay(); return; }

    if (checks.length8)    score += 10;
    if (checks.length12)   score += 15;
    if (password.length >= 16) score += 10;
    if (checks.hasUpper)   score += 15;
    if (checks.hasLower)   score += 10;
    if (checks.hasNumber)  score += 15;
    if (checks.hasSpecial) score += 20;
    if (checks.notCommon)  score += 5;
    if (checks.noRepeats)  score += 5;

    score = Math.min(score, 100);

    // --- STEP 3: Update checklist ---
    updateCriteria(checks);

    // --- STEP 4: Update strength bar and label ---
    updateStrengthBar(score);

    // --- STEP 5: Update score circle ---
    updateScoreCircle(score);

    // --- STEP 6: Build suggestions ---
    updateSuggestions(checks, password);

    // --- STEP 7: Crack time estimate ---
    updateCrackTime(password);
}


// ===== UPDATE CRITERIA CHECKLIST =====
function updateCriteria(checks) {
    setCriteria('crit-length',   checks.length8);
    setCriteria('crit-length12', checks.length12);
    setCriteria('crit-upper',    checks.hasUpper);
    setCriteria('crit-lower',    checks.hasLower);
    setCriteria('crit-number',   checks.hasNumber);
    setCriteria('crit-special',  checks.hasSpecial);
    setCriteria('crit-nocommon', checks.notCommon);
    setCriteria('crit-norepeats',checks.noRepeats);
}

function setCriteria(id, passed) {
    const el   = document.getElementById(id);
    const icon = el.querySelector('.crit-icon');
    if (passed) {
        el.classList.add('passed');
        el.classList.remove('failed');
        icon.textContent = '✅';
    } else {
        el.classList.add('failed');
        el.classList.remove('passed');
        icon.textContent = '❌';
    }
}


// ===== UPDATE STRENGTH BAR =====
function updateStrengthBar(score) {
    strengthBar.style.width = score + '%';

    if (score < 25) {
        strengthBar.style.background = '#ff4444';
        strengthLabel.textContent    = '🔴 Very Weak';
        strengthLabel.style.color    = '#ff4444';
    } else if (score < 50) {
        strengthBar.style.background = '#ff8800';
        strengthLabel.textContent    = '🟠 Weak';
        strengthLabel.style.color    = '#ff8800';
    } else if (score < 70) {
        strengthBar.style.background = '#ffcc00';
        strengthLabel.textContent    = '🟡 Moderate';
        strengthLabel.style.color    = '#ffcc00';
    } else if (score < 85) {
        strengthBar.style.background = '#00cc88';
        strengthLabel.textContent    = '🟢 Strong';
        strengthLabel.style.color    = '#00cc88';
    } else {
        strengthBar.style.background = '#00ff88';
        strengthLabel.textContent    = '💚 Very Strong';
        strengthLabel.style.color    = '#00ff88';
    }
}


// ===== UPDATE SCORE CIRCLE =====
function updateScoreCircle(score) {
    scoreNumber.textContent = score;

    if (score < 25) {
        scoreCircle.style.borderColor = '#ff4444';
        scoreTitle.textContent        = 'Very Weak';
        scoreDesc.textContent         = 'This password would be cracked almost instantly.';
    } else if (score < 50) {
        scoreCircle.style.borderColor = '#ff8800';
        scoreTitle.textContent        = 'Weak Password';
        scoreDesc.textContent         = 'Easy to guess. Do not use for important accounts.';
    } else if (score < 70) {
        scoreCircle.style.borderColor = '#ffcc00';
        scoreTitle.textContent        = 'Moderate Password';
        scoreDesc.textContent         = 'Decent, but can be improved for better protection.';
    } else if (score < 85) {
        scoreCircle.style.borderColor = '#00cc88';
        scoreTitle.textContent        = 'Strong Password';
        scoreDesc.textContent         = 'Good job! This password offers solid protection.';
    } else {
        scoreCircle.style.borderColor = '#00ff88';
        scoreTitle.textContent        = 'Very Strong! 🎉';
        scoreDesc.textContent         = 'Excellent! This password is highly secure.';
    }
}


// ===== UPDATE SUGGESTIONS =====
function updateSuggestions(checks, password) {
    const tips = [];

    if (!checks.length8)
        tips.push('Make your password at least 8 characters long.');
    if (!checks.length12)
        tips.push('Aim for 12+ characters for stronger security.');
    if (!checks.hasUpper)
        tips.push('Add at least one uppercase letter (A-Z).');
    if (!checks.hasLower)
        tips.push('Add at least one lowercase letter (a-z).');
    if (!checks.hasNumber)
        tips.push('Include at least one number (0-9).');
    if (!checks.hasSpecial)
        tips.push('Add a special character like ! @ # $ % & *');
    if (!checks.notCommon)
        tips.push('This is a very common password — choose something unique!');
    if (!checks.noRepeats)
        tips.push('Avoid repeating the same character 3+ times in a row.');
    if (password.length > 0 && tips.length === 0)
        tips.push('🎉 Excellent password! No improvements needed.');

    suggestionsList.innerHTML = tips
        .map(t => `<li class="suggestion-item">${t}</li>`)
        .join('');
}


// ===== CRACK TIME ESTIMATE =====
function updateCrackTime(password) {
    if (password.length === 0) {
        crackTime.textContent = '—';
        return;
    }

    // Calculate character set size
    let charSet = 0;
    if (/[a-z]/.test(password))      charSet += 26;
    if (/[A-Z]/.test(password))      charSet += 26;
    if (/[0-9]/.test(password))      charSet += 10;
    if (/[^A-Za-z0-9]/.test(password)) charSet += 32;

    // combinations = charSet ^ passwordLength
    const combinations = Math.pow(charSet || 26, password.length);

    // Assume attacker tries 10 billion guesses per second
    const guessesPerSecond = 1e10;
    const seconds = combinations / guessesPerSecond;

    crackTime.textContent = formatTime(seconds);
}

function formatTime(seconds) {
    if (seconds < 1)           return 'Instantly';
    if (seconds < 60)          return Math.round(seconds) + ' seconds';
    if (seconds < 3600)        return Math.round(seconds / 60) + ' minutes';
    if (seconds < 86400)       return Math.round(seconds / 3600) + ' hours';
    if (seconds < 2592000)     return Math.round(seconds / 86400) + ' days';
    if (seconds < 31536000)    return Math.round(seconds / 2592000) + ' months';
    if (seconds < 3153600000)  return Math.round(seconds / 31536000) + ' years';
    return 'Centuries 🔒';
}


// ===== RESET DISPLAY =====
function resetDisplay() {
    strengthBar.style.width      = '0%';
    strengthLabel.textContent    = 'Waiting for input...';
    strengthLabel.style.color    = 'var(--text-secondary)';
    scoreNumber.textContent      = '0';
    scoreTitle.textContent       = 'No Password';
    scoreDesc.textContent        = 'Start typing to see your score';
    scoreCircle.style.borderColor= 'var(--border-color)';
    crackTime.textContent        = '—';
    suggestionsList.innerHTML    =
        '<li class="suggestion-item">Start typing a password to get suggestions.</li>';

    // Reset all criteria
    document.querySelectorAll('.criteria-item').forEach(function (el) {
        el.classList.remove('passed', 'failed');
        el.querySelector('.crit-icon').textContent = '○';
    });
}