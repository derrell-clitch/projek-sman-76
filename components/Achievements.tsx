"use client";

import { motion } from "framer-motion";
import { Award, Medal, Star, Users } from "lucide-react";

const achievements = [
  {
    title: "Prestasi Akademik",
    description: "Juara Olimpiade Sains tingkat Nasional, lulusan diterima di PTN favorit, dan pencapaian nilai rata-rata UN terbaik di wilayah.",
    icon: Award,
  },
  {
    title: "Prestasi Olahraga",
    description: "Kampiun DBL Jakarta Timur, Juara umum kompetisi silat, dan medali emas kejuaraan renang antar pelajar.",
    icon: Medal,
  },
  {
    title: "Seni dan Budaya",
    description: "Juara 1 Festival Tari Tradisional, penghargaan pementasan teater terbaik, dan juara paduan suara tingkat provinsi.",
    icon: Star,
  },
  {
    title: "Organisasi Siswa",
    description: "Penghargaan OSIS berprestasi, program kerja paling inovatif, dan kepanitiaan event tingkat sekolah menengah terbaik.",
    icon: Users,
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 md:py-32 px-6 bg-[#0F172A] text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#FBBF24]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="font-manrope text-sm tracking-[0.3em] text-[#FBBF24] uppercase">
            Kebanggaan Kami
          </span>
          <h2 className="font-bebas text-5xl md:text-7xl mt-4">
            Prestasi Sekolah
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {achievements.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group relative bg-white/5 border border-white/10 p-8 md:p-12 rounded-3xl overflow-hidden hover:bg-white/10 transition-colors duration-500"
              >
                {/* Glassmorphism Shine Effect */}
                <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-5 group-hover:animate-shine" />

                <div className="relative z-10 flex flex-col md:flex-row gap-6 md:items-start">
                  <div className="w-16 h-16 rounded-2xl bg-[#FBBF24]/10 flex items-center justify-center shrink-0 border border-[#FBBF24]/20 group-hover:scale-110 group-hover:bg-[#FBBF24]/20 transition-all duration-500">
                    <Icon className="w-8 h-8 text-[#FBBF24]" />
                  </div>
                  <div>
                    <h3 className="font-bebas text-3xl mb-4 tracking-wide group-hover:text-[#FBBF24] transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="font-manrope text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
