# LENS - Development & Architecture Guide

## Architecture Overview

LENS follows a modular, component-based architecture optimized for maintainability and scalability.

```
App Router (Next.js 15)
├── Landing Page (Page.js)
├── Dashboard (Layout + Children)
│   ├── Sidebar Navigation (DashboardLayout)
│   ├── Consistency Map (ConsistencyMap)
│   └── Neural Tasks (Dashboard Page)
└── Utilities (Confetti, Animations)
```

## Component Hierarchy

```
<RootLayout>
  ├── Landing Page
  │   ├── Logo Container
  │   ├── CTA Button
  │   ├── Stats Display
  │   └── Floating Particles
  │
  └── <DashboardLayout>
      ├── Sidebar
      │   ├── Logo
      │   ├── Navigation
      │   ├── User Profile
      │   └── Logout Button
      ├── Main Content
      │   ├── Header
      │   ├── Stat Cards (3x)
      │   ├── <ConsistencyMap />
      │   │   ├── Grid Cells
      │   │   ├── Tooltips
      │   │   └── Stats
      │   └── Tasks Section
      │       ├── Task List
      │       ├── Progress Bar
      │       └── Task Items
      │           ├── Checkbox
      │           ├── Content
      │           ├── Confetti
      │           └── Delete Button
      └── Bottom Dock (Mobile)
```

## State Management

Currently using React's built-in `useState` for simplicity. For scaling:

### Current Approach
```javascript
const [tasks, setTasks] = useState([...]);
const [hoveredId, setHoveredId] = useState(null);
```

### Future Enhancements
- **Context API:** For global theme/auth state
- **Redux Toolkit:** For complex app state
- **Zustand:** For lightweight state management
- **SWR/React Query:** For server state

## Styling Architecture

### CSS Modules Strategy
```
Component.js
Component.module.css
└── .container { }
    .header { }
    └── @media (max-width: 768px) { }
```

### Global Variables (globals.css)
```css
:root {
  --accent-aqua: #00ffcc;
  --accent-purple: #a855f7;
  --glass-bg: rgba(255, 255, 255, 0.03);
  /* ... */
}
```

### Responsive Breakpoints
```css
/* Desktop */
@media (max-width: 1400px) { }

/* Tablet */
@media (max-width: 1024px) { }

/* Mobile */
@media (max-width: 768px) { }

/* Small Mobile */
@media (max-width: 480px) { }
```

## File Naming Conventions

```
✅ Correct
├── components/DashboardLayout.js
├── components/DashboardLayout.module.css
├── utils/confetti.js
└── hooks/useAnimationFrame.js

❌ Avoid
├── components/dashboard-layout.js
├── components/dashboardLayout.css
├── utils/confetti-utils.js
└── hooks/animation.js
```

## Best Practices

### 1. Always Add 'use client' to Interactive Components

```javascript
'use client';

import { useState } from 'react';

export default function MyComponent() {
  const [state, setState] = useState(null);
  return <div>{/* ... */}</div>;
}
```

### 2. Use Path Aliases

```javascript
// ✅ Good
import DashboardLayout from '@/components/DashboardLayout';

// ❌ Avoid
import DashboardLayout from '../../../components/DashboardLayout';
```

### 3. Proper Component Extraction

```javascript
// ✅ Good: Separate components
const StatCard = ({ label, value, icon, color, delay }) => (
  <motion.div>...</motion.div>
);

// ❌ Avoid: Inline everything
export default function Dashboard() {
  return <motion.div>StatCard...</motion.div>;
}
```

### 4. Animation Patterns with Framer Motion

```javascript
// ✅ Recommended: Stagger children
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
  whileHover={{ scale: 1.05 }}
>
  Content
</motion.div>

// For lists
<motion.div>
  {items.map((item, i) => (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: i * 0.1 }}
    >
      {item.name}
    </motion.div>
  ))}
</motion.div>
```

### 5. Responsive Design Approach

```javascript
// Mobile-first methodology
.container {
  padding: 16px; /* Mobile */
}

@media (min-width: 768px) {
  .container {
    padding: 32px; /* Tablet+ */
  }
}
```

## Adding New Features

### Example: Adding an Analytics Page

1. **Create Directory Structure**
```bash
mkdir -p src/app/analytics
touch src/app/analytics/page.js
touch src/app/analytics/analytics.module.css
```

2. **Create Page Component**
```javascript
'use client';

import DashboardLayout from '@/components/DashboardLayout';
import styles from './analytics.module.css';

export default function Analytics() {
  return (
    <DashboardLayout>
      <div className={styles.analyticsContainer}>
        {/* Content */}
      </div>
    </DashboardLayout>
  );
}
```

3. **Add Styling**
```css
.analyticsContainer {
  display: flex;
  flex-direction: column;
  gap: 32px;
}
```

