"use client";

import { siteConfig } from "@/config/site";
import { useState, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  menuData,
  MenuCategory,
  FOOD_CATEGORIES,
  BEVERAGE_CATEGORIES,
  CATEGORY_DISPLAY_NAMES,
  categoryMeta,
} from "@/data/menu";

type MenuType = "Makanan" | "Minuman";

export default function MenuHighlights() {
  const shouldReduceMotion = useReducedMotion();
  const [activeType, setActiveType] = useState<MenuType>("Makanan");
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("Main Signature");
  const subCategoriesRef = useRef<HTMLDivElement>(null);

  // Get current categories based on selected Level 1 type
  const currentCategories = activeType === "Makanan" ? FOOD_CATEGORIES : BEVERAGE_CATEGORIES;

  // Handle switching Level 1 type and resetting horizontal subcategory scroller
  const handleTypeChange = (type: MenuType) => {
    setActiveType(type);
    if (type === "Makanan") {
      setActiveCategory("Main Signature");
    } else {
      setActiveCategory("Signature Drinks");
    }

    if (subCategoriesRef.current) {
      subCategoriesRef.current.scrollTo({
        left: 0,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    }
  };

  // Handle category selection and auto-center the active category tab
  const handleCategorySelect = (
    cat: MenuCategory,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    setActiveCategory(cat);

    if (e.currentTarget && subCategoriesRef.current) {
      const container = subCategoriesRef.current;
      const button = e.currentTarget;
      const targetScroll =
        button.offsetLeft - container.clientWidth / 2 + button.clientWidth / 2;

      container.scrollTo({
        left: targetScroll,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    }
  };

  // Filter items for the active category
  const activeItems = menuData.filter((item) => item.category === activeCategory);
  const currentMeta = categoryMeta[activeCategory];

  return (
    <section id="menu" className="bg-warm-white py-16 md:py-24 lg:py-32 w-full text-ink-black relative">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-4xl">
        
        {/* Header */}
        <div className="text-center mb-8 md:mb-10">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight mb-4 italic">Jelajahi Menu</h2>
          <div className="w-12 h-px bg-ink-black/30 mx-auto" />
        </div>

        {/* Combined Sticky Navigation Container (Level 1 & Level 2) */}
        <div className="sticky top-16 z-30 bg-warm-white/95 backdrop-blur-md pt-3 pb-0 -mx-6 px-6 md:mx-0 md:px-0 mb-8 border-b border-ink-black/15 shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
          
          {/* Level 1: Compact Segmented Control (Makanan / Minuman) */}
          <div className="flex justify-center mb-2.5">
            <div 
              className="inline-flex p-0.5 bg-ink-black/5 rounded-full border border-ink-black/10"
              role="tablist"
              aria-label="Pilihan tipe menu"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeType === "Makanan"}
                onClick={() => handleTypeChange("Makanan")}
                className={`min-h-[44px] px-5 py-1 text-xs sm:text-[13px] font-semibold rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-black ${
                  activeType === "Makanan"
                    ? "bg-ink-black text-pure-white shadow-xs"
                    : "bg-transparent text-ink-black/70 hover:text-ink-black"
                }`}
              >
                Makanan
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeType === "Minuman"}
                onClick={() => handleTypeChange("Minuman")}
                className={`min-h-[44px] px-5 py-1 text-xs sm:text-[13px] font-semibold rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-black ${
                  activeType === "Minuman"
                    ? "bg-ink-black text-pure-white shadow-xs"
                    : "bg-transparent text-ink-black/70 hover:text-ink-black"
                }`}
              >
                Minuman
              </button>
            </div>
          </div>

          {/* Level 2: Editorial Sub-Category Tabs */}
          <div 
            ref={subCategoriesRef}
            className="relative flex flex-row overflow-x-auto gap-5 sm:gap-7 items-center scroll-smooth motion-reduce:scroll-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-black rounded-sm hide-scrollbar"
            tabIndex={0}
            aria-label="Kategori menu - geser horizontal untuk melihat kategori lainnya"
          >
            {currentCategories.map((cat) => {
              const isActive = activeCategory === cat;
              const displayName = CATEGORY_DISPLAY_NAMES[cat] || cat;
              return (
                <button
                  key={cat}
                  onClick={(e) => handleCategorySelect(cat, e)}
                  aria-pressed={isActive}
                  className={`min-h-[44px] flex items-center shrink-0 text-[13px] sm:text-[14px] font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer relative pb-2.5 pt-0.5 border-b-2 ${
                    isActive
                      ? "text-ink-black border-ink-black font-semibold"
                      : "text-ink-black/55 border-transparent hover:text-ink-black/90 hover:border-ink-black/30"
                  }`}
                >
                  {displayName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category-Level Information Banner (if available) */}
        {currentMeta?.note && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="mb-6 px-4 py-3 bg-ink-black/[0.04] border-l-2 border-ink-black/50 text-[13px] sm:text-[14px] text-ink-black/80 font-normal leading-relaxed"
          >
            {currentMeta.note}
          </motion.div>
        )}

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
                <div key={item.id} className="group flex flex-col sm:flex-row sm:items-start justify-between py-5 border-b border-ink-black/10 last:border-b-0 transition-opacity hover:opacity-85 gap-4">
                  <div className="flex-1">
                    <h3 className="font-display text-lg md:text-xl font-bold text-ink-black leading-tight mb-1.5">
                      {item.name}
                    </h3>
                    {item.description && (
                      <p className="text-[14px] leading-relaxed text-ink-black/75 font-light">
                        {item.description}
                      </p>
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
