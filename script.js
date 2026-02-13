// Quiz Data
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Markup Logic",
            "Home Tool Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: [
            "Python",
            "Java",
            "CSS",
            "C++"
        ],
        answer: 2
    },
    {
        question: "What is the purpose of 'console.log' in JavaScript?",
        options: [
            "To display a message in the browser window",
            "To print messages to the debugger console",
            "To log a user into the system",
            "To store data in local storage"
        ],
        answer: 1
    },
    {
        question: "Which data structure follows the LIFO principle?",
        options: [
            "Queue",
            "Array",
            "Stack",
            "Tree"
        ],
        answer: 2
    },
    {
        question: "What does API stand for?",
        options: [
            "Application Programming Interface",
            "Advanced Programming Instruction",
            "Automated Program Integration",
            "Apple Proprietary Interface"
        ],
        answer: 0
    },
    {
        question: "Which company developed JavaScript?",
        options: [
            "Microsoft",
            "Sun Microsystems",
            "Netscape",
            "Oracle"
        ],
        answer: 2
    },
    {
        question: "Which symbol is used for jQuery?",
        options: [
            "&",
            "%",
            "$",
            "#"
        ],
        answer: 2
    },
    {
        question: "Which generic top-level domain is restricted?",
        options: [
            ".com",
            ".net",
            ".gov",
            ".org"
        ],
        answer: 2
    },
    {
        question: "What is the successor to IPv4?",
        options: [
            "IPv5",
            "IPv6",
            "IPv4.2",
            "IPvX"
        ],
        answer: 1
    },
    {
        question: "What is the default port for HTTP?",
        options: [
            "21",
            "443",
            "80",
            "8080"
        ],
        answer: 2
    }
];

// State Variables
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 90;
let timerInterval;
const totalTime = 90;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const timerTextEl = document.getElementById('timer');
const progressBarEl = document.getElementById('progress-bar');
const timerCircle = document.getElementById('timer-ring-circle');
const currentScoreEl = document.getElementById('current-score');
const questionNumberEl = document.getElementById('question-number');
const totalQuestionsEl = document.getElementById('total-questions');

const finalScoreEl = document.getElementById('final-score');
const totalScoreDisplayEl = document.getElementById('total-score-display');
const feedbackTextEl = document.getElementById('feedback-text');

// Init
totalQuestionsEl.textContent = questions.length;

// Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', () => { // Manual next
    nextQuestion();
});
restartBtn.addEventListener('click', restartQuiz);

// Functions
function startQuiz() {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    resultsScreen.classList.add('hidden');

    currentQuestionIndex = 0;
    score = 0;
    updateScoreUI();

    loadQuestion();
}

function loadQuestion() {
    clearInterval(timerInterval);
    resetTimerUI();

    const currentQuestion = questions[currentQuestionIndex];
    questionEl.textContent = currentQuestion.question;
    questionNumberEl.textContent = currentQuestionIndex + 1;

    optionsEl.innerHTML = '';
    currentQuestion.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.textContent = option;
        btn.addEventListener('click', () => selectAnswer(index, btn));
        optionsEl.appendChild(btn);
    });

    nextBtn.disabled = true;
    startTimer();
}

function startTimer() {
    timeLeft = totalTime;
    updateTimerUI();

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerUI();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeOut();
        }
    }, 1000);
}

function updateTimerUI() {
    timerTextEl.textContent = timeLeft;

    // Update Ring
    const circleLength = 163; // 2 * PI * 26
    const offset = circleLength - (timeLeft / totalTime) * circleLength;
    timerCircle.style.strokeDashoffset = offset;

    // Update Bar
    const percentage = (timeLeft / totalTime) * 100;
    progressBarEl.style.width = `${percentage}%`;

    // Color change warning
    if (timeLeft <= 10) {
        timerCircle.style.stroke = '#ef4444'; // red
        progressBarEl.style.backgroundColor = '#ef4444';
        timerTextEl.style.color = '#ef4444';
    } else {
        timerCircle.style.stroke = '#00d4ff'; // blue
        progressBarEl.style.backgroundColor = '#00d4ff';
        timerTextEl.style.color = '#f8fafc'; // white
    }
}

function resetTimerUI() {
    timerCircle.style.strokeDashoffset = 0;
    progressBarEl.style.width = '100%';
    timerCircle.style.stroke = '#00d4ff';
    progressBarEl.style.backgroundColor = '#00d4ff';
    timerTextEl.style.color = '#f8fafc';
}

function selectAnswer(selectedIndex, selectedBtn) {
    clearInterval(timerInterval); // Stop timer immediately

    const currentQuestion = questions[currentQuestionIndex];
    const correctIndex = currentQuestion.answer;
    const allOptions = optionsEl.children;

    // Disable all buttons
    Array.from(allOptions).forEach(btn => btn.disabled = true);

    if (selectedIndex === correctIndex) {
        selectedBtn.classList.add('correct');
        score++;
        updateScoreUI();
    } else {
        selectedBtn.classList.add('incorrect');
        // Show correct answer
        allOptions[correctIndex].classList.add('correct');
    }

    nextBtn.disabled = false;
}

function handleTimeOut() {
    const currentQuestion = questions[currentQuestionIndex];
    const correctIndex = currentQuestion.answer;
    const allOptions = optionsEl.children;

    Array.from(allOptions).forEach(btn => btn.disabled = true);
    allOptions[correctIndex].classList.add('correct'); // Show correct answer

    nextBtn.disabled = false;
    // Optional: Auto advance after small delay? For now, let user click next.
    // nextBtn.click(); // Uncomment for auto-advance
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        endGame();
    }
}

function updateScoreUI() {
    currentScoreEl.textContent = score;
}

function endGame() {
    quizScreen.classList.add('hidden');
    resultsScreen.classList.remove('hidden');

    finalScoreEl.textContent = score;
    totalScoreDisplayEl.textContent = questions.length;

    const percentage = (score / questions.length) * 100;

    if (percentage === 100) {
        feedbackTextEl.textContent = "Perfect Score! You're a Legend! 🌟";
        startConfetti();
    } else if (percentage >= 80) {
        feedbackTextEl.textContent = "Great Job! You know your stuff! 🎉";
        startConfetti();
    } else if (percentage >= 50) {
        feedbackTextEl.textContent = "Good effort! Keep learning! 📚";
    } else {
        feedbackTextEl.textContent = "Don't give up! Try again! 💪";
    }
}

function restartQuiz() {
    stopConfetti();
    startScreen.classList.remove('hidden');
    resultsScreen.classList.add('hidden');
}


/* --- Simple Confetti Logic --- */
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let confettiAnimationId;
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function createParticle() {
    return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        size: Math.random() * 5 + 5,
        color: `hsl(${Math.random() * 360}, 100%, 50%)`,
        speedY: Math.random() * 3 + 2,
        speedX: Math.random() * 2 - 1,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 5 - 2
    };
}

function updateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Add new particles
    if (particles.length < 150) {
        particles.push(createParticle());
    }

    particles.forEach((p, index) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation * Math.PI / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();

        // Reset if out of bounds
        if (p.y > canvas.height) {
            particles[index] = createParticle();
        }
    });

    confettiAnimationId = requestAnimationFrame(updateConfetti);
}

function startConfetti() {
    particles = [];
    updateConfetti();
}

function stopConfetti() {
    cancelAnimationFrame(confettiAnimationId);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = [];
}
