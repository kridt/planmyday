import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import './Hero.css';

/**
 * Hero Component - Premium landing section with neumorphic design
 *
 * Features:
 * - Neumorphism design with simplified shadows
 * - Subtle parallax floating elements
 * - Smooth staggered animations
 * - Polished dashboard mockup
 * - 120px top padding for fixed navbar
 *
 * Usage: <Hero />
 */

const Hero = () => {
  const containerRef = useRef(null);

  // Smooth mouse tracking for parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 30, stiffness: 120 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
        const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
        mouseX.set(x);
        mouseY.set(y);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Simplified floating elements
  const floatingElements = [
    { id: 1, size: 80, x: '8%', y: '20%', depth: 25, color: 'rgba(0, 184, 176, 0.04)' },
    { id: 2, size: 60, x: '88%', y: '30%', depth: 35, color: 'rgba(14, 165, 233, 0.04)' },
    { id: 3, size: 70, x: '12%', y: '75%', depth: 30, color: 'rgba(0, 184, 176, 0.05)' },
    { id: 4, size: 50, x: '85%', y: '80%', depth: 40, color: 'rgba(14, 165, 233, 0.05)' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  return (
    <div ref={containerRef} className="hero">
      {/* Floating background elements */}
      {floatingElements.map((element, index) => {
        const offsetX = useTransform(mouseXSpring, [-1, 1], [-element.depth, element.depth]);
        const offsetY = useTransform(mouseYSpring, [-1, 1], [-element.depth, element.depth]);

        return (
          <motion.div
            key={element.id}
            className="floating-element float-animation"
            style={{
              width: element.size,
              height: element.size,
              left: element.x,
              top: element.y,
              backgroundColor: element.color,
              boxShadow: element.id % 2 === 0
                ? '4px 4px 8px rgba(163, 177, 198, 0.2), -4px -4px 8px rgba(255, 255, 255, 0.3)'
                : 'inset 3px 3px 6px rgba(163, 177, 198, 0.15), inset -3px -3px 6px rgba(255, 255, 255, 0.3)',
              x: offsetX,
              y: offsetY,
              animationDelay: `${index * 0.6}s`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        );
      })}

      {/* Main content */}
      <motion.div
        className="hero-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="hero-grid">
          {/* Left column - Text content */}
          <div className="hero-content">
            <div className="hero-content-inner">
              {/* Badge */}
              <motion.div variants={itemVariants}>
                <div className="hero-badge neu-button">
                  <span className="hero-badge-dot" />
                  AI-drevet ruteplanlægning
                </div>
              </motion.div>

              {/* Main headline */}
              <motion.h1
                variants={itemVariants}
                className="hero-title"
              >
                Din dag,{' '}
                <span className="gradient-text">perfekt planlagt</span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                variants={itemVariants}
                className="hero-subtitle"
              >
                Vores AI automatiserer ruter og opgaver, så du kan fokusere på det der betyder mest
              </motion.p>

              {/* CTA buttons */}
              <motion.div
                variants={itemVariants}
                className="hero-cta-group"
              >
                <button className="hero-cta-primary neu-button pulse-glow">
                  <span className="hero-cta-primary-text">Tilmeld venteliste</span>
                  <div className="hero-cta-primary-overlay" />
                </button>

                <button className="hero-cta-secondary neu-button">
                  <span className="hero-cta-secondary-inner">
                    Se hvordan det virker
                    <svg className="hero-cta-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </span>
                </button>
              </motion.div>

              {/* App Store Download Buttons */}
              <motion.div
                variants={itemVariants}
                className="hero-app-store-group"
              >
                <a href="#" className="hero-app-store-button neu-button">
                  <svg className="hero-app-store-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                  <div className="hero-app-store-text">
                    <span className="hero-app-store-label">Download on</span>
                    <span className="hero-app-store-name">App Store</span>
                  </div>
                </a>

                <a href="#" className="hero-app-store-button neu-button">
                  <svg className="hero-app-store-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                  </svg>
                  <div className="hero-app-store-text">
                    <span className="hero-app-store-label">GET IT ON</span>
                    <span className="hero-app-store-name">Google Play</span>
                  </div>
                </a>
              </motion.div>

              {/* Social proof */}
              <motion.div
                variants={itemVariants}
                className="hero-social-proof"
              >
                <div className="hero-avatars">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="hero-avatar neu-sm"
                      style={{
                        background: `linear-gradient(135deg, ${i % 2 === 0 ? 'var(--accent-primary, #00b8b0)' : 'var(--accent-secondary, #0ea5e9)'} 0%, ${i % 2 === 0 ? 'var(--accent-secondary, #0ea5e9)' : 'var(--accent-primary, #00b8b0)'} 100%)`,
                      }}
                    />
                  ))}
                </div>
                <div className="hero-social-proof-text">
                  <span className="gradient-text" style={{ fontWeight: 600 }}>500+</span> virksomheder på ventelisten
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right column - Dashboard mockup */}
          <motion.div
            variants={itemVariants}
            className="hero-mockup"
            style={{
              x: useTransform(mouseXSpring, [-1, 1], [-15, 15]),
              y: useTransform(mouseYSpring, [-1, 1], [-15, 15]),
            }}
          >
            <DashboardMockup />
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="hero-bottom-fade" />
    </div>
  );
};

