// Protect lesson page (must be logged in) - with error handling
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
  window.location.href = "login.html";
}

// Display course name
const courseNames = {
  english: "🇬🇧 English Basics",
  french: "🇫🇷 French Fundamentals",
  kinyarwanda: "🇷🇼 Kinyarwanda Basics"
};

const courseName = courseNames[user.selectedLanguage] || "English Basics";
if (document.getElementById("courseName")) {
  document.getElementById("courseName").innerText = courseName;
}

// Comprehensive Language Lessons Data
const languageLessons = {
  english: [
    {
      id: 1,
      title: "Greetings & Introductions",
      image: "👋",
      content: "Learn how to greet people and introduce yourself",
      vocabulary: [
        { word: "Hello", pronunciation: "huh-LO", translation: "Greetings" },
        { word: "Hi", pronunciation: "HY", translation: "Casual greeting" },
        { word: "Good morning", pronunciation: "good MOR-ning", translation: "Morning greeting" },
        { word: "Good evening", pronunciation: "good EEV-ning", translation: "Evening greeting" },
        { word: "Nice to meet you", pronunciation: "nys to MEET you", translation: "Pleased to meet you" }
      ],
      exercises: [
        {
          type: "translate",
          text: "What is the English greeting?",
          options: ["Goodbye", "Hello", "Thank you", "Sorry"],
          correct: 1
        },
        {
          type: "select",
          text: "Which is used in the morning?",
          options: ["Good evening", "Good morning", "Good night", "Goodbye"],
          correct: 1
        },
        {
          type: "match",
          text: "Match the phrase:",
          options: ["Nice to meet you", "Pleased to meet you", "Great to know you", "Happy to see you"],
          correct: 0
        }
      ]
    },
    {
      id: 2,
      title: "Numbers 1-20",
      image: "🔢",
      content: "Learn to count and identify numbers",
      vocabulary: [
        { word: "One", pronunciation: "WUN", number: 1 },
        { word: "Two", pronunciation: "TOO", number: 2 },
        { word: "Three", pronunciation: "THREE", number: 3 },
        { word: "Four", pronunciation: "FOR", number: 4 },
        { word: "Five", pronunciation: "FYV", number: 5 },
        { word: "Ten", pronunciation: "TEN", number: 10 },
        { word: "Twenty", pronunciation: "TWEN-tee", number: 20 }
      ],
      exercises: [
        {
          type: "translate",
          text: "What number is 'Five'?",
          options: ["3", "4", "5", "6"],
          correct: 2
        },
        {
          type: "select",
          text: "Select 'Three':",
          options: ["2", "3", "4", "5"],
          correct: 1
        },
        {
          type: "translate",
          text: "How do you say 10?",
          options: ["Twelve", "Eight", "Ten", "Nine"],
          correct: 2
        }
      ]
    },
    {
      id: 3,
      title: "Common Foods",
      image: "🍎",
      content: "Learn vocabulary for everyday foods and drinks",
      vocabulary: [
        { word: "Apple", pronunciation: "AP-ul", item: "🍎" },
        { word: "Bread", pronunciation: "BRED", item: "🍞" },
        { word: "Water", pronunciation: "WAW-tur", item: "💧" },
        { word: "Coffee", pronunciation: "KAW-fee", item: "☕" },
        { word: "Milk", pronunciation: "MILK", item: "🥛" }
      ],
      exercises: [
        {
          type: "translate",
          text: "What is 'Apple'?",
          options: ["A drink", "A fruit", "A vegetable", "A grain"],
          correct: 1
        },
        {
          type: "select",
          text: "Which is a drink?",
          options: ["Apple", "Bread", "Water", "Orange"],
          correct: 2
        }
      ]
    },
    {
      id: 4,
      title: "Basic Verbs",
      image: "🏃",
      content: "Learn common action words",
      vocabulary: [
        { word: "Run", pronunciation: "RUN", action: "🏃" },
        { word: "Walk", pronunciation: "WAWK", action: "🚶" },
        { word: "Sleep", pronunciation: "SLEEP", action: "😴" },
        { word: "Eat", pronunciation: "EET", action: "🍽️" },
        { word: "Read", pronunciation: "REED", action: "📖" }
      ],
      exercises: [
        {
          type: "translate",
          text: "What does 'Run' mean?",
          options: ["Walk slowly", "Move quickly", "Sit down", "Stand still"],
          correct: 1
        },
        {
          type: "select",
          text: "Which action is reading?",
          options: ["🏃", "📖", "😴", "🚶"],
          correct: 1
        }
      ]
    },
    {
      id: 5,
      title: "Family Members",
      image: "👨‍👩‍👧‍👦",
      content: "Learn words for family relationships",
      vocabulary: [
        { word: "Mother", pronunciation: "MUH-tur", relation: "👩" },
        { word: "Father", pronunciation: "FAH-tur", relation: "👨" },
        { word: "Sister", pronunciation: "SIS-tur", relation: "👧" },
        { word: "Brother", pronunciation: "BRUH-tur", relation: "👦" },
        { word: "Family", pronunciation: "FAM-uh-lee", relation: "👨‍👩‍👧‍👦" }
      ],
      exercises: [
        {
          type: "translate",
          text: "What is 'Mother'?",
          options: ["Female sibling", "Female parent", "Aunt", "Grandmother"],
          correct: 1
        }
      ]
    }
  ],
  french: [
    {
      id: 1,
      title: "Salutations et Présentations",
      image: "👋",
      content: "Apprenez à saluer et à vous présenter",
      vocabulary: [
        { word: "Bonjour", pronunciation: "bon-ZHOOR", translation: "Hello/Good day" },
        { word: "Au revoir", pronunciation: "oh ruh-VWAHR", translation: "Goodbye" },
        { word: "S'il vous plaît", pronunciation: "see voo PLE", translation: "Please" },
        { word: "Merci", pronunciation: "mare-SEE", translation: "Thank you" },
        { word: "Je m'appelle", pronunciation: "zhuh mah-PEL", translation: "My name is" }
      ],
      exercises: [
        {
          type: "translate",
          text: "Qu'est-ce que 'Bonjour'?",
          options: ["Goodbye", "Hello", "Thank you", "Please"],
          correct: 1
        },
        {
          type: "select",
          text: "Laquelle signifie 'Goodbye'?",
          options: ["Bonjour", "Au revoir", "Merci", "S'il vous plaît"],
          correct: 1
        }
      ]
    },
    {
      id: 2,
      title: "Nombres 1-20",
      image: "🔢",
      content: "Apprenez à compter et à identifier les nombres",
      vocabulary: [
        { word: "Un", pronunciation: "uhn", number: 1 },
        { word: "Deux", pronunciation: "duh", number: 2 },
        { word: "Trois", pronunciation: "twah", number: 3 },
        { word: "Quatre", pronunciation: "katr", number: 4 },
        { word: "Cinq", pronunciation: "sank", number: 5 },
        { word: "Dix", pronunciation: "dees", number: 10 },
        { word: "Vingt", pronunciation: "vahn", number: 20 }
      ],
      exercises: [
        {
          type: "translate",
          text: "Quel est le chiffre 'Trois'?",
          options: ["2", "3", "4", "5"],
          correct: 1
        },
        {
          type: "select",
          text: "Sélectionnez 'Cinq':",
          options: ["3", "4", "5", "6"],
          correct: 2
        }
      ]
    },
    {
      id: 3,
      title: "Aliments Courants",
      image: "🍞",
      content: "Apprenez le vocabulaire pour les aliments et les boissons",
      vocabulary: [
        { word: "Pain", pronunciation: "pahn", item: "🍞" },
        { word: "Fromage", pronunciation: "fro-MAHZH", item: "🧀" },
        { word: "Vin", pronunciation: "vahn", item: "🍷" },
        { word: "Eau", pronunciation: "oh", item: "💧" },
        { word: "Café", pronunciation: "kah-fay", item: "☕" }
      ],
      exercises: [
        {
          type: "translate",
          text: "Qu'est-ce que 'Pain'?",
          options: ["Butter", "Cheese", "Bread", "Milk"],
          correct: 2
        },
        {
          type: "select",
          text: "Laquelle est une boisson?",
          options: ["Pain", "Fromage", "Eau", "Beurre"],
          correct: 2
        }
      ]
    },
    {
      id: 4,
      title: "Verbes de Base",
      image: "🚶",
      content: "Apprenez les verbes d'action courants",
      vocabulary: [
        { word: "Marcher", pronunciation: "mar-SHAY", action: "🚶" },
        { word: "Courir", pronunciation: "koo-REER", action: "🏃" },
        { word: "Parler", pronunciation: "par-LAY", action: "🗣️" },
        { word: "Écouter", pronunciation: "ay-koo-TAY", action: "👂" },
        { word: "Lire", pronunciation: "LEER", action: "📖" }
      ],
      exercises: [
        {
          type: "translate",
          text: "Que signifie 'Courir'?",
          options: ["Walk", "Run", "Jump", "Skip"],
          correct: 1
        }
      ]
    },
    {
      id: 5,
      title: "Membres de la Famille",
      image: "👨‍👩‍👧",
      content: "Apprenez les mots pour les relations familiales",
      vocabulary: [
        { word: "Mère", pronunciation: "mare", relation: "👩" },
        { word: "Père", pronunciation: "pair", relation: "👨" },
        { word: "Fils", pronunciation: "fees", relation: "👦" },
        { word: "Fille", pronunciation: "fee", relation: "👧" },
        { word: "Famille", pronunciation: "fah-MEEY", relation: "👨‍👩‍👧" }
      ],
      exercises: [
        {
          type: "translate",
          text: "Qu'est-ce que 'Mère'?",
          options: ["Aunt", "Mother", "Sister", "Grandmother"],
          correct: 1
        }
      ]
    }
  ],
  kinyarwanda: [
    {
      id: 1,
      title: "Ubwenge n'Iterambere",
      image: "👋",
      content: "Menya habaye gute no kumenyakana",
      vocabulary: [
        { word: "Muraho", pronunciation: "moo-RAH-ho", translation: "Hello" },
        { word: "Goodbye", pronunciation: "goody-BAY", translation: "See you later" },
        { word: "Urakoze", pronunciation: "oo-rah-KO-zay", translation: "Thank you" },
        { word: "Mwaramutse", pronunciation: "mwah-rah-MOOT-say", translation: "Good morning" },
        { word: "Nkwibuka", pronunciation: "n-KWEE-boo-kah", translation: "I remember" }
      ],
      exercises: [
        {
          type: "translate",
          text: "Ici ni ki inyandiko ya 'Muraho'?",
          options: ["Goodbye", "Hello", "Thank you", "Sorry"],
          correct: 1
        },
        {
          type: "select",
          text: "Nibi bisezerera mu gitondo?",
          options: ["Muraho", "Mwaramutse", "Ubwakira", "Ijoro"],
          correct: 1
        }
      ]
    },
    {
      id: 2,
      title: "Umubare 1-20",
      image: "🔢",
      content: "Menya kubara n'okutekereza imibare",
      vocabulary: [
        { word: "Rimwe", pronunciation: "REE-mweh", number: 1 },
        { word: "Kabiri", pronunciation: "kah-BEE-ree", number: 2 },
        { word: "Gatatu", pronunciation: "gah-TAH-too", number: 3 },
        { word: "Kane", pronunciation: "KAH-nay", number: 4 },
        { word: "Gatanu", pronunciation: "gah-TAH-noo", number: 5 },
        { word: "Icumi", pronunciation: "ee-COO-mee", number: 10 },
        { word: "Makumyabili", pronunciation: "mah-koo-myah-BEE-lee", number: 20 }
      ],
      exercises: [
        {
          type: "translate",
          text: "Umubare wa 'Gatanu'?",
          options: ["3", "4", "5", "6"],
          correct: 2
        },
        {
          type: "select",
          text: "Hitamo 'Kabiri':",
          options: ["1", "2", "3", "4"],
          correct: 1
        }
      ]
    },
    {
      id: 3,
      title: "Ibinyobwa Bisanzwe",
      image: "🍌",
      content: "Menya amagambo yo kunywa n'kurya",
      vocabulary: [
        { word: "Umuneke", pronunciation: "oo-moo-NEH-kay", item: "🍌" },
        { word: "Amazi", pronunciation: "ah-MAH-zee", item: "💧" },
        { word: "Amasannyalwego", pronunciation: "ah-mah-sahn-yahl-WAY-go", item: "🥬" },
        { word: "Ikiyanja", pronunciation: "ee-kee-YAH-n-jah", item: "🍞" },
        { word: "Amata", pronunciation: "ah-MAH-tah", item: "🥛" }
      ],
      exercises: [
        {
          type: "translate",
          text: "Ni ibihe 'Amazi'?",
          options: ["Food", "Drink", "Fruit", "Bread"],
          correct: 1
        },
        {
          type: "select",
          text: "Nibi kinini kinini kirywa?",
          options: ["Ikiyanja", "Amazi", "Umuneke", "Isombe"],
          correct: 1
        }
      ]
    },
    {
      id: 4,
      title: "Imibare y'Imikorere",
      image: "🚶",
      content: "Menya amagambo y'ibikorwa by'ahari",
      vocabulary: [
        { word: "Kugerageza", pronunciation: "koo-gay-rah-GAY-zah", action: "🏃" },
        { word: "Kugenda", pronunciation: "koo-GEN-dah", action: "🚶" },
        { word: "Gutuika", pronunciation: "goo-too-EE-kah", action: "🛌" },
        { word: "Kurya", pronunciation: "koo-REE-yah", action: "🍽️" },
        { word: "Kurangira", pronunciation: "koo-rahn-GEE-rah", action: "👂" }
      ],
      exercises: [
        {
          type: "translate",
          text: "Iki ni ibihe 'Kugerageza'?",
          options: ["Walk", "Run", "Sleep", "Eat"],
          correct: 1
        }
      ]
    },
    {
      id: 5,
      title: "Abavandimwe",
      image: "👨‍👩‍👧",
      content: "Menya amagambo yubwanyarwanda",
      vocabulary: [
        { word: "Nyina", pronunciation: "nyee-NAH", relation: "👩" },
        { word: "Nyirampa", pronunciation: "nyee-RAHM-pah", relation: "👨" },
        { word: "Mwana", pronunciation: "MWAH-nah", relation: "👶" },
        { word: "Murumuna", pronunciation: "moo-roo-MOO-nah", relation: "👦" },
        { word: "Muryali", pronunciation: "moo-REE-ah-lee", relation: "👧" }
      ],
      exercises: [
        {
          type: "translate",
          text: "Ni ibihe 'Nyina'?",
          options: ["Aunt", "Mother", "Sister", "Grandmother"],
          correct: 1
        }
      ]
    }
  ]
};

