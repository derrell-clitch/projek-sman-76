"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  progress: number;
  onComplete: () => void;
}

export default function Preloader({ progress, onComplete }: PreloaderProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isFadingText, setIsFadingText] = useState(false);

  useEffect(() => {
    if (progress >= 100) {
      const animId = requestAnimationFrame(() => {
        setIsFadingText(true);
      });
      
      const timer1 = setTimeout(() => {
        setIsVisible(false);
      }, 600);
      
      const timer2 = setTimeout(() => {
        onComplete();
      }, 1600);

      return () => {
        cancelAnimationFrame(animId);
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0F172A] text-white"
        >
          <motion.div
            animate={{ opacity: isFadingText ? 0 : 1 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="flex flex-col items-center justify-center w-full h-full relative"
          >
            <div className="flex flex-col items-center overflow-hidden px-6">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
                className="font-bebas text-4xl sm:text-6xl md:text-8xl lg:text-9xl tracking-wider text-center max-w-[90vw]"
              >
                SMA NEGERI 76
              </motion.h1>
              <motion.h2
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.4, ease: [0.76, 0, 0.24, 1] }}
                className="text-lg sm:text-xl md:text-2xl mt-4 font-manrope font-light text-[#FBBF24] tracking-[0.2em]"
              >
                JAKARTA
              </motion.h2>
            </div>

            <div className="absolute bottom-12 left-6 right-6 md:bottom-24 md:left-24 md:right-24 flex flex-col gap-4 w-[calc(100%-3rem)] md:w-auto md:left-24 md:right-24 max-w-4xl mx-auto">
              <div className="flex justify-between items-end">
                <span className="text-xs sm:text-sm md:text-base uppercase tracking-widest text-gray-400">
                  Memuat Pengalaman
                </span>
                <span className="font-bebas text-3xl sm:text-4xl md:text-6xl">
                  {progress}%
                </span>
              </div>
              <div className="w-full h-[2px] bg-white/20 overflow-hidden">
                <motion.div
                  className="h-full bg-[#FBBF24]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1, ease: "easeOut" }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
