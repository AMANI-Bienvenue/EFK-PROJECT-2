// Protect quiz page (must be logged in)
// Error handling for userData
let userData;
let user;

try {
  userData = localStorage.getItem("efkUser");
  
  if (!userData) {
    window.location.href = "login.html";
  }
  
  user = JSON.parse(userData);
  
  // Ensure required properties exist
  if (!user.xp) user.xp = 0;
  if (!user.streak) user.streak = 0;
  if (!user.selectedLanguage) user.selectedLanguage = 'english';
  if (!user.lastStreakDate) user.lastStreakDate = null;
  
} catch (error) {
  console.error("Error loading user data:", error);
  // Fallback: redirect to login
  window.location.href = "login.html";
}

// Language-Specific Quiz Questions
const languageQuizzes = {
  english: [
    {
      image: "👋",
      question: "How do you say 'Hello'?",
      answers: ["Goodbye", "Hello", "Thank you", "Sorry"],
      correct: 1,
      explanation: "Hello is the most common English greeting used to say hi to someone."
    },
    {
      image: "🔢",
      question: "What number is 'Seven'?",
      answers: ["5", "6", "7", "8"],
      correct: 2,
      explanation: "Seven (7) is the number that comes after six and before eight."
    },
    {
      image: "🍎",
      question: "Which one is a fruit?",
      answers: ["Bread", "Apple", "Water", "Plate"],
      correct: 1,
      explanation: "An apple is a fruit that grows on apple trees."
    },
    {
      image: "👨‍👩‍👧‍👦",
      question: "What is a 'Mother'?",
      answers: ["Sister", "Mother", "Aunt", "Grandmother"],
      correct: 1,
      explanation: "A mother is a female parent."
    },
    {
      image: "🏃",
      question: "What does 'Run' mean?",
      answers: ["Walk slowly", "Move quickly", "Jump high", "Stand still"],
      correct: 1,
      explanation: "To run means to move at a fast pace using your legs."
    }
  ],
  french: [
    {
      image: "👋",
      question: "Que signifie 'Bonjour'?",
      answers: ["Goodbye", "Hello", "Thank you", "Please"],
      correct: 1,
      explanation: "Bonjour signifie 'Hello' ou 'Good day' en français."
    },
    {
      image: "🔢",
      question: "Quel est le chiffre 'Trois'?",
      answers: ["2", "3", "4", "5"],
      correct: 1,
      explanation: "Trois (3) est le nombre qui vient après deux et avant quatre."
    },
    {
      image: "🍞",
      question: "Qu'est-ce que 'Pain'?",
      answers: ["Cheese", "Bread", "Wine", "Milk"],
      correct: 1,
      explanation: "Pain signifie 'bread' (pain en français)."
    },
    {
      image: "👩",
      question: "Qu'est-ce qu'une 'Mère'?",
      answers: ["Sister", "Mother", "Aunt", "Grandmother"],
      correct: 1,
      explanation: "Une mère est la parente féminine, la maman."
    },
    {
      image: "🚶",
      question: "Que signifie 'Marcher'?",
      answers: ["Run", "Walk", "Jump", "Sleep"],
      correct: 1,
      explanation: "Marcher signifie 'to walk' en anglais."
    }
  ],
  kinyarwanda: [
    {
      image: "👋",
      question: "Iyi ni iyihe ndamukanyo 'Muraho'?",
      answers: ["Goodbye", "Hello", "Thank you", "Sorry"],
      correct: 1,
      explanation: "Muraho signifie 'Hello' en kinyarwanda."
    },
    {
      image: "🔢",
      question: "'Gatanu'? Ni iyihe muri iyi mibare",
      answers: ["3", "4", "5", "6"],
      correct: 2,
      explanation: "Gatanu (5) ni umubare uheruka Kana."
    },
    {
      image: "🍌",
      question: "Umuneke ni uwuhe 'Umuneke'?",
      answers: ["Bread", "Banana", "Water", "Milk"],
      correct: 1,
      explanation: "Umuneke ni ikinini kinini kirangwa nk'ibishyimbo."
    },
    {
      image: "👩",
      question: "Ni ibihe 'Nyina'?",
      answers: ["Sister", "Mother", "Aunt", "Grandmother"],
      correct: 1,
      explanation: "Nyina ni nyirampa, umuntu wuribanza."
    },
    {
      image: "🏃",
      question: "Iki ni ibihe 'Kugerageza'?",
      answers: ["Walk", "Run", "Sleep", "Eat"],
      correct: 1,
      explanation: "Kugerageza ni kubyimbye vuba."
    }
  ]
};

// Get selected language
let currentLanguage = user.selectedLanguage || "english";
let quizQuestions = languageQuizzes[currentLanguage] || languageQuizzes.english;

let currentQuestionIndex = 0;
let correctAnswers = 0;
let totalXP = 0;

