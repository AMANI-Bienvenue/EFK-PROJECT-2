# 🦉 EFK Learning - Duolingo Style Language Learning Platform

## 🎯 Project Overview

EFK Learning is a modern, interactive language learning platform redesigned with a Duolingo-inspired interface. Students can learn English, French, and Kinyarwanda through engaging lessons, interactive exercises, and gamified quizzes.

## 🚀 Getting Started

1. **Open the Landing Page**: Open `index.html` in your web browser
2. **Sign Up**: Click "Get Started for Free" and enter your details
3. **Choose a Language**: Select from English, French, or Kinyarwanda
4. **Start Learning**: Complete interactive lessons and quizzes
5. **Track Progress**: Monitor your XP, streaks, and completed lessons

## 📁 Project Structure

```
EFK PROJECT 2/
├── index.html              # Landing page
├── login.html              # Login/signup page
├── dashboard.html          # Main learning dashboard
├── lesson.html             # Interactive lesson page
├── quiz.html               # Quiz/exercise page
├── progress.html           # Learning statistics page
├── css/
│   └── style.css           # All styling (Duolingo theme)
├── js/
│   ├── script.js           # Login form handling
│   ├── dashboard.js        # Dashboard functionality
│   ├── lesson.js           # Lesson exercise logic
│   └── quiz.js             # Quiz functionality
└── REDESIGN_SUMMARY.txt    # Detailed redesign summary
```

## 🎨 Design Features

### Color Scheme (Duolingo Inspired)
- **Primary Green**: `#1f9e6e` - Main brand color
- **Secondary Yellow**: `#ffcb3c` - Call-to-action buttons
- **Accent Red**: `#ff6b6b` - Error/incorrect states
- **Light Gray**: `#fafafa` - Background
- **Dark**: `#1a1a1a` - Text

### Key Design Elements
- 🦉 Friendly owl mascot throughout
- Smooth animations and transitions
- Card-based layouts
- Progress indicators
- Emoji visual aids
- Rounded buttons (30px border-radius)
- Drop shadows for depth
- Responsive grid layouts

## 🎮 Features

### 1. User Authentication
- Simple name + email login
- Data saved to browser localStorage
- Auto-logout feature

### 2. Dashboard
- Welcome message with user's name
- 3 language courses with progress bars
- XP counter
- Streak counter (consecutive days)
- Quick access to lessons

### 3. Interactive Lessons
- Multiple lesson modules
- Step-by-step exercises
- Instant feedback on answers
- Progress tracking with dots
- XP rewards on completion
- Option to continue to next lesson or quiz

### 4. Quiz System
- 5-question quick quizzes
- Visual progress bar
- Multiple choice answers
- Explanation for each question
- Performance scoring
- XP rewards (base + bonus for perfect score)
- Results breakdown

### 5. Progress Tracking
- Statistics dashboard
- Weekly activity view
- Total XP earned
- Current streak display
- Lessons completed counter

## 💾 Data Storage

All user data is stored in browser localStorage as JSON:
```javascript
{
  name: "User's Name",
  email: "user@email.com",
  xp: 0,
  streak: 0,
  lessonsCompleted: 0,
  createdAt: "2024-01-26T..."
}
```

## 🎓 Sample Content

### Lessons Included:
1. **Greetings** - Hello, basic phrases
2. **Numbers** - 1-10 counting
3. **Food & Drinks** - Vocabulary

### Quiz Questions:
- Greeting translations
- Number identification
- Vocabulary matching
- Emoji interpretation

## 📱 Responsive Design

- **Desktop**: Full featured experience (90vh hero section)
- **Tablet**: Optimized layouts, larger touch targets
- **Mobile**: Single-column layouts, adjusted typography

Breakpoints:
- Large screens: Full layouts
- 768px and below: Tablet optimizations
- 480px and below: Mobile optimizations

## 🎯 How to Extend

### Add More Lessons:
Edit `js/lesson.js` and add objects to the `lessons` array:
```javascript
{
  id: 4,
  title: "New Lesson",
  image: "emoji",
  content: "Description",
  exercises: [
    { type: "translate", text: "...", options: [...], correct: 0 },
    { type: "select", text: "...", options: [...], correct: 1 }
  ]
}
```

### Add More Quiz Questions:
Edit `js/quiz.js` and add to the `quizQuestions` array:
```javascript
{
  image: "emoji",
  question: "Your question?",
  answers: ["Option 1", "Option 2", "Option 3", "Option 4"],
  correct: 1,
  explanation: "Why this is correct..."
}
```

## 🎨 Customization

### Change Colors:
Edit CSS variables in `css/style.css`:
```css
:root {
  --primary: #1f9e6e;      /* Change brand color */
  --secondary: #ffcb3c;    /* Change accent color */
  --accent: #ff6b6b;       /* Change error color */
}
```

### Change Branding:
- Logo text: Update `.logo` content in HTML
- Mascot emoji: Change `::before` content in `.logo`
- Page titles: Update `<title>` tags

## 📊 XP System

- **Per Exercise**: 10 XP earned for each correct exercise
- **Per Quiz**: 10 XP per correct answer
- **Bonus**: +25 XP for perfect quiz score (5/5 questions)
- **Tracked**: Total XP displayed on dashboard

## 🔥 Streak System

- Incremented each time user completes a lesson
- Displayed on dashboard
- Used for motivation and gamification

## 🐛 Browser Compatibility

- Chrome/Brave: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Edge: ✅ Full support
- IE11: ⚠️ Partial support (no CSS Grid)

## 📝 Notes

- No backend server required - fully client-side
- Data stored locally (localStorage)
- Sample lessons and quizzes included
- All exercises have instant feedback
- Fully responsive mobile design
- Accessible color contrasts
- Touch-friendly buttons and spacing

## 🎉 Ready to Use!

Your EFK Learning platform is ready to go live. Students can start learning immediately without any backend setup required.

---

**Developed by**: Amani Bienvenue  
**Year**: 2026  
**Version**: 1.0 - Duolingo Redesign
