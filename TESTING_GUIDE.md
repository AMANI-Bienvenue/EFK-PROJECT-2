# 🧪 Testing Guide - Enhanced EFK Learning

Quick test scenarios to verify all new features work correctly.

## ✅ Test 1: Registration Flow

**Steps**:
1. Go to login.html
2. Click "Register" tab
3. Enter name: "John Developer"
4. Enter email: "john@example.com"
5. Enter password: "MyPass123!"
   - Observe password strength indicator (should show "Strong")
6. Confirm password: "MyPass123!"
7. Click "Create Account"

**Expected Result**:
- ✅ Account created
- ✅ Redirected to dashboard.html
- ✅ Welcome message shows "John"
- ✅ Activity logged: registration event

---

## ✅ Test 2: Login Flow

**Steps**:
1. Logout from dashboard
2. Go to login.html (automatically redirected)
3. Click "Login" tab
4. Enter email: "john@example.com"
5. Enter password: "MyPass123!"
6. Click "Login"

**Expected Result**:
- ✅ Authenticated successfully
- ✅ Redirected to dashboard
- ✅ Welcome message appears
- ✅ Confetti celebration (first time of day)
- ✅ XP and Streak display

---

## ✅ Test 3: Password Features

**Steps**:
1. Go to login.html
2. Click "Register" tab
3. Click eye icon next to password field
4. Type passwords: "weak", "Weak123", "StrongPass123!"
5. Observe strength indicator changes

**Expected Result**:
- ✅ Eye icon toggles password visibility
- ✅ Weak password shows red bar
- ✅ Fair password shows orange bar
- ✅ Strong password shows green bar
- ✅ Messages update in real-time

---

## ✅ Test 4: Form Validation

**Steps - Email Validation**:
1. Register tab
2. Try: "notanemail" (no @)
3. Try: "test@test" (no .com)
4. Try: "test@test.com" (valid - error clears)

**Steps - Password Validation**:
1. Enter password "123" (less than 6 chars)
2. Error shows: "Password must be at least 6 characters"
3. Enter "MyPass123"
4. Error clears

**Steps - Duplicate Email**:
1. Register account: test@test.com
2. Try registering again with same email
3. Error shows: "This email is already registered"

---

## ✅ Test 5: Dashboard Features

**Steps**:
1. Login to dashboard
2. Observe at top:
   - Welcome message with first name
   - XP count
   - Streak count
   - Activity button (new!)
3. Click a course
4. Close modal
5. Streak/XP should update on refresh

**Expected Result**:
- ✅ All stats display correctly
- ✅ Activity button visible and clickable
- ✅ Course selection logged

---

## ✅ Test 6: Activity History Page

**Steps**:
1. From dashboard, click "Activity" button
2. Observe statistics cards:
   - Lessons Completed
   - Quizzes Completed
   - Games Played
   - Minutes Spent
3. Scroll to timeline
4. Click filter buttons:
   - All Activity
   - Lessons
   - Quizzes
   - Games
   - Logins

**Expected Result**:
- ✅ Stats display with correct numbers
- ✅ Activity timeline shows entries
- ✅ Each activity shows icon and time
- ✅ Filters work correctly
- ✅ Dark mode works on this page

---

## ✅ Test 7: Activity Tracking

**Steps - Login Activity**:
1. Login
2. Go to activity.html
3. Should see "Logged In" in timeline
4. Time should show recent (e.g., "Just now")

**Steps - Course Selection**:
1. Select a language course
2. Go to activity.html
3. Should see "Selected a Course"
4. Details should show language name

**Steps - Dashboard Visit**:
1. Visit dashboard
2. Go to activity.html
3. Should see "Visited Dashboard" in timeline

---

## ✅ Test 8: Dark Mode

**Steps**:
1. On any page, click theme toggle
2. Page goes dark
3. Navigate to different pages
4. Theme persists
5. Come back to first page - still dark

**Expected Result**:
- ✅ Dark mode applies to all pages
- ✅ Setting persists in localStorage
- ✅ Colors remain readable in dark mode

---

## ✅ Test 9: Home Page

**Steps**:
1. Go to index.html (not logged in)
2. Observe hero section with stats
3. Scroll to features
4. See testimonials section (new!)
5. See gradient CTA section (new!)
6. Click "Get Started" button
7. Should go to login.html

**Expected Result**:
- ✅ All new sections display
- ✅ Stats show clearly
- ✅ Testimonials look good
- ✅ CTA section is eye-catching
- ✅ Links work correctly

---

## ✅ Test 10: Error Scenarios

**Step - Wrong Password**:
1. Try login with correct email, wrong password
2. Error should show: "Email or password is incorrect"

**Step - Non-existent Account**:
1. Try login with email that doesn't exist
2. Error should show: "Account not found"

**Step - Password Mismatch**:
1. Register with different password confirmation
2. Error: "Passwords do not match"

---

## 🎯 Performance Tests

**Test - LocalStorage Limits**:
1. Complete 50+ activities
2. Check localStorage.efkActivities
3. Should only keep last 500 items
4. Older items auto-delete

**Test - Form Speed**:
1. Real-time validation should work instantly
2. No lag when typing
3. Strength indicator updates smoothly

---

## 🧭 Navigation Tests

**Paths to Test**:
- [ ] index.html → login.html → register
- [ ] login.html → register → confirm password
- [ ] dashboard → activity.html → back to dashboard
- [ ] activity.html filters (all types)
- [ ] Dark mode toggle on each page
- [ ] Logout and back to index

---

## 📊 Data Verification

**LocalStorage Check**:
```javascript
// In browser console, check:
localStorage.getItem('efkUser')
localStorage.getItem('efkActivities')
localStorage.getItem('theme')
localStorage.getItem('lastDashboardVisit')
```

**Expected JSON structure**:
```javascript
// efkUser should have:
{
  "id": "user_...",
  "name": "...",
  "email": "...",
  "xp": 0,
  "streak": 0,
  "createdAt": "2026-01-27T...",
  "lastLogin": "2026-01-27T..."
}

// efkActivities should be array of:
[
  {
    "id": "activity_...",
    "type": "login",
    "timestamp": "2026-01-27T...",
    "userId": "user_...",
    "details": {...}
  }
]
```

---

## 🎊 Final Checklist

- [ ] Registration works end-to-end
- [ ] Login works end-to-end
- [ ] Password validation works
- [ ] Activity tracking functional
- [ ] Activity history page displays
- [ ] Dashboard shows all stats
- [ ] Dark mode persists
- [ ] All pages responsive
- [ ] No console errors
- [ ] localStorage has expected data

---

## 🐛 Common Issues & Fixes

### Issue: Activities not showing in history
**Fix**: Clear cache and reload. Check localStorage has efkActivities array.

### Issue: Theme not persisting
**Fix**: Check that localStorage is not disabled. Verify 'theme' key is being set.

### Issue: Can't register duplicate email
**Fix**: This is correct behavior. Try different email address.

### Issue: Password strength not showing
**Fix**: Make sure you're on Register tab. Strength meter only shows on that tab.

---

**Everything should work smoothly! 🚀**
