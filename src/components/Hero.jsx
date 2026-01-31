import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
  {
    image: "https://images.unsplash.com/photo-1577368211130-4bbd0181ddf0?auto=format&fit=crop&q=80&w=1600",
    title: "Your Health, Our Priority",
    subtitle: "Experience modern pharmacy care with Castle Aid. Fast refills, expert advice, and a commitment to your well-being.",
    bgClass: "from-blue-500/20 to-purple-500/20"
  },
  {
    image: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=1600",
    title: "Modern & High-Tech Facilities",
    subtitle: "Visit our state-of-the-art pharmacy designed for efficiency, comfort, and precision.",
    bgClass: "from-primary-500/20 to-teal-500/20"
  },
  {
    image: "https://images.unsplash.com/photo-1579165466511-70e21ad1033d?auto=format&fit=crop&q=80&w=1600",
    title: "Precision & Personal Care",
    subtitle: "Our laboratory standards ensure every prescription is handled with the utmost accuracy and safety.",
    bgClass: "from-indigo-500/20 to-blue-500/20"
  }
];

const Hero = ({ setView }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000); // Slower interval for cinematic feel
    return () => clearInterval(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
  };

  // Floating Elements Config
  const floaters = [
    { icon: "fa-pills", top: "15%", left: "5%", size: "text-4xl", delay: 0, duration: 6 },
    { icon: "fa-hook", top: "65%", left: "12%", size: "text-3xl", delay: 1, duration: 8 },
    { icon: "fa-plus", top: "25%", left: "85%", size: "text-5xl", delay: 2, duration: 7 },
    { icon: "fa-circle-h", top: "75%", left: "78%", size: "text-4xl", delay: 0.5, duration: 9 },
  ];

  return (
    <div className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden min-h-[95vh] flex items-center bg-white dark:bg-brand-midnight">

      {/* Background Diagnostic Architecture */}
      <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
        style={{ backgroundImage: `radial-gradient(circle at 2px 2px, #0c2389 1px, transparent 0)`, backgroundSize: '40px 40px' }}
      />

      {/* Premium Background Atmos Orbs */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-brand-logo/20 dark:bg-brand-logo/30 rounded-full blur-[150px] -z-10 translate-x-1/3 -translate-y-1/3"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.08, 0.05] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-blue-500/20 dark:bg-blue-500/30 rounded-full blur-[120px] -z-10 -translate-x-1/3 translate-y-1/3"
      />

      {/* Floating Geometric Elements */}
      {floaters.map((f, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0.2, 0.4, 0.2],
            y: [0, -40, 0],
            rotate: [0, 15, -15, 0]
          }}
          transition={{
            duration: f.duration,
            repeat: Infinity,
            delay: f.delay,
            ease: "easeInOut"
          }}
          className={`absolute ${f.top} ${f.left} ${f.size} text-brand-logo/20 dark:text-white/10 hidden lg:block -z-5 pointer-events-none`}
          style={{ top: f.top, left: f.left }}
        >
          <i className={`fa-solid ${f.icon}`}></i>
        </motion.div>
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* Text Content Area */}
          <div className="relative">
            <AnimatePresence mode='wait'>
              <motion.div
                key={currentSlide}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="space-y-12"
              >
                <motion.div
                  variants={itemVariants}
                  className="inline-flex items-center px-6 py-2 rounded-full bg-brand-logo/5 dark:bg-white/5 border border-brand-logo/10 dark:border-white/10 backdrop-blur-sm shadow-sm"
                >
                  <span className="flex h-2 w-2 rounded-full bg-brand-logo mr-3 animate-pulse"></span>
                  <span className="text-xs font-black text-brand-logo dark:text-brand-cloud uppercase tracking-[0.3em]">Premium Clinical Excellence</span>
                </motion.div>

                <div className="overflow-hidden">
                  <motion.h1
                    variants={itemVariants}
                    className="text-5xl md:text-7xl font-black leading-[0.95] text-gray-900 dark:text-white tracking-tighter"
                  >
                    <span className="block">{slides[currentSlide].title.split(' ').slice(0, -1).join(' ')}</span>
                    <span className="text-gradient block mt-2 drop-shadow-sm">
                      {slides[currentSlide].title.split(' ').slice(-1)}
                    </span>
                  </motion.h1>
                </div>

                <motion.p
                  variants={itemVariants}
                  className="text-xl md:text-2xl text-gray-500 dark:text-brand-cloud/70 max-w-xl leading-relaxed font-medium"
                >
                  {slides[currentSlide].subtitle}
                </motion.p>

                <motion.div variants={itemVariants} className="flex flex-wrap gap-6 pt-4">
                  <button
                    onClick={() => setView('Refill')}
                    className="group relative px-12 py-6 bg-brand-logo text-white font-black rounded-[2rem] shadow-[0_30px_60px_-15px_rgba(12,35,137,0.4)] transition-all duration-500 hover:scale-105 active:scale-95 overflow-hidden"
                  >
                    <span className="relative z-10 uppercase tracking-widest text-xs"> Refill Prescription</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-shimmer" />
                  </button>
                  <button
                    onClick={() => setView('Contact')}
                    className="px-12 py-6 bg-white dark:bg-brand-charcoal text-gray-900 dark:text-white border border-gray-100 dark:border-white/5 font-black rounded-[2rem] hover:border-brand-logo/50 shadow-sm transition-all duration-300 uppercase tracking-widest text-xs"
                  >
                    Consult Pharmacist
                  </button>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Cinematic Visualization Area */}
          <div className="relative group">
            <AnimatePresence mode='wait'>
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 100, filter: "blur(20px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -100, filter: "blur(20px)" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10"
              >
                {/* Decorative Frames */}
                <div className="absolute -top-10 -right-10 w-40 h-40 border-t-4 border-r-4 border-brand-logo/20 rounded-tr-[4rem] -z-10 group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-1000" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 border-b-4 border-l-4 border-brand-logo/20 rounded-bl-[4rem] -z-10 group-hover:-translate-x-4 group-hover:translate-y-4 transition-transform duration-1000" />

                <div className="relative overflow-hidden rounded-[3.5rem] border-[16px] border-white dark:border-brand-midnight shadow-[0_80px_160px_-40px_rgba(0,0,0,0.3)] dark:shadow-[0_80px_160px_-40px_rgba(12,35,137,0.5)] aspect-[4/5] lg:aspect-square">
                  {/* Ken Burns Animated Image */}
                  <motion.img
                    key={slides[currentSlide].image}
                    initial={{ scale: 1.2, x: -20, y: -20 }}
                    animate={{ scale: 1, x: 0, y: 0 }}
                    transition={{ duration: 10, ease: "linear" }}
                    src={slides[currentSlide].image}
                    alt="Pharmacy Experience"
                    className="w-full h-full object-cover"
                  />

                  {/* Dynamic Glass Info Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="absolute bottom-8 left-8 right-8 p-8 rounded-[2.5rem] bg-black/40 dark:bg-brand-midnight/60 backdrop-blur-xl border border-white/20 shadow-2xl hidden md:block"
                  >
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-brand-logo flex items-center justify-center text-white shadow-lg">
                        <motion.i
                          animate={{ rotate: [0, 15, -15, 0] }}
                          transition={{ duration: 4, repeat: Infinity }}
                          className="fa-solid fa-hospital text-2xl"
                        ></motion.i>
                      </div>
                      <div>
                        <p className="text-xs font-black text-white/60 uppercase tracking-widest mb-1">Trusted Bronx Community</p>
                        <p className="text-3xl font-black text-white tracking-tighter italic">Excellence in Care</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Premium Pagination System */}
            <div className="absolute -bottom-20 left-0 right-0 flex justify-center lg:justify-start gap-3 px-4">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className="group relative py-4 focus:outline-none"
                  aria-label={`Go to slide ${idx + 1}`}
                >
                  <div className={`h-1.5 rounded-full transition-all duration-700 relative overflow-hidden ${idx === currentSlide ? 'bg-brand-logo w-16' : 'bg-gray-200 dark:bg-white/10 w-6 group-hover:bg-brand-logo/30'
                    }`}>
                    {idx === currentSlide && (
                      <motion.div
                        initial={{ left: "-100%" }}
                        animate={{ left: "100%" }}
                        transition={{ duration: 8, ease: "linear" }}
                        className="absolute inset-0 bg-white/40"
                      />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
