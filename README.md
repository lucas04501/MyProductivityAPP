# LENS - Neural Neon Noir Productivity System

A dopamine-fueled productivity system for Software Engineers, built with Next.js 15, Framer Motion, and premium glassmorphism design.

## Features

✨ **Premium Neural Interface**
- Strict minimalist dark mode (#050505) with deep glassmorphism
- Aqua Green (#00FFCC) for success/progress
- Deep Purple (#A855F7) for focus states
- Smooth animations with Framer Motion

🎯 **Command Center Dashboard**
- Animated stat cards with real-time counters
- 52-week consistency map with dopamine level tracking
- Neural task management with confetti rewards
- Progress tracking and streak counters

🧠 **Neural Features**
- Glassmorphism design patterns throughout
- Smooth entry fades and scale-up hover effects
- Custom scrollbars with aqua-green glow
- Mobile-responsive bottom dock navigation

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Styling:** CSS Modules with advanced effects (glassmorphism, neon glows)
- **Language:** JavaScript/React

## Project Structure

```
LENS_CORE/
├── src/
│   ├── app/
│   │   ├── globals.css                 # Global neural noir styling
│   │   ├── layout.js                   # Root layout
│   │   ├── page.js                     # Landing page with scanning logo
│   │   ├── landing.module.css          # Landing styles
│   │   └── dashboard/
│   │       ├── page.js                 # Command Center dashboard
│   │       └── dashboard.module.css    # Dashboard styles
│   ├── components/
│   │   ├── DashboardLayout.js          # Sidebar with glass pane effect
│   │   ├── DashboardLayout.module.css  # Sidebar styles
│   │   ├── ConsistencyMap.js           # 3D activity grid
│   │   └── ConsistencyMap.module.css   # Activity grid styles
│   └── utils/
│       └── confetti.js                 # Confetti particle effects
├── package.json
├── next.config.js
├── jsconfig.json
└── .gitignore
```

## Getting Started

### 1. Install Dependencies

```bash
cd LENS_CORE
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
npm run build
npm start
```

## Key Components

### Landing Page (`/`)
- Cinematic entry with scanning light effect
- "Initiate Neural Link" button transitions to dashboard
- Animated floating particles and gradient orbs

### Dashboard (`/dashboard`)
**Top Section:** Stat Cards
- Neural Level (animated counter)
- Focus Streak tracking
- XP accumulated (animated)

**Middle Section:** Consistency Map
- 52-week activity grid with dopamine level visualization
- Hover tooltips showing dates and dopamine levels
- Current streak, best streak, and total focus hours

**Bottom Section:** Neural Tasks
- Task list with checkbox animations
- Confetti particle effects on task completion
- Priority and time estimation
- Add/delete task functionality
- Progress bar showing completion percentage

## Design System

### Colors
- **Background:** `#050505` (Neural Black)
- **Surface:** `#0a0a0a` (Deep Black)
- **Accent Aqua:** `#00FFCC` (Success/Progress)
- **Accent Purple:** `#A855F7` (Focus/Secondary)
- **Glass Background:** `rgba(255, 255, 255, 0.03)`
- **Text Primary:** `#ffffff`
- **Text Secondary:** `#a0a0a0`

### Typography
- Font: System fonts (Apple System, Segoe UI, Roboto)
- Font Smoothing: Antialiased
- Letter spacing for premium feel

### Effects
- Glassmorphism with `backdrop-filter: blur(16px)`
- Box shadow glows with aqua and purple
- Smooth transitions with `cubic-bezier(0.4, 0, 0.2, 1)`
- Mask composite effects

## Animations

All components feature:
- **Entry Animations:** Y-axis fade from 20px with easeOut
- **Hover Effects:** Scale-up and glow enhancements
- **Micro-interactions:** Tap scale feedback on buttons
- **Continuous Loops:** Pulsing glows, shimmer effects
- **Confetti Particles:** Burst effect on task completion

## Responsive Design

- **Desktop:** Full sidebar navigation (280px)
- **Tablet:** Grid-based adjustments
- **Mobile:** Bottom dock navigation, stacked cards

## Development Tips

### Adding New Pages

1. Create a new folder in `src/app/[page-name]/`
2. Add `page.js` file with `'use client'` at the top
3. Wrap in `<DashboardLayout>` if on dashboard
4. Import and use global styles and components

### Creating New Components

1. Create `.js` file in `src/components/`
2. Add corresponding `.module.css`
3. Use `'use client'` for interactive components
4. Import from `@/components/...`

### Styling Best Practices

- Use CSS Modules for component scoping
- Apply glassmorphism with `.glass-pane` or `.glass-pane-lg`
- Add glows with `.glow-aqua` or `.glow-purple`
- Use CSS variables for consistent theming

## Performance Optimizations

- Image optimization with Next.js
- Code splitting via App Router
- CSS Module scoping prevents style conflicts
- Framer Motion GPU-accelerated animations

## Future Enhancements

- [ ] Backend integration with real data
- [ ] User authentication
- [ ] Cloud sync for tasks and streaks
- [ ] Dark/Light mode toggle
- [ ] Export consistency reports
- [ ] Real-time notifications
- [ ] Team collaboration features
- [ ] Advanced analytics dashboard

## License

Created for premium productivity engineering experiences.

---

**"Focus is a superpower. Make it dopamine-fueled."**
