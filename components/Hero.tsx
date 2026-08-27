"use client";

import { motion } from "motion/react";
import Image from "next/image";

export default function Hero() {
  const whatsappUrl = "https://wa.me/6281111113446?text=Halo%20CU@CAFE,%20saya%20ingin%20reservasi";

  return (
    <section id="home" className="relative w-full h-screen min-h-[600px] flex items-center justify-center bg-charcoal overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="https://picsum.photos/seed/restaurant1/1920/1080"
          alt="Editorial tabletop food photography"
          fill
          priority
          className="object-cover object-center opacity-40 grayscale contrast-125"
          referrerPolicy="no-referrer"
        />
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-transparent" />
      </div>

      {/* Corner geometric decoration */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t border-l border-pure-white/30 hidden md:block" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b border-r border-pure-white/30 hidden md:block" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-12 max-w-7xl flex flex-col items-start text-left mt-16">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-start"
        >
          <div className="w-12 h-[1px] bg-warm-white/50 mb-4" />
          <span className="text-[10px] tracking-[0.5em] font-medium text-pure-white/60 uppercase mb-6">
            Presented by Chicken Union
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="font-display text-5xl md:text-6xl lg:text-8xl text-pure-white max-w-3xl italic leading-[0.85] tracking-tight mb-6"
        >
          Deliver the <br className="hidden md:block" /> world to <br className="hidden md:block" /> your table.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-pure-white/70 text-sm font-light leading-relaxed max-w-sm mb-10"
        >
          Casual Dining Experience — Modern & Chill hang out destination in the heart of Kota Wisata.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <a
            href="#menu"
            className="px-8 py-3 bg-pure-white text-charcoal text-[10px] tracking-[0.2em] font-bold uppercase transition-colors duration-200 hover:bg-warm-white w-full sm:w-auto text-center"
          >
            Lihat Menu
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-transparent border border-pure-white text-pure-white text-[10px] tracking-[0.2em] font-bold uppercase transition-colors duration-200 hover:bg-pure-white/10 w-full sm:w-auto text-center"
          >
            Reservasi via WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
