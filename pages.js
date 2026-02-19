// ===========================
// Page Rendering Functions
// ===========================

// Load Page Function
function loadPage(pageName) {
    const mainContent = document.getElementById('mainContent');
    
    switch(pageName) {
        case 'home':
            mainContent.innerHTML = renderHomePage();
            break;
        case 'materials':
            mainContent.innerHTML = renderMaterialsPage();
            initializeMaterialsPage();
            break;
        case 'quizzes':
            mainContent.innerHTML = renderQuizzesPage();
            break;
        case 'pastpapers':
            mainContent.innerHTML = renderPastPapersPage();
            break;
        case 'about':
            mainContent.innerHTML = renderAboutPage();
            break;
        case 'login':
            mainContent.innerHTML = renderLoginPage();
            initializeLoginPage();
            break;
        case 'dashboard':
            if (isLoggedIn()) {
                mainContent.innerHTML = renderDashboardPage();
            } else {
                navigateTo('login');
            }
            break;
        default:
            mainContent.innerHTML = renderHomePage();
    }
}

// Render Home Page
function renderHomePage() {
    const features = [
        { icon: '📘', title: 'Comprehensive Notes', description: 'Subject-wise detailed notes for Physics, Chemistry, Biology, Mathematics, and English', action: 'materials' },
        { icon: '📚', title: 'Board Books', description: 'Complete books from Sindh, Punjab, and KPK boards in PDF format', action: 'materials' },
        { icon: '🎥', title: 'Video Lectures', description: 'High-quality video lectures from top educators', action: 'materials' },
        { icon: '✍️', title: 'Practice Quizzes', description: 'Subject-wise quizzes with instant results and explanations', action: 'quizzes' },
        { icon: '📄', title: 'Past Papers', description: 'Collection of previous year papers with solutions', action: 'pastpapers' },
        { icon: '📱', title: 'Mobile Apps', description: 'Download our MCQs and solution apps for on-the-go learning', action: 'materials' }
    ];

    return `
        <section class="hero-section">
            <div class="hero-bg"></div>
            <div class="hero-container">
                <div class="hero-content">
                    <h1 class="hero-title">
                        Prepare Smart.<br/>
                        <span class="gradient-text">Succeed Fast.</span>
                    </h1>
                    <p class="hero-subtitle">
                        Your complete gateway to MDCAT, ECAT, and NTS success. Access comprehensive notes, board books, video lectures, and practice tests all in one place.
                    </p>
                    <div class="hero-buttons">
                        <button class="btn btn-primary" onclick="navigateTo('materials')">
                            Start Learning →
                        </button>
                        <button class="btn btn-outline" onclick="navigateTo('quizzes')">
                            Take a Quiz
                        </button>
                    </div>
                </div>
                <div class="hero-image">
                    <img src="download (13).jpeg" alt="Entry Test Preparation" />
                </div>
            </div>
        </section>

        <section class="container">
            <div class="section-header">
                <h2>
                    Everything You Need to <span class="gradient-text">Excel</span>
                </h2>
                <p>Complete preparation materials for entry tests - all organized and accessible</p>
            </div>

            <div class="features-grid">
                ${features.map((feature, index) => `
                    <div class="feature-card" onclick="navigateTo('${feature.action}')" style="animation-delay: ${index * 0.1}s">
                        <div class="feature-icon">${feature.icon}</div>
                        <h3 class="feature-title">${feature.title}</h3>
                        <p class="feature-description">${feature.description}</p>
                    </div>
                `).join('')}
            </div>
        </section>
    `;
}

// Render Materials Page
function renderMaterialsPage() {
    return `
        <div class="container">
            <div class="section-header">
                <h2>Study <span class="gradient-text">Materials</span></h2>
                <p>Access comprehensive learning resources for all subjects</p>
            </div>

            <div class="tabs">
                <button class="tab active" data-tab="notes">📘 Notes</button>
                <button class="tab" data-tab="books">📚 Board Books</button>
                <button class="tab" data-tab="videos">🎥 Video Lectures</button>
                <button class="tab" data-tab="apps">📱 Apps</button>
            </div>

            <div id="materialsContent">
                ${renderNotesTab()}
            </div>
        </div>
    `;
}

// Initialize Materials Page
function initializeMaterialsPage() {
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const tabName = tab.dataset.tab;
            const content = document.getElementById('materialsContent');
            
            switch(tabName) {
                case 'notes':
                    content.innerHTML = renderNotesTab();
                    break;
                case 'books':
                    content.innerHTML = renderBooksTab();
                    break;
                case 'videos':
                    content.innerHTML = renderVideosTab();
                    break;
                case 'apps':
                    content.innerHTML = renderAppsTab();
                    break;
            }
        });
    });
}

