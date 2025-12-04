import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Building2, Clock, MapPin, Phone } from 'lucide-react';
import './Stats.css';

/**
 * AnimatedCounter - Counts up to target value when visible
 * @param {number} target - Final number to count to
 * @param {string} suffix - Text after number (e.g., "+", "%")
 * @param {number} duration - Animation duration in ms
 */
const AnimatedCounter = ({ target, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  useEffect(() => {
    if (inView && !hasAnimated) {
      setHasAnimated(true);
      let startTime;
      const targetNum = parseInt(target);

      const animate = (currentTime) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);

        // Easing function for smooth deceleration
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeOutQuart * targetNum));

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(targetNum);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [inView, target, duration, hasAnimated]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

/**
 * StatCard - Individual metric card with subtle neumorphic styling
 */
const StatCard = ({ icon: Icon, number, suffix, label, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{
        y: -8,
        transition: { duration: 0.3, ease: 'easeOut' },
      }}
      className="stat-card"
    >
      {/* Subtle accent gradient overlay on hover */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 0.04 }}
        className="stat-card-overlay"
      />

      <div className="stat-card-content">
        {/* Icon container with subtle neumorphic inset */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.15 + 0.2, duration: 0.5 }}
          className="stat-icon-container"
        >
          <Icon size={32} color="#00b8b0" strokeWidth={2} />
        </motion.div>

        {/* Animated number */}
        <div className="stat-number">
          <AnimatedCounter target={number} suffix={suffix} duration={2000} />
        </div>

        {/* Label */}
        <div className="stat-label">
          {label}
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Stats Component - Main statistics section
 * Displays 4 animated metric cards with subtle neumorphic styling
 *
 * Usage:
 * import Stats from './components/Stats';
 * <Stats />
 *
 * Dependencies:
 * npm install framer-motion react-intersection-observer lucide-react
 */
const Stats = () => {
  const stats = [
    {
      icon: Building2,
      number: 20,
      suffix: '+',
      label: 'Virksomheder',
    },
    {
      icon: Clock,
      number: 15,
      suffix: '+',
      label: 'Timer sparet/uge',
    },
    {
      icon: MapPin,
      number: 30,
      suffix: '%',
      label: 'Færre kilometer',
    },
    {
      icon: Phone,
      number: 50,
      suffix: '%',
      label: 'Færre opkald',
    },
  ];

  return (
    <section
      id="statistik"
      className="stats-section"
    >
      <div className="stats-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="stats-header"
        >
          <h2 className="stats-title">
            Resultater der taler for sig selv
          </h2>
          <p className="stats-subtitle">
            Se hvordan Planmyday hjælper virksomheder med at spare tid og ressourcer
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              icon={stat.icon}
              number={stat.number}
              suffix={stat.suffix}
              label={stat.label}
              index={index}
            />
          ))}
        </div>

        {/* CTA section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="stats-cta"
        >
          <motion.button
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{ scale: 0.98 }}
            className="stats-cta-button"
          >
            Prøv Planmyday gratis
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;

/**
 * ACCESSIBILITY CHECKLIST:
 * [x] Semantic HTML structure with section element
 * [x] Section ID for anchor navigation (id="statistik")
 * [x] Color contrast meets WCAG AA standards
 * [x] No reliance on color alone for information
 * [x] Keyboard accessible button with focus states
 * [x] Screen reader friendly text content
 * [x] Proper heading hierarchy
 *
 * PERFORMANCE OPTIMIZATIONS:
 * [x] useInView with triggerOnce to prevent re-animations
 * [x] RequestAnimationFrame for smooth counting
 * [x] CSS transforms for animations (GPU accelerated)
 * [x] Lazy viewport triggering (-100px margin)
 * [x] Optimized re-renders with hasAnimated state
 * [x] Pure CSS classes for better optimization
 *
 * RESPONSIVE DESIGN:
 * [x] Mobile-first approach with responsive grid
 * [x] Mobile: 1 column (default)
 * [x] Tablet: 2 columns (640px breakpoint)
 * [x] Desktop: 4 columns (1024px breakpoint)
 * [x] Consistent padding using CSS
 * [x] Cards have 32px (2rem) minimum padding
 *
 * CSS ARCHITECTURE:
 * [x] Semantic class names (.stats-section, .stat-card, etc.)
 * [x] Mobile-first responsive breakpoints
 * [x] Neumorphic shadows for depth
 * [x] Focus states for accessibility
 * [x] Organized by component hierarchy
 */
