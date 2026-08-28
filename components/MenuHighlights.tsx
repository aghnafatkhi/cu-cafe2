"use client";

import { siteConfig } from "@/config/site";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { menuData, MenuCategory, MENU_CATEGORIES } from "@/data/menu";

// Get categories adhering to the defined category order
const categories: MenuCategory[] = Array.from(
  new Set(menuData.map((item) => item.category))
).sort((a, b) => {
  const indexA = MENU_CATEGORIES.indexOf(a);
  const indexB = MENU_CATEGORIES.indexOf(b);
  if (indexA !== -1 && indexB !== -1) return indexA - indexB;
  return 0;
});

export default function MenuHighlights() {
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("Main Signature");

  // Filter items for the active highlight category
  const activeItems = menuData.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="bg-warm-white py-16 md:py-24 lg:py-32 w-full text-ink-black relative">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-4xl">
        
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight mb-4 italic">Jelajahi Menu</h2>
          <div className="w-12 h-px bg-ink-black/30 mx-auto" />
        </div>

        {/* Sticky Category Bar with Scroll Affordance */}
        <div className="sticky top-16 z-30 bg-warm-white/95 backdrop-blur-md pt-3 pb-3 -mx-6 px-6 md:mx-0 md:px-0 mb-8 border-b border-ink-black/10">
          <div 
            className="relative flex flex-row overflow-x-auto gap-2.5 snap-x snap-mandatory items-center py-1 scroll-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-black focus-visible:ring-offset-2 rounded-sm"
            tabIndex={0}
            aria-label="Kategori menu - geser horizontal untuk melihat kategori lainnya"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className={`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-black focus-visible:ring-offset-2 focus-visible:ring-offset-warm-white min-h-[44px] shrink-0 snap-start px-5 py-2.5 text-[11px] tracking-[0.15em] font-bold uppercase transition-colors duration-200 border rounded-full whitespace-nowrap cursor-pointer ${
                  activeCategory === cat
                    ? "bg-ink-black text-pure-white border-ink-black"
                    : "bg-transparent text-ink-black/70 border-ink-black/20 hover:border-ink-black/60 hover:text-ink-black active:scale-95 motion-reduce:active:scale-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Menu List */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              className="flex flex-col"
            >
              {activeItems.map((item) => (
                <div key={item.id} className="group flex flex-col sm:flex-row sm:items-start justify-between py-5 border-b border-ink-black/10 last:border-b-0 transition-opacity hover:opacity-80 gap-4">
                  <div className="flex-1">
                    <h3 className="font-display text-lg md:text-xl font-bold text-ink-black leading-tight mb-1.5">{item.name}</h3>
                    {item.description && (
                      <p className="text-[14px] leading-snug text-ink-black/70 font-light">{item.description}</p>
                    )}
                    {item.options && item.options.map((opt, idx) => (
                      <p key={idx} className="text-[13px] leading-snug text-ink-black/60 italic mt-1.5">{opt}</p>
                    ))}
                    {item.note && (
                      <p className="text-[12px] leading-snug text-ink-black/60 mt-1">{item.note}</p>
                    )}
                    {item.addons && item.addons.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-black/60">Pilihan Topping:</span>
                        {item.addons.map((addon) => (
                          <span key={addon.name} className="inline-flex items-center px-2 py-0.5 rounded bg-ink-black/5 text-[12px] text-ink-black/80">
                            {addon.name} <span className="ml-1.5 font-semibold tabular-nums text-ink-black">{addon.price}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="shrink-0 text-left sm:text-right mt-1 sm:mt-0">
                    {item.price && (
                      <span className="text-base font-semibold text-ink-black tabular-nums">{item.price}</span>
                    )}
                    {item.priceVariants && (
                      <div className="flex flex-col text-[15px] font-semibold text-ink-black space-y-1 tabular-nums">
                        {Object.entries(item.priceVariants).map(([variant, price]) => (
                          <span key={variant} className="text-ink-black/90">
                            <span className="font-sans text-[10px] uppercase tracking-[0.1em] text-ink-black/70 mr-2">{variant}</span>
                            {price}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center border-t border-ink-black/10 pt-12">
          <a
            href={siteConfig.links.whatsappMenu}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-black focus-visible:ring-offset-2 focus-visible:ring-offset-warm-white rounded-sm inline-flex items-center justify-center h-12 px-8 bg-ink-black text-pure-white text-[11px] tracking-[0.2em] font-bold uppercase transition-colors duration-200 hover:bg-charcoal active:scale-95 motion-reduce:active:scale-100 w-full sm:w-auto"
          >
            Tanya Menu & Reservasi
          </a>
        </div>

      </div>
    </section>
  );
}
