# LENS - Setup & Verification Checklist

Use this checklist to ensure your LENS project is set up correctly.

---

## ✅ Pre-Installation

- [ ] Node.js v18+ installed (`node --version`)
- [ ] npm v9+ installed (`npm --version`)
- [ ] Git installed (`git --version`)
- [ ] VS Code open
- [ ] Terminal ready

---

## 📦 Installation Steps

### Step 1: Navigate to Directory
```bash
cd C:\Users\Pichau\Desktop\LENS_CORE
```
- [ ] Terminal shows you're in LENS_CORE directory

### Step 2: Install Dependencies
```bash
npm install
```
- [ ] No errors during installation
- [ ] `node_modules/` folder created
- [ ] `package-lock.json` generated
- [ ] Takes ~2-3 minutes

### Step 3: Verify Installation
```bash
npm run build
```
- [ ] Build completes successfully
- [ ] No red error text
- [ ] `.next/` folder created

---

## 🚀 Running the Project

### Step 4: Start Development Server
```bash
npm run dev
```
- [ ] Terminal shows "Local: http://localhost:3000"
- [ ] No error messages
- [ ] Server ready message appears

### Step 5: Open in Browser
```
http://localhost:3000
```
- [ ] Page loads smoothly
- [ ] No blank screen
- [ ] Landing page visible

---

## 🎨 Landing Page Verification

### Visual Elements
- [ ] "LENS" logo visible in center
- [ ] Logo has gradient (aqua → purple)
- [ ] Scanning light effect visible
- [ ] "Neural Neon Noir" tagline visible
- [ ] Subtitle text visible

### Animations
- [ ] Logo fades in smoothly
- [ ] Tagline fades in
- [ ] Button fades in
- [ ] Particles float upward continuously
- [ ] Orbs animate in background (optional to see immediately)

### Interactive Elements
- [ ] "Initiate Neural Link" button visible
- [ ] Button has glowing effect
- [ ] Button text changes on hover
- [ ] Can click button without error

### Stats Display
- [ ] 3 stat items visible below button
- [ ] Shows "Dopamine Hits: ∞"
- [ ] Shows "Productivity: πr²"
- [ ] Shows "Neural Sync: 100%"

---

## 🧭 Navigation

### Transition to Dashboard
- [ ] Click "Initiate Neural Link" button
- [ ] Button text changes to "Activating Neural Link..."
- [ ] 800ms delay happens
- [ ] Smoothly transitions to `/dashboard` route
- [ ] No console errors

---

## 📊 Dashboard Verification

### Page Load
- [ ] Dashboard loads smoothly
- [ ] Sidebar appears on left (desktop)
- [ ] Main content area visible
- [ ] No layout breaks
- [ ] All elements visible

### Sidebar Elements
- [ ] Sidebar shows "LENS" logo
- [ ] Navigation items listed:
  - [ ] Dashboard
  - [ ] Quick Tasks
  - [ ] Analytics
  - [ ] Settings
- [ ] Dashboard item has border beam (active state)
- [ ] User profile visible at bottom
- [ ] Avatar circle shows
- [ ] "Engineer" name visible
- [ ] "Level 12 Neural" visible
- [ ] Disconnect button visible

### Header Section
- [ ] "Command Center" title visible
- [ ] "Welcome back, Neural Engineer" subtitle
- [ ] "Neural Mode" badge with lightning icon
- [ ] Badge has aqua glow

### Stat Cards (Top)
- [ ] 3 cards visible in grid
- [ ] **Card 1 (Aqua):**
  - [ ] Label: "Neural Level"
  - [ ] Value: Starts from 0, animates to 12
  - [ ] Has glow effect
- [ ] **Card 2 (Purple):**
  - [ ] Label: "Focus Streak"
  - [ ] Value: Animates to 24
- [ ] **Card 3 (Aqua):**
  - [ ] Label: "XP Today"
  - [ ] Value: Animates to 2,450
- [ ] Animation takes ~1 second
- [ ] Staggered entrance (each after other)

### Consistency Map
- [ ] Large glass pane container visible
- [ ] Title: "Consistency Map"
- [ ] Subtitle: "52-Week Neural Activity | Year of Focus"
- [ ] Grid of squares visible (52 weeks × 7 days)
- [ ] Month labels visible (Jan-Dec)
- [ ] Color gradient visible (light → bright aqua)
- [ ] Legend shows color scale
- [ ] Hover over a square:
  - [ ] Square scales up (1.2x)
  - [ ] Tooltip appears
  - [ ] Tooltip shows date
  - [ ] Tooltip shows "Dopamine Level: [Level]"
