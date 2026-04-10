# LENS - Environment & Setup Guide

## Prerequisites

Before setting up LENS, ensure you have:

- **Node.js:** v18.0.0 or higher
- **npm:** v9.0.0 or higher (or yarn/pnpm)
- **Git:** For version control
- **A Code Editor:** VS Code recommended

## Quick Setup (PowerShell Script)

Run the setup script from the Desktop folder:

```powershell
# Navigate to Desktop
cd $env:USERPROFILE\Desktop

# Run the setup script
.\LENS_SETUP.ps1
```

This will:
1. Create `LENS_CORE` directory on Desktop
2. Initialize all subdirectories
3. Generate `package.json`, `next.config.js`, and configuration files
4. Create `.gitignore` for version control

## Manual Setup

If you prefer manual setup:

```bash
# 1. Navigate to project
cd LENS_CORE

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open browser
# Navigate to: http://localhost:3000
```

## Available Commands

```bash
# Development server (hot reload)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## Project Structure Overview

```
LENS_CORE/
├── public/                    # Static assets (future)
├── src/
│   ├── app/
│   │   ├── globals.css       # Global theme and styles
│   │   ├── layout.js         # Root layout wrapper
│   │   ├── page.js           # Landing page
│   │   ├── landing.module.css
│   │   └── dashboard/
│   │       ├── page.js       # Dashboard page
│   │       └── dashboard.module.css
│   ├── components/
│   │   ├── DashboardLayout.js      # Main layout with sidebar
│   │   ├── DashboardLayout.module.css
│   │   ├── ConsistencyMap.js       # Activity grid
│   │   └── ConsistencyMap.module.css
│   └── utils/
│       └── confetti.js       # Particle effects
├── package.json
├── jsconfig.json             # Path aliases (@/)
├── next.config.js            # Next.js configuration
├── .gitignore
└── README.md                 # Project documentation
```

## Path Aliases

All imports use the `@/` prefix for cleaner code:

```javascript
// ✅ Correct
import DashboardLayout from '@/components/DashboardLayout';
import { createConfettiParticles } from '@/utils/confetti';

// ❌ Avoid
import DashboardLayout from '../../../components/DashboardLayout';
```

Configure in `jsconfig.json`:
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": "./src/*"
    }
  }
}
```

## File Guide

### `src/app/globals.css`
Global theme with:
- CSS variables for colors and spacing
- Scrollbar styling
- Glass morphism definitions
- Glow and shadow effects
- Animation keyframes
- Typography system
- Responsive utilities

### `src/app/layout.js`
Root layout that:
- Loads Google Fonts (Inter)
- Imports globals.css
- Sets HTML metadata
- Applies dark background

### `src/app/page.js`
Landing page featuring:
- Animated LENS logo
- Scanning light effect
- "Initiate Neural Link" button
- Floating orbs and particles
- Stats display (Dopamine, Productivity, Neural Sync)

### `src/components/DashboardLayout.js`
Premium sidebar with:
- Glass pane effect
- Navigation items with border beam animation
- User profile section
- Responsive mobile dock
- Lucide React icons

### `src/components/ConsistencyMap.js`
52-week activity grid:
- Dynamic mock data generation
- Dopamine level coloring
- Hover tooltips
- Month labels
- Legend
- Stats summary (streaks, focus hours)

### `src/app/dashboard/page.js`
Command Center with:
- Animated stat cards (Level, Streak, XP)
- Integrated ConsistencyMap
- Neural Tasks with:
  - Checkbox animations
  - Confetti effects on completion
  - Priority levels
  - Time estimation
  - Add/Delete functionality
  - Progress tracking

## Browser Support

Tested and optimized for:
- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Troubleshooting

### Port 3000 Already in Use

```bash
# Use a different port
npm run dev -- -p 3001
```

### Node Modules Issues

```bash
# Clear cache and reinstall
rm -r node_modules package-lock.json
npm install
```

### CSS Not Loading

```bash
# Clear Next.js cache
rm -r .next
npm run dev
```

### Animations Not Smooth

- Check browser Hardware Acceleration is enabled
- Update GPU drivers
- Try a different browser

## Environment Variables

Create `.env.local` for future backend integration:

```bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_ENV=development
```

## Performance Tips

1. **Browser DevTools:** Check Lighthouse scores
2. **Code Splitting:** Next.js automatically optimizes
3. **Image Format:** Future images should use WebP
4. **Animations:** GPU-accelerated via Framer Motion

## Deployment

### Vercel (Recommended)

```bash
# Push to GitHub first
git push origin main

# Vercel auto-deploys on push
# Or: vercel deploy
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Build & Run Manually

```bash
npm run build
npm start
# Server runs on http://localhost:3000
```

## Development Workflow

```bash
# 1. Start dev server
npm run dev

# 2. Open multiple terminal windows
# Terminal 1: npm run dev
# Terminal 2: Git operations
# Terminal 3: Testing/debugging

# 3. Edit files in src/
# Changes hot-reload automatically

# 4. Build before deployment
npm run build

# 5. Test production build
npm start
```

## Git Workflow

```bash
# Initial setup
git init
git add .
git commit -m "Initial LENS commit"

# Create feature branch
git checkout -b feature/my-feature
git add .
git commit -m "feat: add my feature"
git push origin feature/my-feature

# Merge to main
git checkout main
git merge feature/my-feature
```

## VS Code Extensions (Recommended)

- **ES7+ React/Redux/React-Native snippets** - dsznajder.es7-react-js-snippets
- **Prettier** - esbenp.prettier-vscode
- **ESLint** - dbaeumer.vscode-eslint
- **CSS Modules** - clinyong.vscode-css-modules
- **Thunder Client** - rangav.vscode-thunder-client (for API testing)

## Next Steps

1. ✅ Setup complete! Run `npm run dev`
2. 🎨 Explore the landing page
3. 📊 Navigate to `/dashboard`
4. 🚀 Customize mock data in components
5. 🔗 Connect to backend when ready

---

**Need Help?**
- Check `README.md` for feature documentation
- Review component files for code examples
- Next.js docs: https://nextjs.org/docs
- Framer Motion: https://www.framer.com/motion/
- Lucide React: https://lucide.dev/

