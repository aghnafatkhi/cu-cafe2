"use client";
import { siteConfig } from "@/config/site";
import Image from "next/image";

export default function Hero() {
  const whatsappUrl = siteConfig.links.whatsapp;

  return (
    <section id="home" className="relative w-full h-screen min-h-[600px] flex items-center justify-center bg-charcoal overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="https://picsum.photos/seed/restaurant1/1920/1080"
          alt="" aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40 grayscale contrast-125 transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-transparent" />
      </div>
      {/* Corner geometric decoration */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t border-l border-pure-white/30 hidden md:block" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b border-r border-pure-white/30 hidden md:block" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl flex flex-col items-start text-left mt-16 md:mt-24">
        
        <div className="flex flex-col items-start">
          <div className="w-12 h-[1px] bg-warm-white/50 mb-4" />
          <span className="text-[10px] tracking-[0.5em] font-medium text-pure-white/70 uppercase mb-6">
            Presented by Chicken Union
          </span>
        </div>

        <h1
          className="font-display text-[clamp(3rem,8vw,6rem)] leading-[0.9] text-pure-white max-w-3xl italic tracking-tight mb-6"
        >
          Satu meja, banyak rasa <br /> <span className="text-[clamp(1.5rem,4vw,3rem)] block mt-4 font-sans font-light not-italic tracking-normal text-pure-white/80">di CU@CAFE Kota Wisata</span>
        </h1>

        <p
          className="text-pure-white/70 text-[15px] sm:text-base font-light leading-relaxed max-w-sm mb-10"
        >
          Tempat makan santai di Kota Wisata untuk brunch, bersantap bersama keluarga, hingga nongkrong malam hari.
        </p>

        <div
          className="flex flex-col sm:flex-row items-stretch sm:items-center w-full sm:w-auto space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <a
            href="#menu"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal rounded-sm flex items-center justify-center h-[48px] px-8 bg-pure-white text-charcoal text-[11px] tracking-[0.2em] font-bold uppercase transition-colors duration-200 hover:bg-warm-white active:scale-95"
          >
            Lihat Menu
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal rounded-sm flex items-center justify-center h-[48px] px-8 bg-transparent border border-pure-white text-pure-white text-[11px] tracking-[0.2em] font-bold uppercase transition-colors duration-200 hover:bg-pure-white/10 active:scale-95"
          >
            Reservasi
          </a>
        </div>
      </div>
    </section>
  );
}
