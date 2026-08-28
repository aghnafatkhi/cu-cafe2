"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-warm-white py-16 md:py-24 lg:py-32 w-full">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut" }}
            className="flex flex-col space-y-6"
          >
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-ink-black leading-tight italic">
              Tempat Bersantap, <br />
              <span className="text-charcoal/70">Berkumpul & Berbagi Cerita</span>
            </h2>
            <div className="w-12 h-px bg-ink-black/30" />
            <p className="text-ink-black/80 leading-relaxed text-[15px] sm:text-base lg:text-lg">
              CU@CAFE membawa pilihan menu lintas cuisine ke tengah Kota Wisata. Kami menghadirkan tempat makan santai di mana hidangan Nusantara, Western, Jepang, hingga Italia dapat dinikmati bersama dalam satu meja.
            </p>
            <p className="text-ink-black/80 leading-relaxed text-[15px] sm:text-base lg:text-lg">
              Dengan area indoor dan outdoor yang luas, live music, dan fasilitas lengkap, CU@CAFE dirancang untuk menemani waktu santai Anda—baik untuk WFC, makan malam keluarga, maupun berkumpul dengan teman.
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut", delay: shouldReduceMotion ? 0 : 0.15 }}
            className="relative w-full aspect-[4/5] sm:aspect-square lg:aspect-[3/4]"
          >
            <Image
              src="https://picsum.photos/seed/interior/800/1000"
              alt="Suasana interior CU@CAFE yang nyaman"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
