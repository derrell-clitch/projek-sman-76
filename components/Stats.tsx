"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";

function Counter({ value, suffix = "", text }: { value: number, suffix?: string, text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (inView) {
      const controls = animate(0, value, {
        duration: 2,
        ease: "easeOut",
        onUpdate(v) {
          setDisplayValue(Math.round(v));
        }
      });
      return () => controls.stop();
    }
  }, [inView, value]);

  return (
    <div className="flex flex-col items-center justify-center p-8 border-r last:border-r-0 border-white/10">
      <div className="flex items-baseline">
        <span ref={ref} className="font-bebas text-6xl md:text-8xl text-[#FBBF24]">
          {displayValue}
        </span>
        <span className="font-bebas text-4xl md:text-6xl text-[#FBBF24] ml-1">
          {suffix}
        </span>
      </div>
      <span className="font-manrope text-sm md:text-base text-gray-300 mt-2 text-center uppercase tracking-widest">
        {text}
      </span>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-20 border-y border-white/10 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 border border-white/10 rounded-3xl overflow-hidden bg-white/5 backdrop-blur-sm">
          <Counter value={1000} suffix="+" text="Siswa Aktif" />
          <Counter value={50} suffix="+" text="Tenaga Pendidik" />
          <Counter value={14} text="Ekstrakurikuler" />
          <Counter value={100} suffix="+" text="Prestasi" />
        </div>
      </div>
    </section>
  );
}
