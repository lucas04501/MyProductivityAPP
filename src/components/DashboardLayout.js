'use client';

import { motion } from 'framer-motion';
import { Home, Zap, BarChart3, Settings, LogOut } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './DashboardLayout.module.css';

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', href: '/dashboard', icon: Home },
  { id: 'tasks', label: 'Quick Tasks', href: '/dashboard', icon: Zap },
  { id: 'analytics', label: 'Analytics', href: '/dashboard', icon: BarChart3 },
  { id: 'settings', label: 'Settings', href: '/dashboard', icon: Settings },
];

export default function DashboardLayout({ children }) {
  const pathname = usePathname();

  return (
    <div className={styles.layoutContainer}>
      {/* Sidebar */}
      <motion.aside
        className={styles.sidebar}
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className={styles.sidebarContent}>
          {/* Logo */}
          <motion.div
            className={styles.logo}
            whileHover={{ scale: 1.05 }}
          >
            <span className={styles.logoText}>LENS</span>
          </motion.div>

          {/* Navigation */}
          <nav className={styles.nav}>
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link key={item.id} href={item.href}>
                  <motion.div
                    className={`${styles.navItem} ${isActive ? styles.active : ''}`}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Icon size={20} />
                    <span className={styles.navLabel}>{item.label}</span>
                    {isActive && (
                      <motion.div
                        className={styles.borderBeam}
                        layoutId="borderBeam"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </motion.div>
                </Link>
              );
            })}
          </nav>

          {/* User Profile */}
          <motion.div
            className={styles.userProfile}
            whileHover={{ background: 'rgba(0, 255, 204, 0.08)' }}
          >
            <div className={styles.avatarPlaceholder} />
            <div className={styles.userInfo}>
              <p className={styles.userName}>Engineer</p>
              <p className={styles.userStatus}>Level 12 Neural</p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Actions */}
        <motion.button
          className={styles.logoutBtn}
          whileHover={{ background: 'rgba(168, 85, 247, 0.1)' }}
          whileTap={{ scale: 0.95 }}
        >
          <LogOut size={18} />
          <span>Disconnect</span>
        </motion.button>
      </motion.aside>

      {/* Main Content */}
      <main className={styles.mainContent}>
        {children}
      </main>

      {/* Mobile Bottom Dock */}
      <motion.div
        className={styles.bottomDock}
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <nav className={styles.dockNav}>
          {navigationItems.slice(0, 3).map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.id} href={item.href}>
                <motion.div
                  className={styles.dockItem}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon size={24} />
                </motion.div>
              </Link>
            );
          })}
        </nav>
      </motion.div>
    </div>
  );
}
