"use client";

import { motion, useReducedMotion } from "motion/react";
import { Star } from "lucide-react";

const highlightHighlights = [
  {
    title: "Nyaman untuk berkumpul",
    text: "Area yang nyaman untuk makan, WFC, atau menghabiskan waktu bersama teman dan keluarga.",
  },
  {
    title: "Pilihan menu beragam",
    text: "Pilihan makanan dari menu Nusantara, steak, pasta, pizza, hingga menu Jepang.",
  },
  {
    title: "Fasilitas lengkap",
    text: "Pilihan area indoor dan outdoor, parkir, musholla, live music, serta private room.",
  },
];

export default function Testimonials() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-warm-white py-16 md:py-24 lg:py-32 w-full text-ink-black overflow-hidden">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl flex flex-col items-center">
        
        {/* Rating Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut" }}
          className="text-center mb-16 flex flex-col items-center"
        >
          <div className="flex items-center space-x-2 text-charcoal mb-4" aria-hidden="true">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={28} fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-3 tabular-nums">4.9<span className="text-3xl md:text-5xl text-ink-black/60">/5</span></h2>
          <p className="text-sm font-normal text-ink-black/70 mb-2">
            Dari ulasan pelanggan di Google
          </p>
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-ink-black/50 mt-4">
            Yang sering disukai pelanggan
          </span>
        </motion.div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 w-full">
          {highlightHighlights.map((item, index) => (
            <motion.div
              key={index}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut", delay: shouldReduceMotion ? 0 : index * 0.05 }}
              className="flex flex-col justify-start py-6 border-b border-ink-black/10 md:border-b-0 md:border-r md:last:border-r-0 md:pr-12 last:border-b-0 last:pr-0"
            >
              <div className="w-8 h-px bg-ink-black/30 mb-6" aria-hidden="true" />
              <h3 className="font-display text-xl md:text-2xl font-bold text-ink-black mb-3 leading-snug">
                {item.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-ink-black/75 font-light">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