// Get the selected language from URL or user data
let currentLanguage = user.selectedLanguage || "english";
let lessonData = languageLessons[currentLanguage] || languageLessons.english;

let currentLessonIndex = 0;
let currentExerciseIndex = 0;
let completedExercises = 0;
let correctAnswers = 0;

function loadLesson() {
  const lesson = lessonData[currentLessonIndex];
  const lessonContent = document.getElementById("lessonContent");
  
  // Update progress indicator
  if (document.getElementById("lessonCounter")) {
    document.getElementById("lessonCounter").innerText = `${currentLessonIndex + 1}/${lessonData.length}`;
  }

  // Show vocabulary first
  const vocabHTML = lesson.vocabulary
    .map(v => `
      <div style="background: #f5f5f5; padding: 12px; border-radius: 10px; margin-bottom: 8px;">
        <div style="font-weight: 700; color: var(--primary);">${v.word}</div>
        <div style="font-size: 0.85rem; color: #999;">Pronunciation: ${v.pronunciation}</div>
        <div style="font-size: 0.9rem; color: #666; margin-top: 3px;">Translation: ${v.translation || v.relation || ''}</div>
      </div>
    `)
    .join("");

  lessonContent.innerHTML = `
    <div class="lesson-title">${lesson.title}</div>
    <div class="lesson-subtitle">${lesson.content}</div>
    <div class="lesson-image">${lesson.image}</div>
    
    <div style="margin: 25px 0;">
      <h4 style="color: var(--primary); margin-bottom: 15px; font-weight: 700;">📚 Vocabulary</h4>
      ${vocabHTML}
    </div>
    
    <button onclick="startExercises()" class="btn-primary" style="margin-top: 20px; width: 100%;">Start Exercises</button>
  `;
}

