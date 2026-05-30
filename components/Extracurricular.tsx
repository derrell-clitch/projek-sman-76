"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { 
  Activity, 
  Target, 
  Camera, 
  Drama, 
  Music, 
  Map, 
  Heart, 
  Flag, 
  Swords,
  Flame
} from "lucide-react";

const activities = [
  { name: "Basket", icon: Target, color: "bg-orange-500" },
  { name: "Futsal", icon: Activity, color: "bg-blue-500" },
  { name: "Voli", icon: Activity, color: "bg-yellow-500" },
  { name: "Jurnalistik", icon: Camera, color: "bg-gray-500" },
  { name: "Teater", icon: Drama, color: "bg-purple-500" },
  { name: "Ratoh Djaroe", icon: Music, color: "bg-pink-500" },
  { name: "Tari Tradisional", icon: Music, color: "bg-rose-500" },
  { name: "Pramuka", icon: Map, color: "bg-green-600" },
  { name: "PMR", icon: Heart, color: "bg-red-500" },
  { name: "Paskibra", icon: Flag, color: "bg-red-600" },
  { name: "Pencak Silat", icon: Swords, color: "bg-teal-500" },
  { name: "Hadroh", icon: Music, color: "bg-emerald-500" },
  { name: "Rohani Islam", icon: Heart, color: "bg-green-500" },
  { name: "Modern Dance", icon: Flame, color: "bg-indigo-500" },
];

export default function Extracurricular() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="extracurricular" className="py-24 md:py-32 px-6 bg-[#0F172A] text-white">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="font-manrope text-sm tracking-[0.3em] text-[#FBBF24] uppercase">
              Pengembangan Diri
            </span>
            <h2 className="font-bebas text-5xl md:text-7xl mt-4">
              Ekstrakurikuler
            </h2>
          </div>
          <p className="font-manrope text-gray-400 max-w-md text-sm md:text-base">
            Penyaluran minat dan bakat siswa melalui berbagai kegiatan ekstrakurikuler yang aktif dan berprestasi.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {activities.map((item, index) => {
            const Icon = item.icon;
            const isHovered = hoveredIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 cursor-pointer transition-all duration-500 aspect-square flex flex-col items-center justify-center p-3 sm:p-4 md:p-6 ${
                  isHovered ? "bg-white/10 border-white/30 scale-105 z-10 shadow-2xl" : ""
                }`}
              >
                {/* Background Color Blob */}
                <div 
                  className={`absolute inset-0 opacity-0 transition-opacity duration-500 ${item.color} blur-[50px]`}
                  style={{ opacity: isHovered ? 0.2 : 0 }}
                />

                <Icon 
                  strokeWidth={isHovered ? 2 : 1.5}
                  className={`w-8 h-8 md:w-12 md:h-12 mb-2 md:mb-4 transition-all duration-500 ${
                    isHovered ? "text-[#FBBF24] scale-110" : "text-white/60"
                  }`} 
                />
                <span className={`font-bebas text-base sm:text-lg md:text-2xl text-center tracking-wide transition-colors duration-300 ${
                  isHovered ? "text-white" : "text-white/80"
                }`}>
                  {item.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
