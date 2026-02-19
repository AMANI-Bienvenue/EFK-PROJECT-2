<!-- 
🦉 QUICK START GUIDE - EFK Learning
Perfect for getting the platform running in 5 minutes!
-->

# ⚡ Quick Start Guide

## 🚀 Get Running in 5 Minutes

### Step 1: Download (30 seconds)
```bash
# Clone the repository
git clone <repo-url>
cd "EFK PROJECT 2"

# Or just download the ZIP file and extract
```

### Step 2: Open in Browser (30 seconds)
```bash
# Option A: Simple file open
# Just double-click index.html

# Option B: Using Python 3
python -m http.server 8000

# Option C: Using Node.js (npm required)
npx http-server

# Then visit: http://localhost:8000
```

### Step 3: Explore (3 minutes)
1. **Home Page** (index.html) - See features
2. **Sign Up** - Create account with name & email
3. **Dashboard** - View courses and progress
4. **Start Lesson** - Try a language lesson
5. **Take Quiz** - Complete a quiz

**Done!** 🎉 The platform is fully functional!

---

## 📚 Core Features (What You Can Do)

✅ **Sign Up & Login**
- Create account with name and email
- Data persists locally
- Secure form validation

✅ **Learn Languages**
- 3 languages: English, French, Kinyarwanda
- 5 lessons per language
- Interactive exercises

✅ **Take Quizzes**
- 5-question quizzes per lesson
- Immediate feedback
- XP rewards

✅ **Track Progress**
- Progress bars per language
- XP counter
- Streak counter

✅ **Dark Mode**
- Toggle dark/light theme
- Auto-saves preference
- Smooth transitions

---

## 🎯 First Time User Flow

```
1. Open index.html
   ↓
2. Click "Get Started for Free"
   ↓
3. Enter name and email
   ↓
4. Click "Continue Learning"
   ↓
5. Select a language (English, French, or Kinyarwanda)
   ↓
6. Click "Start Lesson 1"
   ↓
7. Complete the lesson (read vocabulary, do exercises)
   ↓
8. Go to dashboard
   ↓
9. Try a quiz to earn XP!
```

---

## 🔧 Browser Requirements

