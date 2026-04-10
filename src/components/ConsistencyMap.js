'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import styles from './ConsistencyMap.module.css';

const generateMockData = () => {
  const weeks = 52;
  const daysPerWeek = 7;
  const data = [];
  
  for (let i = 0; i < weeks; i++) {
    for (let j = 0; j < daysPerWeek; j++) {
      const randomLevel = Math.floor(Math.random() * 5);
      data.push({
        id: `${i}-${j}`,
        level: randomLevel,
        date: new Date(Date.now() - (weeks * 7 - i * 7 - j) * 24 * 60 * 60 * 1000),
      });
    }
  }
  
  return data;
};

const getLevelColor = (level) => {
  const colors = [
    'rgba(255, 255, 255, 0.05)',
    'rgba(0, 255, 204, 0.2)',
    'rgba(0, 255, 204, 0.4)',
    'rgba(0, 255, 204, 0.6)',
    'rgba(0, 255, 204, 0.9)',
  ];
  return colors[level];
};

const getDoppamineLabel = (level) => {
  const labels = ['Rest', 'Low', 'Medium', 'High', 'PEAK'];
  return labels[level];
};

export default function ConsistencyMap() {
  const [hoveredId, setHoveredId] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const data = generateMockData();

  const handleMouseEnter = (e, cellId) => {
    setHoveredId(cellId);
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltipPos({
      x: rect.left + rect.width / 2,
      y: rect.top - 10,
    });
  };

  const weeks = Math.ceil(data.length / 7);

  return (
    <div className={styles.consistency}>
      <div className={styles.header}>
        <h3 className={styles.title}>Consistency Map</h3>
        <p className={styles.subtitle}>52-Week Neural Activity | Year of Focus</p>
      </div>

      <div className={styles.mapContainer}>
        <div className={styles.monthLabels}>
          {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(
            (month, i) => (
              <div
                key={month}
                className={styles.monthLabel}
                style={{ gridColumn: Math.ceil((i + 1) * (52 / 12)) }}
              >
                {month}
              </div>
            )
          )}
        </div>

        <div className={styles.legend}>
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <div
              key={level}
              className={styles.legendSquare}
              style={{ background: getLevelColor(level) }}
            />
          ))}
          <span>More</span>
        </div>

        <div className={styles.grid}>
          {Array.from({ length: 7 }).map((_, dayOfWeek) => (
            <div key={dayOfWeek} className={styles.column}>
              {data
                .filter((_, index) => index % 7 === dayOfWeek)
                .map((cell) => (
                  <motion.div
                    key={cell.id}
                    className={styles.cell}
                    style={{
                      background: getLevelColor(cell.level),
                      boxShadow: `0 0 ${8 + cell.level * 3}px ${
                        cell.level === 0
                          ? 'transparent'
                          : ['rgba(0, 255, 204, 0.1)', 'rgba(0, 255, 204, 0.2)', 'rgba(0, 255, 204, 0.3)', 'rgba(0, 255, 204, 0.5)'][cell.level - 1]
                      }`,
                    }}
                    onMouseEnter={(e) => handleMouseEnter(e, cell.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    whileHover={{
                      scale: 1.2,
                      boxShadow: `0 0 20px rgba(0, 255, 204, 0.8)`,
                    }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    {hoveredId === cell.id && (
                      <motion.div
                        className={styles.tooltip}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <p className={styles.tooltipDate}>
                          {cell.date.toLocaleDateString('en-US', {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </p>
                        <p className={styles.tooltipLevel}>
                          Dopamine Level: {getDoppamineLabel(cell.level)}
                        </p>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Current Streak</span>
          <span className={styles.statValue}>24 days</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.stat}>
          <span className={styles.statLabel}>Best Streak</span>
          <span className={styles.statValue}>89 days</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.stat}>
          <span className={styles.statLabel}>Total Focus Hours</span>
          <span className={styles.statValue}>1,240h</span>
        </div>
      </div>
    </div>
  );
}
