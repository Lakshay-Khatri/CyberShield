// ============================================
//   CYBERSHIELD - Password Generator
// ============================================

// ===== CHARACTER SETS =====
const CHARS = {
    upper    : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower    : 'abcdefghijklmnopqrstuvwxyz',
    numbers  : '0123456789',
    symbols  : '!@#$%^&*()_+-=[]{}|;:,.<>?',
    ambiguous: '0O1lI'
};

// ===== GRAB ELEMENTS =====
const passwordOutput  = document.getElementById('passwordOutput');
const copyBtn         = document.getElementById('copyBtn');
const refreshBtn      = document.getElementById('refreshBtn');
const copyFeedback    = document.getElementById('copyFeedback');
const lengthSlider    = document.getElementById('lengthSlider');
const lengthValue     = document.getElementById('lengthValue');
const generateBtn     = document.getElementById('generateBtn');
const genStrengthBar  = document.getElementById('genStrengthBar');
const genStrengthLabel= document.getElementById('genStrengthLabel');
const charPoolSize    = document.getElementById('charPoolSize');
const combinations    = document.getElementById('combinations');
const genCrackTime    = document.getElementById('genCrackTime');
const bulkBtn         = document.getElementById('bulkBtn');
const bulkResults     = document.getElementById('bulkResults');
const bulkCount       = document.getElementById('bulkCount');


// ===== LENGTH SLIDER =====
lengthSlider.addEventListener('input', function () {
    lengthValue.textContent = this.value;
    updateStrengthPreview();
});


// ===== GENERATE ON BUTTON CLICK =====
generateBtn.addEventListener('click', generatePassword);
refreshBtn.addEventListener('click', generatePassword);


// ===== COPY TO CLIPBOARD =====
copyBtn.addEventListener('click', function () {
    const text = passwordOutput.textContent;

    // Don't copy the placeholder text
    if (text === 'Click Generate to create a password') return;

    navigator.clipboard.writeText(text).then(function () {
        copyFeedback.classList.add('show');
        setTimeout(function () {
            copyFeedback.classList.remove('show');
        }, 2000);
    });
});


// ===== MAIN GENERATE FUNCTION =====
function generatePassword() {
    const length      = parseInt(lengthSlider.value);
    const useUpper    = document.getElementById('opt-upper').checked;
    const useLower    = document.getElementById('opt-lower').checked;
    const useNumbers  = document.getElementById('opt-numbers').checked;
    const useSymbols  = document.getElementById('opt-symbols').checked;
    const noAmbiguous = document.getElementById('opt-noambiguous').checked;
    const noRepeats   = document.getElementById('opt-norepeats').checked;

    // Build character pool
    let pool = '';
    if (useUpper)   pool += CHARS.upper;
    if (useLower)   pool += CHARS.lower;
    if (useNumbers) pool += CHARS.numbers;
    if (useSymbols) pool += CHARS.symbols;

    // Remove ambiguous characters if option is on
    if (noAmbiguous) {
        pool = pool.split('').filter(function (c) {
            return !CHARS.ambiguous.includes(c);
        }).join('');
    }

    // Safety check — at least one option must be selected
    if (pool.length === 0) {
        passwordOutput.textContent = 'Please select at least one character type!';
        return;
    }

    // Generate the password
    let password = '';
    let attempts = 0;

    while (password.length < length && attempts < 10000) {
        const randomChar = getSecureRandomChar(pool);

        if (noRepeats && password.includes(randomChar)) {
            attempts++;
            continue;
        }

        password += randomChar;
        attempts++;
    }

    // Guarantee at least one of each selected type
    password = guaranteeCharTypes(
        password, useUpper, useLower,
        useNumbers, useSymbols, noAmbiguous, length
    );

    // Display with animation
    passwordOutput.textContent = password;
    passwordOutput.classList.add('generated');
    setTimeout(function () {
        passwordOutput.classList.remove('generated');
    }, 400);

    updateStrengthPreview(password, pool);
}


// ===== CRYPTOGRAPHICALLY SECURE RANDOM =====
function getSecureRandomChar(pool) {
    // Uses crypto API — much more secure than Math.random()
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    return pool[array[0] % pool.length];
}


// ===== GUARANTEE CHARACTER TYPES =====
function guaranteeCharTypes(
    password, useUpper, useLower,
    useNumbers, useSymbols, noAmbiguous, length
) {
    let chars = password.split('');

    function getChar(set) {
        let filtered = set;
        if (noAmbiguous) {
            filtered = set.split('').filter(function (c) {
                return !CHARS.ambiguous.includes(c);
            }).join('');
        }
        return getSecureRandomChar(filtered || set);
    }

    // Replace random positions with guaranteed chars
    let pos = 0;
    if (useUpper   && !/[A-Z]/.test(password)) {
        chars[pos++ % length] = getChar(CHARS.upper);
    }
    if (useLower   && !/[a-z]/.test(password)) {
        chars[pos++ % length] = getChar(CHARS.lower);
    }
    if (useNumbers && !/[0-9]/.test(password)) {
        chars[pos++ % length] = getChar(CHARS.numbers);
    }
    if (useSymbols && !/[^A-Za-z0-9]/.test(password)) {
        chars[pos++ % length] = getChar(CHARS.symbols);
    }

    // Shuffle to avoid guaranteed chars always being at start
    return shuffleArray(chars).join('');
}


