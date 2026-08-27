"use client";

import { motion } from "motion/react";
import Image from "next/image";

export default function About() {
  return (
    <section className="bg-warm-white py-20 md:py-32 w-full">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col space-y-6"
          >
            <h2 className="font-display text-3xl md:text-5xl text-ink-black leading-tight italic">
              A Journey of Taste, <br />
              <span className="text-charcoal/70">Crafted for You</span>
            </h2>
            <div className="w-12 h-px bg-ink-black/30" />
            <p className="text-ink-black/80 leading-relaxed text-lg">
              Presented by Chicken Union, CU@CAFE membawa filosofi &quot;world cuisine&quot; ke tengah Kota Wisata. Kami bukan sekadar coffee shop; ini adalah destinasi casual dining di mana hidangan Western, Jepang, Italia, hingga Nusantara diracik dengan dedikasi tinggi.
            </p>
            <p className="text-ink-black/80 leading-relaxed text-lg">
              Dengan suasana yang homey, estetik, dan pencahayaan hangat, setiap sudut dirancang untuk momen berharga Anda—entah itu bekerja, bersantai, atau merayakan malam bersama orang terdekat.
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="relative w-full aspect-[4/3] md:aspect-square lg:aspect-[3/4]"
          >
            <Image
              src="https://picsum.photos/seed/interior/800/1000"
              alt="Cozy and aesthetic interior of CU@CAFE"
              fill
              className="object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
