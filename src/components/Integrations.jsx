import React from 'react';
import { motion } from 'framer-motion';
import './Integrations.css';

/**
 * Integrations Component
 * Displays partner/integration logos with neumorphic cards
 *
 * Features:
 * - Responsive grid layout (wraps on mobile)
 * - Grayscale to color on hover
 * - Framer Motion scroll animations
 * - Neumorphic card design
 * - "Coming soon" badges
 *
 * Usage:
 * <Integrations />
 */

const Integrations = () => {
  const integrations = [
    {
      id: 1,
      name: 'Google Calendar',
      logo: '/images/Calendar.webp',
      comingSoon: false,
      alt: 'Google Calendar logo'
    },
    {
      id: 2,
      name: 'Dinero',
      logo: '/images/dinero-logo.png',
      comingSoon: true,
      alt: 'Dinero accounting software logo'
    },
    {
      id: 3,
      name: 'e-conomic',
      logo: '/images/e-conomic_primary_logo_pos_rgb.png',
      comingSoon: true,
      alt: 'e-conomic accounting logo'
    }
  ];

  // Container animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  // Individual card animation variants
  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  return (
    <section id="integrationer" className="integrations-section">
      <div className="integrations-container">
        {/* Header */}
        <motion.div
          className="integrations-header"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="integrations-title">Integrationer</h2>
          <p className="integrations-subtitle">
            Forbind med dine eksisterende systemer
          </p>
        </motion.div>

        {/* Integration Cards Grid */}
        <motion.div
          className="integrations-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {integrations.map((integration) => (
            <motion.div
              key={integration.id}
              className="integration-card"
              variants={cardVariants}
              whileHover={{
                y: -8,
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Coming Soon Badge */}
              {integration.comingSoon && (
                <div className="coming-soon-badge">
                  Kommer snart
                </div>
              )}

              {/* Logo Container */}
              <div className="logo-container">
                <img
                  src={integration.logo}
                  alt={integration.alt}
                  className="integration-logo"
                  loading="lazy"
                />
              </div>

              {/* Integration Name */}
              <h3 className="integration-name">{integration.name}</h3>
            </motion.div>
          ))}
        </motion.div>

        {/* Optional: Add more integrations text */}
        <motion.div
          className="integrations-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <p className="footer-text">
            Flere integrationer kommer løbende
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Integrations;
