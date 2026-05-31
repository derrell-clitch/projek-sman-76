"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import SequenceScroll from "@/components/SequenceScroll";
import About from "@/components/About";
import Facilities from "@/components/Facilities";
import Extracurricular from "@/components/Extracurricular";
import Stats from "@/components/Stats";
import Gallery from "@/components/Gallery";
import Achievements from "@/components/Achievements";
import Marquee from "@/components/Marquee";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const FRAME_COUNT = 192;

export default function Home() {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];

    // Fallback timeout of 5 seconds to bypass the preloader if loading hangs
    const fallbackTimeout = setTimeout(() => {
      setImagesLoaded((prev) => (prev < FRAME_COUNT ? FRAME_COUNT : prev));
    }, 5000);

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      const frameNumber = i.toString().padStart(3, "0");

      img.onload = () => {
        setImagesLoaded((prev) => (prev < FRAME_COUNT ? prev + 1 : FRAME_COUNT));
      };

      img.onerror = () => {
        // Count errors as loaded so we don't get stuck
        setImagesLoaded((prev) => (prev < FRAME_COUNT ? prev + 1 : FRAME_COUNT));
      };

      img.src = `/sequence/ezgif-frame-${frameNumber}.jpg`;
      loadedImages.push(img);
    }

    const animId = requestAnimationFrame(() => {
      setImages(loadedImages);
    });

    return () => {
      cancelAnimationFrame(animId);
      clearTimeout(fallbackTimeout);
    };
  }, []);

  useEffect(() => {
    if (isLoading) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [isLoading]);

  // Calculate actual loading progress
  const progress = Math.round((imagesLoaded / FRAME_COUNT) * 100) || 0;

  return (
    <main className="bg-[#0F172A] min-h-screen">
      <Preloader progress={progress} onComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <>
          <Navbar />
          <SequenceScroll images={images} />
          <About />
          <Facilities />
          <Extracurricular />
          <Stats />
          <Gallery />
          <Achievements />
          <Marquee />
          <Contact />
          <Footer />
        </>
      )}
    </main>
  );
}