function startExercises() {
  currentExerciseIndex = 0;
  completedExercises = 0;
  correctAnswers = 0;
  loadExercise();
}

function loadExercise() {
  const lesson = lessonData[currentLessonIndex];
  const exercise = lesson.exercises[currentExerciseIndex];
  const lessonContent = document.getElementById("lessonContent");

  let optionsHTML = exercise.options
    .map((opt, idx) => `
      <div class="option" onclick="selectAnswer(${idx}, ${exercise.correct})">
        ${opt}
      </div>
    `)
    .join("");

  lessonContent.innerHTML = `
    <div class="lesson-title">${lesson.title}</div>
    <div class="lesson-subtitle">Exercise ${currentExerciseIndex + 1}/${lesson.exercises.length}</div>
    <div class="lesson-image">${lesson.image}</div>
    <div class="lesson-text">${exercise.text}</div>
    <div class="exercise-options" id="exerciseOptions">
      ${optionsHTML}
    </div>
  `;

  updateProgressDots(lesson.exercises.length);
}

function selectAnswer(selectedIdx, correctIdx) {
  const options = document.querySelectorAll(".option");
  
  options.forEach((opt, idx) => {
    opt.style.pointerEvents = "none";
    if (idx === correctIdx) {
      opt.classList.add("correct");
    } else if (idx === selectedIdx && idx !== correctIdx) {
      opt.classList.add("incorrect");
    }
  });

  completedExercises++;
  if (selectedIdx === correctIdx) {
    correctAnswers++;
  }

  setTimeout(() => {
    currentExerciseIndex++;
    const lesson = lessonData[currentLessonIndex];

    if (currentExerciseIndex < lesson.exercises.length) {
      loadExercise();
    } else {
      showCompletion();
    }
  }, 1500);
}

