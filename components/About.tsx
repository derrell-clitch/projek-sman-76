"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

const text = "SMA Negeri 76 Jakarta merupakan sekolah menengah atas yang berfokus pada pengembangan akademik, karakter, kreativitas, dan kepemimpinan siswa. Dengan tenaga pendidik profesional serta fasilitas yang mendukung proses pembelajaran modern, sekolah ini terus berupaya menciptakan lulusan yang siap bersaing di tingkat nasional maupun global.";

interface WordProps {
  word: string;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}

function Word({ word, index, total, scrollYProgress }: WordProps) {
  const start = index / total;
  const end = start + (1 / total);
  const opacity = useTransform(scrollYProgress, [start, end], [0.1, 1]);

  return (
    <motion.span style={{ opacity }} className="relative">
      {word}
    </motion.span>
  );
}

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 20%"]
  });

  const words = text.split(" ");

  return (
    <section id="about" className="relative py-24 md:py-48 px-6 bg-[#0F172A] text-white overflow-hidden" ref={containerRef}>
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 md:mb-32"
        >
          <span className="font-manrope text-sm tracking-[0.3em] text-[#FBBF24] uppercase">
            Tentang Kami
          </span>
          <h2 className="font-bebas text-4xl md:text-7xl mt-4">
            Membangun Karakter & Prestasi
          </h2>
        </motion.div>

        <div className="relative text-2xl sm:text-3xl md:text-5xl lg:text-7xl font-bebas leading-tight tracking-wide">
          <p className="flex flex-wrap gap-x-2 gap-y-1 sm:gap-x-3 sm:gap-y-2 md:gap-x-6 md:gap-y-4">
            {words.map((word, i) => (
              <Word 
                key={i} 
                word={word} 
                index={i} 
                total={words.length} 
                scrollYProgress={scrollYProgress} 
              />
            ))}
          </p>

          {/* Embedded Floating Images */}
          <motion.div 
            style={{ 
              y: useTransform(scrollYProgress, [0, 1], [100, -100]),
              scale: useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8])
            }}
            className="absolute -right-10 md:right-10 top-20 w-32 md:w-64 aspect-[3/4] rounded-2xl overflow-hidden hidden md:block"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=800&auto=format&fit=crop" 
              alt="Students" 
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div 
            style={{ 
              y: useTransform(scrollYProgress, [0, 1], [-100, 100]),
              scale: useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8])
            }}
            className="absolute -left-10 md:left-20 bottom-0 w-40 md:w-72 aspect-square rounded-full overflow-hidden hidden md:block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop" 
              alt="Graduation" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
