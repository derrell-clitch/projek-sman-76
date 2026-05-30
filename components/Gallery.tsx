"use client";

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";

const galleryImages = [
  { title: "Kegiatan Belajar", src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=1200&auto=format&fit=crop" },
  { title: "Upacara Sekolah", src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1200&auto=format&fit=crop" },
  { title: "Kegiatan Ekstrakurikuler", src: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1200&auto=format&fit=crop" },
  { title: "Perlombaan", src: "https://images.unsplash.com/photo-1561489422-45de3d015e3e?q=80&w=1200&auto=format&fit=crop" },
  { title: "Kegiatan Keagamaan", src: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1200&auto=format&fit=crop" },
  { title: "Pentas Seni", src: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=1200&auto=format&fit=crop" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-[#0F172A] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="font-manrope text-sm tracking-[0.3em] text-[#FBBF24] uppercase">
            Momen Berharga
          </span>
          <h2 className="font-bebas text-5xl md:text-7xl mt-4">
            Galeri Kegiatan
          </h2>
        </motion.div>
      </div>

      <div className="w-full">
        <Swiper
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={"auto"}
          coverflowEffect={{
            rotate: 20,
            stretch: 0,
            depth: 200,
            modifier: 1,
            slideShadows: true,
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          loop={true}
          modules={[EffectCoverflow, Autoplay]}
          className="w-full py-10"
        >
          {galleryImages.map((image, index) => (
            <SwiperSlide key={index} className="w-[80vw] max-w-[600px] aspect-[4/3]">
              <div className="w-full h-full relative rounded-2xl overflow-hidden group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={image.src} 
                  alt={image.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <h3 className="font-bebas text-3xl md:text-4xl text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {image.title}
                  </h3>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
