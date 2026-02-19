// ===========================
// Quiz Functionality
// ===========================

let quizState = {
    subject: null,
    questions: [],
    currentQuestion: 0,
    answers: {},
    timeLeft: 300,
    timerInterval: null,
    isActive: false
};

// Start Quiz Function
function startQuiz(subject) {
    quizState = {
        subject: subject,
        questions: APP_DATA.quizQuestions[subject],
        currentQuestion: 0,
        answers: {},
        timeLeft: 300,
        timerInterval: null,
        isActive: true
    };
    
    renderQuizInterface();
    startTimer();
}

// Render Quiz Interface
function renderQuizInterface() {
    const mainContent = document.getElementById('mainContent');
    const question = quizState.questions[quizState.currentQuestion];
    const questionNumber = quizState.currentQuestion + 1;
    const totalQuestions = quizState.questions.length;
    
    mainContent.innerHTML = `
        <div class="container">
            <div class="quiz-container">
                <div class="quiz-header">
                    <div class="quiz-info">
                        <h2>${quizState.subject.charAt(0).toUpperCase() + quizState.subject.slice(1)} Quiz</h2>
                        <span class="badge badge-primary">Question ${questionNumber} of ${totalQuestions}</span>
                    </div>
                    <div class="timer" id="quizTimer">⏱️ ${formatTime(quizState.timeLeft)}</div>
                </div>

                <div class="question-card">
                    <div class="question-number">Question ${questionNumber}</div>
                    <div class="question-text">${question.question}</div>
                    <div class="options-grid">
                        ${question.options.map((option, idx) => `
                            <div class="option ${quizState.answers[quizState.currentQuestion] === idx ? 'selected' : ''}" 
                                 onclick="selectAnswer(${idx})">
                                <div class="option-label">${String.fromCharCode(65 + idx)}</div>
                                <div>${option}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div style="display: flex; gap: 1rem; justify-content: space-between;">
                    <button class="btn btn-outline" onclick="previousQuestion()" ${quizState.currentQuestion === 0 ? 'disabled' : ''}>
                        ← Previous
                    </button>
                    ${quizState.currentQuestion === totalQuestions - 1 ? `
                        <button class="btn btn-primary" onclick="confirmSubmitQuiz()">
                            Submit Quiz
                        </button>
                    ` : `
                        <button class="btn btn-primary" onclick="nextQuestion()">
                            Next →
                        </button>
                    `}
                </div>
            </div>
        </div>
    `;
}

// Start Timer
function startTimer() {
    if (quizState.timerInterval) {
        clearInterval(quizState.timerInterval);
    }
    
    quizState.timerInterval = setInterval(() => {
        quizState.timeLeft--;
        
        const timerElement = document.getElementById('quizTimer');
        if (timerElement) {
            timerElement.innerHTML = `⏱️ ${formatTime(quizState.timeLeft)}`;
        }
        
        if (quizState.timeLeft <= 0) {
            clearInterval(quizState.timerInterval);
            submitQuiz();
        }
    }, 1000);
}

// Select Answer
function selectAnswer(optionIndex) {
    quizState.answers[quizState.currentQuestion] = optionIndex;
    renderQuizInterface();
}

// Previous Question
function previousQuestion() {
    if (quizState.currentQuestion > 0) {
        quizState.currentQuestion--;
        renderQuizInterface();
    }
}

// Next Question
function nextQuestion() {
    if (quizState.currentQuestion < quizState.questions.length - 1) {
        quizState.currentQuestion++;
        renderQuizInterface();
    }
}

// Confirm Submit Quiz
function confirmSubmitQuiz() {
    const answeredCount = Object.keys(quizState.answers).length;
    const totalQuestions = quizState.questions.length;
    
    const content = `
        <div class="modal-header">
            <h2>Submit Quiz?</h2>
            <button class="modal-close" onclick="closeModal()">×</button>
        </div>
        <p style="color: var(--text-secondary); margin-top: 1rem;">
            Are you sure you want to submit your quiz? You have answered ${answeredCount} out of ${totalQuestions} questions.
        </p>
        <div style="display: flex; gap: 1rem; margin-top: 2rem;">
            <button class="btn btn-outline" onclick="closeModal()" style="flex: 1;">
                Cancel
            </button>
            <button class="btn btn-success" onclick="submitQuiz(); closeModal();" style="flex: 1;">
                Submit
            </button>
        </div>
    `;
    
    showModal(content);
}

// Submit Quiz
function submitQuiz() {
    clearInterval(quizState.timerInterval);
    
    const score = calculateScore(quizState.answers, quizState.questions);
    saveQuizResult(quizState.subject, score);
    
    renderQuizResult(score);
}

// Render Quiz Result
function renderQuizResult(score) {
    const mainContent = document.getElementById('mainContent');
    const message = getScoreMessage(parseFloat(score.percentage));
    
    mainContent.innerHTML = `
        <div class="container">
            <div class="quiz-container">
                <div class="result-card">
                    <h2 style="margin-bottom: 1rem;">Quiz Completed!</h2>
                    <div class="result-score">${score.percentage}%</div>
                    <p class="result-message">${message}</p>
                    <div class="result-stats">
                        <div class="stat-box">
                            <div class="stat-value" style="color: var(--success);">${score.correct}</div>
                            <div class="stat-label">Correct</div>
                        </div>
                        <div class="stat-box">
                            <div class="stat-value" style="color: var(--danger);">${score.total - score.correct}</div>
                            <div class="stat-label">Incorrect</div>
                        </div>
                        <div class="stat-box">
                            <div class="stat-value">${score.total}</div>
                            <div class="stat-label">Total</div>
                        </div>
                    </div>
                    <div style="margin-top: 2rem; display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                        <button class="btn btn-primary" onclick="navigateTo('quizzes')">
                            Back to Quizzes
                        </button>
                        <button class="btn btn-outline" onclick="startQuiz('${quizState.subject}')">
                            Retry Quiz
                        </button>
                        ${isLoggedIn() ? `
                            <button class="btn btn-secondary" onclick="navigateTo('dashboard')">
                                View Dashboard
                            </button>
                        ` : ''}
                    </div>
                </div>

                <div class="board-card" style="margin-top: 2rem;">
                    <div class="board-header">
                        <h3>Answer Review</h3>
                    </div>
                    <div class="board-body">
                        ${quizState.questions.map((q, index) => {
                            const userAnswer = quizState.answers[index];
                            const isCorrect = userAnswer === q.correct;
                            const borderColor = userAnswer === undefined ? 'var(--warning)' : (isCorrect ? 'var(--success)' : 'var(--danger)');
                            
                            return `
                                <div style="padding: 1rem; background: var(--bg-light); border-radius: 8px; border-left: 4px solid ${borderColor}; margin-bottom: 1rem;">
                                    <strong>Q${index + 1}:</strong> ${q.question}<br/>
                                    <span style="color: var(--text-muted); font-size: 0.9rem;">
                                        Your answer: ${userAnswer !== undefined ? q.options[userAnswer] : 'Not answered'}
                                        ${userAnswer !== undefined && !isCorrect ? ` | Correct: ${q.options[q.correct]}` : ''}
                                        ${isCorrect ? ' ✓' : ''}
                                    </span>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    quizState.isActive = false;
}

// ===========================
// Initialize Application
// ===========================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

// Handle browser back/forward buttons
window.addEventListener('popstate', () => {
    // You can implement history handling here if needed
});

// Clean up timer when page is closed
window.addEventListener('beforeunload', () => {
    if (quizState.timerInterval) {
        clearInterval(quizState.timerInterval);
    }
});