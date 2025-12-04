import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import './Pricing.css';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const pricingTiers = [
    {
      name: 'Kickstart',
      price: { monthly: 0, annual: 0 },
      displayPrice: 'Gratis',
      features: ['Alle funktioner', '1 medarbejder', 'Op til 10 bookinger/måned'],
      cta: 'Kom i gang',
      popular: false,
    },
    {
      name: 'Grundpakke',
      price: { monthly: 179, annual: 161 },
      subtitle: 'pr. medarbejder',
      features: ['Ubegrænset bookinger', 'Live tracking', 'SMS & email notifikationer', 'Ruteoptimering', 'CRM system'],
      cta: 'Vælg Grundpakke',
      popular: true,
    },
    {
      name: 'Vækstpakke',
      price: { monthly: 249, annual: 224 },
      subtitle: 'pr. medarbejder',
      features: ['Alt i Grundpakke', 'AI booking forslag', 'AI-drevet ruteoptimering', 'Automatisk medarbejdermatch', 'Prioriteret support'],
      cta: 'Vælg Vækstpakke',
      popular: false,
    },
    {
      name: 'Enterprise',
      price: { monthly: null, annual: null },
      displayPrice: 'Kontakt os',
      features: ['Skræddersyet løsning', 'Dedikeret support', 'API adgang', 'Custom integrationer'],
      cta: 'Kontakt salg',
      popular: false,
    },
  ];

  return (
    <section id="priser" className="pricing-section">
      <div className="pricing-container">
        {/* Header */}
        <motion.div
          className="pricing-header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="pricing-title">
            Enkle og gennemsigtige priser
          </h2>
          <p className="pricing-subtitle">
            Vælg den plan der passer til din virksomhed
          </p>

          {/* Billing Toggle */}
          <div className="pricing-toggle">
            <span className={`toggle-label ${!isAnnual ? 'active' : ''}`}>
              Månedlig
            </span>
            <button
              className="toggle-switch"
              onClick={() => setIsAnnual(!isAnnual)}
            >
              <motion.div
                className="toggle-knob"
                animate={{ x: isAnnual ? 24 : 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </button>
            <span className={`toggle-label ${isAnnual ? 'active' : ''}`}>
              Årlig
              <span className="toggle-badge">
                spar 10%
              </span>
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="pricing-grid">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className={`pricing-card ${tier.popular ? 'pricing-card-popular' : ''}`}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="pricing-badge">
                  <Sparkles size={12} />
                  Mest populær
                </div>
              )}

              {/* Tier Name */}
              <h3 className="pricing-tier-name">
                {tier.name}
              </h3>

              {/* Price */}
              <div className="pricing-price-container">
                {tier.displayPrice ? (
                  <span className="pricing-price">
                    {tier.displayPrice}
                  </span>
                ) : (
                  <>
                    <span className="pricing-price">
                      {isAnnual ? tier.price.annual : tier.price.monthly} kr
                    </span>
                    <span className="pricing-price-suffix">/md</span>
                    {tier.subtitle && (
                      <p className="pricing-price-subtitle">{tier.subtitle}</p>
                    )}
                  </>
                )}
              </div>

              {/* Features */}
              <ul className="pricing-features">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="pricing-feature">
                    <div className="pricing-feature-icon">
                      <Check size={12} />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`pricing-cta ${tier.popular ? 'pricing-cta-popular' : ''}`}
              >
                {tier.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
