"use client";

import { motion } from "motion/react";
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
} from "lucide-react"; // Using similar appropriate icons

const facilities = [
  { icon: <Wind size={28} strokeWidth={1} />, label: "Indoor & Outdoor" },
  { icon: <Wifi size={28} strokeWidth={1} />, label: "Free WiFi" },
  { icon: <Car size={28} strokeWidth={1} />, label: "Area Parkir" },
  { icon: <ShoppingBag size={28} strokeWidth={1} />, label: "Takeaway" },
  { icon: <CalendarCheck size={28} strokeWidth={1} />, label: "Reservasi" },
  { icon: <Accessibility size={28} strokeWidth={1} />, label: "Akses Kursi Roda" },
  { icon: <Mic size={28} strokeWidth={1} />, label: "Private Room Karaoke" },
  { icon: <Music size={28} strokeWidth={1} />, label: "Live Music" },
  { icon: <Moon size={28} strokeWidth={1} />, label: "Musholla" },
];

export default function Facilities() {
  const whatsappEventUrl = "https://wa.me/6281111113446?text=Halo%20CU@CAFE,%20saya%20ingin%20info%20booking%20untuk%20private%20event";

  return (
    <section id="fasilitas" className="bg-charcoal py-20 md:py-32 w-full text-pure-white border-t border-pure-white/10">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl md:text-5xl leading-tight mb-4 italic"
          >
            Fasilitas & Suasana
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 48 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-px bg-warm-white/30 mx-auto" 
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-20">
          {facilities.map((fac, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="flex flex-col items-center text-center space-y-4 p-4 border border-warm-white/10 rounded-none bg-deep-charcoal/50 hover:bg-deep-charcoal transition-colors duration-300"
            >
              <div className="text-warm-white/80">
                {fac.icon}
              </div>
              <span className="text-sm font-medium tracking-wide text-warm-white/90">
                {fac.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Private Event CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="bg-pure-white text-charcoal p-8 md:p-12 flex flex-col md:flex-row items-center justify-between text-center md:text-left"
        >
          <div className="mb-6 md:mb-0 md:mr-8">
            <h3 className="font-display text-2xl md:text-3xl font-bold mb-2 italic">Private Events & Gatherings</h3>
            <p className="text-charcoal/80 font-light max-w-xl text-sm md:text-base leading-relaxed">
              Rayakan momen spesial Anda bersama kami. Kami mengakomodasi perayaan ulang tahun, bridal shower, lamaran, hingga private party eksklusif dengan penataan ruangan yang dapat disesuaikan.
            </p>
          </div>
          <a
            href={whatsappEventUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-8 py-3 bg-charcoal text-pure-white text-[10px] tracking-[0.2em] font-bold uppercase transition-colors duration-200 hover:bg-ink-black"
          >
            Booking Event
          </a>
        </motion.div>

      </div>
    </section>
  );
}
