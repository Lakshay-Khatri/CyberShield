// ============================================
//   CYBERSHIELD - Phishing Quiz
// ============================================

// ===== QUIZ QUESTIONS DATA =====
const questions = [
    {
        scenario: `📧 You receive this email:\n\n
        FROM: security@paypa1.com\n
        SUBJECT: Urgent: Your account has been limited!\n\n
        "Dear Customer, We detected unusual activity.
        Your PayPal account has been limited.
        Click below within 24 hours or your account
        will be permanently closed."`,
        question : 'Is this email legitimate or phishing?',
        isPhishing: true,
        explanation: `🚩 This is PHISHING! Three red flags:
        (1) The email is from "paypa1.com" — not "paypal.com".
        The number 1 replaces the letter l.
        (2) Extreme urgency — "24 hours or account closed".
        (3) PayPal never limits accounts via email like this.
        Always go directly to paypal.com by typing it yourself.`
    },
    {
        scenario: `📱 You receive this text message:\n\n
        "ROYAL MAIL: Your parcel is awaiting delivery.
        A £1.99 customs fee is required.
        Pay here: royalmai1-delivery.com/pay"`,
        question : 'Is this text message legitimate or phishing?',
        isPhishing: true,
        explanation: `🚩 This is PHISHING! Key red flags:
        (1) The URL is "royalmai1-delivery.com" — note the "1"
        instead of "l" in "mail". Classic typosquatting.
        (2) Royal Mail never texts random payment links.
        (3) Legitimate delivery fees are handled at the door
        or on the official website only.`
    },
    {
        scenario: `📧 You receive this email:\n\n
        FROM: noreply@github.com\n
        SUBJECT: [GitHub] Please verify your email address\n\n
        "Hey [your username], please verify your new
        email address by clicking the button below.
        If you didn't request this, you can ignore
        this email. The link expires in 3 days."`,
        question : 'Is this email legitimate or phishing?',
        isPhishing: false,
        explanation: `✅ This is LEGITIMATE! Notice:
        (1) The sender is @github.com — the real domain.
        (2) No extreme urgency — "you can ignore this email"
        shows confidence, not pressure.
        (3) It uses your actual username, not "Dear Customer".
        (4) The link expiry is reasonable — 3 days, not 1 hour.
        This matches GitHub's real verification email format.`
    },
    {
        scenario: `📞 You receive a phone call:\n\n
        "Hello, this is Microsoft Technical Support.
        We've detected a virus on your Windows computer
        sending data to hackers. We need remote access
        to fix it immediately. Please download this
        software and give us the access code."`,
        question : 'Is this call legitimate or a scam?',
        isPhishing: true,
        explanation: `🚩 This is PHISHING (Vishing)! Major red flags:
        (1) Microsoft NEVER calls you unsolicited.
        (2) No company can detect a virus on your personal
        computer and then call you about it.
        (3) Asking for remote access is a huge warning sign —
        they will steal files and install real malware.
        (4) This is one of the most common tech support scams.
        Hang up immediately.`
    },
    {
        scenario: `📧 You receive this email:\n\n
        FROM: no-reply@accounts.google.com\n
        SUBJECT: Security alert for your Google Account\n\n
        "A new sign-in on Windows. If this was you,
        you don't need to do anything. If not, check
        your account activity. We'll never ask for
        your password in an email."`,
        question : 'Is this email legitimate or phishing?',
        isPhishing: false,
        explanation: `✅ This is LEGITIMATE! Why:
        (1) Sender is @accounts.google.com — real Google domain.
        (2) It says "if this was you, do nothing" — no panic.
        (3) It explicitly says "we'll never ask for your password"
        — real Google security emails say exactly this.
        (4) No suspicious links asking you to log in.
        This matches Google's real security alert format exactly.`
    },
    {
        scenario: `📧 You receive this email:\n\n
        FROM: hr-payroll@yourcompany-update.com\n
        SUBJECT: Urgent: Update your bank details for payroll\n\n
        "Dear Employee, Due to a system upgrade we need
        all staff to re-enter bank details by Friday
        or your salary payment will be delayed.
        Click here to update: staff-portal-update.com"`,
        question : 'Is this email legitimate or phishing?',
        isPhishing: true,
        explanation: `🚩 This is PHISHING (Spear Phishing)! Red flags:
        (1) The domain is "yourcompany-update.com" not your
        actual company domain.
        (2) Threatening salary delay creates panic — classic
        urgency tactic.
        (3) Real HR teams NEVER ask for bank details via email.
        (4) The link goes to "staff-portal-update.com" — not
        your company's real website.
        Always verify requests like this by calling HR directly.`
    }
];

