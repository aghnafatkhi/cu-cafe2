"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { menuData } from "@/data/menu";

const featuredDishesConfig = [
  {
    id: "rib-eyed-steak-meltique",
    image: "https://picsum.photos/seed/steak/800/1000",
  },
  {
    id: "maguro-rolls",
    image: "https://picsum.photos/seed/sushi/800/1000",
  },
  {
    id: "beef-mushroom-pesto-pizza",
    image: "https://picsum.photos/seed/pizza/800/1000",
  },
  {
    id: "beef-negi-ramen",
    image: "https://picsum.photos/seed/ramen/800/1000",
  },
];

export default function FeaturedDishes() {
  const shouldReduceMotion = useReducedMotion();

  const featuredItems = featuredDishesConfig
    .map((config) => {
      const item = menuData.find((m) => m.id === config.id);
      if (!item) return null;
      return {
        ...item,
        image: config.image,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <section className="bg-charcoal py-16 md:py-24 lg:py-32 w-full text-pure-white">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl">
        
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight mb-4 italic">
              Menu Favorit
            </h2>
            <p className="text-warm-white/70 max-w-md font-light text-[15px] sm:text-base">
              Pilihan menu favorit pelanggan kami, dari steak hingga sushi dan ramen.
            </p>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut", delay: shouldReduceMotion ? 0 : index * 0.05 }}
              className="group flex flex-col"
            >
              <div className="relative w-full aspect-[4/5] sm:aspect-square lg:aspect-[3/4] overflow-hidden bg-deep-charcoal mb-5">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out md:group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col flex-1 justify-between">
                <div>
                  <span className="block text-[10px] tracking-[0.2em] font-bold uppercase text-warm-white/70 mb-2">
                    {item.category}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl text-pure-white leading-snug mb-2">
                    {item.name}
                  </h3>
                </div>
                <span className="text-sm font-semibold text-pure-white/90 tabular-nums">
                  {item.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
