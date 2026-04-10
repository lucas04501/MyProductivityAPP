/* Export confetti particles */
export const createConfettiParticles = (count = 20) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: 0,
    vx: (Math.random() - 0.5) * 8,
    vy: Math.random() * 6 + 2,
    rotation: Math.random() * 360,
    size: Math.random() * 6 + 2,
    color: Math.random() > 0.5 ? '#00ffcc' : '#a855f7',
  }));
};

export const animateConfetti = (particles, duration = 1500) => {
  const startTime = Date.now();
  
  const animate = () => {
    const elapsed = Date.now() - startTime;
    const progress = elapsed / duration;
    
    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  };
  
  requestAnimationFrame(animate);
};