// ===== FISHER-YATES SHUFFLE =====
function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const array = new Uint32Array(1);
        window.crypto.getRandomValues(array);
        const j = array[0] % (i + 1);
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}


// ===== UPDATE STRENGTH PREVIEW =====
function updateStrengthPreview(password, pool) {
    const length  = parseInt(lengthSlider.value);
    const useUpper   = document.getElementById('opt-upper').checked;
    const useLower   = document.getElementById('opt-lower').checked;
    const useNumbers = document.getElementById('opt-numbers').checked;
    const useSymbols = document.getElementById('opt-symbols').checked;

    // Calculate pool size
    let poolSize = 0;
    if (useUpper)   poolSize += 26;
    if (useLower)   poolSize += 26;
    if (useNumbers) poolSize += 10;
    if (useSymbols) poolSize += 32;

    poolSize = poolSize || 26;

    // Combinations
    const combos = Math.pow(poolSize, length);

    // Score (simplified)
    let score = 0;
    if (length >= 8)  score += 20;
    if (length >= 12) score += 20;
    if (length >= 16) score += 15;
    if (useUpper)     score += 10;
    if (useLower)     score += 10;
    if (useNumbers)   score += 15;
    if (useSymbols)   score += 10;
    score = Math.min(score, 100);

    // Update bar
    genStrengthBar.style.width = score + '%';

    if (score < 40) {
        genStrengthBar.style.background = '#ff4444';
        genStrengthLabel.textContent    = '🔴 Weak';
        genStrengthLabel.style.color    = '#ff4444';
    } else if (score < 65) {
        genStrengthBar.style.background = '#ffcc00';
        genStrengthLabel.textContent    = '🟡 Moderate';
        genStrengthLabel.style.color    = '#ffcc00';
    } else if (score < 85) {
        genStrengthBar.style.background = '#00cc88';
        genStrengthLabel.textContent    = '🟢 Strong';
        genStrengthLabel.style.color    = '#00cc88';
    } else {
        genStrengthBar.style.background = '#00ff88';
        genStrengthLabel.textContent    = '💚 Very Strong';
        genStrengthLabel.style.color    = '#00ff88';
    }

    // Update stats
    charPoolSize.textContent = poolSize + ' characters';
    combinations.textContent = formatBigNumber(combos);
    genCrackTime.textContent = formatCrackTime(combos);
}


// ===== BULK GENERATOR =====
bulkBtn.addEventListener('click', function () {
    const count = parseInt(bulkCount.value);
    bulkResults.innerHTML = '';

    for (let i = 0; i < count; i++) {
        generatePassword();
        const pw   = passwordOutput.textContent;
        const item = document.createElement('div');
        item.className = 'bulk-item';
        item.innerHTML = `
            <span class="bulk-password">${pw}</span>
            <button class="bulk-copy-btn" onclick="copyBulk(this, '${pw}')">
                📋 Copy
            </button>
        `;
        bulkResults.appendChild(item);
    }
});

function copyBulk(btn, text) {
    navigator.clipboard.writeText(text).then(function () {
        btn.textContent = '✅ Copied!';
        setTimeout(function () {
            btn.textContent = '📋 Copy';
        }, 2000);
    });
}


// ===== HELPER FUNCTIONS =====
function formatBigNumber(num) {
    if (num > 1e30) return '10^' + Math.floor(Math.log10(num)) + ' (astronomical)';
    if (num > 1e15) return num.toExponential(2);
    return num.toLocaleString();
}

function formatCrackTime(combinations) {
    const seconds = combinations / 1e10;
    if (seconds < 1)          return 'Instantly';
    if (seconds < 60)         return Math.round(seconds) + ' seconds';
    if (seconds < 3600)       return Math.round(seconds / 60) + ' minutes';
    if (seconds < 86400)      return Math.round(seconds / 3600) + ' hours';
    if (seconds < 2592000)    return Math.round(seconds / 86400) + ' days';
    if (seconds < 31536000)   return Math.round(seconds / 2592000) + ' months';
    if (seconds < 3.15e9)     return Math.round(seconds / 31536000) + ' years';
    return 'Centuries 🔒';
}


// ===== AUTO GENERATE ON LOAD =====
window.addEventListener('load', function () {
    updateStrengthPreview();
    generatePassword();
});


// ===== UPDATE PREVIEW WHEN OPTIONS CHANGE =====
document.querySelectorAll('input[type="checkbox"], #lengthSlider')
    .forEach(function (el) {
        el.addEventListener('change', updateStrengthPreview);
    });