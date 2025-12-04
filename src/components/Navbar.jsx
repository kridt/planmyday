import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Vores vision', href: '#vision' },
    { label: 'Funktioner', href: '#funktioner' },
    { label: 'Priser', href: '#priser' },
    { label: 'Roadmap', href: '#roadmap' },
    { label: 'Kontakt', href: '#kontakt' },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="navbar"
      style={{ backdropFilter: isScrolled ? 'blur(10px)' : 'none' }}
    >
      <motion.div
        animate={{ scale: isScrolled ? 0.98 : 1 }}
        transition={{ duration: 0.3 }}
        className="navbar-container"
        style={{
          boxShadow: '4px 4px 10px rgba(163, 177, 198, 0.5), -4px -4px 10px rgba(255, 255, 255, 0.9)',
        }}
      >
        <div className="navbar-content">
          {/* Logo */}
          <motion.a
            href="#"
            className="navbar-logo"
            whileHover={{ scale: 1.05 }}
          >
            Planmyday
          </motion.a>

          {/* Desktop Navigation */}
          <div className="nav-links">
            {navItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                className="nav-link"
                whileHover={{ y: -2 }}
              >
                {item.label}
              </motion.a>
            ))}

            <motion.a
              href="#kontakt"
              className="nav-cta"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Tilmeld venteliste
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className={`mobile-menu-btn ${isMobileMenuOpen ? 'mobile-menu-btn-open' : 'mobile-menu-btn-closed'}`}
            style={{
              boxShadow: isMobileMenuOpen
                ? 'inset 2px 2px 5px rgba(163, 177, 198, 0.5), inset -2px -2px 5px rgba(255, 255, 255, 0.8)'
                : '2px 2px 5px rgba(163, 177, 198, 0.5), -2px -2px 5px rgba(255, 255, 255, 0.8)',
            }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mobile-menu"
            >
              <div className="mobile-menu-content">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    className="mobile-nav-link"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </motion.a>
                ))}
                <motion.a
                  href="#kontakt"
                  className="mobile-nav-cta"
                  style={{ background: 'linear-gradient(135deg, #00b8b0 0%, #0ea5e9 100%)' }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Tilmeld venteliste
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.nav>
  );
};

export default Navbar;