✅ **Works on:**
- Chrome/Chromium (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers

✅ **Required:**
- JavaScript enabled
- localStorage enabled
- Modern browser (ES6+)

❌ **Not supported:**
- Internet Explorer
- Very old browsers
- Text-only browsers

---

## 📁 File Navigation

| File | Purpose | View in Browser |
|------|---------|-----------------|
| index.html | Landing page | ✅ Main page |
| login.html | Sign up/Login | ✅ Accessible from index |
| dashboard.html | Main app | ✅ After login |
| lesson.html | Lesson content | ✅ From dashboard |
| quiz.html | Quiz questions | ✅ From lesson |
| progress.html | Stats | ✅ From dashboard |
| games.html | Games | ✅ From dashboard |

---

## 🎮 Playing with the App

### Try the Dark Mode
1. Click the 🌙/☀️ button in the navbar
2. Theme switches instantly
3. Goes back to light mode when clicked again
4. **Your choice saves automatically!**

### Create a Test Account
```
Name: John Doe
Email: john@example.com
```

### Complete a Full Lesson
1. Go to Dashboard
2. Select "English Basics"
3. Click "Start Course"
4. Click "Start Lesson 1"
5. Read the lesson (shows vocabulary)
6. Answer exercises
7. See your progress!

### Try the Quiz
1. After completing a lesson
2. Click "Take a Quiz"
3. Answer 5 questions
4. See results with XP earned
5. Check updated stats

---

## 🧪 Test the Features

### Test Validation
1. Go to Login page
2. Leave Name empty → See error
3. Enter invalid email → See error
4. Enter short name → See error
5. Fill correctly → Success!

### Test Dark Mode
1. Click 🌙 button
2. See everything turn dark
3. Reload page
4. **Dark mode still active!** (saved in browser)

### Test Offline
1. Complete a lesson
2. Open DevTools (F12)
3. Go to Network tab
4. Check "Offline"
5. Refresh page
6. Still works! (thanks to Service Worker)

### Test Mobile
1. Open DevTools (F12)
2. Click device icon
3. Select "iPhone 12"
4. See responsive design
5. Try interacting on mobile view

---

## 📊 What the Data Looks Like

### Stored Locally (localStorage)
```javascript
{
  "id": "user_1674830400000_xyz",
  "name": "John Doe",
  "email": "john@example.com",
  "xp": 120,
  "streak": 5,
  "selectedLanguage": "english",
  "completedLessons": {
    "english_1": { completed: true, score: 95 },
    "english_2": { completed: true, score: 87 }
  },
  "theme": "dark",
  "preferences": { ... }
}
```

### No Server Needed!
- All data is in your browser
- Data never leaves your computer
- No accounts on servers
- No authentication required
- Perfect for testing!

---

## 🐛 Troubleshooting

### Page won't load
- **Solution**: Make sure you're using a modern browser
- **Try**: Refresh page (Ctrl+R or Cmd+R)
- **Check**: Console for errors (F12)

### Dark mode doesn't save
- **Solution**: Check if localStorage is enabled
- **Try**: Clear browser cache
- **Check**: Privacy/incognito mode might disable storage

### Forms not working
- **Solution**: Enable JavaScript in browser
- **Try**: Check browser console for errors
- **Check**: FormData isn't blocked

### Styles look broken
- **Solution**: Clear browser cache (Ctrl+Shift+Delete)
- **Try**: Hard refresh (Ctrl+Shift+R)
- **Check**: CSS file is loading (Network tab in DevTools)

### Service Worker errors
- **Solution**: Only works on HTTPS or localhost
- **Try**: Use local server instead of file://
- **Check**: Browser console for SW errors

---

## 🎓 Learning Paths

### Beginner Path
1. Sign up and explore dashboard
2. Start with English Basics
3. Complete all 5 lessons
4. Take all quizzes
5. Check your progress

### Explorer Path
1. Try all 3 languages
2. Compare learning curves
3. See how streak system works
4. Explore the games section
5. Test dark mode

### Developer Path
1. Open DevTools (F12)
2. Check Console for no errors
3. Explore Network tab
4. Check Storage (localStorage)
5. Review CSS in Inspector

---

## 💡 Pro Tips

💡 **Tip 1**: Your data is saved locally
- No login needed (it's all in your browser)
- Clearing browser data will reset everything
- Backup your data before clearing cache

💡 **Tip 2**: Try keyboard navigation
- Press Tab to navigate
- Press Enter on buttons
- Press Escape to close modals

💡 **Tip 3**: Check the Settings
- Theme preferences save automatically
- Notification preferences (future feature)
- Learning goals can be customized

💡 **Tip 4**: Use the Progress Page
- See detailed statistics
- Track your learning journey
- Identify weak areas

💡 **Tip 5**: Share your progress
- Screenshot your dashboard
- Share with friends
- Challenge them to do better!

---

## 🚀 Next Steps

### After Exploring
1. **Read** [README_PROFESSIONAL.md](README_PROFESSIONAL.md) - Full documentation
2. **Explore** [DEPLOYMENT.md](DEPLOYMENT.md) - How to deploy online
3. **Review** [TESTING.md](TESTING.md) - How to test everything
4. **Contribute** [CONTRIBUTING.md](CONTRIBUTING.md) - Help improve!

### To Deploy Online
1. Follow [DEPLOYMENT.md](DEPLOYMENT.md)
2. Choose a hosting platform (Netlify, Vercel, GitHub Pages)
3. Deploy in under 5 minutes!
4. Share your live link!

### To Customize
1. Edit colors in `css/style.css` (CSS variables at top)
2. Add lessons in `js/lesson.js` (lesson data)
3. Modify text in HTML files
4. Change fonts in `css/style.css`

---

## 📞 Need Help?

### Documentation
- 📖 [README_PROFESSIONAL.md](README_PROFESSIONAL.md) - Complete guide
- 🤝 [CONTRIBUTING.md](CONTRIBUTING.md) - How to contribute
- 🚀 [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment guide
- 🧪 [TESTING.md](TESTING.md) - Testing guide

### Common Questions
**Q: Is this free?**
A: Yes! Open source under MIT license.

**Q: Can I use this commercially?**
A: Yes! Check LICENSE file for details.

**Q: Can I add more languages?**
A: Yes! Edit js/lesson.js to add new languages.

**Q: Can I host this on my website?**
A: Yes! Works on any hosting platform.

**Q: Will my data be safe?**
A: Yes! Data stays in your browser (localStorage).

**Q: Can multiple users use it?**
A: Yes! Each user's data is stored in their browser.

---

## 🎊 You're Ready!

Everything is set up and ready to go. Start exploring and enjoy learning languages! 

**Questions?** Check the documentation or create an issue on GitHub.

**Want to contribute?** See [CONTRIBUTING.md](CONTRIBUTING.md).

**Ready to deploy?** Follow [DEPLOYMENT.md](DEPLOYMENT.md).

---

## 📊 Quick Stats

- ⏱️ **Setup time**: 5 minutes
- 📄 **Files included**: 20+
- 🎯 **Features**: 10+
- 📚 **Languages**: 3
- 📖 **Documentation pages**: 5
- 🧪 **Test guides**: Comprehensive
- 🚀 **Deployment options**: 6+

---

**Welcome to EFK Learning!** 🦉

Made with ❤️ for language learners worldwide.

Started: January 2026
Version: 2.0 Professional Edition
