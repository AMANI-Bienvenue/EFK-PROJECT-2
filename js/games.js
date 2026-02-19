// Protect games page - with error handling
let userData;
let user;
let currentLanguage;

try {
  userData = localStorage.getItem("efkUser");
  
  if (!userData) {
    window.location.href = "login.html";
  }
  
  user = JSON.parse(userData);
  
  // Ensure required properties exist
  if (!user.xp) user.xp = 0;
  if (!user.selectedLanguage) user.selectedLanguage = 'english';
  
  currentLanguage = user.selectedLanguage;
  
} catch (error) {
  console.error("Error loading user data:", error);
  // Fallback: redirect to login
  window.location.href = "login.html";
}

// Language lessons data (same as lesson.js)
const languageLessons = {
  english: [
    { id: 1, title: "Greetings & Introductions", vocabulary: [
      { word: "Hello", pronunciation: "huh-LO", translation: "Greetings" },
      { word: "Hi", pronunciation: "HY", translation: "Casual greeting" },
      { word: "Good morning", pronunciation: "good MOR-ning", translation: "Morning greeting" },
      { word: "Good evening", pronunciation: "good EEV-ning", translation: "Evening greeting" },
      { word: "Nice to meet you", pronunciation: "nys to MEET you", translation: "Pleased to meet you" }
    ] },
    { id: 2, title: "Numbers 1-20", vocabulary: [
      { word: "One", pronunciation: "WUN", number: 1 },
      { word: "Two", pronunciation: "TOO", number: 2 },
      { word: "Three", pronunciation: "THREE", number: 3 },
      { word: "Four", pronunciation: "FOR", number: 4 },
      { word: "Five", pronunciation: "FYV", number: 5 }
    ] },
    { id: 3, title: "Common Foods", vocabulary: [
      { word: "Apple", pronunciation: "AP-ul", translation: "A fruit" },
      { word: "Bread", pronunciation: "BRED", translation: "Baked grain" },
      { word: "Water", pronunciation: "WAW-tur", translation: "Clear liquid" },
      { word: "Coffee", pronunciation: "KAW-fee", translation: "Hot drink" },
      { word: "Milk", pronunciation: "MILK", translation: "Dairy drink" }
    ] },
    { id: 4, title: "Basic Verbs", vocabulary: [
      { word: "Run", pronunciation: "RUN", translation: "Move quickly" },
      { word: "Walk", pronunciation: "WAWK", translation: "Move slowly" },
      { word: "Sleep", pronunciation: "SLEEP", translation: "Rest at night" },
      { word: "Eat", pronunciation: "EET", translation: "Consume food" },
      { word: "Read", pronunciation: "REED", translation: "Look at text" }
    ] },
    { id: 5, title: "Family Members", vocabulary: [
      { word: "Mother", pronunciation: "MUH-tur", translation: "Female parent" },
      { word: "Father", pronunciation: "FAH-tur", translation: "Male parent" },
      { word: "Sister", pronunciation: "SIS-tur", translation: "Female sibling" },
      { word: "Brother", pronunciation: "BRUH-tur", translation: "Male sibling" },
      { word: "Family", pronunciation: "FAM-uh-lee", translation: "Group of relatives" }
    ] }
  ],
  french: [
    { id: 1, title: "Salutations et Présentations", vocabulary: [
      { word: "Bonjour", pronunciation: "bon-ZHOOR", translation: "Hello/Good day" },
      { word: "Au revoir", pronunciation: "oh ruh-VWAHR", translation: "Goodbye" },
      { word: "S'il vous plaît", pronunciation: "see voo PLE", translation: "Please" },
      { word: "Merci", pronunciation: "mare-SEE", translation: "Thank you" },
      { word: "Je m'appelle", pronunciation: "zhuh mah-PEL", translation: "My name is" }
    ] },
    { id: 2, title: "Nombres 1-20", vocabulary: [
      { word: "Un", pronunciation: "uhn", number: 1 },
      { word: "Deux", pronunciation: "duh", number: 2 },
      { word: "Trois", pronunciation: "twah", number: 3 },
      { word: "Quatre", pronunciation: "katr", number: 4 },
      { word: "Cinq", pronunciation: "sank", number: 5 }
    ] },
    { id: 3, title: "Aliments Courants", vocabulary: [
      { word: "Pain", pronunciation: "pahn", translation: "Bread" },
      { word: "Fromage", pronunciation: "fro-MAHZH", translation: "Cheese" },
      { word: "Vin", pronunciation: "vahn", translation: "Wine" },
      { word: "Eau", pronunciation: "oh", translation: "Water" },
      { word: "Café", pronunciation: "kah-fay", translation: "Coffee" }
    ] },
    { id: 4, title: "Verbes de Base", vocabulary: [
      { word: "Marcher", pronunciation: "mar-SHAY", translation: "To walk" },
      { word: "Courir", pronunciation: "koo-REER", translation: "To run" },
      { word: "Parler", pronunciation: "par-LAY", translation: "To speak" },
      { word: "Écouter", pronunciation: "ay-koo-TAY", translation: "To listen" },
      { word: "Lire", pronunciation: "LEER", translation: "To read" }
    ] },
    { id: 5, title: "Membres de la Famille", vocabulary: [
      { word: "Mère", pronunciation: "mare", translation: "Mother" },
      { word: "Père", pronunciation: "pair", translation: "Father" },
      { word: "Fils", pronunciation: "fees", translation: "Son" },
      { word: "Fille", pronunciation: "fee", translation: "Daughter" },
      { word: "Famille", pronunciation: "fah-MEEY", translation: "Family" }
    ] }
  ],
  kinyarwanda: [
    { id: 1, title: "Ubwenge n'Iterambere", vocabulary: [
      { word: "Muraho", pronunciation: "moo-RAH-ho", translation: "Hello" },
      { word: "Urakoze", pronunciation: "oo-rah-KO-zay", translation: "Thank you" },
      { word: "Mwaramutse", pronunciation: "mwah-rah-MOOT-say", translation: "Good morning" },
      { word: "Ubwakira", pronunciation: "oo-BWAH-kee-rah", translation: "Goodbye" },
      { word: "Nkwibuka", pronunciation: "n-KWEE-boo-kah", translation: "I remember" }
    ] },
    { id: 2, title: "Umubare 1-20", vocabulary: [
      { word: "Rimwe", pronunciation: "REE-mweh", number: 1 },
      { word: "Kabiri", pronunciation: "kah-BEE-ree", number: 2 },
      { word: "Gatatu", pronunciation: "gah-TAH-too", number: 3 },
      { word: "Kane", pronunciation: "KAH-nay", number: 4 },
      { word: "Gatanu", pronunciation: "gah-TAH-noo", number: 5 }
    ] },
    { id: 3, title: "Ibinyobwa Bisanzwe", vocabulary: [
      { word: "Umuneke", pronunciation: "oo-moo-NEH-kay", translation: "Banana" },
      { word: "Amazi", pronunciation: "ah-MAH-zee", translation: "Water" },
      { word: "Amata", pronunciation: "ah-MAH-tah", translation: "Milk" },
      { word: "Ikiyanja", pronunciation: "ee-kee-YAH-n-jah", translation: "Bread" },
      { word: "Ibiryo", pronunciation: "ee-BEE-ryo", translation: "Food" }
    ] },
    { id: 4, title: "Imibare y'Imikorere", vocabulary: [
      { word: "Kugerageza", pronunciation: "koo-gay-rah-GAY-zah", translation: "To run" },
      { word: "Kugenda", pronunciation: "koo-GEN-dah", translation: "To walk" },
      { word: "Gutuika", pronunciation: "goo-too-EE-kah", translation: "To sleep" },
      { word: "Kurya", pronunciation: "koo-REE-yah", translation: "To eat" },
      { word: "Kurangira", pronunciation: "koo-rahn-GEE-rah", translation: "To finish" }
    ] },
    { id: 5, title: "Abavandimwe", vocabulary: [
      { word: "Nyina", pronunciation: "nyee-NAH", translation: "Mother" },
      { word: "Nyirampa", pronunciation: "nyee-RAHM-pah", translation: "Father" },
      { word: "Murumuna", pronunciation: "moo-roo-MOO-nah", translation: "Brother" },
      { word: "Muryali", pronunciation: "moo-REE-ah-lee", translation: "Sister" },
      { word: "Mwana", pronunciation: "MWAH-nah", translation: "Child" }
    ] }
  ]
};

