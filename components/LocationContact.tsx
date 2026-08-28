"use client";

import { motion, useReducedMotion } from "motion/react";

import { siteConfig } from "@/config/site";

export default function LocationContact() {
  const shouldReduceMotion = useReducedMotion();
  const whatsappUrl = siteConfig.links.whatsapp;

  return (
    <section id="lokasi" className="relative bg-charcoal py-16 md:py-24 lg:py-32 w-full text-pure-white border-t border-pure-white/10">
      
      {/* Corner geometric decoration */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t border-l border-pure-white/20 hidden md:block" aria-hidden="true" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b border-r border-pure-white/20 hidden md:block" aria-hidden="true" />

      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut" }}
            className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight mb-4 italic"
          >
            Kunjungi Kami
          </motion.h2>
          <div className="w-12 h-px bg-warm-white/30 mx-auto" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* Info */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut" }}
            className="flex flex-col space-y-12"
          >
            {/* Address */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-warm-white/70 mb-3">Alamat</h3>
              <p className="font-display text-xl sm:text-2xl text-pure-white leading-relaxed mb-3">
                {siteConfig.business.address.streetAddress},<br />
                {siteConfig.business.address.cluster}, {siteConfig.business.address.addressLocality}
              </p>
              <p className="text-pure-white/70 font-light text-[15px]">
                {siteConfig.business.address.addressRegion} {siteConfig.business.address.postalCode} ({siteConfig.business.address.landmark})
              </p>
            </div>

            {/* Hours */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-warm-white/70 mb-3">Jam Operasional</h3>
              <table className="w-full text-pure-white/80 font-light text-[15px] max-w-sm">
                <tbody>
                  <tr className="border-b border-pure-white/10">
                    <td className="py-2">{siteConfig.business.hours.weekdayLabel}</td>
                    <td className="py-2 text-right tabular-nums font-normal text-pure-white">{siteConfig.business.hours.weekday}</td>
                  </tr>
                  <tr className="border-b border-pure-white/10">
                    <td className="py-2">{siteConfig.business.hours.saturdayLabel}</td>
                    <td className="py-2 text-right tabular-nums font-normal text-pure-white">{siteConfig.business.hours.saturday}</td>
                  </tr>
                  <tr>
                    <td className="py-2">{siteConfig.business.hours.sundayLabel}</td>
                    <td className="py-2 text-right tabular-nums font-normal text-pure-white">{siteConfig.business.hours.sunday}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Contact & Social */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-warm-white/70 mb-3">Reservasi & Info</h3>
              <p className="text-xl text-pure-white mb-6 tabular-nums font-medium">
                {siteConfig.business.phoneDisplay}
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal rounded-sm flex items-center justify-center min-h-[48px] px-8 bg-pure-white text-charcoal text-[11px] tracking-wider font-bold uppercase transition-colors duration-200 hover:bg-warm-white"
                >
                  WhatsApp Kami
                </a>
                <a
                  href={siteConfig.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal rounded-sm flex items-center justify-center min-h-[48px] px-8 border border-pure-white/30 text-pure-white text-[11px] tracking-wider font-bold uppercase transition-colors duration-200 hover:bg-pure-white/10"
                >
                  Instagram
                </a>
              </div>
            </div>
          </motion.div>

          {/* Map Embed */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut", delay: shouldReduceMotion ? 0 : 0.1 }}
            className="w-full aspect-square md:aspect-video lg:aspect-square bg-deep-charcoal border border-pure-white/10 overflow-hidden"
          >
            {/* Simple iframe for Google Maps */}
            <iframe 
              src={siteConfig.links.mapsEmbed} 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Peta lokasi CU@CAFE Kota Wisata"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
