'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import styles from './landing.module.css';

const ScanningLight = () => (
  <motion.div
    className={styles.scanningLight}
    animate={{
      x: [-400, 400],
      opacity: [0, 0.5, 0],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  />
);

export default function Landing() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [particlePositions, setParticlePositions] = useState([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Generate particle positions only on client to avoid hydration mismatch
    setParticlePositions([...Array(5)].map(() => Math.random() * 100));
    setIsMounted(true);
  }, []);

  const handleInitiate = async () => {
    setIsLoading(true);
    
    // Simulate neural link activation
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    router.push('/dashboard');
  };

  return (
    <div className={styles.landingContainer}>
      {/* Animated background elements */}
      <div className={styles.orbs}>
        <motion.div
          className={styles.orbAqua}
          animate={{
            y: [0, -50, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className={styles.orbPurple}
          animate={{
            y: [0, 50, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Main content */}
      <motion.div
        className={styles.content}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className={styles.logoSection}>
          <motion.div
            className={styles.logoContainer}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            <h1 className={styles.logo}>LENS</h1>
            <ScanningLight />
          </motion.div>

          <motion.p
            className={styles.tagline}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Neural Neon Noir
          </motion.p>

          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Dopamine-Fueled Productivity System for Software Engineers
          </motion.p>
        </div>

        <motion.button
          className={styles.ctaButton}
          onClick={handleInitiate}
          disabled={isLoading}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className={styles.buttonText}>
            {isLoading ? 'Activating Neural Link...' : 'Initiate Neural Link'}
          </span>
          {!isLoading && (
            <motion.span
              className={styles.buttonGlow}
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          )}
        </motion.button>

        <motion.div
          className={styles.stats}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Dopamine Hits</span>
            <span className={styles.statValue}>∞</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Productivity</span>
            <span className={styles.statValue}>πr²</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Neural Sync</span>
            <span className={styles.statValue}>100%</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating particles */}
      {isMounted && (
        <div className={styles.particlesContainer}>
          {particlePositions.map((position, i) => (
            <motion.div
              key={i}
              className={styles.particle}
              animate={{
                y: [0, -300, -600],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.5,
              }}
              style={{
                left: `${position}%`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