// Get vocabulary from all lessons
function getAllVocabulary() {
  let allVocab = [];
  languageLessons[currentLanguage].forEach(lesson => {
    allVocab = allVocab.concat(lesson.vocabulary);
  });
  return allVocab;
}

function getRandomVocabulary(count = 10) {
  const vocab = getAllVocabulary();
  return vocab.sort(() => Math.random() - 0.5).slice(0, count);
}

function startGame(gameType) {
  const gamesSelection = document.getElementById("gamesSelection");
  const gameContent = document.getElementById("gameContent");
  
  gamesSelection.style.display = "none";
  gameContent.classList.add("active");
  gameContent.innerHTML = "";

  switch(gameType) {
    case "matching":
      startMatchingGame();
      break;
    case "flashcard":
      startFlashcardGame();
      break;
    case "spelling":
      startSpellingGame();
      break;
    case "speed":
      startSpeedGame();
      break;
    case "memory":
      startMemoryGame();
      break;
    case "vocabulary":
      startVocabularySprintGame();
      break;
  }
}

// ===== MATCHING GAME =====
function startMatchingGame() {
  const gameContent = document.getElementById("gameContent");
  const vocab = getRandomVocabulary(5);
  let score = 0;
  let matched = 0;
  let selectedWords = [];
  let selectedTranslations = [];

  const translations = vocab.map(v => v.translation || v.pronunciation);
  const shuffledTranslations = [...translations].sort(() => Math.random() - 0.5);

  const html = `
    <div class="game-screen">
      <div class="game-title">🎯 Word Match</div>
      <div class="game-progress">Matched: ${matched}/${vocab.length}</div>
      
      <div class="matching-grid">
        <div>
          <h4 style="color: var(--primary); text-align: center; margin-bottom: 15px;">Words</h4>
          ${vocab.map((v, idx) => `
            <div class="matching-item" onclick="selectWordMatch(${idx}, '${v.word}')" id="word-${idx}">
              <strong>${v.word}</strong><br>
              <small>${v.pronunciation}</small>
            </div>
          `).join("")}
        </div>
        <div>
          <h4 style="color: var(--primary); text-align: center; margin-bottom: 15px;">Translations</h4>
          ${shuffledTranslations.map((trans, idx) => `
            <div class="matching-item" onclick="selectTransMatch(${idx}, '${trans}')" id="trans-${idx}">
              ${trans}
            </div>
          `).join("")}
        </div>
      </div>
      
      <button class="btn-secondary" onclick="goToDashboard()" style="width: 100%; margin-top: 20px;">Exit Game</button>
    </div>
  `;

  gameContent.innerHTML = html;
  
  window.selectWordMatch = function(idx, word) {
    const element = document.getElementById(`word-${idx}`);
    if (element.classList.contains("correct")) return;
    
    if (selectedWords.length > 0) {
      if (selectedWords[0] === idx) {
        selectedWords = [];
        element.classList.remove("selected");
        return;
      }
    }
    
    selectedWords = [idx];
    document.querySelectorAll("#gameContent .matching-item").forEach(e => e.classList.remove("selected"));
    element.classList.add("selected");
  };

  window.selectTransMatch = function(idx, trans) {
    const transElement = document.getElementById(`trans-${idx}`);
    if (transElement.classList.contains("correct")) return;
    
    if (selectedWords.length === 0) return;

    const wordIdx = selectedWords[0];
    const correctTrans = vocab[wordIdx].translation || vocab[wordIdx].pronunciation;

    if (trans === correctTrans) {
      document.getElementById(`word-${wordIdx}`).classList.add("correct");
      transElement.classList.add("correct");
      score += 10;
      matched++;
      selectedWords = [];

      if (matched === vocab.length) {
        showMatchingResults(score, vocab.length);
      } else {
        document.querySelector(".game-progress").innerText = `Matched: ${matched}/${vocab.length}`;
      }
    } else {
      transElement.classList.add("incorrect");
      setTimeout(() => {
        transElement.classList.remove("incorrect");
      }, 500);
    }
  };
}

