import React from 'react';

import { motion } from 'framer-motion';

const Footer = ({ setView, isDarkMode }) => (
  <footer className="bg-white dark:bg-brand-midnight border-t border-gray-100 dark:border-brand-steel/10 pt-24 pb-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">

        {/* Brand Section */}
        <div className="md:col-span-5 space-y-8">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => setView('Home')}>
            <img
              src="/logo.png"
              alt="Castle Aid"
              className={`h-12 w-auto transition-all ${isDarkMode ? 'brightness-0 invert opacity-90' : ''}`}
            />
          </div>
          <p className="text-lg text-gray-500 dark:text-brand-cloud font-medium leading-relaxed max-w-sm">
            Providing modern pharmaceutical care with a personal touch. Serving our community with integrity and excellence since 2012.
          </p>
          <div className="flex gap-4">
            {[
              { icon: 'fa-facebook-f', color: '#1877F2' },
              { icon: 'fa-instagram', color: '#E4405F' },
              { icon: 'fa-twitter', color: '#1DA1F2' }
            ].map((social, i) => (
              <a
                key={i}
                href="#"
                className="w-12 h-12 rounded-2xl bg-white dark:bg-brand-charcoal border border-gray-100 dark:border-brand-steel/20 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-logo transition-all shadow-sm"
              >
                <i className={`fa-brands ${social.icon} text-lg`}></i>
              </a>
            ))}
          </div>
        </div>

        {/* Links Sections */}
        <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-12">
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-brand-steel mb-8 ml-1">Company</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Contact', 'Portfolio'].map(link => (
                <li key={link}>
                  <button
                    onClick={() => setView(link)}
                    className="text-gray-600 dark:text-brand-cloud font-bold hover:text-brand-logo dark:hover:text-brand-logo transition-colors"
                  >
                    {link === 'Portfolio' ? 'Founder' : link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-brand-steel mb-8 ml-1">Services</h4>
            <ul className="space-y-4">
              {['Prescriptions', 'Consultations', 'Delivery', 'Vaccinations'].map(link => (
                <li key={link}>
                  <button
                    onClick={() => setView('Services')}
                    className="text-gray-600 dark:text-brand-cloud font-bold hover:text-brand-logo dark:hover:text-brand-logo transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-brand-steel mb-8 ml-1">Quick Contact</h4>
            <div className="space-y-4 font-bold text-gray-600 dark:text-brand-cloud">
              <p className="flex items-center gap-3">
                <i className="fa-solid fa-phone text-brand-logo"></i>
                718-684-6825
              </p>
              <p className="flex items-center gap-3">
                <i className="fa-solid fa-envelope text-brand-logo"></i>
                castleaidpharm
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-12 border-t border-gray-200/50 dark:border-brand-steel/20 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-sm font-bold text-gray-400 dark:text-brand-steel">
          © 2024 Castle Aid Pharmacy. All rights reserved.
        </p>
        <div className="flex gap-8 text-sm font-bold text-gray-400 dark:text-brand-steel">
          <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
