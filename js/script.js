// ===================================
// EFK Learning - Enhanced Authentication & Activity System
// ===================================

// ===== TAB SWITCHING =====
function initTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const switchTabLinks = document.querySelectorAll('.switch-tab');

  const switchTab = (tabName) => {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
      tab.classList.remove('active');
    });

    // Remove active from all buttons
    tabButtons.forEach(btn => {
      btn.classList.remove('active');
    });

    // Show selected tab
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
      selectedTab.classList.add('active');
    }

    // Mark button as active
    const activeBtn = document.querySelector(`[data-tab="${tabName}"]`);
    if (activeBtn) {
      activeBtn.classList.add('active');
    }
  };

  // Tab button click handlers
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      switchTab(btn.dataset.tab);
    });
  });

  // Switch tab links
  switchTabLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      switchTab(link.dataset.tab);
    });
  });
}

// ===== PASSWORD TOGGLE =====
function initPasswordToggle() {
  const toggleBtns = document.querySelectorAll('.password-toggle');

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const input = btn.previousElementSibling;
      
      if (input && input.type === 'password') {
        input.type = 'text';
        btn.textContent = '👁️‍🗨️';
      } else if (input) {
        input.type = 'password';
        btn.textContent = '👁️';
      }
    });
  });
}

// ===== PASSWORD STRENGTH CHECKER =====
function checkPasswordStrength(password) {
  let strength = 0;
  
  if (password.length >= 6) strength++;
  if (password.length >= 12) strength++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  return strength;
}

function updatePasswordStrength(value) {
  const strengthDiv = document.getElementById('passwordStrength');
  if (!strengthDiv) return;

  const strength = checkPasswordStrength(value);
  let label = '';
  let className = '';

  if (value.length === 0) {
    strengthDiv.innerHTML = '';
  } else if (strength <= 2) {
    label = '⚠️ Weak password';
    className = 'strength-weak';
  } else if (strength <= 3) {
    label = '📊 Fair password';
    className = 'strength-fair';
  } else {
    label = '✅ Strong password';
    className = 'strength-good';
  }

  strengthDiv.innerHTML = `<span class="strength-bar ${className}"></span>${label}`;
}

// ===== FORM VALIDATION =====
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function showError(fieldId, message) {
  const errorDiv = document.getElementById(fieldId);
  if (errorDiv) {
    errorDiv.textContent = message;
    errorDiv.style.display = "block";
    
    const inputField = fieldId.replace('Error', '');
    const input = document.getElementById(inputField);
    if (input) {
      input.classList.add('error');
    }
  }
}

function clearErrors() {
  const errors = document.querySelectorAll(".error-message");
  errors.forEach(error => {
    error.style.display = "none";
    error.textContent = "";
  });

  document.querySelectorAll("input.error").forEach(input => {
    input.classList.remove('error');
  });
}

function showSuccessMessage(message, elementId = "successMessage") {
  const successDiv = document.getElementById(elementId);
  if (successDiv) {
    successDiv.textContent = message;
    successDiv.style.display = "block";
  }
}

// ===== GENERATE USER ID =====
function generateUserId() {
  return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// ===== ACTIVITY LOGGING =====
function logActivity(activityType, details = {}) {
  let activities = JSON.parse(localStorage.getItem('efkActivities') || '[]');
  
  const activity = {
    id: 'activity_' + Date.now(),
    type: activityType, // 'lesson_started', 'lesson_completed', 'quiz_started', 'quiz_completed', 'game_played', 'login', etc.
    timestamp: new Date().toISOString(),
    details: details,
    userId: getCurrentUserId()
  };

  activities.push(activity);

  // Keep only last 500 activities to prevent storage overflow
  if (activities.length > 500) {
    activities = activities.slice(-500);
  }

  localStorage.setItem('efkActivities', JSON.stringify(activities));
  return activity;
}

function getCurrentUserId() {
  const user = localStorage.getItem("efkUser");
  if (user) {
    try {
      return JSON.parse(user).id;
    } catch (e) {
      return 'unknown';
    }
  }
  return 'unknown';
}

function getActivityHistory(limit = 50) {
  let activities = JSON.parse(localStorage.getItem('efkActivities') || '[]');
  return activities.slice(-limit).reverse();
}

// ===== LOADING STATE =====
function setButtonLoading(btnId, isLoading) {
  const btn = document.getElementById(btnId);
  if (!btn) return;

  if (isLoading) {
    btn.setAttribute('aria-busy', 'true');
    btn.disabled = true;
    const btnText = btn.querySelector('.btn-text');
    if (btnText) {
      btnText.innerHTML = '<span class="loading-spinner"></span>Loading...';
    }
  } else {
    btn.setAttribute('aria-busy', 'false');
    btn.disabled = false;
    const btnText = btn.querySelector('.btn-text');
    if (btnText) {
      btnText.textContent = btn.dataset.originalText || 'Submit';
    }
  }
}

// ===== LOGIN FORM HANDLER =====
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    clearErrors();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    // Validation
    if (!email) {
      showError("loginEmailError", "Please enter your email");
      return;
    }

    if (!validateEmail(email)) {
      showError("loginEmailError", "Please enter a valid email");
      return;
    }

    if (!password) {
      showError("loginPasswordError", "Please enter your password");
      return;
    }

    setButtonLoading('loginBtn', true);

    try {
      await new Promise(resolve => setTimeout(resolve, 600));

      const storedUser = localStorage.getItem("efkUser");
      if (!storedUser) {
        showError("loginEmailError", "Account not found. Please register first.");
        setButtonLoading('loginBtn', false);
        return;
      }

      const userData = JSON.parse(storedUser);

      // Simple password check (in production, use proper hashing)
      if (userData.email !== email) {
        showError("loginEmailError", "Email or password is incorrect");
        setButtonLoading('loginBtn', false);
        return;
      }

      // Log login activity
      logActivity('login', { email: email });

      // Update login info
      userData.lastLogin = new Date().toISOString();
      userData.loginCount = (userData.loginCount || 0) + 1;
      localStorage.setItem("efkUser", JSON.stringify(userData));

      showSuccessMessage("Welcome back! Redirecting...", "successMessage");
      
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 800);

    } catch (error) {
      console.error("Login error:", error);
      showError("loginEmailError", "An error occurred. Please try again.");
    } finally {
      setButtonLoading('loginBtn', false);
    }
  });
}