// ===== QUIZ STATE =====
let currentQuestion = 0;
let score           = 0;
let answered        = false;

// ===== LOAD FIRST QUESTION =====
document.addEventListener('DOMContentLoaded', function () {
    loadQuestion(0);
});


// ===== LOAD A QUESTION =====
function loadQuestion(index) {
    const q = questions[index];

    // Update counter and progress bar
    document.getElementById('quizCounter').textContent =
        `Question ${index + 1} of ${questions.length}`;

    const progressPct = (index / questions.length) * 100;
    document.getElementById('quizProgressFill').style.width =
        progressPct + '%';

    // Display scenario and question
    document.getElementById('questionScenario').innerText =
        q.scenario;
    document.getElementById('questionText').textContent =
        q.question;

    // Reset state
    document.getElementById('quizFeedback').innerHTML  = '';
    document.getElementById('quizFeedback').className  = 'quiz-feedback';
    document.getElementById('nextBtn').style.display   = 'none';
    document.getElementById('quizButtons').style.display = 'flex';

    // Re-enable buttons
    document.querySelectorAll('.quiz-btn').forEach(function (btn) {
        btn.disabled = false;
        btn.style.opacity = '1';
    });

    answered = false;
}


// ===== HANDLE ANSWER =====
function answerQuiz(userSaysPhishing) {
    if (answered) return;
    answered = true;

    const q        = questions[currentQuestion];
    const correct  = (userSaysPhishing === q.isPhishing);
    const feedback = document.getElementById('quizFeedback');

    if (correct) {
        score++;
        feedback.innerHTML  =
            `<div class="feedback-correct">
                ✅ Correct! Well spotted!<br>
                <span class="feedback-explain">
                    ${q.explanation}
                </span>
            </div>`;
    } else {
        feedback.innerHTML  =
            `<div class="feedback-wrong">
                ❌ Not quite — here's why:<br>
                <span class="feedback-explain">
                    ${q.explanation}
                </span>
            </div>`;
    }

    // Disable buttons after answer
    document.querySelectorAll('.quiz-btn').forEach(function (btn) {
        btn.disabled      = true;
        btn.style.opacity = '0.5';
    });

    // Show next or finish
    if (currentQuestion < questions.length - 1) {
        document.getElementById('nextBtn').style.display = 'block';
    } else {
        setTimeout(showResults, 1800);
    }
}


// ===== NEXT QUESTION =====
function nextQuestion() {
    currentQuestion++;
    loadQuestion(currentQuestion);
}


// ===== SHOW RESULTS =====
function showResults() {
    document.getElementById('quizCard').style.display    = 'none';
    document.getElementById('quizResults').style.display = 'block';

    const pct = Math.round((score / questions.length) * 100);

    document.getElementById('resultsScore').textContent =
        `You scored ${score} out of ${questions.length} (${pct}%)`;

    if (score === questions.length) {
        document.getElementById('resultsIcon').textContent    = '🏆';
        document.getElementById('resultsTitle').textContent   =
            'Perfect Score!';
        document.getElementById('resultsMessage').textContent =
            'Outstanding! You have an excellent eye for phishing attacks. ' +
            'Share this quiz with friends and family to help keep them safe too!';
    } else if (score >= 4) {
        document.getElementById('resultsIcon').textContent    = '🛡️';
        document.getElementById('resultsTitle').textContent   =
            'Well Done!';
        document.getElementById('resultsMessage').textContent =
            'You have a solid understanding of phishing tactics. ' +
            'Review the questions you missed and try again to go perfect!';
    } else if (score >= 2) {
        document.getElementById('resultsIcon').textContent    = '⚠️';
        document.getElementById('resultsTitle').textContent   =
            'Keep Learning';
        document.getElementById('resultsMessage').textContent =
            'Phishing attacks are getting more sophisticated. ' +
            'Read our red flags section again and retake the quiz!';
    } else {
        document.getElementById('resultsIcon').textContent    = '📚';
        document.getElementById('resultsTitle').textContent   =
            'More Practice Needed';
        document.getElementById('resultsMessage').textContent =
            'Don\'t worry — awareness is the first step to protection. ' +
            'Read through the red flags section carefully and try again!';
    }

    // Update progress to 100%
    document.getElementById('quizProgressFill').style.width = '100%';
}


// ===== RESTART QUIZ =====
function restartQuiz() {
    currentQuestion = 0;
    score           = 0;
    answered        = false;

    document.getElementById('quizCard').style.display    = 'block';
    document.getElementById('quizResults').style.display = 'none';

    loadQuestion(0);
}