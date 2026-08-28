"use client";

import { motion, useReducedMotion } from "motion/react";
import { Star } from "lucide-react";

const reviews = [
  {
    text: "Tempatnya nyaman banget buat WFC atau nongkrong lama. Pilihan makanannya juga banyak, steak-nya wajib coba.",
    author: "Ulasan Google",
  },
  {
    text: "Area parkirnya luas, ada bagian indoor dan outdoor. Kalau malam minggu ada live music jadi makin seru.",
    author: "Ulasan Google",
  },
  {
    text: "Cocok bawa keluarga karena menunya macam-macam dari sushi sampai pasta. Tempatnya bersih dan mushollanya nyaman.",
    author: "Ulasan Google",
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
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-4">4.9<span className="text-3xl md:text-5xl text-ink-black/60">/5</span></h2>
          <p className="text-sm font-normal text-ink-black/70">
            Dari ulasan pelanggan di Google
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 w-full">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut", delay: shouldReduceMotion ? 0 : index * 0.05 }}
              className="flex flex-col justify-between py-6 border-b border-ink-black/10 md:border-b-0 md:border-r md:last:border-r-0 md:pr-12 last:border-b-0 last:pr-0"
            >
              <div className="mb-8">
                <div className="flex space-x-1 mb-6" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="#1D1D1B" strokeWidth={0} />
                  ))}
                </div>
                <p className="font-display text-lg leading-relaxed italic text-ink-black/90">
                  &quot;{review.text}&quot;
                </p>
              </div>
              <span className="text-xs font-medium text-ink-black/60">
                — {review.author}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
