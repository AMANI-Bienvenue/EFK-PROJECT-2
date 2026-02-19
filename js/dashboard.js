// Dashboard Script - Protect and manage dashboard with activity tracking

// Protect dashboard (must be logged in)
const userDataString = localStorage.getItem("efkUser");

if (!userDataString) {
  window.location.href = "login.html";
}

// Parse user data
const user = JSON.parse(userDataString);

// Update theme based on preference
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

// Log dashboard visit
logActivity('dashboard_visit', { userId: user.id });

// Display welcome message with user's first name
const firstName = user.name.split(' ')[0];
document.getElementById("welcomeText").innerText = `Welcome back, ${firstName}! 👋`;
document.getElementById("streakCount").innerText = user.streak || 0;
document.getElementById("xpCount").innerText = user.xp || 0;

// Activity Logging Function
function logActivity(activityType, details = {}) {
  let activities = JSON.parse(localStorage.getItem('efkActivities') || '[]');
  
  const activity = {
    id: 'activity_' + Date.now(),
    type: activityType,
    timestamp: new Date().toISOString(),
    details: details,
    userId: user.id
  };

  activities.push(activity);

  // Keep only last 500 activities
  if (activities.length > 500) {
    activities = activities.slice(-500);
  }

  localStorage.setItem('efkActivities', JSON.stringify(activities));
  return activity;
}

// Get user activity statistics
function getActivityStats() {
  let activities = JSON.parse(localStorage.getItem('efkActivities') || '[]');
  const userActivities = activities.filter(a => a.userId === user.id);
  
  const stats = {
    totalActivities: userActivities.length,
    lessonsStarted: userActivities.filter(a => a.type === 'lesson_started').length,
    lessonsCompleted: userActivities.filter(a => a.type === 'lesson_completed').length,
    quizzesCompleted: userActivities.filter(a => a.type === 'quiz_completed').length,
    gamesPlayed: userActivities.filter(a => a.type === 'game_played').length,
    lastActivityTime: userActivities.length > 0 ? userActivities[userActivities.length - 1].timestamp : null
  };

  return stats;
}

// Check if this is first visit of the day - trigger celebration
const lastVisitDate = localStorage.getItem('lastDashboardVisit');
const today = new Date().toDateString();
if (lastVisitDate !== today) {
  triggerSmallCelebration();
  localStorage.setItem('lastDashboardVisit', today);
}

// Small celebration for returning users
function triggerSmallCelebration() {
  const xpElement = document.getElementById("xpCount");
  if (xpElement) {
    xpElement.style.animation = 'popInScale 0.6s ease';
  }
  
  // Small confetti burst
  for (let i = 0; i < 15; i++) {
    const confetti = document.createElement('div');
    confetti.style.cssText = `
      position: fixed;
      width: ${Math.random() * 8 + 4}px;
      height: ${Math.random() * 8 + 4}px;
      background: ${['#1f9e6e', '#ffcb3c', '#ff6b6b'][Math.floor(Math.random() * 3)]};
      left: ${Math.random() * 100}vw;
      top: -10px;
      pointer-events: none;
      z-index: 999;
      animation: confetti-fall ${Math.random() * 2 + 2.5}s ease-in forwards;
      opacity: ${Math.random() * 0.7 + 0.3};
    `;
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 3000);
  }
}

// Initialize progress display
function updateProgress() {
  const completedLessons = user.completedLessons || [];
  
  // Count lessons by language
  const englishCount = completedLessons.filter(l => l.language === 'english').length;
  const frenchCount = completedLessons.filter(l => l.language === 'french').length;
  const kinyarwandaCount = completedLessons.filter(l => l.language === 'kinyarwanda').length;
  
  // Update progress bars
  document.getElementById('englishProgress').style.width = (englishCount / 5) * 100 + '%';
  document.getElementById('frenchProgress').style.width = (frenchCount / 5) * 100 + '%';
  document.getElementById('kinyarwandaProgress').style.width = (kinyarwandaCount / 5) * 100 + '%';
  
  // Update progress text
  document.getElementById('englishText').innerText = `${englishCount}/5 lessons completed`;
  document.getElementById('frenchText').innerText = `${frenchCount}/5 lessons completed`;
  document.getElementById('kinyarwandaText').innerText = `${kinyarwandaCount}/5 lessons completed`;
}