function showMatchingResults(score, total) {
  const gameContent = document.getElementById("gameContent");
  const xpEarned = score;

  // Update user XP
  user.xp = (user.xp || 0) + xpEarned;
  localStorage.setItem("efkUser", JSON.stringify(user));

  gameContent.innerHTML = `
    <div class="game-screen">
      <div class="game-results">
        <div class="results-emoji">🎉</div>
        <div class="results-title">Perfect Match!</div>
        
        <div class="results-stats">
          <div class="results-stat">
            <div class="results-stat-value">${total}</div>
            <div class="results-stat-label">Correct Matches</div>
          </div>
          <div class="results-stat">
            <div class="results-stat-value">+${xpEarned} XP</div>
            <div class="results-stat-label">Experience Points</div>
          </div>
        </div>

        <div class="action-buttons">
          <button class="btn-primary" onclick="location.reload()">Play Again</button>
          <a href="dashboard.html" class="btn-secondary">Back to Dashboard</a>
        </div>
      </div>
    </div>
  `;
}

// ===== FLASHCARD GAME =====
function startFlashcardGame() {
  const gameContent = document.getElementById("gameContent");
  const vocab = getRandomVocabulary(8);
  let currentIndex = 0;
  let learned = 0;

  function showFlashcard() {
    const card = vocab[currentIndex];
    const translation = card.translation || card.pronunciation;

    const html = `
      <div class="game-screen">
        <div class="game-title">🃏 Flashcards</div>
        <div class="game-progress">Card ${currentIndex + 1}/${vocab.length}</div>
        
        <div class="flashcard" onclick="this.classList.toggle('flipped')">
          <div class="flashcard-inner">
            <div class="flashcard-front">${card.word}</div>
            <div class="flashcard-back">${translation}</div>
          </div>
        </div>
        
        <p style="text-align: center; color: #999; margin: 20px 0;">Click card to reveal answer</p>
        
        <div style="display: flex; gap: 12px; justify-content: center; margin-top: 30px;">
          <button class="btn-primary" onclick="nextFlashcard()" style="flex: 1;">Got It! ✓</button>
          <button class="btn-secondary" onclick="skipFlashcard()" style="flex: 1;">Skip</button>
        </div>
        
        <button class="btn-secondary" onclick="goToDashboard()" style="width: 100%; margin-top: 15px;">Exit Game</button>
      </div>
    `;

    gameContent.innerHTML = html;
  }

  window.nextFlashcard = function() {
    learned++;
    currentIndex++;
    if (currentIndex < vocab.length) {
      showFlashcard();
    } else {
      showFlashcardResults(learned, vocab.length);
    }
  };

  window.skipFlashcard = function() {
    currentIndex++;
    if (currentIndex < vocab.length) {
      showFlashcard();
    } else {
      showFlashcardResults(learned, vocab.length);
    }
  };

  showFlashcard();
}

