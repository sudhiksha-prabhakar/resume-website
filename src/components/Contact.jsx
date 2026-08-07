import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiCopy, FiCheck, FiExternalLink } from 'react-icons/fi';

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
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
            Direct <span className="text-gradient">Contact Details</span>
          </h3>
          <p className="text-xs sm:text-sm text-[#6e5a4d] mt-3 leading-relaxed">
            Feel free to reach out directly via email, phone, or connect on LinkedIn and GitHub.
          </p>
          <div className="w-16 h-1 bg-[#3b2a20] mx-auto mt-4 rounded-full" />
        </div>

        {/* Contact Cards Grid */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Email Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card-hover p-6 rounded-3xl border border-[#e3d8ca] bg-white text-center flex flex-col items-center justify-between group"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#e8decb] text-[#3b2a20] flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform shadow-sm">
              <FiMail />
            </div>

            <h4 className="text-sm font-bold text-[#3b2a20] font-mono uppercase mb-1">
              Email Address
            </h4>
            <p className="text-xs text-[#a45a47] font-semibold mb-6 break-all">
              {personalInfo.email}
            </p>

            <div className="w-full space-y-2">
              <a
                href={`mailto:${personalInfo.email}`}
                className="w-full py-2.5 rounded-xl bg-[#3b2a20] hover:bg-[#4a2c20] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <FiMail className="w-4 h-4" />
                <span>Send Email</span>
              </a>

              <button
                onClick={() => handleCopy(personalInfo.email, 'email')}
                className="w-full py-2 rounded-xl bg-[#f4eee5] hover:bg-[#e8decb] text-[#3b2a20] text-xs font-mono font-semibold flex items-center justify-center gap-2 border border-[#e3d8ca] transition-colors"
              >
                {copiedField === 'email' ? (
                  <>
                    <FiCheck className="w-4 h-4 text-[#a45a47]" />
                    <span>Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <FiCopy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Phone Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card-hover p-6 rounded-3xl border border-[#e3d8ca] bg-white text-center flex flex-col items-center justify-between group"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#e8decb] text-[#3b2a20] flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform shadow-sm">
              <FiPhone />
            </div>

            <h4 className="text-sm font-bold text-[#3b2a20] font-mono uppercase mb-1">
              Phone / WhatsApp
            </h4>
            <p className="text-xs text-[#a45a47] font-semibold mb-6">
              {personalInfo.phone}
            </p>

            <div className="w-full space-y-2">
              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                className="w-full py-2.5 rounded-xl bg-[#3b2a20] hover:bg-[#4a2c20] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <FiPhone className="w-4 h-4" />
                <span>Call Phone</span>
              </a>

              <button
                onClick={() => handleCopy(personalInfo.phone, 'phone')}
                className="w-full py-2 rounded-xl bg-[#f4eee5] hover:bg-[#e8decb] text-[#3b2a20] text-xs font-mono font-semibold flex items-center justify-center gap-2 border border-[#e3d8ca] transition-colors"
              >
                {copiedField === 'phone' ? (
                  <>
                    <FiCheck className="w-4 h-4 text-[#a45a47]" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <FiCopy className="w-3.5 h-3.5" />
                    <span>Copy Phone</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Location Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card-hover p-6 rounded-3xl border border-[#e3d8ca] bg-white text-center flex flex-col items-center justify-between group"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#e8decb] text-[#3b2a20] flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform shadow-sm">
              <FiMapPin />
            </div>

            <h4 className="text-sm font-bold text-[#3b2a20] font-mono uppercase mb-1">
              Current Location
            </h4>
            <p className="text-xs text-[#a45a47] font-semibold mb-6">
              {personalInfo.location}
            </p>

            <div className="w-full flex items-center justify-center gap-3 pt-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-[#f4eee5] hover:bg-[#3b2a20] hover:text-white text-[#3b2a20] border border-[#e3d8ca] transition-colors shadow-sm"
                title="GitHub Profile"
              >
                <FiGithub className="w-5 h-5" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-[#f4eee5] hover:bg-[#3b2a20] hover:text-white text-[#3b2a20] border border-[#e3d8ca] transition-colors shadow-sm"
                title="LinkedIn Profile"
              >
                <FiLinkedin className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
