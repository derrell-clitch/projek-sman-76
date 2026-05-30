"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { 
  Target, 
  BookOpen, 
  Monitor, 
  FlaskConical, 
  Library, 
  Users, 
  Building2, 
  Trophy 
} from "lucide-react";

const facilities = [
  { title: "Lapangan Basket", icon: Target, colSpan: "md:col-span-2", rowSpan: "md:row-span-2", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop" },
  { title: "Masjid Sekolah", icon: BookOpen, colSpan: "md:col-span-1", rowSpan: "md:row-span-1" },
  { title: "Lab Komputer", icon: Monitor, colSpan: "md:col-span-1", rowSpan: "md:row-span-1" },
  { title: "Lab IPA", icon: FlaskConical, colSpan: "md:col-span-1", rowSpan: "md:row-span-1" },
  { title: "Perpustakaan", icon: Library, colSpan: "md:col-span-1", rowSpan: "md:row-span-2", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=800&auto=format&fit=crop" },
  { title: "Ruang Kelas", icon: Users, colSpan: "md:col-span-1", rowSpan: "md:row-span-1" },
  { title: "Aula Serbaguna", icon: Building2, colSpan: "md:col-span-2", rowSpan: "md:row-span-1" },
  { title: "Area Olahraga", icon: Trophy, colSpan: "md:col-span-1", rowSpan: "md:row-span-1" },
];

interface Facility {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  colSpan?: string;
  rowSpan?: string;
  image?: string;
}

function BentoCard({ facility, index }: { facility: Facility, index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePosition({ x, y });
  };

  const Icon = facility.icon;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className={`relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 group cursor-pointer ${facility.colSpan} ${facility.rowSpan} min-h-[200px]`}
    >
      {/* Hover Glow Effect */}
      <div 
        className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(251, 191, 36, 0.15), transparent 40%)`
        }}
      />

      {/* Border Lighting via pseudo element (in CSS) or direct div */}
      <div 
        className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-3xl"
        style={{
          boxShadow: `inset 0 0 0 1px rgba(251, 191, 36, 0.3)`
        }}
      />

      {facility.image && (
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#0F172A]/60 group-hover:bg-[#0F172A]/40 transition-colors duration-500 z-10" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={facility.image} 
            alt={facility.title} 
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
          />
        </div>
      )}

      <div className="relative z-10 p-8 h-full flex flex-col justify-end">
        <Icon className="w-10 h-10 text-[#FBBF24] mb-4 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
        <h3 className="font-bebas text-3xl tracking-wide text-white group-hover:text-[#FBBF24] transition-colors">
          {facility.title}
        </h3>
      </div>
    </motion.div>
  );
}

export default function Facilities() {
  return (
    <section id="facilities" className="py-24 md:py-32 px-6 bg-[#0F172A] text-white">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="font-manrope text-sm tracking-[0.3em] text-[#FBBF24] uppercase">
            Infrastruktur
          </span>
          <h2 className="font-bebas text-5xl md:text-7xl mt-4">
            Fasilitas Sekolah
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[200px] gap-4 md:gap-6">
          {facilities.map((facility, index) => (
            <BentoCard key={index} facility={facility} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
