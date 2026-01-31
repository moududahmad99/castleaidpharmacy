import React from 'react';

import { motion } from 'framer-motion';

const Stats = () => (
  <div className="bg-white dark:bg-brand-midnight py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
        {[
          { label: 'Happy Patients', value: '10k+' },
          { label: 'Years Experience', value: '15+' },
          { label: 'Pharmacists', value: '8' },
          { label: 'Success Rate', value: '100%' },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.6 }}
            className="space-y-3"
          >
            <div className="text-4xl md:text-5xl font-black text-brand-logo dark:text-brand-cloud tracking-tighter">
              {stat.value}
            </div>
            <div className="text-xs font-black text-gray-400 dark:text-brand-steel uppercase tracking-[0.2em]">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

export default Stats;