function updateProgressDots(totalExercises) {
  const headerProgress = document.querySelector(".lesson-progress");
  if (headerProgress) {
    const dots = headerProgress.querySelectorAll(".progress-dot");
    dots.forEach((dot, idx) => {
      dot.classList.remove("active", "completed");
      if (idx < currentExerciseIndex) {
        dot.classList.add("completed");
      } else if (idx === currentExerciseIndex) {
        dot.classList.add("active");
      }
    });
  }
}

function showCompletion() {
  const lesson = lessonData[currentLessonIndex];
  const lessonContent = document.getElementById("lessonContent");
  const xpEarned = 10 * completedExercises;
  const accuracy = Math.round((correctAnswers / completedExercises) * 100);

  // Update user data
  const user = JSON.parse(userData);
  user.xp = (user.xp || 0) + xpEarned;
  user.streak = (user.streak || 0) + 1;
  user.lessonsCompleted = (user.lessonsCompleted || 0) + 1;
  if (!user.completedLessons) user.completedLessons = [];
  user.completedLessons.push({ language: currentLanguage, lessonId: lesson.id, date: new Date().toISOString() });
  localStorage.setItem("efkUser", JSON.stringify(user));

  // Log activity for lesson completion
  logActivity('lesson_completed', {
    language: currentLanguage,
    lessonTitle: lesson.title,
    accuracy: accuracy,
    xpEarned: xpEarned,
    exercisesCompleted: completedExercises
  });

  // Show toast notification
  if (typeof showToast === 'function') {
    showToast(`Activity saved! +${xpEarned} XP earned`, 'success', 3000);
  }

  lessonContent.innerHTML = `
    <div class="completion-screen">
      <div class="completion-emoji">🎉</div>
      <div class="completion-title">Lesson Complete!</div>
      <div class="completion-message">Great job! You've mastered "${lesson.title}"</div>
      <div class="xp-earned">+${xpEarned} XP</div>
      
      <div class="stats-grid">
        <div class="stat-item">
          <div class="stat-item-value">${accuracy}%</div>
          <div class="stat-item-label">Accuracy</div>
        </div>
        <div class="stat-item">
          <div class="stat-item-value">${completedExercises}</div>
          <div class="stat-item-label">Exercises</div>
        </div>
      </div>

      <div style="display: flex; gap: 15px; justify-content: center;">
        <a href="dashboard.html" class="btn-primary">Back to Dashboard</a>
        ${currentLessonIndex < lessonData.length - 1 ? `<button onclick="nextLesson()" class="btn-yellow">Next Lesson</button>` : `<a href="quiz.html" class="btn-yellow">Take Quiz</a>`}
      </div>
    </div>
  `;
  
  // Trigger celebration effects
  triggerConfetti(30);
  
  // Play success sound
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.frequency.value = 600;
    gain.gain.setValueAtTime(0.2, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    osc.start(audioContext.currentTime);
    osc.stop(audioContext.currentTime + 0.2);
  } catch (e) {}
}

