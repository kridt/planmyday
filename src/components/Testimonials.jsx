import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import './Testimonials.css';

/**
 * Testimonials Section Component
 *
 * Features:
 * - Neumorphism design with subtle shadows
 * - Scroll-triggered animations with Framer Motion
 * - Responsive grid layout (1 col mobile, 2 col tablet, 3 col desktop)
 * - Hover effects with subtle lift
 * - Star ratings and avatar initials
 * - 32px minimum padding for better spacing
 *
 * Usage:
 * <Testimonials />
 */

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Martin Jensen",
      company: "Rengøringsservice Aarhus",
      role: "Indehaver",
      quote: "Planmyday har sparet os mindst 10 timer om ugen på ruteplanlægning. Kunderne elsker at de kan se hvornår vi ankommer.",
      initials: "MJ",
      rating: 5
    },
    {
      id: 2,
      name: "Louise Andersen",
      company: "VinduePuds Pro",
      role: "Driftschef",
      quote: "Live tracking funktionen har revolutioneret vores kundeservice. Vi får langt færre opkald om hvornår vi kommer.",
      initials: "LA",
      rating: 5
    },
    {
      id: 3,
      name: "Thomas Nielsen",
      company: "Kloakmester Nielsen",
      role: "Selvstændig",
      quote: "Som selvstændig er det guld værd at have styr på alt fra booking til fakturering i ét system.",
      initials: "TN",
      rating: 5
    }
  ];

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

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const cardStyle = {
    backgroundColor: '#e8f0f8',
    boxShadow: '6px 6px 14px rgba(163, 177, 198, 0.4), -6px -6px 14px rgba(255, 255, 255, 0.8)'
  };

  const cardHoverStyle = {
    boxShadow: '8px 8px 18px rgba(163, 177, 198, 0.45), -8px -8px 18px rgba(255, 255, 255, 0.9)'
  };

  return (
    <section
      id="kunder"
      className="testimonials-section"
    >
      <div className="testimonials-container">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="testimonials-header"
        >
          <h2 className="testimonials-title">
            Hvad vores kunder siger
          </h2>
          <div className="testimonials-divider" />
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="testimonials-grid"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={cardVariants}
              whileHover={{
                y: -8,
                ...cardHoverStyle,
                transition: { duration: 0.3 }
              }}
              className="testimonial-card"
              style={cardStyle}
            >
              {/* Quote Icon */}
              <div className="testimonial-quote-icon">
                <Quote
                  size={40}
                  strokeWidth={1.5}
                  style={{ color: '#00b8b0' }}
                />
              </div>

              {/* Quote Text */}
              <p className="testimonial-quote">
                "{testimonial.quote}"
              </p>

              {/* Star Rating */}
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, index) => (
                  <Star
                    key={index}
                    size={20}
                    fill="#00b8b0"
                    strokeWidth={0}
                    style={{ color: '#00b8b0' }}
                  />
                ))}
              </div>

              {/* Author Info */}
              <div className="testimonial-author">
                {/* Avatar with Initials */}
                <div
                  className="testimonial-avatar"
                  style={{
                    backgroundColor: '#00b8b0',
                    boxShadow: '3px 3px 6px rgba(163, 177, 198, 0.4), -3px -3px 6px rgba(255, 255, 255, 0.8)'
                  }}
                >
                  {testimonial.initials}
                </div>

                {/* Name and Company */}
                <div className="testimonial-author-info">
                  <h4 className="testimonial-author-name">
                    {testimonial.name}
                  </h4>
                  <p className="testimonial-author-role" style={{ color: '#00b8b0' }}>
                    {testimonial.role}
                  </p>
                  <p className="testimonial-author-company">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
