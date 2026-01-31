import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import Refill from './components/Refill';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Founder from './components/Founder'; // New Component

import Lenis from 'lenis';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [currentView, setView] = useState('Home');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark';
    }
    return false;
  });

  // Initialize Lenis for Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const renderView = () => {
    switch (currentView) {
      case 'Home': return <Home setView={setView} />;
      case 'About': return <About />;
      case 'Services': return <Services />;
      case 'Refill': return <Refill />;
      case 'Contact': return <Contact />;
      case 'Portfolio': return <Founder />;
      default: return <Home setView={setView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-brand-midnight text-gray-900 dark:text-brand-cloud selection:bg-primary-100 dark:selection:bg-primary-900/30">
      <Navbar currentView={currentView} setView={setView} isDarkMode={isDarkMode} />

      {/* Sticky Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-[60] p-3 pl-4 bg-white dark:bg-[#1e293b] border border-r-0 border-gray-200 dark:border-gray-800 rounded-l-2xl shadow-2xl hover:pl-6 transition-all duration-300 group overflow-hidden"
        aria-label="Toggle Dark Mode"
      >
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 group-hover:text-primary-500 transition-colors hidden sm:inline">
            {isDarkMode ? 'Light' : 'Dark'}
          </span>
          <div className="p-2 rounded-xl bg-gray-100 dark:bg-[#0b1120] text-gray-600 dark:text-yellow-400 group-hover:scale-110 transition-transform">
            {isDarkMode ? (
              <i className="fa-solid fa-sun text-lg"></i>
            ) : (
              <i className="fa-solid fa-moon text-lg"></i>
            )}
          </div>
        </div>
      </button>

      <main className="flex-grow pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer setView={setView} isDarkMode={isDarkMode} />
    </div>
  );
}

export default App;