- [ ] Stats below grid:
  - [ ] Current Streak: 24 days
  - [ ] Best Streak: 89 days
  - [ ] Total Focus Hours: 1,240h

### Neural Tasks Section
- [ ] Section title: "Neural Tasks"
- [ ] Subtitle shows progress: "X of Y completed"
- [ ] Progress bar visible above tasks
- [ ] Bar is empty initially (no tasks completed)
- [ ] "+ Add Task" button visible and clickable

### Task List
- [ ] 5 tasks visible:
  1. [ ] "Implement Neural API" - HIGH, 4h
  2. [ ] "Design UI Components" - HIGH, 6h
  3. [ ] "Setup Database" - MEDIUM, 3h
  4. [ ] "Deploy to Production" - MEDIUM, 2h
  5. [ ] "Code Review" - HIGH, 1.5h

- [ ] Each task shows:
  - [ ] Circle checkbox (unchecked)
  - [ ] Title text
  - [ ] Description text
  - [ ] Priority badge (HIGH/MEDIUM)
  - [ ] Estimated time
  - [ ] Trash icon on hover

---

## 🎮 Interactive Features

### Task Interaction
#### Toggle Task (Checkbox)
- [ ] Click first task checkbox
- [ ] Checkbox changes to filled circle
- [ ] Task becomes semi-transparent
- [ ] Confetti particles appear 🎆
- [ ] Particles burst upward
- [ ] Particles fade and disappear
- [ ] Progress bar updates
- [ ] Percentage increases

#### Delete Task
- [ ] Hover over a task
- [ ] Trash icon becomes visible/hover
- [ ] Click trash icon
- [ ] Task slides out smoothly
- [ ] Task removed from list
- [ ] Total task count decreases
- [ ] Progress percentage updates

#### Add Task
- [ ] Click "+ Add Task" button
- [ ] New task appears in list
- [ ] New task has default values:
  - [ ] Title: "New Task"
  - [ ] Description: "Add your task description here"
  - [ ] Priority: MEDIUM
  - [ ] Time: 2h
  - [ ] Unchecked
- [ ] Task count increases

### Progress Tracking
- [ ] Complete several tasks
- [ ] Progress bar fills smoothly
- [ ] Percentage text updates
- [ ] When all tasks complete:
  - [ ] Progress bar is 100% full
  - [ ] Empty state message appears
  - [ ] Message: "All tasks completed! You're in the neural zone."

---

## 📱 Responsive Design

### Desktop (1200px+)
- [ ] Sidebar visible on left
- [ ] Full width content on right
- [ ] All elements properly spaced
- [ ] Nothing overlaps

### Tablet (768px - 1199px)
- [ ] Content layout adjusts
- [ ] Cards in responsive grid
- [ ] Text sizes adjust
- [ ] Sidebar might transform

### Mobile (< 768px)
- [ ] Sidebar moves to bottom
- [ ] Bottom dock shows 3 icons
- [ ] Main content full width
- [ ] Cards stack vertically
- [ ] Text sizes smaller but readable
- [ ] Touch targets > 44px (check with DevTools)
- [ ] Scroll works smoothly

**Test on Chrome DevTools:**
- [ ] Set device to iPhone 12
- [ ] Check mobile layout displays correctly
- [ ] All buttons tap-able
- [ ] Text readable without zoom

---

## 🎨 Visual Verification