function loadQuestion() {
  try {
    if (!quizQuestions || quizQuestions.length === 0) {
      throw new Error("No questions available");
    }
    
    if (currentQuestionIndex >= quizQuestions.length) {
      showResults();
      return;
    }
    
    const question = quizQuestions[currentQuestionIndex];
    const quizCard = document.getElementById("quizCard");
    
    if (!quizCard) {
      throw new Error("Quiz card element not found");
    }

    const answersHTML = question.answers
      .map((answer, idx) => `
        <button class="answer-btn" onclick="selectAnswer(${idx}, ${question.correct})">
          ${answer}
        </button>
      `)
      .join("");

    quizCard.innerHTML = `
      <div class="question-image">${question.image}</div>
      <div class="question">${question.question}</div>
      <div class="answers" id="answersContainer">
        ${answersHTML}
      </div>
    `;

    // Update progress
    const currentQElement = document.getElementById("currentQuestion");
    const progressBar = document.getElementById("quizProgress");
    
    if (currentQElement) currentQElement.textContent = currentQuestionIndex + 1;
    if (progressBar) {
      const progressPercent = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
      progressBar.style.width = progressPercent + "%";
    }
  } catch (error) {
    console.error("Error loading question:", error);
    document.getElementById("quizCard").innerHTML = `
      <div style="text-align: center; padding: 40px;">
        <div style="font-size: 3rem; margin-bottom: 20px;">⚠️</div>
        <h3>Oops! Something went wrong</h3>
        <p>${error.message}</p>
        <a href="dashboard.html" class="btn-primary">Back to Dashboard</a>
      </div>
    `;
  }
}

function selectAnswer(selectedIdx, correctIdx) {
  const buttons = document.querySelectorAll(".answer-btn");
  const question = quizQuestions[currentQuestionIndex];

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === correctIdx) {
      btn.classList.add("correct");
    } else if (idx === selectedIdx && idx !== correctIdx) {
      btn.classList.add("incorrect");
    }
  });

  // Add feedback
  const isCorrect = selectedIdx === correctIdx;
  if (isCorrect) {
    correctAnswers++;
    totalXP += 10;
  }

  // Show explanation
  const quizCard = document.getElementById("quizCard");
  const explanation = document.createElement("div");
  explanation.style.cssText = `
    margin-top: 20px;
    padding: 15px;
    background: rgba(31, 158, 110, 0.1);
    border-radius: 12px;
    border-left: 4px solid var(--primary);
    font-size: 0.95rem;
    color: #666;
  `;
  explanation.textContent = "💡 " + question.explanation;
  quizCard.appendChild(explanation);

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      loadQuestion();
    } else {
      showResults();
    }
  }, 2000);
}

