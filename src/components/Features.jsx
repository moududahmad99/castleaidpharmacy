import React from 'react';
import Section from './Section';

import { motion } from 'framer-motion';

const featureData = [
  { icon: "fa-lock", title: "Secure & Private", desc: "Your health records are protected with industry-leading encryption and HIPAA compliance." },
  { icon: "fa-bolt", title: "Rapid Refills", desc: "Experience the fastest refill turnaround in the Bronx, usually ready in under 5 minutes." },
  { icon: "fa-hand-heart", title: "Compassionate Care", desc: "We provide personalized attention that big-box chain pharmacies simply cannot match." },
];

const Features = () => (
  <section className="py-24 bg-gray-50 dark:bg-brand-midnight relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-black mb-4 text-gray-900 dark:text-white tracking-tight"
        >
          The <span className="text-gradient">Castle Aid</span> Standard
        </motion.h2>
        <p className="text-lg text-gray-500 dark:text-brand-cloud max-w-2xl mx-auto font-medium">Why thousands of families trust us with their health.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {featureData.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className="p-10 bg-white dark:bg-brand-charcoal rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] dark:shadow-[0_30px_60px_-15px_rgba(12,35,137,0.2)] border border-gray-100 dark:border-brand-steel/20 transition-all hover:border-brand-logo/50"
          >
            <div className="w-16 h-16 bg-primary-50 dark:bg-brand-midnight rounded-2xl flex items-center justify-center mb-8">
              <i className={`fa-solid ${item.icon} text-2xl text-brand-logo dark:text-brand-cloud`}></i>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white tracking-tight">{item.title}</h3>
            <p className="text-gray-500 dark:text-brand-cloud leading-relaxed font-medium">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
