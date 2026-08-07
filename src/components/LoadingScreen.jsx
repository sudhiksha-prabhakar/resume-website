import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiCode } from 'react-icons/fi';

export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onFinish, 400);
          return 100;
        }
        return prev + 10;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#f8f4ee] text-[#3b2a20] font-mono"
    >
      <motion.div
        animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#3b2a20] via-[#4a2c20] to-[#a45a47] flex items-center justify-center text-white text-2xl font-bold shadow-xl shadow-[#3b2a20]/15 mb-6"
      >
        <FiCode />
      </motion.div>

      <h2 className="text-xl font-bold tracking-tight text-[#3b2a20] mb-2">
        Sudhiksha<span className="text-[#a45a47]">.dev</span>
      </h2>

      <p className="text-xs text-[#6e5a4d] mb-6 font-mono">&lt;Loading Experience /&gt;</p>

      {/* Progress Bar */}
      <div className="w-48 h-1.5 bg-[#e3d8ca] rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-[#3b2a20] to-[#a45a47] rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>

      <span className="text-xs font-mono text-[#4a2c20] mt-2">{progress}%</span>
    </motion.div>
  );
}