### Colors
- [ ] Background is very dark (#050505)
- [ ] Aqua green (#00ffcc) visible on:
  - [ ] Stat card values
  - [ ] Button text (landing)
  - [ ] Badge text
  - [ ] Topbar colors
- [ ] Purple (#a855f7) visible on:
  - [ ] One stat card
  - [ ] Secondary accents
- [ ] Text is bright white
- [ ] Secondary text is gray

### Effects
- [ ] Elements have glassmorphism (can see blur behind)
- [ ] Glowing effects on:
  - [ ] Buttons on hover
  - [ ] Stat cards
  - [ ] Active nav items
- [ ] Shadows look soft (not harsh)
- [ ] Custom scrollbar visible (aqua + purple gradient)

### Typography
- [ ] Headings look premium (not pixelated)
- [ ] Font smoothing is active
- [ ] Text hierarchy clear
- [ ] Line spacing comfortable

---

## ⚡ Performance Checks

### Speed
- [ ] Landing page loads in < 2 seconds
- [ ] Dashboard loads in < 1 second
- [ ] Interactions respond immediately

### Animations
- [ ] Animations are smooth (not jerky)
- [ ] No frame drops visible
- [ ] Hover effects immediate
- [ ] Transitions fluid

### Memory
- [ ] No lag after 1 minute of use
- [ ] Performance stays smooth with multiple interactions
- [ ] Browser DevTools shows no warnings

**Lighthouse Audit:**
```bash
# Open Chrome DevTools → Lighthouse
# Run audit for desktop
```
- [ ] Performance > 80
- [ ] Accessibility > 80
- [ ] Best Practices > 80
- [ ] SEO > 80

---

## 🔍 Console & Debugging

### Browser Console (F12)
- [ ] No red errors
- [ ] No yellow warnings
- [ ] No undefined references

### React DevTools
- [ ] Can inspect components
- [ ] Component tree shows correct hierarchy
- [ ] Props display correctly

### Network Tab
- [ ] All resources load (200 status)
- [ ] No failed requests
- [ ] CSS loads correctly
- [ ] No CORS errors

---

## 🎯 Feature Completeness

- [ ] Landing page: ✅ Complete
- [ ] Dashboard: ✅ Complete
- [ ] Sidebar: ✅ Complete
- [ ] Stat cards: ✅ Complete
- [ ] Consistency map: ✅ Complete
- [ ] Tasks: ✅ Complete
- [ ] Animations: ✅ Complete
- [ ] Responsive design: ✅ Complete
- [ ] Mock data: ✅ Complete

---

## 📝 Code Quality

### Check Files Exist
- [ ] `src/app/layout.js`
- [ ] `src/app/page.js`
- [ ] `src/app/globals.css`
- [ ] `src/app/landing.module.css`
- [ ] `src/app/dashboard/page.js`
- [ ] `src/app/dashboard/dashboard.module.css`
- [ ] `src/components/DashboardLayout.js`
- [ ] `src/components/DashboardLayout.module.css`
- [ ] `src/components/ConsistencyMap.js`
- [ ] `src/components/ConsistencyMap.module.css`
- [ ] `src/utils/confetti.js`

### File Sizes (Approximate)
- [ ] No file hugely oversized
- [ ] Code is organized
- [ ] No redundant code visible

### Import Paths
- [ ] All imports use `@/` prefix
- [ ] No relative path imports
- [ ] All imports resolve correctly

---

## 📚 Documentation

- [ ] `README.md` is readable
- [ ] `QUICK_START.md` is helpful
- [ ] `ENVIRONMENT_SETUP.md` has clear steps
- [ ] `DEVELOPMENT_GUIDE.md` explains architecture
- [ ] `DEPLOYMENT_GUIDE.md` has deployment options
- [ ] `PROJECT_MANIFEST.md` lists all files
- [ ] `FEATURES.md` describes each feature

---

## 🚀 Deployment Readiness

- [ ] Build compiles without errors: `npm run build`
- [ ] No broken imports
- [ ] No console errors in production build
- [ ] Ready for Vercel deployment
- [ ] Ready for Docker deployment

---

## ✅ Final Sign-Off

### Everything Working?
- [ ] Landing page animates smoothly ✨
- [ ] Navigation works perfectly 🧭
- [ ] Dashboard displays correctly 📊
- [ ] Tasks functionality complete ✅
- [ ] Animations impressive 🎬
- [ ] Responsive on mobile 📱
- [ ] No errors in console ✔️
- [ ] Performance is smooth ⚡

### You're Ready to:
- [ ] Customize the design
- [ ] Add new features
- [ ] Deploy to production
- [ ] Start development
- [ ] Show to stakeholders

---

## 🎉 SUCCESS!

If all checkboxes are ticked, your LENS project is:
✅ **Properly installed**
✅ **Fully functional**
✅ **Production ready**
✅ **Performance optimized**
✅ **Feature complete**

### Next Steps:
1. Review DEVELOPMENT_GUIDE.md
2. Customize colors in globals.css
3. Plan new features
4. Deploy to Vercel

---

## 🆘 Troubleshooting

### Issue: Port 3000 already in use
```bash
npm run dev -- -p 3001
```

### Issue: Module not found
```bash
rm -r node_modules package-lock.json
npm install
```

### Issue: Build fails
```bash
rm -r .next
npm run build
```

### Issue: Styles not loading
```bash
# Hard refresh browser (Ctrl+Shift+R)
# Clear browser cache
```

### Issue: Animations choppy
- Check GPU acceleration is on
- Close browser tabs
- Try different browser

---

**Date Completed:** ________________
**Verified By:** ________________
**Status:** 🟢 READY TO SHIP

