"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { menuData, MenuCategory } from "@/data/menu";

// Get unique categories
const categories: MenuCategory[] = Array.from(new Set(menuData.map(item => item.category)));

export default function MenuHighlights() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("Main Signature");
  const [isFullMenuOpen, setIsFullMenuOpen] = useState(false);

  // Filter items for the active highlight category (max 4)
  const highlightedItems = menuData.filter(item => item.category === activeCategory).slice(0, 4);

  return (
    <section id="menu" className="bg-warm-white py-20 md:py-32 w-full text-ink-black">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-5xl leading-tight mb-4 italic">Curated Selections</h2>
          <div className="w-12 h-px bg-ink-black/30 mx-auto" />
        </div>

        {/* Category Chips */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 text-[10px] tracking-[0.2em] font-bold uppercase transition-colors duration-200 border rounded-full ${
                activeCategory === cat
                  ? "bg-ink-black text-pure-white border-ink-black"
                  : "bg-transparent text-ink-black border-ink-black/20 hover:border-ink-black/60"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Highlights List */}
        <div className="min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col space-y-8"
            >
              {highlightedItems.map((item) => (
                <div key={item.id} className="group relative flex flex-col md:flex-row md:items-baseline justify-between transition-transform duration-200 hover:scale-[1.01] bg-pure-white p-6 shadow-sm">
                  <div className="flex-1 pr-4">
                    <h3 className="font-display text-lg md:text-xl font-bold text-ink-black mb-1">{item.name}</h3>
                    {item.description && (
                      <p className="text-ink-black/60 text-sm font-light leading-relaxed">{item.description}</p>
                    )}
                  </div>
                  <div className="mt-2 md:mt-0 shrink-0 text-right">
                    {item.price && (
                      <span className="font-mono text-base font-medium">{item.price}</span>
                    )}
                    {item.priceVariants && (
                      <div className="flex flex-col font-mono text-sm font-medium">
                        {Object.entries(item.priceVariants).map(([variant, price]) => (
                          <span key={variant} className="text-ink-black/80">{variant}: {price}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Full Menu CTA */}
        <div className="mt-16 text-center border-t border-ink-black/10 pt-12">
          <button
            onClick={() => setIsFullMenuOpen(!isFullMenuOpen)}
            className="px-8 py-3.5 bg-ink-black text-pure-white text-sm uppercase tracking-wider transition-colors duration-200 hover:bg-charcoal"
          >
            {isFullMenuOpen ? "Tutup Menu Lengkap" : "Lihat Menu Lengkap"}
          </button>
        </div>

        {/* Full Menu Accordion */}
        <AnimatePresence>
          {isFullMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="overflow-hidden mt-12"
            >
              <div className="space-y-16 py-8">
                {categories.map((cat) => {
                  const items = menuData.filter(i => i.category === cat);
                  return (
                    <div key={cat}>
                      <h3 className="font-display text-2xl uppercase tracking-widest text-ink-black border-b border-ink-black/20 pb-2 mb-6">
                        {cat}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                        {items.map((item) => (
                          <div key={item.id} className="flex flex-col md:flex-row md:items-baseline justify-between">
                            <div className="flex-1 pr-4">
                              <h4 className="font-display text-base font-bold text-ink-black">{item.name}</h4>
                              {item.description && (
                                <p className="text-ink-black/60 text-xs font-light mt-1">{item.description}</p>
                              )}
                            </div>
                            <div className="mt-1 md:mt-0 shrink-0 text-right">
                              {item.price && (
                                <span className="font-mono text-sm font-medium">{item.price}</span>
                              )}
                              {item.priceVariants && (
                                <div className="flex flex-col font-mono text-xs font-medium">
                                  {Object.entries(item.priceVariants).map(([variant, price]) => (
                                    <span key={variant} className="text-ink-black/80">{variant} {price}</span>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
                <div className="text-center pt-8">
                  <a
                    href="https://wa.me/6281111113446?text=Halo%20CU@CAFE,%20saya%20mau%20lihat%20menu%20lengkap"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-8 py-3.5 border border-ink-black text-ink-black text-sm uppercase tracking-wider transition-colors duration-200 hover:bg-ink-black hover:text-pure-white"
                  >
                    Tanya Menu via WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
