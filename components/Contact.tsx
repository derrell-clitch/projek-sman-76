"use client";

import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6 bg-[#0F172A] text-white">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="font-manrope text-sm tracking-[0.3em] text-[#FBBF24] uppercase">
              Tetap Terhubung
            </span>
            <h2 className="font-bebas text-5xl md:text-7xl mt-4">
              Hubungi Kami
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-[#FBBF24]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <MapPin className="text-[#FBBF24]" />
              </div>
              <h3 className="font-bebas text-2xl tracking-wide mb-2">Alamat</h3>
              <p className="font-manrope text-gray-400 text-sm">
                Jl. Tipar Cakung, Cakung Barat, Jakarta Timur, DKI Jakarta
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-[#FBBF24]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Mail className="text-[#FBBF24]" />
              </div>
              <h3 className="font-bebas text-2xl tracking-wide mb-2">Email</h3>
              <a href="mailto:info@sman76jakarta.sch.id" className="font-manrope text-gray-400 text-sm hover:text-[#FBBF24] transition-colors">
                info@sman76jakarta.sch.id
              </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-[#FBBF24]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Phone className="text-[#FBBF24]" />
              </div>
              <h3 className="font-bebas text-2xl tracking-wide mb-2">Telepon</h3>
              <p className="font-manrope text-gray-400 text-sm">
                (021) XXXX XXXX
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-[#FBBF24]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Clock className="text-[#FBBF24]" />
              </div>
              <h3 className="font-bebas text-2xl tracking-wide mb-2">Jam Operasional</h3>
              <p className="font-manrope text-gray-400 text-sm">
                Senin - Jumat
                <br />
                07.00 - 16.00 WIB
              </p>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full h-[400px] lg:h-full min-h-[400px] rounded-3xl overflow-hidden border border-white/10 relative group"
          >
            <div className="absolute inset-0 bg-[#0F172A]/50 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.621021469399!2d106.9209590757303!3d-6.181451993806!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e698b209d7df9d9%3A0x6b4fb6c13b2abcb2!2sSMA%20Negeri%2076%20Jakarta!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid" 
              className="w-full h-full border-0 grayscale group-hover:grayscale-0 transition-all duration-700" 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
