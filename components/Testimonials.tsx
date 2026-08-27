"use client";

import { motion } from "motion/react";
import { Star } from "lucide-react";

const reviews = [
  {
    text: "Suasananya sangat homey dan estetik, cocok banget buat nongkrong lama atau WFC. Makanannya juga enak, terutama steak-nya.",
    author: "Local Guide",
  },
  {
    text: "Tempatnya luas, ada area indoor dan outdoor yang nyaman. Pelayanan ramah, dan pas malam hari ada live music yang bikin suasana makin asik.",
    author: "Food Enthusiast",
  },
  {
    text: "Pilihan menunya beragam dari sushi sampai pasta. Area parkir luas dan fasilitas musholla juga sangat bersih.",
    author: "Family Visitor",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-warm-white py-20 md:py-32 w-full text-ink-black overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl flex flex-col items-center">
        
        {/* Rating Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 flex flex-col items-center"
        >
          <div className="flex items-center space-x-2 text-charcoal mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={28} fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <h2 className="font-display text-5xl md:text-7xl font-bold mb-4">4.9<span className="text-3xl md:text-5xl text-ink-black/40">/5</span></h2>
          <p className="text-ink-black/70 tracking-wide uppercase text-sm">
            Berdasarkan ±3.766 ulasan pelanggan
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-pure-white p-8 md:p-10 border border-ink-black/5 flex flex-col justify-between"
            >
              <div className="mb-8">
                <div className="flex space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#1D1D1B" strokeWidth={0} />
                  ))}
                </div>
                <p className="text-ink-black/80 leading-relaxed font-light italic">
                  &quot;{review.text}&quot;
                </p>
              </div>
              <span className="text-xs uppercase tracking-widest font-medium text-ink-black/50">
                — {review.author}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
