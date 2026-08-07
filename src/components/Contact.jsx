import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheck, FiGithub, FiLinkedin } from 'react-icons/fi';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const subject = encodeURIComponent(formData.subject || 'Portfolio Contact Form Submission');
    const body = encodeURIComponent(`From: ${formData.name} (${formData.email})\n\nMessage:\n${formData.message}`);
    
    // Open default email client with pre-filled message to sudhikshap3@gmail.com
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        console.log(err);
      }

      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 4000);
    }, 500);
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-amber-700 dark:text-amber-400 uppercase">
            // Get In Touch
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-white mt-2">
            Let's Build Something <span className="text-gradient">Great Together</span>
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info Cards */}
          <motion.div
            className="lg:col-span-5 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-4">
              <h4 className="text-xl font-bold text-stone-900 dark:text-white">
                Contact Information
              </h4>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                Whether you're looking to hire for an SDE, Full-Stack, or Data role, discuss a project collaboration, or just say hello — my inbox is always open!
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <a
                href={`mailto:${personalInfo.email}`}
                className="glass-card-hover p-4 rounded-2xl flex items-center gap-4 border border-[#e8dfd1] dark:border-[#3d3129] group"
              >
                <div className="p-3 rounded-xl bg-amber-100/60 dark:bg-amber-950/80 text-amber-700 dark:text-amber-400 group-hover:scale-110 transition-transform">
                  <FiMail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-stone-500 dark:text-stone-400">Email Direct</div>
                  <div className="text-sm font-bold text-stone-900 dark:text-white">{personalInfo.email}</div>
                </div>
              </a>

              <a
                href={`tel:${personalInfo.phone}`}
                className="glass-card-hover p-4 rounded-2xl flex items-center gap-4 border border-[#e8dfd1] dark:border-[#3d3129] group"
              >
                <div className="p-3 rounded-xl bg-orange-100/60 dark:bg-orange-950/80 text-orange-700 dark:text-orange-400 group-hover:scale-110 transition-transform">
                  <FiPhone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-stone-500 dark:text-stone-400">Phone / WhatsApp</div>
                  <div className="text-sm font-bold text-stone-900 dark:text-white">{personalInfo.phone}</div>
                </div>
              </a>

              <div className="glass-card p-4 rounded-2xl flex items-center gap-4 border border-[#e8dfd1] dark:border-[#3d3129]">
                <div className="p-3 rounded-xl bg-amber-100/60 dark:bg-amber-950/80 text-amber-700 dark:text-amber-400">
                  <FiMapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-stone-500 dark:text-stone-400">Location</div>
                  <div className="text-sm font-bold text-stone-900 dark:text-white">{personalInfo.location}</div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-4 flex items-center gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 rounded-xl bg-[#181412] text-white font-semibold text-xs flex items-center justify-center gap-2 hover:bg-[#28201b] transition-colors"
              >
                <FiGithub className="w-4 h-4 text-amber-400" /> GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 rounded-xl bg-amber-700 text-white font-semibold text-xs flex items-center justify-center gap-2 hover:bg-amber-600 transition-colors"
              >
                <FiLinkedin className="w-4 h-4" /> LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Right Column: Modern Contact Form */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card p-6 sm:p-8 rounded-3xl space-y-4 border border-[#e8dfd1] dark:border-[#3d3129] relative"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-bold text-stone-700 dark:text-stone-300 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Smith"
                    className="w-full px-4 py-3 rounded-xl bg-[#f4ede2] dark:bg-[#181412] border border-[#e8dfd1] dark:border-[#3d3129] text-stone-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-amber-500 dark:focus:border-amber-400 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-stone-700 dark:text-stone-300 mb-1">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#f4ede2] dark:bg-[#181412] border border-[#e8dfd1] dark:border-[#3d3129] text-stone-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-amber-500 dark:focus:border-amber-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-stone-700 dark:text-stone-300 mb-1">
                  Subject / Role Opportunity
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. SDE / Full-Stack Role Interview"
                  className="w-full px-4 py-3 rounded-xl bg-[#f4ede2] dark:bg-[#181412] border border-[#e8dfd1] dark:border-[#3d3129] text-stone-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-amber-500 dark:focus:border-amber-400 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-stone-700 dark:text-stone-300 mb-1">
                  Your Message *
                </label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-3 rounded-xl bg-[#f4ede2] dark:bg-[#181412] border border-[#e8dfd1] dark:border-[#3d3129] text-stone-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-amber-500 dark:focus:border-amber-400 transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || submitted}
                className={`w-full py-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                  submitted
                    ? 'bg-amber-600 text-white shadow-lg shadow-amber-500/20'
                    : 'bg-gradient-to-r from-amber-600 via-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/25 hover:shadow-amber-500/35 hover:scale-[1.01]'
                }`}
              >
                {loading ? (
                  <span>Sending Message...</span>
                ) : submitted ? (
                  <>
                    <FiCheck className="w-5 h-5 animate-bounce" />
                    <span>Message Sent Successfully!</span>
                  </>
                ) : (
                  <>
                    <FiSend className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
