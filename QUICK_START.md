# LENS - Quick Start (5 Minutes)

## 🚀 Get Running in 60 Seconds

### Step 1: Navigate to Project
```powershell
cd C:\Users\Pichau\Desktop\LENS_CORE
```

### Step 2: Install Dependencies
```bash
npm install
```
⏱️ Takes ~2-3 minutes

### Step 3: Start Development Server
```bash
npm run dev
```

### Step 4: Open Browser
```
http://localhost:3000
```

✅ **You're live!** 🎉

---

## 🎮 What You'll See

### Landing Page (`/`)
- Animated "LENS" logo with scanning light
- "Initiate Neural Link" button
- Floating particles and gradient orbs
- **Click the button → Goes to dashboard**

### Dashboard (`/dashboard`)
- **Top:** 3 animated stat cards (Level, Streak, XP)
- **Middle:** 52-week consistency grid with hover tooltips
- **Bottom:** 5 neural tasks with checkboxes

---

## 💡 Features to Try

### 1. Click Tasks to Complete
✅ Marque les tâches complètes
🎆 Confetti particles burst out
📊 Progress bar updates

### 2. Hover Over Consistency Grid
🔍 See dates and dopamine levels
🌟 Cells glow on hover
📈 Shows streaks and focus hours

### 3. Add New Tasks
✨ Click "Add Task" button
📝 New tasks appear instantly

### 4. Delete Tasks
🗑️ Click trash icon
✨ Task slides out smoothly

### 5. Try Sidebar Navigation
🧭 Click sidebar items
🎯 Active item gets border beam
👤 See user profile section

---

## 🎨 Visual Tour

```
┌─────────────────────────────────────────────────────┐
│ LENS - Neural Neon Noir Productivity System          │
├──────────┬─────────────────────────────────────────┤
│ Sidebar  │                                           │
│ ────     │  Command Center                          │
│ Home     │  ═══════════════════════════════════     │
│ Zap      │                                           │
│ Chart    │  ┌──────────┐ ┌──────────┐ ┌──────────┐ │
│ Settings │  │ Level 12 │ │Streak 24d│ │XP 2,450 │ │
│ Logout   │  └──────────┘ └──────────┘ └──────────┘ │
│          │                                           │
│  Profile │  ┌─────────────────────────────────────┐ │
│          │  │   Consistency Map (52-week grid)    │ │
│          │  │   ▢ ▢ ▢ ▢ ▢ ▢ ▢ ...                │ │
│          │  └─────────────────────────────────────┘ │
│          │                                           │
│          │  ┌─────────────────────────────────────┐ │
│          │  │ Neural Tasks                        │ │
│          │  │ ☑ Implement Neural API             │ │
│          │  │ ☐ Design UI Components             │ │
│          │  │ ☐ Setup Database                   │ │
│          │  └─────────────────────────────────────┘ │
└──────────┴─────────────────────────────────────────┘
```

---

## 📁 Project Structure (Simplified)

```
LENS_CORE/
├── src/
│   ├── app/
│   │   ├── page.js              (Landing)
│   │   ├── layout.js            (Root layout)
│   │   ├── globals.css          (Themes & styles)
│   │   └── dashboard/
│   │       └── page.js          (Dashboard)
│   └── components/
│       ├── DashboardLayout.js   (Sidebar)
│       └── ConsistencyMap.js    (Activity grid)
├── package.json
├── README.md
└── (other docs)
```

---

## ⌨️ Keyboard Shortcuts (Future)

| Shortcut | Action |
|----------|--------|
| `Cmd+K` / `Ctrl+K` | Command palette |
| `Cmd+N` / `Ctrl+N` | New task |
| `Esc` | Close modal |

---

## 🔧 Common Issues & Fixes

### ❌ "Port 3000 already in use"
```bash
npm run dev -- -p 3001
```

### ❌ "Module not found"
```bash
rm -r node_modules package-lock.json
npm install
```

### ❌ "No localhost:3000"
```bash
# Check if server is running
# Try: http://localhost:3000
# If still down, check terminal for errors
```

---

## 📚 Next Steps

1. ✅ **Explore the code**
   - Open `src/app/dashboard/page.js`
   - See how components are built

2. 🎨 **Customize colors**
   - Edit `src/app/globals.css`
   - Change `--accent-aqua: #00ffcc`

3. 🚀 **Deploy**
   - See `DEPLOYMENT_GUIDE.md`
   - Push to GitHub + Vercel

4. 🔌 **Add backend**
   - See `DEVELOPMENT_GUIDE.md`
   - Connect to your API

---

## 📖 Documentation

- 📄 **README.md** - Features & overview
- 📄 **ENVIRONMENT_SETUP.md** - Detailed setup
- 📄 **DEVELOPMENT_GUIDE.md** - Architecture & patterns
- 📄 **DEPLOYMENT_GUIDE.md** - Production deployment
- 📄 **PROJECT_MANIFEST.md** - File structure

---

## 💬 Quick Reference

### Colors (Neural Neon Noir)
```
🟢 Aqua (Success):  #00ffcc
🟣 Purple (Focus):  #a855f7
⬛ Dark (BG):       #050505
⚪ Text:            #ffffff
```

### Tech Stack
```
⚛️  React 19
🚀 Next.js 15
✨ Framer Motion
🎯 Lucide React
🎨 CSS Modules
```

### Command Reference
```bash
npm run dev      # Start dev server
npm run build    # Build for prod
npm start        # Run prod server
npm run lint     # Check code quality
```

---

## 🎯 Your Mission

1. 🧠 Open `/dashboard`
2. 📝 Click a task checkbox
3. 🎆 See confetti explosion!
4. 🚀 You're now a LENS pro

---

## 🆘 Need Help?

1. Check `README.md` for features
2. See `ENVIRONMENT_SETUP.md` for installation
3. Review `DEVELOPMENT_GUIDE.md` for patterns
4. Check console for error messages

---

**Now go build something amazing! 🚀✨**

---

### Pro Tips 🎯

- 🎨 Try hovering over different elements
- 📱 Make window narrow to see mobile layout
- 🔍 Open DevTools (F12) to inspect styles
- ⚡ Notice the smooth animations everywhere
- 🎪 Complete all tasks to see empty state

**Estimated Time Online:** ⏱️ 5 minutes
**Next Milestone:** Deploy to Vercel → 10 minutes

