import React from 'react';
import Section from './Section';

import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section className="py-24 bg-white dark:bg-brand-midnight relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary-100/30 dark:bg-brand-logo/10 rounded-full blur-3xl -translate-x-1/2 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">

          {/* Information Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-between py-4"
          >
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-50 dark:bg-brand-logo/20 text-brand-logo dark:text-brand-cloud font-bold text-xs uppercase tracking-[0.2em]">
                  Reach Out Today
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white leading-tight tracking-tight">
                  We're Ready to <span className="text-gradient">Help You</span>
                </h2>
                <p className="text-lg text-gray-600 dark:text-brand-cloud font-medium leading-relaxed">
                  Have questions about your prescription or health? Our expert clinical
                  staff is just a call or message away.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Visit Us", icon: "fa-location-dot", val: "1370 Castle Hill Ave, Bronx, NY" },
                  { title: "Call Us", icon: "fa-phone-volume", val: "1-718-684-6825" },
                  { title: "Email Us", icon: "fa-envelope-open-text", val: "castleaidpharm@gmail.com" },
                  { title: "Hours", icon: "fa-clock", val: "Mon - Fri: 10am - 5pm | Sat: 10am - 3pm" }
                ].map((item, i) => (
                  <div key={i} className="p-6 rounded-[2rem] bg-gray-50 dark:bg-brand-charcoal/40 border border-gray-100 dark:border-brand-steel/20 group hover:border-brand-logo/50 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-white dark:bg-brand-midnight shadow-sm flex items-center justify-center text-brand-logo dark:text-brand-cloud mb-4 group-hover:scale-110 transition-transform">
                      <i className={`fa-solid ${item.icon} text-lg`}></i>
                    </div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-1 tracking-tight">{item.title}</h4>
                    <p className="text-sm text-gray-500 dark:text-brand-cloud font-medium leading-tight">{item.val}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative p-10 md:p-12 rounded-[3rem] bg-white dark:bg-brand-charcoal shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] dark:shadow-[0_50px_100px_-20px_rgba(12,35,137,0.3)] border border-gray-100 dark:border-brand-steel/20">
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-brand-cloud/60 ml-1">Full Name</label>
                    <input
                      type="text"
                      className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-brand-midnight border-2 border-transparent focus:border-brand-logo dark:focus:border-brand-logo focus:bg-white dark:focus:bg-brand-midnight transition-all outline-none font-semibold text-gray-900 dark:text-white"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-brand-cloud/60 ml-1">Email Address</label>
                    <input
                      type="email"
                      className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-brand-midnight border-2 border-transparent focus:border-brand-logo dark:focus:border-brand-logo focus:bg-white dark:focus:bg-brand-midnight transition-all outline-none font-semibold text-gray-900 dark:text-white"
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-brand-cloud/60 ml-1">Your Message</label>
                  <textarea
                    rows="4"
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-brand-midnight border-2 border-transparent focus:border-brand-logo dark:focus:border-brand-logo focus:bg-white dark:focus:bg-brand-midnight transition-all outline-none font-semibold text-gray-900 dark:text-white resize-none"
                    placeholder="How can our pharmacists assist you today?"
                  ></textarea>
                </div>
                <button
                  className="w-full py-5 bg-brand-logo hover:bg-brand-logo/90 text-white font-black rounded-2xl shadow-[0_20px_40px_-15px_rgba(12,35,137,0.4)] transition-all duration-300 transform hover:-translate-y-1 active:scale-95 group flex items-center justify-center gap-3"
                >
                  Confirm Submission
                  <i className="fa-solid fa-paper-plane group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"></i>
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