// Confetti effect function (shared with quiz.js)
function triggerConfetti(count = 30) {
  for (let i = 0; i < count; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    const colors = ['#1f9e6e', '#ffcb3c', '#ff6b6b', '#2ecc71', '#3498db'];
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.top = '-10px';
    const size = Math.random() * 8 + 4;
    confetti.style.width = size + 'px';
    confetti.style.height = size + 'px';
    confetti.style.animation = `confetti-fall ${Math.random() * 2 + 2.5}s ease-in forwards`;
    confetti.style.opacity = Math.random() * 0.7 + 0.3;
    confetti.style.transform = `rotateZ(${Math.random() * 360}deg)`;
    confetti.style.position = 'fixed';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '9999';
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 3000);
  }
}

function nextLesson() {
  currentLessonIndex++;
  if (currentLessonIndex < lessonData.length) {
    currentExerciseIndex = 0;
    completedExercises = 0;
    correctAnswers = 0;
    loadLesson();
  } else {
    window.location.href = "quiz.html";
  }
}

// Activity logging function
function logActivity(type, details = {}) {
  try {
    const user = JSON.parse(localStorage.getItem("efkUser"));
    if (!user) return;

    const activity = {
      id: "activity_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9),
      type: type,
      timestamp: new Date().toISOString(),
      userId: user.id,
      details: details
    };

    let activities = JSON.parse(localStorage.getItem("efkActivities")) || [];
    activities.unshift(activity);
    
    // Keep only last 500 activities to prevent storage overflow
    if (activities.length > 500) {
      activities = activities.slice(0, 500);
    }
    
    localStorage.setItem("efkActivities", JSON.stringify(activities));
  } catch (error) {
    console.error("Error logging activity:", error);
  }
}

// Initialize
loadLesson();