function showFlashcardResults(learned, total) {
  const gameContent = document.getElementById("gameContent");
  const xpEarned = learned * 15;

  user.xp = (user.xp || 0) + xpEarned;
  localStorage.setItem("efkUser", JSON.stringify(user));

  const percentage = Math.round((learned / total) * 100);

  gameContent.innerHTML = `
    <div class="game-screen">
      <div class="game-results">
        <div class="results-emoji">📚</div>
        <div class="results-title">Study Complete!</div>
        
        <div class="results-stats">
          <div class="results-stat">
            <div class="results-stat-value">${learned}/${total}</div>
            <div class="results-stat-label">Cards Learned</div>
          </div>
          <div class="results-stat">
            <div class="results-stat-value">+${xpEarned} XP</div>
            <div class="results-stat-label">Experience Points</div>
          </div>
        </div>

        <div class="action-buttons">
          <button class="btn-primary" onclick="location.reload()">Study Again</button>
          <a href="dashboard.html" class="btn-secondary">Back to Dashboard</a>
        </div>
      </div>
    </div>
  `;
}

// ===== SPELLING GAME =====
function startSpellingGame() {
  const gameContent = document.getElementById("gameContent");
  const vocab = getRandomVocabulary(7);
  let currentIndex = 0;
  let correct = 0;

  function showSpellingQuestion() {
    const card = vocab[currentIndex];
    
    const html = `
      <div class="game-screen">
        <div class="game-title">✍️ Spelling Challenge</div>
        <div class="game-progress">Question ${currentIndex + 1}/${vocab.length}</div>
        
        <div style="text-align: center; margin: 30px 0;">
          <div style="color: #999; font-size: 0.9rem; margin-bottom: 10px;">Translation: ${card.translation || ''}</div>
          <div class="spelling-word">Spell this word</div>
          <div style="color: var(--primary); font-size: 1.3rem; margin: 10px 0;">${card.pronunciation}</div>
        </div>
        
        <input type="text" class="spelling-input" id="spellingInput" placeholder="Type the word..." autocomplete="off">
        
        <button class="btn-primary" onclick="checkSpelling('${card.word}')" style="width: 100%; margin-top: 20px;">Submit</button>
        <button class="btn-secondary" onclick="skipSpelling()" style="width: 100%; margin-top: 10px;">Skip</button>
        <button class="btn-secondary" onclick="goToDashboard()" style="width: 100%; margin-top: 10px;">Exit Game</button>
      </div>
    `;

    gameContent.innerHTML = html;
    document.getElementById("spellingInput").focus();
  }

  window.checkSpelling = function(correctWord) {
    const input = document.getElementById("spellingInput");
    const userAnswer = input.value.trim().toLowerCase();
    const correctAnswer = correctWord.toLowerCase();

    if (userAnswer === correctAnswer) {
      input.classList.add("correct");
      correct++;
      setTimeout(() => {
        currentIndex++;
        if (currentIndex < vocab.length) {
          showSpellingQuestion();
        } else {
          showSpellingResults(correct, vocab.length);
        }
      }, 1000);
    } else {
      input.classList.add("incorrect");
      setTimeout(() => {
        input.classList.remove("incorrect");
        input.value = "";
        input.focus();
      }, 1000);
    }
  };

  window.skipSpelling = function() {
    currentIndex++;
    if (currentIndex < vocab.length) {
      showSpellingQuestion();
    } else {
      showSpellingResults(correct, vocab.length);
    }
  };

  showSpellingQuestion();
}

