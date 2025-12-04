import { motion } from 'framer-motion';
import './DesignSwitcher.css';

/**
 * DesignSwitcher Component
 * Master navigation for switching between design themes
 */

const DesignSwitcher = ({ currentDesign, onDesignChange }) => {
  const designs = [
    { id: 1, name: 'Neumorphic', subtitle: 'Soft & Tactile' },
    { id: 2, name: 'Editorial', subtitle: 'Magazine Style' },
    { id: 3, name: 'Bento', subtitle: 'Playful Modern' },
    { id: 4, name: 'Minimal', subtitle: 'Swiss Clean' },
  ];

  return (
    <div className="design-switcher">
      <div className="design-switcher-container">
        <div className="design-switcher-label">
          <span className="label-icon">🎨</span>
          <span>Design Forslag</span>
        </div>

        <div className="design-switcher-options">
          {designs.map((design) => (
            <motion.button
              key={design.id}
              className={`design-option ${currentDesign === design.id ? 'active' : ''}`}
              onClick={() => onDesignChange(design.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="design-number">{design.id}</span>
              <div className="design-info">
                <span className="design-name">{design.name}</span>
                <span className="design-subtitle">{design.subtitle}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DesignSwitcher;
