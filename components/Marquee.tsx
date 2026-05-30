"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const words = [
  "Prestasi",
  "Karakter",
  "Disiplin",
  "Integritas",
  "Kepemimpinan",
  "Kreativitas",
  "Kolaborasi",
  "Inovasi",
];

export default function Marquee() {
  // Duplicate the array to create a seamless loop
  const marqueeItems = [...words, ...words, ...words];

  return (
    <section className="py-12 bg-[#FBBF24] overflow-hidden flex whitespace-nowrap">
      <motion.div
        className="flex items-center"
        animate={{ x: ["0%", "-33.333333%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 20,
        }}
      >
        {marqueeItems.map((word, index) => (
          <div key={index} className="flex items-center gap-8 mx-8">
            <span className="font-bebas text-5xl md:text-7xl text-[#0F172A] tracking-wider uppercase">
              {word}
            </span>
            <Star className="w-8 h-8 text-[#0F172A] fill-[#0F172A]" />
          </div>
        ))}
      </motion.div>
    </section>
  );
}