function showSpellingResults(correct, total) {
  const gameContent = document.getElementById("gameContent");
  const xpEarned = correct * 20;

  user.xp = (user.xp || 0) + xpEarned;
  localStorage.setItem("efkUser", JSON.stringify(user));

  gameContent.innerHTML = `
    <div class="game-screen">
      <div class="game-results">
        <div class="results-emoji">✍️</div>
        <div class="results-title">Great Spelling!</div>
        
        <div class="results-stats">
          <div class="results-stat">
            <div class="results-stat-value">${correct}/${total}</div>
            <div class="results-stat-label">Correct Spellings</div>
          </div>
          <div class="results-stat">
            <div class="results-stat-value">+${xpEarned} XP</div>
            <div class="results-stat-label">Experience Points</div>
          </div>
        </div>

        <div class="action-buttons">
          <button class="btn-primary" onclick="location.reload()">Play Again</button>
          <a href="dashboard.html" class="btn-secondary">Back to Dashboard</a>
        </div>
      </div>
    </div>
  `;
}

// ===== SPEED QUIZ GAME =====
function startSpeedGame() {
  const gameContent = document.getElementById("gameContent");
  const vocab = getRandomVocabulary(10);
  let currentIndex = 0;
  let correct = 0;
  let timeRemaining = 30;
  let gameActive = true;

  function showSpeedQuestion() {
    if (!gameActive) return;

    const card = vocab[currentIndex];
    const translation = card.translation || card.pronunciation;
    const options = [translation];
    
    const otherVocab = vocab.filter((_, i) => i !== currentIndex);
    for (let i = 0; i < 3 && options.length < 4; i++) {
      const randomTrans = otherVocab[Math.floor(Math.random() * otherVocab.length)].translation || 
                          otherVocab[Math.floor(Math.random() * otherVocab.length)].pronunciation;
      if (!options.includes(randomTrans)) {
        options.push(randomTrans);
      }
    }
    
    const shuffledOptions = options.sort(() => Math.random() - 0.5);

    const html = `
      <div class="game-screen">
        <div class="game-title">⚡ Speed Quiz</div>
        <div class="speed-timer">${timeRemaining}s</div>
        <div class="game-progress">Question ${currentIndex + 1}/${vocab.length}</div>
        
        <div class="speed-question">
          <div style="color: #999; margin-bottom: 10px;">Find the correct translation:</div>
          <div class="speed-word">${card.word}</div>
          
          <div class="speed-options">
            ${shuffledOptions.map((opt, idx) => `
              <button class="speed-option" onclick="checkSpeedAnswer(${opt === translation}, ${idx})" id="speed-opt-${idx}">
                ${opt}
              </button>
            `).join("")}
          </div>
        </div>
        
        <button class="btn-secondary" onclick="goToDashboard()" style="width: 100%; margin-top: 20px;">Exit Game</button>
      </div>
    `;

    gameContent.innerHTML = html;
  }

  window.checkSpeedAnswer = function(isCorrect, optionIdx) {
    if (!gameActive) return;

    const buttons = document.querySelectorAll(".speed-option");
    buttons.forEach(btn => btn.style.pointerEvents = "none");

    if (isCorrect) {
      buttons[optionIdx].classList.add("correct");
      correct++;
    } else {
      buttons[optionIdx].classList.add("incorrect");
    }

    setTimeout(() => {
      currentIndex++;
      if (currentIndex < vocab.length && gameActive) {
        showSpeedQuestion();
      }
    }, 800);
  };

  // Timer
  const timerInterval = setInterval(() => {
    timeRemaining--;
    const timerElement = document.querySelector(".speed-timer");
    if (timerElement) {
      timerElement.innerText = `${timeRemaining}s`;
    }

    if (timeRemaining <= 0) {
      gameActive = false;
      clearInterval(timerInterval);
      showSpeedResults(correct, vocab.length);
    }
  }, 1000);

  showSpeedQuestion();
}

