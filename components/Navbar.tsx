"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe, MessageCircle, Share2, Video } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

const navLinks = [
  { title: "Beranda", href: "#" },
  { title: "Tentang", href: "#about" },
  { title: "Fasilitas", href: "#facilities" },
  { title: "Ekstrakurikuler", href: "#extracurricular" },
  { title: "Prestasi", href: "#achievements" },
  { title: "Galeri", href: "#gallery" },
  { title: "Kontak", href: "#contact" },
];

const newsItems = [
  { title: "Penerimaan Peserta Didik Baru Tahun Ajaran 2025/2026 Segera Dibuka", date: "15 Mei 2025" },
  { title: "SMA Negeri 76 Jakarta Meraih Juara 1 Lomba Cerdas Cermat Tingkat Provinsi", date: "10 Mei 2025" },
  { title: "Pelaksanaan Ujian Akhir Semester Genap Berbasis Digital", date: "05 Mei 2025" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-40 px-6 py-4 flex justify-between items-center bg-transparent mix-blend-difference text-white">
        <div className="flex items-center gap-4 cursor-pointer">
          <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
            <span className="font-bebas text-xl">76</span>
          </div>
          <span className="font-bebas text-2xl tracking-widest hidden md:block">
            SMA NEGERI 76 JAKARTA
          </span>
        </div>
        
        <button 
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 hover:opacity-70 transition-opacity"
        >
          <span className="font-manrope uppercase text-sm tracking-widest hidden md:block">Menu</span>
          <Menu className="w-8 h-8" strokeWidth={1.5} />
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            animate={{ opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
            exit={{ opacity: 0, clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 bg-[#0F172A] text-white flex flex-col md:flex-row"
          >
            {/* Close Button */}
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 z-50 flex items-center gap-2 hover:opacity-70 transition-opacity"
            >
              <span className="font-manrope uppercase text-sm tracking-widest hidden md:block">Tutup</span>
              <X className="w-8 h-8" strokeWidth={1.5} />
            </button>

            {/* Left/Main Side - Navigation */}
            <div className="w-full md:w-2/3 h-full p-12 md:p-24 flex flex-col justify-center border-r border-white/10">
              <span className="font-manrope text-sm tracking-[0.3em] text-[#FBBF24] mb-12 uppercase">
                Navigasi
              </span>
              <ul className="flex flex-col gap-4 md:gap-6">
                {navLinks.map((link, i) => (
                  <motion.li 
                    key={i}
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                    className="overflow-hidden"
                  >
                    <a 
                      href={link.href} 
                      onClick={() => setIsOpen(false)}
                      className="font-bebas text-5xl md:text-8xl tracking-wider text-stroke hover:text-white transition-all duration-300"
                    >
                      {link.title}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Right Side - Info & News */}
            <div className="w-full md:w-1/3 h-full p-12 md:p-24 flex flex-col justify-between bg-white/5">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                <span className="font-manrope text-sm tracking-[0.3em] text-[#FBBF24] mb-6 block uppercase">
                  Informasi
                </span>
                <p className="font-manrope text-sm leading-relaxed text-gray-400 mb-2">
                  Jl. Tipar Cakung, Cakung Barat, Jakarta Timur, DKI Jakarta
                </p>
                <p className="font-manrope text-sm text-gray-400 mb-8">
                  info@sman76jakarta.sch.id
                </p>

                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-[#0F172A] transition-colors">
                    <Globe size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-[#0F172A] transition-colors">
                    <MessageCircle size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-[#0F172A] transition-colors">
                    <Share2 size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-[#0F172A] transition-colors">
                    <Video size={18} />
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="mt-12 md:mt-0"
              >
                <span className="font-manrope text-sm tracking-[0.3em] text-[#FBBF24] mb-6 block uppercase">
                  Berita Sekolah
                </span>
                <Swiper
                  modules={[Autoplay]}
                  autoplay={{ delay: 3000, disableOnInteraction: false }}
                  loop={true}
                  className="w-full"
                >
                  {newsItems.map((news, i) => (
                    <SwiperSlide key={i}>
                      <div className="p-6 bg-white/5 border border-white/10 rounded-lg">
                        <span className="text-xs text-[#FBBF24] font-manrope mb-2 block">{news.date}</span>
                        <h3 className="font-manrope font-semibold text-sm leading-snug">{news.title}</h3>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
