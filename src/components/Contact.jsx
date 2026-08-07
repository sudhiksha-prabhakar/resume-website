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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-[#6e5a4d] uppercase">
            // Get In Touch
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-[#3b2a20] mt-2">
            Let's Build Something <span className="text-gradient">Impactful</span>
          </h3>
          <div className="w-16 h-1 bg-[#3b2a20] mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Contact Details */}
          <motion.div
            className="lg:col-span-5 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card p-8 rounded-3xl border border-[#e3d8ca] space-y-6">
              <h4 className="text-xl font-bold text-[#3b2a20]">
                Contact Information
              </h4>
              <p className="text-xs sm:text-sm text-[#6e5a4d] leading-relaxed">
                Whether you have an exciting full-stack engineering role, freelance project, or collaboration idea — feel free to send a message!
              </p>

              <div className="space-y-4 pt-2">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#e3d8ca] hover:border-[#4a2c20]/50 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#e8decb] text-[#3b2a20] flex items-center justify-center text-xl shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                    <FiMail />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-[#6e5a4d]">Direct Email</div>
                    <div className="text-sm font-bold text-[#3b2a20] group-hover:text-[#a45a47] transition-colors">
                      {personalInfo.email}
                    </div>
                  </div>
                </a>

                <a
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#e3d8ca] hover:border-[#4a2c20]/50 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#e8decb] text-[#3b2a20] flex items-center justify-center text-xl shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                    <FiPhone />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-[#6e5a4d]">Phone / WhatsApp</div>
                    <div className="text-sm font-bold text-[#3b2a20] group-hover:text-[#a45a47] transition-colors">
                      {personalInfo.phone}
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#e3d8ca]">
                  <div className="w-12 h-12 rounded-xl bg-[#e8decb] text-[#3b2a20] flex items-center justify-center text-xl shrink-0 shadow-sm">
                    <FiMapPin />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-[#6e5a4d]">Location</div>
                    <div className="text-sm font-bold text-[#3b2a20]">
                      {personalInfo.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card p-8 sm:p-10 rounded-3xl border border-[#e3d8ca]">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono font-bold text-[#3b2a20] mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#e3d8ca] text-[#3b2a20] text-xs sm:text-sm focus:outline-none focus:border-[#3b2a20] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-[#3b2a20] mb-2">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#e3d8ca] text-[#3b2a20] text-xs sm:text-sm focus:outline-none focus:border-[#3b2a20] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-[#3b2a20] mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Job Opportunity / Project Collaboration"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#e3d8ca] text-[#3b2a20] text-xs sm:text-sm focus:outline-none focus:border-[#3b2a20] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-[#3b2a20] mb-2">
                    Message *
                  </label>
                  <textarea
                    rows="5"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#e3d8ca] text-[#3b2a20] text-xs sm:text-sm focus:outline-none focus:border-[#3b2a20] transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading || submitted}
                  className={`w-full py-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                    submitted
                      ? 'bg-[#a45a47] text-white shadow-lg'
                      : 'bg-[#3b2a20] hover:bg-[#4a2c20] text-white shadow-lg shadow-[#3b2a20]/15 hover:scale-[1.01]'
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
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
