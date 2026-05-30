"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 192;

interface SequenceScrollProps {
  images: HTMLImageElement[];
}

export default function SequenceScroll({ images }: SequenceScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Draw frame based on scroll
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (!canvasRef.current || images.length !== FRAME_COUNT) return;
    
    const context = canvasRef.current.getContext("2d");
    if (!context) return;

    const img = images[Math.round(latest)];
    if (!img) return;

    // Calculate object-fit: cover equivalent for canvas
    const canvas = canvasRef.current;
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.max(hRatio, vRatio);
    const centerShift_x = (canvas.width - img.width * ratio) / 2;
    const centerShift_y = (canvas.height - img.height * ratio) / 2;

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShift_x,
      centerShift_y,
      img.width * ratio,
      img.height * ratio
    );
  });

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        // Trigger a re-draw for current frame
        frameIndex.set(frameIndex.get());
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [frameIndex]);

  // First draw when images are ready
  useEffect(() => {
    if (images.length === FRAME_COUNT && canvasRef.current) {
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");
      const img = images[0];
      if (context && img) {
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;

        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(
          img,
          0,
          0,
          img.width,
          img.height,
          centerShift_x,
          centerShift_y,
          img.width * ratio,
          img.height * ratio
        );
      }
      setTimeout(() => frameIndex.set(0), 100);
    }
  }, [images, frameIndex]);

  // Text Animations based on scroll
  const opacity0 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const opacity30 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
  const opacity60 = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.8], [0, 1, 1, 0]);
  const opacity90 = useTransform(scrollYProgress, [0.8, 0.9, 1], [0, 1, 1]);

  const y0 = useTransform(scrollYProgress, [0, 0.2], [0, -50]);
  const y30 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [50, 0, 0, -50]);
  const y60 = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.8], [50, 0, 0, -50]);
  const y90 = useTransform(scrollYProgress, [0.8, 0.9, 1], [50, 0, 0]);

  return (
    <div ref={containerRef} className="relative h-[300vh] bg-[#0F172A] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Canvas for sequence */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover opacity-70" />

        {/* Text Overlays */}
        <div className="absolute inset-0 flex items-center justify-center p-6 text-center z-10">
          {/* 0% Overlay */}
          <motion.div style={{ opacity: opacity0, y: y0 }} className="absolute max-w-4xl mx-auto px-4">
            <h1 className="font-bebas text-4xl sm:text-6xl md:text-8xl lg:text-9xl mb-4 tracking-wider text-white drop-shadow-2xl uppercase">
              SMA Negeri 76 Jakarta
            </h1>
            <p className="font-manrope text-lg sm:text-xl md:text-3xl text-[#FBBF24] font-medium tracking-wide drop-shadow-lg">
              Sukses, Maju, Jaya
            </p>
            <p className="font-manrope text-sm sm:text-base md:text-xl text-white mt-2 sm:mt-4 max-w-xl mx-auto drop-shadow-lg opacity-90">
              Bersama Membangun Generasi Unggul
            </p>
          </motion.div>

          {/* 30% Overlay */}
          <motion.div style={{ opacity: opacity30, y: y30 }} className="absolute max-w-4xl mx-auto px-4">
            <h2 className="font-bebas text-3xl sm:text-5xl md:text-7xl lg:text-8xl mb-4 tracking-wider text-white drop-shadow-2xl uppercase">
              Pendidikan Berkualitas
              <br />
              untuk Masa Depan
            </h2>
          </motion.div>

          {/* 60% Overlay */}
          <motion.div style={{ opacity: opacity60, y: y60 }} className="absolute max-w-4xl mx-auto px-4">
            <h2 className="font-bebas text-3xl sm:text-5xl md:text-7xl lg:text-8xl mb-4 tracking-wider text-white drop-shadow-2xl uppercase">
              Membentuk Karakter, Prestasi,
              <br />
              dan Kepemimpinan
            </h2>
          </motion.div>

          {/* 90% Overlay */}
          <motion.div style={{ opacity: opacity90, y: y90 }} className="absolute max-w-4xl mx-auto px-4">
            <h2 className="font-bebas text-4xl sm:text-6xl md:text-8xl lg:text-9xl mb-4 tracking-wider text-[#FBBF24] drop-shadow-2xl uppercase">
              Generasi Unggul
              <br />
              untuk Indonesia
            </h2>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          style={{ opacity: opacity0 }} 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs sm:text-sm font-manrope uppercase tracking-[0.2em] text-white/70">Scroll to Explore</span>
          <div className="w-[1px] h-12 sm:h-16 bg-white/30 relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 w-full h-full bg-white"
              animate={{ y: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