/**
 * Dashboard Mockup - Polished calendar/route planning interface
 */
const DashboardMockup = () => {
  return (
    <motion.div
      className="dashboard-mockup neu-md"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="dashboard-header">
        <div className="dashboard-dots">
          <div className="dashboard-dot dashboard-dot-red" />
          <div className="dashboard-dot dashboard-dot-yellow" />
          <div className="dashboard-dot dashboard-dot-green" />
        </div>
        <div className="dashboard-badge neu-inset">
          Live Preview
        </div>
      </div>

      {/* Calendar view */}
      <div className="dashboard-content">
        {/* Date header */}
        <div className="dashboard-date-header">
          <div className="dashboard-date-button neu-button">
            I dag - Mandag 4. Dec
          </div>
          <div className="dashboard-nav-buttons">
            <div className="dashboard-nav-button neu-button">
              <svg className="dashboard-nav-icon" fill="none" stroke="var(--accent-secondary, #0ea5e9)" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </div>
            <div className="dashboard-nav-button neu-button">
              <svg className="dashboard-nav-icon" fill="none" stroke="var(--accent-secondary, #0ea5e9)" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Route cards */}
        {[
          { time: '08:00', location: 'Vesterbrogade 123', status: '#10b981' },
          { time: '10:30', location: 'Nørrebrogade 45', status: '#0ea5e9' },
          { time: '13:00', location: 'Amagerbrogade 78', status: '#00b8b0', delay: '+15 min' },
        ].map((route, index) => (
          <motion.div
            key={index}
            className="dashboard-route-card neu-sm"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
          >
            <div
              className="dashboard-route-status"
              style={{ background: route.status }}
            />

            <div className="dashboard-route-content">
              <div className="dashboard-route-info">
                <div className="dashboard-route-time">
                  {route.time}
                </div>
                <div className="dashboard-route-details">
                  <div className="dashboard-route-location">
                    {route.location}
                  </div>
                  {route.delay && (
                    <div className="dashboard-route-delay">
                      Forsinkelse: {route.delay}
                    </div>
                  )}
                </div>
              </div>

              <div className="dashboard-route-icon-container neu-inset">
                <svg className="dashboard-route-icon" fill="none" stroke={route.status} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Stats footer */}
      <div className="dashboard-stats">
        {[
          { label: 'Ruter', value: '12', icon: 'M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7' },
          { label: 'Km', value: '84', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
          { label: 'Tid', value: '6.5t', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
        ].map((stat, index) => (
          <div key={index} className="dashboard-stat-card neu-inset">
            <div className="dashboard-stat-icon-container">
              <svg className="dashboard-stat-icon" fill="none" stroke="var(--accent-secondary, #0ea5e9)" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} />
              </svg>
            </div>
            <div className="dashboard-stat-value gradient-text">{stat.value}</div>
            <div className="dashboard-stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Floating AI badge */}
      <motion.div
        className="dashboard-ai-badge neu-sm"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="dashboard-ai-badge-content">
          <svg className="dashboard-ai-icon" fill="currentColor" viewBox="0 0 20 20">
            <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
          </svg>
          AI Optimeret
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Hero;
