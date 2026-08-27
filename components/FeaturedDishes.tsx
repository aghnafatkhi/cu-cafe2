"use client";

import { motion } from "motion/react";
import Image from "next/image";

const featuredItems = [
  {
    name: "Rib Eyed Steak Meltique",
    price: "183K",
    category: "Main Signature",
    image: "https://picsum.photos/seed/steak/800/1000",
  },
  {
    name: "Maguro Rolls",
    price: "50K",
    category: "Sushi",
    image: "https://picsum.photos/seed/sushi/800/1000",
  },
  {
    name: "Beef & Mushroom Pesto Pizza",
    price: "45K",
    category: "Pizza",
    image: "https://picsum.photos/seed/pizza/800/1000",
  },
  {
    name: "Beef Negi Ramen",
    price: "49K",
    category: "Ramen",
    image: "https://picsum.photos/seed/ramen/800/1000",
  },
];

export default function FeaturedDishes() {
  return (
    <section className="bg-charcoal py-20 md:py-32 w-full text-pure-white">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <div>
            <h2 className="font-display text-3xl md:text-5xl leading-tight mb-4 italic">
              Featured Creations
            </h2>
            <p className="text-warm-white/70 max-w-md font-light">
              Mencicipi yang terbaik dari dapur kami. Pilihan representatif yang menggabungkan kualitas bahan dan teknik memasak internasional.
            </p>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              className="group relative block w-full aspect-[3/4] overflow-hidden bg-deep-charcoal"
            >
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" />
              
              <div className="absolute bottom-0 left-0 w-full p-6 flex flex-col">
                <span className="text-[10px] tracking-[0.2em] font-bold uppercase text-warm-white/80 mb-2">
                  {item.category}
                </span>
                <div className="flex justify-between items-end">
                  <h3 className="font-display text-xl md:text-2xl text-pure-white leading-snug pr-4">
                    {item.name}
                  </h3>
                  <span className="font-mono text-sm font-medium text-pure-white shrink-0">
                    {item.price}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
