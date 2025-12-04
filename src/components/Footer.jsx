import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Linkedin } from 'lucide-react';
import './Footer.css';

/**
 * Footer Component - Neumorphic Design
 *
 * Usage:
 * import Footer from './components/Footer';
 * <Footer />
 *
 * Features:
 * - Responsive 4-column grid (stacks on mobile)
 * - Subtle neumorphism shadows
 * - Framer Motion entrance animations
 * - Hover effects on all interactive elements
 * - Danish language content
 * - Accessibility: semantic HTML, ARIA labels, keyboard navigation
 */

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    produkt: [
      { label: 'Funktioner', href: '#funktioner' },
      { label: 'Priser', href: '#priser' },
      { label: 'Roadmap', href: '#roadmap' },
      { label: 'Integrationer', href: '#integrationer' }
    ],
    virksomhed: [
      { label: 'Vores vision', href: '#vision' },
      { label: 'Blog', href: '/blog' },
      { label: 'Karriere', href: '/karriere' },
      { label: 'Kontakt', href: '#kontakt' }
    ],
    support: [
      { label: 'Hjælpecenter', href: '/hjaelp' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Affiliate', href: '/affiliate' },
      { label: 'Status', href: '/status' }
    ]
  };

  const appStoreLinks = [
    {
      label: 'App Store',
      href: '#',
      ariaLabel: 'Download på App Store'
    },
    {
      label: 'Google Play',
      href: '#',
      ariaLabel: 'Hent på Google Play'
    }
  ];

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', href: 'https://facebook.com/planmyday', ariaLabel: 'Besøg os på Facebook' },
    { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/planmyday', ariaLabel: 'Besøg os på Instagram' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/company/planmyday', ariaLabel: 'Besøg os på LinkedIn' }
  ];

  const legalLinks = [
    { label: 'Privatlivspolitik', href: '/privatlivspolitik' },
    { label: 'Vilkår', href: '/vilkaar' },
    { label: 'Cookiepolitik', href: '/cookiepolitik' }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut'
      }
    }
  };

  return (
    <footer
      className="footer"
      role="contentinfo"
    >
      <motion.div
        className="footer-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {/* Main Footer Grid */}
        <div className="footer-grid">
          {/* Column 1: Brand */}
          <motion.div variants={itemVariants}>
            <div className="footer-brand">
              <h2 className="footer-brand-name">
                Planmyday
              </h2>
              <p className="footer-brand-tagline">
                Fremtidens booking med AI
              </p>
            </div>

            {/* Social Icons */}
            <div
              className="footer-social"
              role="list"
              aria-label="Sociale medier"
            >
              {socialLinks.map(({ icon: Icon, label, href, ariaLabel }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={ariaLabel}
                  className="social-icon"
                  whileHover={{
                    boxShadow: 'inset 2px 2px 5px rgba(163, 177, 198, 0.4), inset -2px -2px 5px rgba(255, 255, 255, 0.8)',
                    color: '#00b8b0',
                    scale: 0.95
                  }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon size={20} strokeWidth={2} />
                </motion.a>
              ))}
            </div>

            {/* App Store Buttons */}
            <div className="footer-app-buttons" aria-label="Download app">
              {appStoreLinks.map((store) => (
                <motion.a
                  key={store.label}
                  href={store.href}
                  aria-label={store.ariaLabel}
                  className="app-store-button"
                  whileHover={{
                    boxShadow: 'inset 2px 2px 5px rgba(163, 177, 198, 0.4), inset -2px -2px 5px rgba(255, 255, 255, 0.8)',
                    scale: 0.98
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {store.label === 'App Store' ? (
                    <svg
                      className="app-icon"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                  ) : (
                    <svg
                      className="app-icon"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                    </svg>
                  )}
                  <div className="app-button-text">
                    <span className="app-button-label">
                      {store.label === 'App Store' ? 'Download på' : 'Hent på'}
                    </span>
                    <span className="app-button-store">{store.label}</span>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Column 2: Produkt */}
          <motion.div className="footer-column" variants={itemVariants}>
            <h3 className="footer-column-title">
              Produkt
            </h3>
            <nav className="footer-nav" aria-label="Produkt navigation">
              <ul>
                {footerLinks.produkt.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      className="footer-link"
                      whileHover={{ x: 4 }}
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* Column 3: Virksomhed */}
          <motion.div className="footer-column" variants={itemVariants}>
            <h3 className="footer-column-title">
              Virksomhed
            </h3>
            <nav className="footer-nav" aria-label="Virksomhed navigation">
              <ul>
                {footerLinks.virksomhed.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      className="footer-link"
                      whileHover={{ x: 4 }}
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* Column 4: Support */}
          <motion.div className="footer-column" variants={itemVariants}>
            <h3 className="footer-column-title">
              Support
            </h3>
            <nav className="footer-nav" aria-label="Support navigation">
              <ul>
                {footerLinks.support.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      className="footer-link"
                      whileHover={{ x: 4 }}
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        </div>

        {/* Neumorphic Divider */}
        <motion.div
          variants={itemVariants}
          className="footer-divider"
        >
          <div className="footer-divider-gradient" />
          <div className="footer-divider-highlight" />
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          variants={itemVariants}
          className="footer-bottom"
        >
          <p className="footer-copyright">
            &copy; {currentYear} Planmyday. Alle rettigheder forbeholdes.
          </p>

          <nav aria-label="Juridisk navigation">
            <ul className="footer-legal">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    className="footer-legal-link"
                    whileHover={{ color: '#00b8b0' }}
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </nav>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;

/**
 * Accessibility Checklist:
 * - [x] Semantic HTML (footer, nav elements)
 * - [x] ARIA labels for navigation regions
 * - [x] ARIA labels for social media links
 * - [x] Keyboard navigation support
 * - [x] Focus indicators on interactive elements
 * - [x] Sufficient color contrast (WCAG AA compliant)
 * - [x] Touch target size (min 44x44px for mobile)
 * - [x] Responsive design (mobile-first)
 *
 * Performance Considerations:
 * - Pure CSS instead of Tailwind utilities
 * - Framer Motion animations use GPU-accelerated properties (opacity, transform)
 * - Social icons from lucide-react (tree-shakeable)
 * - viewport prop prevents animations until in view
 * - No internal state - minimal re-renders
 *
 * Browser Compatibility:
 * - Modern browsers (Chrome, Firefox, Safari, Edge)
 * - Graceful degradation for older browsers
 *
 * Dependencies:
 * - framer-motion: ^10.x.x
 * - lucide-react: ^0.x.x
 * - React: ^18.x.x
 */