updateProgress();

// Logout functionality with confirmation
document.getElementById("logoutBtn").addEventListener("click", () => {
  if (confirm("Are you sure you want to logout?")) {
    logActivity('logout', { email: user.email });
    
    // Show logout loading state
    const btn = document.getElementById("logoutBtn");
    const originalText = btn.innerText;
    btn.innerText = "Logging out...";
    btn.disabled = true;
    
    // Show toast notification
    if (typeof showToast === 'function') {
      showToast("👋 Goodbye! See you soon!", 'info', 2000);
    }
    
    // Simulate logout process
    setTimeout(() => {
      localStorage.removeItem("efkUser");
      window.location.href = "index.html";
    }, 800);
  }
});

// Language selection and modal handling
function startCourse(language) {
  const languageNames = {
    english: '🇬🇧 English Basics',
    french: '🇫🇷 French Fundamentals',
    kinyarwanda: '🇷🇼 Kinyarwanda Basics'
  };

  // Log course selection
  logActivity('course_selected', { language: language });

  // Save selected language to user data
  user.selectedLanguage = language;
  localStorage.setItem("efkUser", JSON.stringify(user));

  // Show confirmation modal
  document.getElementById('selectedLanguageName').innerText = languageNames[language];
  document.getElementById('languageModal').classList.add('show');
}

function closeModal() {
  document.getElementById('languageModal').classList.remove('show');
}

// Close modal when clicking outside
document.getElementById('languageModal').addEventListener('click', function(e) {
  if (e.target === this) {
    closeModal();
  }
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeModal();
  }
});

// Add smooth animations on page load
window.addEventListener("load", () => {
  const cards = document.querySelectorAll(".language-card");
  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    setTimeout(() => {
      card.style.transition = "all 0.5s ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, index * 100);
  });
});

// Update stats when user returns to tab
window.addEventListener("focus", () => {
  const updatedUserData = localStorage.getItem("efkUser");
  if (updatedUserData) {
    const updatedUser = JSON.parse(updatedUserData);
    document.getElementById("streakCount").innerText = updatedUser.streak || 0;
    document.getElementById("xpCount").innerText = updatedUser.xp || 0;
    updateProgress();
    
    // Show milestone notifications
    showMilestoneNotifications(updatedUser);
  }
});

// Milestone notification system
function showMilestoneNotifications(userData) {
  const milestones = [
    { xp: 100, title: "🔥 Beginner!", message: "100 XP earned!" },
    { xp: 500, title: "⚡ Intermediate!", message: "500 XP earned!" },
    { xp: 1000, title: "🏆 Expert!", message: "1000 XP earned!" },
    { streak: 7, title: "🔥 Week Warrior!", message: "7-day streak!" },
    { streak: 30, title: "🚀 Legend!", message: "30-day streak!" }
  ];
  
  milestones.forEach(milestone => {
    if (milestone.xp && userData.xp === milestone.xp) {
      showMilestonePopup(milestone.title, milestone.message);
    }
    if (milestone.streak && userData.streak === milestone.streak) {
      showMilestonePopup(milestone.title, milestone.message);
    }
  });
}

function showMilestonePopup(title, message) {
  const popup = document.createElement('div');
  popup.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: linear-gradient(135deg, #1f9e6e, #ffcb3c);
    color: white;
    padding: 30px 50px;
    border-radius: 20px;
    font-size: 1.8rem;
    font-weight: 800;
    text-align: center;
    z-index: 10000;
    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    animation: popInScale 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  `;
  popup.innerHTML = `${title}<br><span style="font-size: 1rem;">${message}</span>`;
  document.body.appendChild(popup);
  setTimeout(() => popup.remove(), 3000);
}

// Save page activity timestamp for analytics
window.addEventListener("beforeunload", () => {
  if (user) {
    user.lastActivityTime = new Date().toISOString();
    localStorage.setItem("efkUser", JSON.stringify(user));
    logActivity('dashboard_exit', { duration: user.sessionDuration || 0 });
  }
});

