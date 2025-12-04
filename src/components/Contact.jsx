import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Facebook, Instagram, Send } from 'lucide-react';
import './Contact.css';

/**
 * Contact/CTA Section for Planmyday
 *
 * Features:
 * - Neumorphic design with subtle shadows
 * - Compact two-part layout: CTA + Contact form
 * - Framer Motion animations
 * - Floating label inputs with subtle inset shadows
 * - Responsive mobile-first design
 * - Proper section ID for navigation
 *
 * Usage:
 * <Contact />
 */

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [focused, setFocused] = useState({
    name: false,
    email: false,
    message: false
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFocus = (field) => {
    setFocused({ ...focused, [field]: true });
  };

  const handleBlur = (field) => {
    if (!formData[field]) {
      setFocused({ ...focused, [field]: false });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', message: '' });
    setFocused({ name: false, email: false, message: false });
  };

  const handleWaitlistClick = () => {
    console.log('Waitlist signup clicked');
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const floatingVariants = {
    initial: { y: 0, rotate: 0 },
    animate: {
      y: [-10, 10, -10],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'mathias@planmyday.dk',
      href: 'mailto:mathias@planmyday.dk'
    },
    {
      icon: Phone,
      label: 'Telefon',
      value: '+45 61 40 32 00',
      href: 'tel:+4561403200'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Vodskov, Denmark',
      href: null
    }
  ];

  const socialLinks = [
    {
      icon: Facebook,
      label: 'Facebook',
      href: '#',
      ariaLabel: 'Find os på Facebook'
    },
    {
      icon: Instagram,
      label: 'Instagram',
      href: '#',
      ariaLabel: 'Følg os på Instagram'
    }
  ];

  return (
    <section id="kontakt" className="contact-section">
      {/* CTA Section - More Compact */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="cta-container"
      >
        {/* Decorative floating elements */}
        <motion.div
          variants={floatingVariants}
          initial="initial"
          animate="animate"
          className="floating-element-1"
          aria-hidden="true"
        />
        <motion.div
          variants={floatingVariants}
          initial="initial"
          animate="animate"
          className="floating-element-2"
          style={{ animationDelay: '2s' }}
          aria-hidden="true"
        />

        {/* CTA Content */}
        <div className="cta-content">
          <motion.h2
            variants={itemVariants}
            className="cta-title"
          >
            Klar til at optimere din hverdag?
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="cta-subtitle"
          >
            Tilmeld dig ventelisten og vær blandt de første til at prøve Planmyday
          </motion.p>

          <motion.button
            variants={itemVariants}
            onClick={handleWaitlistClick}
            className="cta-button"
            whileHover={{
              scale: 1.03,
              boxShadow: '8px 8px 18px rgba(163, 177, 198, 0.5), -8px -8px 18px rgba(255, 255, 255, 0.9)'
            }}
            whileTap={{ scale: 0.97 }}
            aria-label="Tilmeld dig ventelisten"
          >
            <span className="cta-button-text">Tilmeld venteliste</span>
            <motion.div
              className="cta-button-shimmer"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.6 }}
              aria-hidden="true"
            />
          </motion.button>
        </div>
      </motion.div>

      {/* Contact Form Section */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="contact-container"
      >
        <div className="contact-grid">
          {/* Contact Form */}
          <motion.div
            variants={itemVariants}
            className="contact-form-wrapper"
          >
            {/* Form Header */}
            <div className="contact-form-header">
              <h3 className="contact-form-title">
                Kontakt os
              </h3>
              <p className="contact-form-subtitle">
                Har du spørgsmål? Vi er klar til at hjælpe
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="contact-form">
              {/* Name Input */}
              <div className="form-field">
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => handleFocus('name')}
                  onBlur={() => handleBlur('name')}
                  className="form-input"
                  required
                  aria-label="Navn"
                />
                <motion.label
                  htmlFor="name"
                  className="form-label"
                  initial={{ top: '50%', y: '-50%', fontSize: '16px' }}
                  animate={{
                    top: focused.name || formData.name ? '8px' : '50%',
                    y: focused.name || formData.name ? '0' : '-50%',
                    fontSize: focused.name || formData.name ? '12px' : '16px',
                    color: focused.name ? '#00b8b0' : '#6b7280'
                  }}
                >
                  Navn
                </motion.label>
              </div>

              {/* Email Input */}
              <div className="form-field">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => handleFocus('email')}
                  onBlur={() => handleBlur('email')}
                  className="form-input"
                  required
                  aria-label="Email"
                />
                <motion.label
                  htmlFor="email"
                  className="form-label"
                  initial={{ top: '50%', y: '-50%', fontSize: '16px' }}
                  animate={{
                    top: focused.email || formData.email ? '8px' : '50%',
                    y: focused.email || formData.email ? '0' : '-50%',
                    fontSize: focused.email || formData.email ? '12px' : '16px',
                    color: focused.email ? '#00b8b0' : '#6b7280'
                  }}
                >
                  Email
                </motion.label>
              </div>

              {/* Message Textarea */}
              <div className="form-field">
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => handleFocus('message')}
                  onBlur={() => handleBlur('message')}
                  rows="6"
                  className="form-textarea"
                  required
                  aria-label="Besked"
                />
                <motion.label
                  htmlFor="message"
                  className="form-label"
                  initial={{ top: '24px', fontSize: '16px' }}
                  animate={{
                    top: focused.message || formData.message ? '12px' : '24px',
                    fontSize: focused.message || formData.message ? '12px' : '16px',
                    color: focused.message ? '#00b8b0' : '#6b7280'
                  }}
                >
                  Besked
                </motion.label>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                className="form-submit"
                whileHover={{
                  scale: 1.02,
                  boxShadow: '8px 8px 18px rgba(163, 177, 198, 0.5), -8px -8px 18px rgba(255, 255, 255, 0.9)'
                }}
                whileTap={{ scale: 0.98 }}
                aria-label="Send besked"
              >
                <span className="form-submit-text">Send besked</span>
                <Send className="form-submit-icon" aria-hidden="true" />
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info Sidebar */}
          <motion.div
            variants={itemVariants}
            className="contact-sidebar"
          >
            {/* Contact Details */}
            <div className="contact-info-card">
              <h4 className="contact-info-title">
                Kontakt information
              </h4>

              <div className="contact-info-list">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={index}
                    className="contact-info-item"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="contact-info-icon-wrapper" aria-hidden="true">
                      <item.icon className="contact-info-icon" />
                    </div>
                    <div className="contact-info-content">
                      <p className="contact-info-label">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="contact-info-link">
                          {item.value}
                        </a>
                      ) : (
                        <p className="contact-info-value">{item.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <div className="social-links-divider">
                <p className="social-links-title">Følg os</p>
                <div className="social-links">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      aria-label={social.ariaLabel}
                      className="social-link"
                      whileHover={{
                        scale: 1.1,
                        boxShadow: '6px 6px 14px rgba(163, 177, 198, 0.4), -6px -6px 14px rgba(255, 255, 255, 0.9)'
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <social.icon className="social-link-icon" aria-hidden="true" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

            {/* Additional CTA Card */}
            <motion.div
              className="cta-card"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <p className="cta-card-title">
                Hurtig respons
              </p>
              <p className="cta-card-text">
                Vi svarer typisk inden for 24 timer
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