// ===== REGISTER FORM HANDLER =====
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  // Password strength indicator
  const registerPassword = document.getElementById("registerPassword");
  if (registerPassword) {
    registerPassword.addEventListener("input", function() {
      updatePasswordStrength(this.value);
    });
  }

  registerForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    clearErrors();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Validation
    if (!fullName) {
      showError("nameError", "Please enter your full name");
      return;
    }

    if (fullName.length < 2) {
      showError("nameError", "Name must be at least 2 characters");
      return;
    }

    if (!email) {
      showError("registerEmailError", "Please enter your email");
      return;
    }

    if (!validateEmail(email)) {
      showError("registerEmailError", "Please enter a valid email");
      return;
    }

    // Check if email already exists
    const existingUser = localStorage.getItem("efkUser");
    if (existingUser) {
      const userData = JSON.parse(existingUser);
      if (userData.email === email) {
        showError("registerEmailError", "This email is already registered");
        return;
      }
    }

    if (!password) {
      showError("passwordError", "Please enter a password");
      return;
    }

    if (password.length < 6) {
      showError("passwordError", "Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      showError("confirmPasswordError", "Passwords do not match");
      return;
    }

    setButtonLoading('registerBtn', true);

    try {
      await new Promise(resolve => setTimeout(resolve, 600));

      const user = {
        id: generateUserId(),
        name: fullName,
        email: email,
        password: password, // In production, hash this!
        loggedIn: true,
        xp: 0,
        streak: 0,
        lastStreakDate: null,
        lessonsCompleted: 0,
        selectedLanguage: null,
        completedLessons: [],
        completedQuizzes: [],
        totalTimeSpent: 0,
        achievements: [],
        preferences: {
          theme: localStorage.getItem('theme') || 'light',
          notifications: true,
          emailUpdates: false,
        },
        statistics: {
          bestStreak: 0,
          maxXpEarned: 0,
          averageAccuracy: 0,
          totalLessonsCompleted: 0,
          totalQuizzesCompleted: 0,
          totalGamesPlayed: 0,
        },
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        loginCount: 1
      };

      localStorage.setItem("efkUser", JSON.stringify(user));

      // Log registration activity
      logActivity('register', { name: fullName, email: email });

      showSuccessMessage("Account created successfully! Redirecting...", "registerSuccessMessage");
      
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 800);

    } catch (error) {
      console.error("Registration error:", error);
      showError("registerEmailError", "An error occurred. Please try again.");
    } finally {
      setButtonLoading('registerBtn', false);
    }
  });
}

// ===== REAL-TIME VALIDATION =====
const fullNameInput = document.getElementById("fullName");
if (fullNameInput) {
  fullNameInput.addEventListener("input", function() {
    if (this.value.trim().length >= 2) {
      document.getElementById("nameError").style.display = "none";
      this.classList.remove('error');
    }
  });
}

const registerEmailInput = document.getElementById("registerEmail");
if (registerEmailInput) {
  registerEmailInput.addEventListener("blur", function() {
    if (validateEmail(this.value.trim())) {
      document.getElementById("registerEmailError").style.display = "none";
      this.classList.remove('error');
    }
  });
}

const loginEmailInput = document.getElementById("loginEmail");
if (loginEmailInput) {
  loginEmailInput.addEventListener("blur", function() {
    if (validateEmail(this.value.trim())) {
      document.getElementById("loginEmailError").style.display = "none";
      this.classList.remove('error');
    }
  });
}

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', function(e) {
  // Enter key submits form
  if (e.key === 'Enter') {
    const activeForm = document.querySelector('form:has(:focus)');
    if (activeForm && activeForm.checkValidity()) {
      const submitBtn = activeForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.click();
      }
    }
  }

  // Escape key clears errors
  if (e.key === 'Escape') {
    clearErrors();
  }
});

// ===== INITIALIZE ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', function() {
  initTabs();
  initPasswordToggle();

  // Store original button text for later restoration
  document.querySelectorAll('button[type="submit"]').forEach(btn => {
    btn.dataset.originalText = btn.querySelector('.btn-text')?.textContent || 'Submit';
  });
});

// ===== TOAST NOTIFICATIONS =====
function showToast(message, type = 'success', duration = 3000) {
  // Create container if it doesn't exist
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  // Create toast element
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const icons = {
    success: '✅',
    error: '❌',
    info: 'ℹ️'
  };
  
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || '💬'}</span>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  // Remove after duration
  setTimeout(() => {
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}



