import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';

const Refill = () => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    dob: '',
    phone: '',
    email: '',
    medicine_name: '',
    rx: '',
    shipping_street: '',
    shipping_city: '',
    shipping_state: '',
    shipping_zip: '',
    notes: ''
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init('zn4-Os1JJRSSNIitq');
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Format date input (MM/DD/YYYY)
  const formatDate = (value) => {
    let numbers = value.replace(/\D/g, '');
    if (numbers.length >= 2) {
      numbers = numbers.slice(0, 2) + '/' + numbers.slice(2);
    }
    if (numbers.length >= 5) {
      numbers = numbers.slice(0, 5) + '/' + numbers.slice(5, 9);
    }
    return numbers;
  };

  // Format phone input (###) ###-####
  const formatPhone = (value) => {
    let numbers = value.replace(/\D/g, '');
    if (numbers.length >= 1) {
      numbers = '(' + numbers;
    }
    if (numbers.length >= 4) {
      numbers = numbers.slice(0, 4) + ') ' + numbers.slice(4);
    }
    if (numbers.length >= 9) {
      numbers = numbers.slice(0, 9) + '-' + numbers.slice(9, 13);
    }
    return numbers;
  };

  const handleDateChange = (e) => {
    const formatted = formatDate(e.target.value);
    setFormData(prev => ({
      ...prev,
      dob: formatted
    }));
  };

  const handlePhoneChange = (e) => {
    const formatted = formatPhone(e.target.value);
    setFormData(prev => ({
      ...prev,
      phone: formatted
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError(false);

    try {
      const templateParams = {
        // Standard EmailJS fields (Required for some templates)
        to_email: 'sabbirahmadmoudud@outlook.com',
        from_name: `${formData.first_name} ${formData.last_name}`,
        reply_to: formData.email,
        message: formData.notes,

        // Custom fields for HTML template
        first_name: formData.first_name,
        last_name: formData.last_name,
        full_name: `${formData.first_name} ${formData.last_name}`.trim(),
        dob: formData.dob,
        phone: formData.phone,
        email: formData.email,
        medicine_name: formData.medicine_name,
        rx: formData.rx,
        shipping_street: formData.shipping_street,
        shipping_city: formData.shipping_city,
        shipping_state: formData.shipping_state,
        shipping_zip: formData.shipping_zip,
        notes: formData.notes,
        submission_time: new Date().toLocaleString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      };

      console.log('Sending data:', templateParams);

      const response = await emailjs.send(
        'service_tmbi3qo',
        'template_uwlaj3k',
        templateParams
      );

      console.log('EmailJS SUCCESS:', response);
      setSuccess(true);

      // Reset form
      setFormData({
        first_name: '',
        last_name: '',
        dob: '',
        phone: '',
        email: '',
        medicine_name: '',
        rx: '',
        shipping_street: '',
        shipping_city: '',
        shipping_state: '',
        shipping_zip: '',
        notes: ''
      });

    } catch (err) {
      console.error('EmailJS ERROR:', err);
      setError(true);
    } finally {
      setLoading(false);
      setTimeout(() => {
        setSuccess(false);
        setError(false);
      }, 5000);
    }
  };

  return (
    <section className="min-h-screen pt-32 pb-24 bg-white dark:bg-brand-midnight px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary-50 dark:bg-brand-logo/20 text-brand-logo dark:text-brand-cloud font-bold text-xs uppercase tracking-[0.2em] mb-6">
            Secure Pharmacy Portal
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">
            Refill <span className="text-gradient">Prescription</span>
          </h1>
          <p className="text-xl text-gray-500 dark:text-brand-cloud font-medium max-w-2xl mx-auto">
            Experience the Bronx's fastest refill service. Fill out the form below and we'll have your medication ready within minutes.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative"
        >
          {/* Decorative Glow */}
          <div className="absolute -inset-4 bg-brand-logo/10 rounded-[4rem] blur-3xl -z-10 opacity-0 dark:opacity-100" />

          <form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-brand-charcoal rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] dark:shadow-[0_50px_100px_-20px_rgba(12,35,137,0.3)] p-10 md:p-16 border border-gray-100 dark:border-brand-steel/20 relative overflow-hidden"
          >
            {/* Steps Rendering... */}

            {/* Personal Information Section */}
            <div className="mb-16">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-10 h-10 rounded-xl bg-brand-logo text-white flex items-center justify-center font-black">1</div>
                <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Personal Verification</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-brand-cloud/60 ml-1">First Name</label>
                  <input name="first_name" value={formData.first_name} onChange={handleChange} className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-brand-midnight border-2 border-transparent focus:border-brand-logo transition-all outline-none font-bold text-gray-900 dark:text-white" placeholder="Jane" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-brand-cloud/60 ml-1">Last Name</label>
                  <input name="last_name" value={formData.last_name} onChange={handleChange} className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-brand-midnight border-2 border-transparent focus:border-brand-logo transition-all outline-none font-bold text-gray-900 dark:text-white" placeholder="Doe" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-brand-cloud/60 ml-1">Date of Birth *</label>
                  <input name="dob" value={formData.dob} onChange={handleDateChange} required className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-brand-midnight border-2 border-transparent focus:border-brand-logo transition-all outline-none font-bold font-mono text-lg text-gray-900 dark:text-white" placeholder="MM/DD/YYYY" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-brand-cloud/60 ml-1">Email Address</label>
                  <input name="email" value={formData.email} onChange={handleChange} type="email" className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-brand-midnight border-2 border-transparent focus:border-brand-logo transition-all outline-none font-bold text-gray-900 dark:text-white" placeholder="jane@example.com" />
                </div>
              </div>
            </div>

            {/* Contact & Medication Section */}
            <div className="mb-16">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-10 h-10 rounded-xl bg-brand-logo/80 text-white flex items-center justify-center font-black">2</div>
                <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Medication Details</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-brand-cloud/60 ml-1">Phone Number</label>
                  <input name="phone" value={formData.phone} onChange={handlePhoneChange} className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-brand-midnight border-2 border-transparent focus:border-brand-logo transition-all outline-none font-bold font-mono text-gray-900 dark:text-white" placeholder="(123) 456-7890" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-brand-cloud/60 ml-1">Medicine Name *</label>
                  <input name="medicine_name" value={formData.medicine_name} onChange={handleChange} required className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-brand-midnight border-2 border-transparent focus:border-brand-logo transition-all outline-none font-bold text-gray-900 dark:text-white" placeholder="Lipitor" />
                </div>
                <div className="space-y-3 md:col-span-2">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-brand-cloud/60 ml-1">Rx Number *</label>
                  <input name="rx" value={formData.rx} onChange={handleChange} required className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-brand-midnight border-2 border-transparent focus:border-brand-logo transition-all outline-none font-bold tracking-widest text-gray-900 dark:text-white" placeholder="RX-123456" />
                </div>
              </div>
            </div>

            {/* Shipping Section */}
            <div className="mb-16">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-10 h-10 rounded-xl bg-brand-logo/60 text-white flex items-center justify-center font-black">3</div>
                <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Delivery Address</h2>
              </div>

              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-brand-cloud/60 ml-1">Street Address *</label>
                  <input name="shipping_street" value={formData.shipping_street} onChange={handleChange} required className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-brand-midnight border-2 border-transparent focus:border-brand-logo transition-all outline-none font-bold text-gray-900 dark:text-white" placeholder="123 Main St" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  <div className="md:col-span-2 space-y-3">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-brand-cloud/60 ml-1">City *</label>
                    <input name="shipping_city" value={formData.shipping_city} onChange={handleChange} required className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-brand-midnight border-2 border-transparent focus:border-brand-logo transition-all outline-none font-bold text-gray-900 dark:text-white" placeholder="Bronx" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-brand-cloud/60 ml-1">State *</label>
                    <input name="shipping_state" value={formData.shipping_state} onChange={handleChange} required className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-brand-midnight border-2 border-transparent focus:border-brand-logo transition-all outline-none font-bold text-gray-900 dark:text-white" placeholder="NY" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-brand-cloud/60 ml-1">Zip Code *</label>
                    <input name="shipping_zip" value={formData.shipping_zip} onChange={handleChange} required className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-brand-midnight border-2 border-transparent focus:border-brand-logo  transition-all outline-none font-bold font-mono text-gray-900 dark:text-white" placeholder="10462" />
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Notes Section */}
            <div className="mb-16">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-10 h-10 rounded-xl bg-brand-logo/40 text-white flex items-center justify-center font-black">4</div>
                <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Special Instructions</h2>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-brand-cloud/60 ml-1">Notes / Comments</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-brand-midnight border-2 border-transparent focus:border-brand-logo transition-all outline-none font-bold text-gray-900 dark:text-white resize-none"
                  placeholder="Any extra details for our pharmacists..."
                />
              </div>
            </div>

            {/* Submit Block */}
            <div className="pt-4 px-12 md:px-24">
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 25px 60px -12px rgba(12, 35, 137, 0.5)"
                }}
                whileTap={{ scale: 0.95 }}
                className="relative w-full py-5 bg-gradient-to-br from-brand-logo via-brand-logo to-[#1e3a8a] text-white font-black rounded-3xl shadow-[0_20px_50px_-15px_rgba(12,35,137,0.4)] transition-all duration-500 disabled:opacity-50 text-xl tracking-tight group flex items-center justify-center gap-4 overflow-hidden border border-white/10"
              >

                {/* Dynamic Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transition-opacity duration-300 opacity-0 group-hover:opacity-100" />

                {/* Glass Shimmer Effect */}
                <motion.div
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '200%' }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 z-0"
                />

                {loading ? (
                  <div className="flex items-center gap-4 relative z-10">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full"
                    />
                    <span className="uppercase tracking-widest text-sm">Processing...</span>
                  </div>
                ) : (
                  <>
                    <span className="relative z-10 font-bold uppercase tracking-wider">Send Request</span>
                    <motion.div
                      variants={{
                        initial: { x: 0 },
                        hover: { x: 5 }
                      }}
                      initial="initial"
                      whileHover="hover"
                      className="relative z-10"
                    >
                      <i className="fa-solid fa-paper-plane text-xl opacity-80 group-hover:opacity-100 transition-opacity"></i>
                    </motion.div>
                  </>
                )}
              </motion.button>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-10 flex flex-wrap items-center justify-center gap-8 text-[11px] font-bold uppercase tracking-[0.25em] text-gray-400 dark:text-brand-cloud/40"
              >
                <span className="flex items-center gap-2.5 group">
                  <div className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-brand-midnight flex items-center justify-center group-hover:text-brand-logo transition-colors">
                    <i className="fa-solid fa-shield-halved"></i>
                  </div>
                  HIPAA Compliant
                </span>
                <span className="flex items-center gap-2.5 group">
                  <div className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-brand-midnight flex items-center justify-center group-hover:text-brand-logo transition-colors">
                    <i className="fa-solid fa-lock"></i>
                  </div>
                  SSL Secured
                </span>
                <span className="flex items-center gap-2.5 group">
                  <div className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-brand-midnight flex items-center justify-center group-hover:text-brand-logo transition-colors">
                    <i className="fa-solid fa-bolt"></i>
                  </div>
                  Instant Sync
                </span>
              </motion.div>
            </div>

            {/* Status Overlays */}
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-white/95 dark:bg-brand-charcoal/95 backdrop-blur-sm z-50 flex items-center justify-center p-12 text-center"
                >
                  <div className="space-y-6">
                    <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto text-white text-4xl shadow-2xl shadow-green-500/40">
                      <i className="fa-solid fa-check"></i>
                    </div>
                    <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Request Received!</h3>
                    <p className="text-lg text-gray-500 dark:text-brand-cloud font-medium">Your refill request has been sent to our pharmacists. We'll notify you shortly.</p>
                    <button onClick={() => setSuccess(false)} className="px-8 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold rounded-xl">Dismiss</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Refill;