function showSpeedResults(correct, total) {
  const gameContent = document.getElementById("gameContent");
  const xpEarned = correct * 25;

  user.xp = (user.xp || 0) + xpEarned;
  localStorage.setItem("efkUser", JSON.stringify(user));

  gameContent.innerHTML = `
    <div class="game-screen">
      <div class="game-results">
        <div class="results-emoji">⚡</div>
        <div class="results-title">Speed Challenge Complete!</div>
        
        <div class="results-stats">
          <div class="results-stat">
            <div class="results-stat-value">${correct}</div>
            <div class="results-stat-label">Correct Answers</div>
          </div>
          <div class="results-stat">
            <div class="results-stat-value">+${xpEarned} XP</div>
            <div class="results-stat-label">Experience Points</div>
          </div>
        </div>

        <div class="action-buttons">
          <button class="btn-primary" onclick="location.reload()">Play Again</button>
          <a href="dashboard.html" class="btn-secondary">Back to Dashboard</a>
        </div>
      </div>
    </div>
  `;
}

// ===== MEMORY GAME =====
function startMemoryGame() {
  const gameContent = document.getElementById("gameContent");
  const vocab = getRandomVocabulary(8);
  let cards = [];
  let flipped = [];
  let matched = 0;
  let moves = 0;

  // Create card pairs
  vocab.forEach(v => {
    cards.push({ type: "word", content: v.word, pair: v.translation || v.pronunciation });
    cards.push({ type: "translation", content: v.translation || v.pronunciation, pair: v.word });
  });

  cards = cards.sort(() => Math.random() - 0.5);

  function renderMemoryGame() {
    const html = `
      <div class="game-screen">
        <div class="game-title">🧠 Memory Match</div>
        <div class="game-progress">Matched: ${matched}/${vocab.length} | Moves: ${moves}</div>
        
        <div class="memory-grid">
          ${cards.map((card, idx) => `
            <div class="memory-card" onclick="flipMemoryCard(${idx})" id="card-${idx}">
              <span id="card-content-${idx}" style="display: none;">${card.content}</span>
            </div>
          `).join("")}
        </div>
        
        <button class="btn-secondary" onclick="goToDashboard()" style="width: 100%; margin-top: 20px;">Exit Game</button>
      </div>
    `;

    gameContent.innerHTML = html;
  }

  window.flipMemoryCard = function(idx) {
    if (flipped.length >= 2) return;
    if (flipped.includes(idx)) return;

    const card = document.getElementById(`card-${idx}`);
    const content = document.getElementById(`card-content-${idx}`);

    card.classList.add("flipped");
    content.style.display = "block";
    flipped.push(idx);

    if (flipped.length === 2) {
      moves++;
      checkMemoryMatch();
    }
  };

  window.checkMemoryMatch = function() {
    const idx1 = flipped[0];
    const idx2 = flipped[1];

    if (cards[idx1].pair === cards[idx2].content && cards[idx2].pair === cards[idx1].content) {
      document.getElementById(`card-${idx1}`).classList.add("matched");
      document.getElementById(`card-${idx2}`).classList.add("matched");
      matched++;
      flipped = [];

      if (matched === vocab.length) {
        showMemoryResults(moves, matched);
      } else {
        document.querySelector(".game-progress").innerText = `Matched: ${matched}/${vocab.length} | Moves: ${moves}`;
      }
    } else {
      setTimeout(() => {
        document.getElementById(`card-${idx1}`).classList.remove("flipped");
        document.getElementById(`card-${idx2}`).classList.remove("flipped");
        document.getElementById(`card-content-${idx1}`).style.display = "none";
        document.getElementById(`card-content-${idx2}`).style.display = "none";
        flipped = [];
      }, 1000);
    }
  };

  renderMemoryGame();
}