function showResults() {
  const quizCard = document.getElementById("quizCard");
  const percentage = (correctAnswers / quizQuestions.length) * 100;
  const xpBonus = correctAnswers === quizQuestions.length ? 25 : 0;
  const finalXP = totalXP + xpBonus;

  // Update user data
  const user = JSON.parse(userData);
  user.xp = (user.xp || 0) + finalXP;
  user.lessonsCompleted = (user.lessonsCompleted || 0) + 1;
  
  // Update streak - increment if this is a new day
  const today = new Date().toDateString();
  const lastStreakDate = user.lastStreakDate;
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  
  if (lastStreakDate !== today) {
    if (lastStreakDate === yesterday) {
      // Continuing streak
      user.streak = (user.streak || 0) + 1;
    } else {
      // Reset or start streak
      user.streak = 1;
    }
    user.lastStreakDate = today;
  }
  
  if (!user.completedQuizzes) user.completedQuizzes = [];
  user.completedQuizzes.push({ 
    language: currentLanguage, 
    score: percentage, 
    date: new Date().toISOString(),
    xpEarned: finalXP
  });
  localStorage.setItem("efkUser", JSON.stringify(user));

  // Achievement system
  let achievements = [];
  if (percentage === 100) {
    achievements.push("🏆 Perfect Score!");
  }
  if (correctAnswers === quizQuestions.length) {
    achievements.push("💯 Flawless!");
  }
  if (finalXP >= 50) {
    achievements.push("⚡ XP Master!");
  }
  if (user.completedQuizzes && user.completedQuizzes.length === 5) {
    achievements.push("🎓 Quiz Expert!");
  }
  
  // Save achievements
  if (!user.achievements) user.achievements = [];
  achievements.forEach(achievement => {
    if (!user.achievements.includes(achievement)) {
      user.achievements.push(achievement);
    }
  });
  localStorage.setItem("efkUser", JSON.stringify(user));

  // Show toast notification
  if (typeof showToast === 'function') {
    showToast(`Activity saved! +${finalXP} XP earned`, 'success', 3000);
  }

  let resultMessage = "";
  let resultEmoji = "😊";

  if (percentage === 100) {
    resultMessage = "Perfect! You're a language superstar! 🌟";
    resultEmoji = "🏆";
  } else if (percentage >= 80) {
    resultMessage = "Excellent work! You're mastering this language!";
    resultEmoji = "🌟";
  } else if (percentage >= 60) {
    resultMessage = "Good job! Keep practicing to improve.";
    resultEmoji = "👍";
  } else if (percentage >= 40) {
    resultMessage = "Nice effort! Review the lessons and try again.";
    resultEmoji = "💪";
  } else {
    resultMessage = "Keep practicing! You'll get better every time.";
    resultEmoji = "🎯";
  }

  quizCard.parentElement.innerHTML = `
    <div class="quiz-header">
      <div class="completion-emoji">${resultEmoji}</div>
      <div class="completion-title">Quiz Complete!</div>
      <div class="completion-message">${resultMessage}</div>
      
      <div style="margin-top: 25px; padding: 20px; background: linear-gradient(135deg, var(--secondary), #ffb700); border-radius: 12px; color: white; animation: slideUp 0.6s ease;">
        <div style="font-size: 2rem; font-weight: 800;">+${finalXP} XP</div>
        <div style="font-size: 0.9rem; margin-top: 5px;">Total Earned</div>
      </div>
      
      ${achievements.length > 0 ? `
        <div style="margin-top: 20px; padding: 15px; background: rgba(31, 158, 110, 0.1); border-radius: 12px; border: 2px solid var(--primary);">
          <div style="font-weight: 700; margin-bottom: 10px; color: var(--primary);">🎉 Achievements Unlocked!</div>
          <div style="display: flex; flex-wrap: wrap; gap: 8px;">
            ${achievements.map(badge => `<span style="background: var(--primary); color: white; padding: 6px 12px; border-radius: 20px; font-size: 0.85rem; font-weight: 600;">${badge}</span>`).join('')}
          </div>
        </div>
      ` : ''}
      
      <div class="stats-grid" style="margin-top: 25px;">
        <div class="stat-item">
          <div class="stat-item-value">${correctAnswers}/${quizQuestions.length}</div>
          <div class="stat-item-label">Correct</div>
        </div>
        <div class="stat-item">
          <div class="stat-item-value">${Math.round(percentage)}%</div>
          <div class="stat-item-label">Score</div>
        </div>
      </div>

      <div style="display: flex; gap: 15px; justify-content: center; margin-top: 25px; flex-wrap: wrap;">
        <a href="dashboard.html" class="btn-primary" style="display: inline-block;">Back to Dashboard</a>
        <button onclick="nextQuiz()" class="btn-yellow" style="display: inline-block;">📚 Next Quiz Level</button>
      </div>
    </div>
  `;
  
  // Trigger celebration effects
  if (percentage === 100) {
    triggerCelebration();
  } else if (percentage >= 80) {
    triggerConfetti(20);
  }
}

// Function to handle next quiz
function nextQuiz() {
  // Get available languages
  const languages = ['english', 'french', 'kinyarwanda'];
  
  // Find current language index
  const currentIndex = languages.indexOf(currentLanguage);
  
  // Move to next language
  const nextIndex = (currentIndex + 1) % languages.length;
  const nextLanguage = languages[nextIndex];
  
  // Update user's selected language
  const user = JSON.parse(localStorage.getItem("efkUser"));
  user.selectedLanguage = nextLanguage;
  localStorage.setItem("efkUser", JSON.stringify(user));
  
  // Reload quiz page with new language
  location.reload();
}

// Celebration effects function
function triggerCelebration() {
  // Confetti explosion
  triggerConfetti(50);
  
  // Add celebration sound (optional - using alert as fallback)
  try {
    // Create a simple beep using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
  } catch (e) {
    // Fallback if audio fails
  }
}

// Confetti effect function
function triggerConfetti(count = 30) {
  for (let i = 0; i < count; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    
    // Random colors
    const colors = ['#1f9e6e', '#ffcb3c', '#ff6b6b', '#2ecc71', '#3498db'];
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    
    // Random position
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.top = '-10px';
    
    // Random size
    const size = Math.random() * 8 + 4;
    confetti.style.width = size + 'px';
    confetti.style.height = size + 'px';
    
    // Add animation
    confetti.style.animation = `confetti-fall ${Math.random() * 2 + 2.5}s ease-in forwards`;
    confetti.style.opacity = Math.random() * 0.7 + 0.3;
    
    // Random rotation
    confetti.style.transform = `rotateZ(${Math.random() * 360}deg)`;
    
    document.body.appendChild(confetti);
    
    // Remove after animation
    setTimeout(() => confetti.remove(), 3000);
  }
}

// Initialize
loadQuestion();

