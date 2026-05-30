"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const links = [
  { title: "Beranda", href: "#" },
  { title: "Tentang", href: "#about" },
  { title: "Fasilitas", href: "#facilities" },
  { title: "Ekstrakurikuler", href: "#extracurricular" },
  { title: "Galeri", href: "#gallery" },
  { title: "Kontak", href: "#contact" },
];

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [-100, 0]);

  return (
    <footer ref={footerRef} className="relative bg-[#0F172A] text-white overflow-hidden pt-32 pb-8 h-[800px] flex flex-col justify-between clip-path-footer">
      {/* Animated Light Beams Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-[1px] h-[60%] bg-gradient-to-t from-[#FBBF24] to-transparent opacity-20 blur-[2px] animate-pulse" />
        <div className="absolute bottom-0 left-1/2 w-[2px] h-[80%] bg-gradient-to-t from-[#FBBF24] to-transparent opacity-30 blur-[4px] animate-pulse delay-700" />
        <div className="absolute bottom-0 right-1/4 w-[1px] h-[50%] bg-gradient-to-t from-white to-transparent opacity-20 blur-[2px] animate-pulse delay-300" />
      </div>

      {/* Particles */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#FBBF24]/10 via-[#0F172A]/0 to-[#0F172A]/0" />

      <motion.div 
        style={{ y }}
        className="relative z-10 max-w-7xl mx-auto w-full px-6 flex flex-col justify-between h-full"
      >
        <div className="flex flex-col md:flex-row justify-between gap-12">
          <div className="max-w-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                <span className="font-bebas text-2xl">76</span>
              </div>
              <span className="font-bebas text-3xl tracking-widest">
                SMA N 76 JKT
              </span>
            </div>
            <p className="font-manrope text-sm text-gray-400 mb-6">
              Sukses, Maju, Jaya. Institusi pendidikan yang berkomitmen menciptakan generasi berkarakter, berprestasi, inovatif, dan siap menghadapi tantangan masa depan.
            </p>
          </div>

          <div className="flex gap-16 md:gap-24">
            <div>
              <span className="font-bebas text-xl mb-6 block text-[#FBBF24]">Tautan Cepat</span>
              <ul className="flex flex-col gap-3">
                {links.map((link, i) => (
                  <li key={i}>
                    <a href={link.href} className="font-manrope text-sm text-gray-400 hover:text-white transition-colors relative group">
                      {link.title}
                      <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#FBBF24] transition-all duration-300 group-hover:w-full" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center mt-auto">
          {/* Large Background Typography */}
          <h1 className="font-bebas text-[12vw] leading-none tracking-widest text-white/5 select-none w-full text-center mt-20 md:mt-0">
            SMA NEGERI 76 JAKARTA
          </h1>
          
          <div className="w-full flex flex-col md:flex-row justify-between items-center mt-8 pt-8 border-t border-white/10">
            <span className="font-manrope text-xs text-gray-500 mb-4 md:mb-0">
              © 2025 SMA Negeri 76 Jakarta. All Rights Reserved.
            </span>
            <div className="flex gap-4">
              <span className="font-manrope text-xs text-gray-500">
                Designed for Excellence
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