// Render Notes Tab
function renderNotesTab() {
    return `
        <div class="material-grid">
            ${APP_DATA.notes.map(note => `
                <div class="material-card" onclick="showNotesModal(${note.id})">
                    <div class="material-image">${note.icon}</div>
                    <div class="material-content">
                        <h3 class="material-title">${note.title}</h3>
                        <p class="material-subtitle">${note.subject}</p>
                        <button class="btn btn-primary btn-small">View Files</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Show Notes Modal
function showNotesModal(noteId) {
    const note = APP_DATA.notes.find(n => n.id === noteId);
    if (!note) return;
    
    const content = `
        <div class="modal-header">
            <h2>${note.title}</h2>
            <button class="modal-close" onclick="closeModal()">×</button>
        </div>
        <div style="margin-top: 1rem;">
            <h4 style="margin-bottom: 1rem; color: var(--primary-light);">Available Files:</h4>
            ${note.files.map(file => `
                <div class="book-item" onclick="handleDownload('${file}')" style="margin-bottom: 0.5rem;">
                    <span>📄 ${file}</span>
                    <span style="color: var(--primary-light); font-size: 0.9rem;">Download</span>
                </div>
            `).join('')}
        </div>
    `;
    
    showModal(content);
}

// Render Books Tab
function renderBooksTab() {
    return `
        <div class="board-section">
            <div class="board-grid">
                ${Object.entries(APP_DATA.boardBooks).map(([board, books]) => `
                    <div class="board-card">
                        <div class="board-header">
                            <h3>${board.charAt(0).toUpperCase() + board.slice(1)} Board Books</h3>
                            <span class="badge badge-success">${books.length} Books Available</span>
                        </div>
                        <div class="board-body">
                            <div class="book-list">
                                ${books.map(book => `
                                    <div class="book-item" onclick="handleDownload('${book}')">
                                        <span>📕 ${book}</span>
                                        <span style="color: var(--primary-light); font-size: 0.9rem;">Download PDF</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Render Videos Tab
function renderVideosTab() {
    return `
        <div class="material-grid">
            ${APP_DATA.videos.map(video => `
                <div class="material-card">
                    <div class="material-image">${video.icon}</div>
                    <div class="material-content">
                        <h3 class="material-title">${video.title}</h3>
                        <p class="material-subtitle">${video.channel}</p>
                        <button class="btn btn-primary btn-small" onclick="handleVideoLink('${video.title}')">
                            Watch Now
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Render Apps Tab
function renderAppsTab() {
    return `
        <div class="material-grid">
            ${APP_DATA.apps.map(app => `
                <div class="material-card">
                    <div class="material-image">${app.icon}</div>
                    <div class="material-content">
                        <h3 class="material-title">${app.name}</h3>
                        <p class="material-subtitle">${app.description}</p>
                        <button class="btn btn-primary btn-small" onclick="handleDownload('${app.name}', 'APK')">
                            Download App
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Render Quizzes Page
function renderQuizzesPage() {
    return `
        <div class="container">
            <div class="section-header">
                <h2>Practice <span class="gradient-text">Quizzes</span></h2>
                <p>Test your knowledge with subject-wise quizzes</p>
            </div>

            <div class="features-grid">
                ${Object.keys(APP_DATA.quizQuestions).map((subject, idx) => {
                    const icons = { physics: '⚛️', chemistry: '🧪', biology: '🧬', mathematics: '📐' };
                    return `
                        <div class="feature-card" onclick="startQuiz('${subject}')">
                            <div class="feature-icon">${icons[subject] || '📝'}</div>
                            <h3 class="feature-title">${subject.charAt(0).toUpperCase() + subject.slice(1)} Quiz</h3>
                            <p class="feature-description">
                                ${APP_DATA.quizQuestions[subject].length} Questions • 5 Minutes
                            </p>
                            <button class="btn btn-primary btn-small" style="margin-top: 1rem;">
                                Start Quiz
                            </button>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

// Render Past Papers Page
function renderPastPapersPage() {
    return `
        <div class="container">
            <div class="section-header">
                <h2>Past <span class="gradient-text">Papers</span></h2>
                <p>Download previous year papers with complete solutions</p>
            </div>

            <div class="board-grid">
                ${APP_DATA.pastPapers.map(paper => `
                    <div class="board-card">
                        <div class="board-header">
                            <h3>${paper.exam} ${paper.year}</h3>
                            <span class="badge badge-success">With Solutions</span>
                        </div>
                        <div class="board-body">
                            <div class="book-list">
                                ${paper.subjects.map(subject => `
                                    <div class="book-item" onclick="handleDownload('${paper.exam} ${paper.year} - ${subject}')">
                                        <span>📄 ${subject}</span>
                                        <span style="color: var(--primary-light); font-size: 0.9rem;">Download PDF</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Render About Page
function renderAboutPage() {
    return `
        <div class="container">
            <div class="section-header">
                <h2>About <span class="gradient-text">PrepMaster</span></h2>
                <p>Your trusted partner in entry test preparation</p>
            </div>

            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">🎯</div>
                    <h3 class="feature-title">Our Mission</h3>
                    <p class="feature-description">
                        To provide comprehensive, accessible, and high-quality preparation materials for students aspiring to excel in MDCAT, ECAT, NTS, and other entry tests. We believe every student deserves the best resources to achieve their dreams.
                    </p>
                </div>

                <div class="feature-card">
                    <div class="feature-icon">✍️</div>
                    <h3 class="feature-title">Our Vision</h3>
                    <p class="feature-description">
                        To become Pakistan's leading online platform for entry test preparation, empowering thousands of students with knowledge, confidence, and the tools they need to succeed in their academic journey.
                    </p>
                </div>

                <div class="feature-card">
                    <div class="feature-icon">⭐</div>
                    <h3 class="feature-title">Why Choose Us?</h3>
                    <p class="feature-description">
                        • Comprehensive study materials covering all boards<br/>
                        • Updated content aligned with latest patterns<br/>
                        • Expert-created notes and solutions<br/>
                        • Free access to quality resources<br/>
                        • Regular practice quizzes and tests<br/>
                        • Mobile-friendly platform
                    </p>
                </div>
            </div>

            <div style="margin-top: 4rem;">
                <div class="board-card">
                    <div class="board-header">
                        <h3>Contact Information</h3>
                    </div>
                    <div class="board-body">
                        <div style="display: grid; gap: 1.5rem;">
                            <div>
                                <h4 style="color: var(--primary-light); margin-bottom: 0.5rem;">📧 Email</h4>
                                <p style="color: var(--text-secondary);">support@prepmaster.com</p>
                            </div>
                            <div>
                                <h4 style="color: var(--primary-light); margin-bottom: 0.5rem;">📱 Phone</h4>
                                <p style="color: var(--text-secondary);">+92 300 1234567</p>
                            </div>
                            <div>
                                <h4 style="color: var(--primary-light); margin-bottom: 0.5rem;">📍 Address</h4>
                                <p style="color: var(--text-secondary);">Karachi, Sindh, Pakistan</p>
                            </div>
                            <div>
                                <h4 style="color: var(--primary-light); margin-bottom: 0.5rem;">🕐 Working Hours</h4>
                                <p style="color: var(--text-secondary);">Monday - Saturday: 9:00 AM - 6:00 PM</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Render Login Page
function renderLoginPage() {
    return `
        <div class="container">
            <div class="section-header">
                <h2 id="loginTitle">Welcome Back</h2>
                <p id="loginSubtitle">Login to access your learning dashboard</p>
            </div>

            <div class="form-container">
                <div id="alertContainer"></div>
                <div class="form-card">
                    <form id="authForm">
                        <div id="nameField" class="form-group hide">
                            <label class="form-label">Full Name</label>
                            <input type="text" id="name" name="name" class="form-input" placeholder="Enter your full name">
                            <div id="nameError" class="form-error hide"></div>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Email Address</label>
                            <input type="email" id="email" name="email" class="form-input" placeholder="Enter your email" required>
                            <div id="emailError" class="form-error hide"></div>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Password</label>
                            <input type="password" id="password" name="password" class="form-input" placeholder="Enter your password" required>
                            <div id="passwordError" class="form-error hide"></div>
                        </div>

                        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
                            <span id="submitText">Login</span>
                        </button>

                        <div style="text-align: center; margin-top: 1.5rem;">
                            <a href="#" id="toggleAuth" style="color: var(--primary-light); cursor: pointer;">
                                Don't have an account? Sign up
                            </a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
}

// Initialize Login Page
function initializeLoginPage() {
    let isLogin = true;
    const form = document.getElementById('authForm');
    const toggleAuth = document.getElementById('toggleAuth');
    const nameField = document.getElementById('nameField');
    const loginTitle = document.getElementById('loginTitle');
    const loginSubtitle = document.getElementById('loginSubtitle');
    const submitText = document.getElementById('submitText');

    toggleAuth.addEventListener('click', (e) => {
        e.preventDefault();
        isLogin = !isLogin;
        
        if (isLogin) {
            nameField.classList.add('hide');
            loginTitle.textContent = 'Welcome Back';
            loginSubtitle.textContent = 'Login to access your learning dashboard';
            submitText.textContent = 'Login';
            toggleAuth.textContent = "Don't have an account? Sign up";
        } else {
            nameField.classList.remove('hide');
            loginTitle.textContent = 'Join Us';
            loginSubtitle.textContent = 'Create an account to get started';
            submitText.textContent = 'Sign Up';
            toggleAuth.textContent = 'Already have an account? Login';
        }
        
        clearErrors();
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            email: document.getElementById('email').value,
            password: document.getElementById('password').value,
            name: document.getElementById('name').value
        };
        
        clearErrors();
        
        const errors = validateForm(formData, isLogin);
        
        if (Object.keys(errors).length > 0) {
            displayErrors(errors);
            return;
        }
        
        if (isLogin) {
            handleLogin(formData);
        } else {
            handleSignup(formData);
        }
    });
}

function clearErrors() {
    document.querySelectorAll('.form-error').forEach(el => {
        el.classList.add('hide');
        el.textContent = '';
    });
}

function displayErrors(errors) {
    Object.keys(errors).forEach(key => {
        const errorEl = document.getElementById(`${key}Error`);
        if (errorEl) {
            errorEl.textContent = errors[key];
            errorEl.classList.remove('hide');
        }
    });
}

function handleLogin(formData) {
    storage.set('currentUser', formData);
    showAlert('Login successful!', 'success');
    updateLoginButton();
    setTimeout(() => {
        navigateTo('dashboard');
    }, 1000);
}

function handleSignup(formData) {
    storage.set('currentUser', formData);
    showAlert('Registration successful! Redirecting to dashboard...', 'success');
    updateLoginButton();
    setTimeout(() => {
        navigateTo('dashboard');
    }, 1500);
}

// Render Dashboard Page
function renderDashboardPage() {
    const user = getCurrentUser() || { name: 'Student', email: 'student@example.com' };
    const quizHistory = getQuizHistory();
    const progress = 65;

    return `
        <div class="container">
            <div class="section-header">
                <h2>Welcome, <span class="gradient-text">${user.name}</span></h2>
                <p>Track your learning progress and achievements</p>
            </div>

            <div class="dashboard-grid">
                <div class="dashboard-card">
                    <h3>Profile Information</h3>
                    <div style="display: grid; gap: 1rem;">
                        <div>
                            <p style="color: var(--text-muted); font-size: 0.9rem;">Name</p>
                            <p style="font-weight: 600;">${user.name}</p>
                        </div>
                        <div>
                            <p style="color: var(--text-muted); font-size: 0.9rem;">Email</p>
                            <p style="font-weight: 600;">${user.email}</p>
                        </div>
                        <div>
                            <p style="color: var(--text-muted); font-size: 0.9rem;">Member Since</p>
                            <p style="font-weight: 600;">February 2026</p>
                        </div>
                    </div>
                </div>

                <div class="dashboard-card">
                    <h3>Learning Progress</h3>
                    <div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                            <span>Overall Progress</span>
                            <span style="font-weight: 700; color: var(--primary-light);">${progress}%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progress}%;"></div>
                        </div>
                        <div style="margin-top: 1.5rem; display: grid; gap: 0.8rem;">
                            <div style="display: flex; justify-content: space-between;">
                                <span style="color: var(--text-secondary);">Quizzes Completed</span>
                                <span style="font-weight: 600;">${quizHistory.length}</span>
                            </div>
                            <div style="display: flex; justify-content: space-between;">
                                <span style="color: var(--text-secondary);">Study Hours</span>
                                <span style="font-weight: 600;">24h</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="dashboard-card">
                    <h3>Recent Activity</h3>
                    <div style="display: grid; gap: 1rem;">
                        ${quizHistory.length > 0 ? quizHistory.slice(-3).reverse().map(result => `
                            <div style="padding: 1rem; background: var(--bg-light); border-radius: 10px;">
                                <p style="font-weight: 600; margin-bottom: 0.3rem;">${result.subject.charAt(0).toUpperCase() + result.subject.slice(1)} Quiz</p>
                                <p style="font-size: 0.9rem; color: var(--text-muted);">Completed • Score: ${result.score.percentage}%</p>
                            </div>
                        `).join('') : `
                            <p style="color: var(--text-muted); text-align: center; padding: 2rem;">
                                No activity yet. Start taking quizzes!
                            </p>
                        `}
                    </div>
                </div>
            </div>
        </div>
    `;
}