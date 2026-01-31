import React from 'react';
import { motion } from 'framer-motion';

const UnderConstruction = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-white dark:bg-brand-midnight relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-logo/5 dark:bg-brand-logo/10 rounded-full blur-[120px] -z-10"
      />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Animated Icon Container */}
          <div className="flex justify-center mb-10">
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-2 border-dashed border-brand-logo/30 rounded-full scale-150"
              />
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-24 h-24 rounded-[2rem] bg-brand-logo dark:bg-white flex items-center justify-center shadow-xl shadow-brand-logo/20 dark:shadow-white/10"
              >
                <i className="fa-solid fa-hammer text-4xl text-white dark:text-brand-logo"></i>
              </motion.div>
            </div>
          </div>

          {/* Big Beautiful Text */}
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none">
              <span className="text-gray-900 dark:text-white block">It's Under</span>
              <span className="text-brand-logo block mt-2">Construction</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 dark:text-brand-cloud/60 font-medium max-w-2xl mx-auto leading-relaxed">
              We're polishing every pixel to bring you a world-class experience.
              <span className="block mt-2 font-bold text-gray-900 dark:text-brand-cloud">Come back later for something amazing.</span>
            </p>
          </div>

          {/* Minimalist Decoration */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100px" }}
            transition={{ delay: 0.5, duration: 1 }}
            className="h-1 bg-brand-logo mx-auto rounded-full"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default UnderConstruction;