function showMemoryResults(moves, matched) {
  const gameContent = document.getElementById("gameContent");
  const xpEarned = Math.max(100 - (moves * 5), 20);

  user.xp = (user.xp || 0) + xpEarned;
  localStorage.setItem("efkUser", JSON.stringify(user));

  gameContent.innerHTML = `
    <div class="game-screen">
      <div class="game-results">
        <div class="results-emoji">🧠</div>
        <div class="results-title">Memory Master!</div>
        
        <div class="results-stats">
          <div class="results-stat">
            <div class="results-stat-value">${moves}</div>
            <div class="results-stat-label">Moves Taken</div>
          </div>
          <div class="results-stat">
            <div class="results-stat-value">+${xpEarned} XP</div>
            <div class="results-stat-label">Experience Points</div>
          </div>
        </div>

        <div class="action-buttons">
          <button class="btn-primary" onclick="location.reload()">Play Again</button>
          <a href="dashboard.html" class="btn-secondary">Back to Dashboard</a>
        </div>
      </div>
    </div>
  `;
}

// ===== VOCABULARY SPRINT GAME =====
function startVocabularySprintGame() {
  const gameContent = document.getElementById("gameContent");
  const vocab = getRandomVocabulary(15);
  let currentIndex = 0;
  let correct = 0;
  let timeLimit = 60;
  let gameActive = true;

  function showSprintQuestion() {
    if (!gameActive || currentIndex >= vocab.length) {
      gameActive = false;
      showVocabSprintResults(correct, vocab.length);
      return;
    }

    const card = vocab[currentIndex];
    const translation = card.translation || card.pronunciation;
    const options = [translation];
    
    const otherVocab = vocab.filter((_, i) => i !== currentIndex);
    for (let i = 0; i < 3 && options.length < 4; i++) {
      const randomTrans = otherVocab[Math.floor(Math.random() * otherVocab.length)].translation || 
                          otherVocab[Math.floor(Math.random() * otherVocab.length)].pronunciation;
      if (!options.includes(randomTrans)) {
        options.push(randomTrans);
      }
    }
    
    const shuffledOptions = options.sort(() => Math.random() - 0.5);

    const html = `
      <div class="game-screen">
        <div class="game-title">📚 Vocabulary Sprint</div>
        <div class="speed-timer" id="sprintTimer">${timeLimit}s</div>
        <div class="game-progress">Question ${currentIndex + 1}/${vocab.length}</div>
        
        <div class="speed-question">
          <div class="speed-word">${card.word}</div>
          
          <div class="speed-options">
            ${shuffledOptions.map((opt, idx) => `
              <button class="speed-option" onclick="checkSprintAnswer(${opt === translation}, ${idx})" id="sprint-opt-${idx}">
                ${opt}
              </button>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    gameContent.innerHTML = html;
  }

  window.checkSprintAnswer = function(isCorrect, optionIdx) {
    if (!gameActive) return;

    const buttons = document.querySelectorAll(".speed-option");
    buttons.forEach(btn => btn.style.pointerEvents = "none");

    if (isCorrect) {
      buttons[optionIdx].classList.add("correct");
      correct++;
    } else {
      buttons[optionIdx].classList.add("incorrect");
    }

    setTimeout(() => {
      currentIndex++;
      showSprintQuestion();
    }, 600);
  };

  const timerInterval = setInterval(() => {
    timeLimit--;
    const timerElement = document.getElementById("sprintTimer");
    if (timerElement) {
      timerElement.innerText = `${timeLimit}s`;
    }

    if (timeLimit <= 0) {
      gameActive = false;
      clearInterval(timerInterval);
      showVocabSprintResults(correct, vocab.length);
    }
  }, 1000);

  showSprintQuestion();
}

function showVocabSprintResults(correct, total) {
  const gameContent = document.getElementById("gameContent");
  const xpEarned = correct * 20;

  user.xp = (user.xp || 0) + xpEarned;
  localStorage.setItem("efkUser", JSON.stringify(user));

  gameContent.innerHTML = `
    <div class="game-screen">
      <div class="game-results">
        <div class="results-emoji">📚</div>
        <div class="results-title">Sprint Complete!</div>
        
        <div class="results-stats">
          <div class="results-stat">
            <div class="results-stat-value">${correct}/${total}</div>
            <div class="results-stat-label">Correct Answers</div>
          </div>
          <div class="results-stat">
            <div class="results-stat-value">+${xpEarned} XP</div>
            <div class="results-stat-label">Experience Points</div>
          </div>
        </div>

        <div class="action-buttons">
          <button class="btn-primary" onclick="location.reload()">Play Again</button>
          <a href="dashboard.html" class="btn-secondary">Back to Dashboard</a>
        </div>
      </div>
    </div>
  `;
}

// Navigation
function goToDashboard() {
  window.location.href = "dashboard.html";
}
