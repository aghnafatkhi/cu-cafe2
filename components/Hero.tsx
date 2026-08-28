import { siteConfig } from "@/config/site";
import Image from "next/image";

export default function Hero() {
  const whatsappUrl = siteConfig.links.whatsapp;

  return (
    <section id="home" className="relative w-full min-h-[100svh] h-screen h-[100svh] flex items-center justify-center bg-charcoal overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full" aria-hidden="true">
        <Image
          src="https://picsum.photos/seed/restaurant1/1920/1080"
          alt=""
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
      <div className="absolute top-8 left-8 w-16 h-16 border-t border-l border-pure-white/30 hidden md:block" aria-hidden="true" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b border-r border-pure-white/30 hidden md:block" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl flex flex-col items-start text-left py-20 mt-8 sm:mt-12 md:mt-16">
        
        <div className="flex flex-col items-start">
          <div className="w-10 h-px bg-warm-white/40 mb-3" aria-hidden="true" />
          <span className="text-xs tracking-wider font-light text-pure-white/70 mb-5">
            {siteConfig.presenter}
          </span>
        </div>

        <h1
          className="font-display text-[clamp(2.75rem,7.5vw,5.5rem)] leading-[0.95] text-pure-white max-w-3xl italic tracking-tight mb-6"
        >
          Satu meja, banyak rasa <br /> <span className="text-[clamp(1.5rem,3.8vw,2.75rem)] block mt-4 font-sans font-light not-italic tracking-normal text-pure-white/80">di {siteConfig.business.name}</span>
        </h1>

        <p
          className="text-pure-white/70 text-[15px] sm:text-base font-light leading-relaxed max-w-sm mb-8 sm:mb-10"
        >
          Tempat makan santai di Kota Wisata untuk brunch, bersantap bersama keluarga, hingga nongkrong malam hari.
        </p>

        <div
          className="flex flex-col sm:flex-row items-stretch sm:items-center w-full sm:w-auto space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <a
            href="#menu"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal rounded-sm flex items-center justify-center min-h-[48px] px-8 bg-pure-white text-charcoal text-[11px] tracking-[0.2em] font-bold uppercase transition-colors duration-200 hover:bg-warm-white active:scale-95 motion-reduce:active:scale-100"
          >
            Lihat Menu
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal rounded-sm flex items-center justify-center min-h-[48px] px-8 bg-transparent border border-pure-white text-pure-white text-[11px] tracking-[0.2em] font-bold uppercase transition-colors duration-200 hover:bg-pure-white/10 active:scale-95 motion-reduce:active:scale-100"
          >
            Reservasi
          </a>
        </div>
      </div>
    </section>
  );
}
