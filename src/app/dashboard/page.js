'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Trash2, Plus, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import ConsistencyMap from '@/components/ConsistencyMap';
import DashboardLayout from '@/components/DashboardLayout';
import styles from './dashboard.module.css';

const StatCard = ({ label, value, icon: Icon, color, delay }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const targetValue = parseInt(value.toString().replace(/\D/g, '')) || 0;
    const duration = 1000;
    const startTime = Date.now();

    const animate = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      setDisplayValue(Math.floor(progress * targetValue));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(targetValue);
      }
    };

    requestAnimationFrame(animate);
  }, [value]);

  return (
    <motion.div
      className={styles.statCard}
      style={{ borderColor: `${color}30` }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{
        boxShadow: `0 0 30px ${color}40`,
      }}
    >
      <div className={styles.cardHeader}>
        <span className={styles.cardLabel}>{label}</span>
        <Icon size={20} style={{ color }} />
      </div>
      <motion.div
        className={styles.cardValue}
        style={{ color }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: delay + 0.2, type: 'spring', stiffness: 100 }}
      >
        {displayValue}
      </motion.div>
      <div className={styles.cardGlow} style={{ background: color }} />
    </motion.div>
  );
};

const TaskItem = ({ task, onToggle, onDelete }) => {
  const [confetti, setConfetti] = useState([]);

  const handleToggle = () => {
    if (!task.completed) {
      // Generate confetti particles
      const particles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100 - 50,
        y: Math.random() * -200,
        angle: Math.random() * 360,
      }));
      setConfetti(particles);
      
      setTimeout(() => setConfetti([]), 1500);
    }
    onToggle(task.id);
  };

  return (
    <motion.div
      className={`${styles.taskItem} ${task.completed ? styles.completed : ''}`}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      whileHover={{ x: 4 }}
    >
      <motion.button
        className={styles.taskCheckbox}
        onClick={handleToggle}
        whileTap={{ scale: 0.9 }}
      >
        {task.completed ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <CheckCircle2 size={24} />
          </motion.div>
        ) : (
          <Circle size={24} />
        )}
      </motion.button>

      <div className={styles.taskContent}>
        <p className={styles.taskTitle}>{task.title}</p>
        <p className={styles.taskDescription}>{task.description}</p>
        <div className={styles.taskMeta}>
          <span className={styles.taskPriority}>{task.priority}</span>
          <span className={styles.taskTime}>{task.estimatedTime}</span>
        </div>
      </div>

      <motion.button
        className={styles.taskDelete}
        onClick={() => onDelete(task.id)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Trash2 size={18} />
      </motion.button>

      {/* Confetti effect */}
      <div className={styles.confettiContainer}>
        {confetti.map((particle) => (
          <motion.div
            key={particle.id}
            className={styles.confettiParticle}
            initial={{
              x: 0,
              y: 0,
              opacity: 1,
              scale: 1,
            }}
            animate={{
              x: particle.x,
              y: particle.y,
              opacity: 0,
              scale: 0,
              rotate: Math.random() * 720,
            }}
            transition={{
              duration: 1.5,
              ease: 'easeOut',
            }}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default function Dashboard() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Implement Neural API',
      description: 'Build core API endpoints for LENS system',
      priority: 'HIGH',
      estimatedTime: '4h',
      completed: false,
    },
    {
      id: 2,
      title: 'Design UI Components',
      description: 'Create glassmorphism components with Framer Motion',
      priority: 'HIGH',
      estimatedTime: '6h',
      completed: false,
    },
    {
      id: 3,
      title: 'Setup Database',
      description: 'Configure MongoDB and authentication layer',
      priority: 'MEDIUM',
      estimatedTime: '3h',
      completed: false,
    },
    {
      id: 4,
      title: 'Deploy to Production',
      description: 'Setup CI/CD pipeline and deploy to Vercel',
      priority: 'MEDIUM',
      estimatedTime: '2h',
      completed: false,
    },
    {
      id: 5,
      title: 'Code Review',
      description: 'Review PR and provide feedback to team',
      priority: 'HIGH',
      estimatedTime: '1.5h',
      completed: false,
    },
  ]);

  const handleToggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleAddTask = () => {
    const newTask = {
      id: Math.max(...tasks.map(t => t.id), 0) + 1,
      title: 'New Task',
      description: 'Add your task description here',
      priority: 'MEDIUM',
      estimatedTime: '2h',
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;

  return (
    <DashboardLayout>
      <div className={styles.dashboardContainer}>
        {/* Header */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h1 className={styles.title}>Command Center</h1>
            <p className={styles.subtitle}>Welcome back, Neural Engineer. Status: ACTIVE</p>
          </div>
          <div className={styles.headerBadge}>
            <Zap size={18} style={{ color: '#00ffcc' }} />
            <span>Neural Mode</span>
          </div>
        </motion.div>

        {/* Stat Cards */}
        <div className={styles.statsGrid}>
          <StatCard label="Neural Level" value="12" color="#00ffcc" delay={0} icon={Zap} />
          <StatCard label="Focus Streak" value="24 days" color="#a855f7" delay={0.1} icon={Zap} />
          <StatCard label="XP Today" value="2,450" color="#00ffcc" delay={0.2} icon={Zap} />
        </div>

        {/* Consistency Map */}
        <ConsistencyMap />

        {/* Neural Tasks Section */}
        <motion.div
          className={styles.tasksSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <div className={styles.tasksHeader}>
            <div>
              <h2 className={styles.tasksTitle}>Neural Tasks</h2>
              <p className={styles.tasksSubtitle}>
                {completedCount} of {totalTasks} completed on your neural agenda
              </p>
            </div>
            <motion.button
              className={styles.addTaskBtn}
              onClick={handleAddTask}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus size={20} />
              Add Task
            </motion.button>
          </div>

          {/* Progress Bar */}
          <div className={styles.progressContainer}>
            <div className={styles.progressBg}>
              <motion.div
                className={styles.progressFill}
                initial={{ width: 0 }}
                animate={{ width: `${(completedCount / totalTasks) * 100}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            </div>
            <span className={styles.progressText}>
              {Math.round((completedCount / totalTasks) * 100)}% Complete
            </span>
          </div>

          {/* Tasks List */}
          <div className={styles.tasksList}>
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={handleToggleTask}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>

          {tasks.length === 0 && (
            <motion.div
              className={styles.emptyState}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Zap size={48} style={{ color: 'rgba(0, 255, 204, 0.3)' }} />
              <p>All tasks completed! You're in the neural zone.</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
