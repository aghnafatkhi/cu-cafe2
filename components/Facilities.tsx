"use client";

import { motion, useReducedMotion } from "motion/react";
import { siteConfig } from "@/config/site";
import { 
  Wind, 
  Wifi, 
  Car, 
  ShoppingBag, 
  CalendarCheck, 
  Accessibility, 
  Mic, 
  Music, 
  Moon 
} from "lucide-react";

const facilities = [
  { icon: <Wind size={28} strokeWidth={1} />, label: "Indoor & Outdoor" },
  { icon: <Wifi size={28} strokeWidth={1} />, label: "WiFi Gratis" },
  { icon: <Car size={28} strokeWidth={1} />, label: "Area Parkir" },
  { icon: <ShoppingBag size={28} strokeWidth={1} />, label: "Takeaway" },
  { icon: <CalendarCheck size={28} strokeWidth={1} />, label: "Reservasi" },
  { icon: <Accessibility size={28} strokeWidth={1} />, label: "Akses Kursi Roda" },
  { icon: <Mic size={28} strokeWidth={1} />, label: "Private Room Karaoke" },
  { icon: <Music size={28} strokeWidth={1} />, label: "Live Music" },
  { icon: <Moon size={28} strokeWidth={1} />, label: "Musholla" },
];

export default function Facilities() {
  const shouldReduceMotion = useReducedMotion();
  const whatsappEventUrl = siteConfig.links.whatsappEvent;

  return (
    <section id="fasilitas" className="bg-charcoal py-16 md:py-24 lg:py-32 w-full text-pure-white border-t border-pure-white/10">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut" }}
            className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight mb-4 italic"
          >
            Fasilitas & Suasana
          </motion.h2>
          <motion.div 
            initial={shouldReduceMotion ? { opacity: 1, width: 48 } : { opacity: 0, width: 0 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, width: 48 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut", delay: shouldReduceMotion ? 0 : 0.1 }}
            className="h-px bg-warm-white/30 mx-auto" 
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-6 mb-20">
          {facilities.map((fac, index) => (
            <motion.div
              key={index}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: shouldReduceMotion ? 0 : index * 0.02 }}
              className="flex flex-col items-center text-center space-y-3 p-2"
            >
              <div className="text-warm-white/70 mb-1" aria-hidden="true">
                {fac.icon}
              </div>
              <span className="text-xs sm:text-[13px] font-medium text-warm-white/90">
                {fac.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Private Event CTA */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut" }}
          className="mt-12 md:mt-20 border-t border-b border-pure-white/10 py-12 flex flex-col md:flex-row items-center justify-between text-center md:text-left"
        >
          <div className="mb-8 md:mb-0 md:mr-8 max-w-2xl">
            <h3 className="font-display text-2xl md:text-3xl lg:text-4xl leading-tight mb-3 italic">Acara Privat & Gathering</h3>
            <p className="text-pure-white/70 font-light text-[15px] sm:text-base leading-relaxed">
              Rayakan ulang tahun, arisan, hingga acara privat di CU@CAFE. Ruang VIP dan area makan kami dapat disesuaikan dengan kebutuhan acara Anda.
            </p>
          </div>
          <a
            href={whatsappEventUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 flex items-center justify-center w-full sm:w-auto min-h-[48px] px-8 border border-pure-white text-pure-white text-[11px] tracking-[0.2em] font-bold uppercase transition-colors duration-200 hover:bg-pure-white hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal rounded-sm"
          >
            Reservasi Event
          </a>
        </motion.div>

      </div>
    </section>
  );
}