4. **Update Navigation** in `DashboardLayout.js`
```javascript
const navigationItems = [
  { label: 'Dashboard', href: '/dashboard', icon: Home },
  { label: 'Analytics', href: '/analytics', icon: BarChart3 }, // Add
  // ...
];
```

### Example: Creating a Reusable Component

1. **Create Component**
```javascript
// src/components/GlassCard.js
'use client';

import styles from './GlassCard.module.css';

export default function GlassCard({ title, children, onClick }) {
  return (
    <div className={styles.card} onClick={onClick}>
      {title && <h3 className={styles.title}>{title}</h3>}
      <div className={styles.content}>{children}</div>
    </div>
  );
}
```

2. **Style Component**
```css
/* src/components/GlassCard.module.css */
.card {
  background: linear-gradient(135deg, rgba(0, 255, 204, 0.05) 0%, rgba(168, 85, 247, 0.05) 100%);
  backdrop-filter: blur(20px);
  border: 1.5px solid rgba(0, 255, 204, 0.1);
  border-radius: 16px;
  padding: 24px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.card:hover {
  background: linear-gradient(135deg, rgba(0, 255, 204, 0.08) 0%, rgba(168, 85, 247, 0.08) 100%);
}

.title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 16px;
}

.content {
  /* Content styles */
}
```

3. **Use Component**
```javascript
import GlassCard from '@/components/GlassCard';

export default function MyPage() {
  return (
    <GlassCard title="My Card">
      <p>Your content here</p>
    </GlassCard>
  );
}
```

## Performance Optimization

### 1. Code Splitting
```javascript
// Dynamic import for heavy components
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('@/components/Heavy'), {
  loading: () => <p>Loading...</p>,
});
```

### 2. Image Optimization
```javascript
import Image from 'next/image';

export default function Logo() {
  return (
    <Image
      src="/lens-logo.png"
      alt="LENS"
      width={100}
      height={100}
      priority // Load immediately
    />
  );
}
```

### 3. Memoization
```javascript
'use client';

import { memo } from 'react';

const ExpensiveComponent = memo(({ data }) => (
  <div>{/* Memoized */}</div>
));

export default ExpensiveComponent;
```

## Testing Guidelines

### Component Testing Example
```javascript
// __tests__/ConsistencyMap.test.js
import { render, screen } from '@testing-library/react';
import ConsistencyMap from '@/components/ConsistencyMap';

describe('ConsistencyMap', () => {
  it('renders the component', () => {
    render(<ConsistencyMap />);
    expect(screen.getByText(/Consistency Map/i)).toBeInTheDocument();
  });
});
```

### E2E Testing
```javascript
// e2e/dashboard.spec.js
import { test, expect } from '@playwright/test';

test('dashboard loads and displays tasks', async ({ page }) => {
  await page.goto('http://localhost:3000/dashboard');
  const tasks = await page.locator('.taskItem');
  expect(tasks).toBeDefined();
});
```

## Common Patterns

### 1. Animated List
```javascript
<motion.div>
  {items.map((item, index) => (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ delay: index * 0.1 }}
    >
      {item.name}
    </motion.div>
  ))}
</motion.div>
```

### 2. Hover Scale Effect
```javascript
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  transition={{ type: 'spring', stiffness: 300 }}
>
  Click me
</motion.button>
```

### 3. Conditional Rendering
```javascript
{isLoading ? (
  <LoadingSpinner />
) : data ? (
  <DataDisplay data={data} />
) : (
  <EmptyState />
)}
```

## Debugging Tips

1. **React DevTools:** Chrome extension for component inspection
2. **Framer Motion DevTools:** Debug animations
3. **Browser DevTools Console:** Check for errors
4. **Network Tab:** Monitor API calls (future)
5. **Performance Tab:** Identify bottlenecks

## Scaling Considerations

### When to Add State Management
- Props drilling > 3 levels deep
- Global state needed across pages
- Complex UI state synchronization

### When to Create Custom Hooks
- Logic used in multiple components
- 50+ lines of component code
- Side effects management

### When to Extract Components
- Component file > 300 lines
- Same JSX pattern used 3+ times
- Distinct responsibility

## Security Considerations

1. **Never commit secrets:** Use `.env.local`
2. **Validate user input:** Sanitize in forms
3. **CORS headers:** Configure for API calls
4. **CSP headers:** Prevent XSS attacks
5. **Dependencies:** Regular `npm audit` checks

## Deployment Checklist

- [ ] All features tested in development
- [ ] No console errors or warnings
- [ ] Performance audit passed
- [ ] Mobile responsiveness verified
- [ ] Lighthouse score > 90
- [ ] Environment variables configured
- [ ] Build completes successfully
- [ ] No unused dependencies
- [ ] Code formatted with Prettier
- [ ] git commits are organized

---

Happy coding! 🧠✨

