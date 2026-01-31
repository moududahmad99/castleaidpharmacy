import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ currentView, setView, isDarkMode }) => {
  const navItems = ['Home', 'Portfolio', 'About', 'Services', 'Refill', 'Contact'];
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer gap-2 group" onClick={() => setView('Home')}>
            <img
              src="/logo.png"
              alt="Castle Aid Pharmacy"
              className={`h-14 w-auto object-contain transition-all duration-500 group-hover:scale-105 ${isDarkMode ? 'brightness-0 invert opacity-90' : ''
                }`}
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-2 items-center">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => setView(item)}
                className={`relative px-4 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${currentView === item
                  ? 'text-primary-600 bg-primary-50 dark:bg-primary-900/20 dark:text-primary-400'
                  : 'text-gray-600 hover:text-primary-500 dark:text-gray-300 dark:hover:text-white'
                  }`}
              >
                {item}
                {currentView === item && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full border-2 border-primary-500/20 dark:border-primary-400/20"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button - Custom Morphing Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 dark:bg-white/5 text-gray-600 dark:text-gray-300 transition-colors group"
            >
              <div className="w-5 h-4 flex flex-col justify-between items-center relative overflow-hidden">
                <motion.span
                  animate={{
                    rotate: isMenuOpen ? 45 : 0,
                    y: isMenuOpen ? "0.45rem" : 0
                  }}
                  className="w-5 h-0.5 bg-current rounded-full origin-center"
                />
                <motion.span
                  animate={{
                    x: isMenuOpen ? 40 : 0,
                    opacity: isMenuOpen ? 0 : 1
                  }}
                  className="w-5 h-0.5 bg-brand-logo rounded-full"
                />
                <motion.span
                  animate={{
                    rotate: isMenuOpen ? -45 : 0,
                    y: isMenuOpen ? "-0.45rem" : 0
                  }}
                  className="w-5 h-0.5 bg-current rounded-full origin-center"
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Refined with Dark Mode Improvements */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, scale: 0.95 }}
            animate={{ opacity: 1, height: 'auto', scale: 1 }}
            exit={{ opacity: 0, height: 0, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="md:hidden absolute w-full bg-white/95 dark:bg-brand-midnight/95 backdrop-blur-2xl border-b border-gray-100 dark:border-white/5 shadow-2xl overflow-hidden z-40"
          >
            <div className="px-6 pt-4 pb-8 space-y-2">
              {navItems.map((item, idx) => (
                <motion.button
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => { setView(item); setIsMenuOpen(false); }}
                  className={`block w-full text-left px-5 py-4 rounded-2xl text-base font-bold transition-all
                    ${currentView === item
                      ? 'bg-brand-logo/10 text-brand-logo dark:bg-white/10 dark:text-white'
                      : 'text-gray-500 dark:text-brand-cloud/60 hover:bg-gray-50 dark:hover:bg-white/5 dark:hover:text-white'
                    }`}
                >
                  {item}
                </motion.button>
              ))}

              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                onClick={() => { setView('Contact'); setIsMenuOpen(false); }}
                className="w-full mt-4 py-5 bg-brand-logo hover:bg-brand-logo/90 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg shadow-brand-logo/20 transition-all active:scale-95"
              >
                Immediate Assistance
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
