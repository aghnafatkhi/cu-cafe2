"use client";

import { motion } from "motion/react";
import { MapPin, Clock, Phone, Instagram } from "lucide-react";

export default function LocationContact() {
  const whatsappUrl = "https://wa.me/6281111113446?text=Halo%20CU@CAFE,%20saya%20ingin%20reservasi";

  return (
    <section id="lokasi" className="relative bg-charcoal py-20 md:py-32 w-full text-pure-white border-t border-pure-white/10">
      
      {/* Corner geometric decoration */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t border-l border-pure-white/20 hidden md:block" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b border-r border-pure-white/20 hidden md:block" />

      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl md:text-5xl leading-tight mb-4 italic"
          >
            Kunjungi Kami
          </motion.h2>
          <div className="w-12 h-px bg-warm-white/30 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >
            {/* Address */}
            <div className="flex items-start space-x-4">
              <MapPin className="text-pure-white/70 shrink-0 mt-1" size={24} strokeWidth={1.5} />
              <div>
                <h3 className="font-display text-xl mb-2">Lokasi</h3>
                <p className="text-warm-white/70 font-light leading-relaxed">
                  Jl. Wisata Utama No. 30 Blok I1,<br />
                  Cluster Amsterdam, Ciangsana,<br />
                  Kecamatan Gunung Putri, Kabupaten Bogor,<br />
                  Jawa Barat 16968 (Dekat AEON Mall Kota Wisata)
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start space-x-4">
              <Clock className="text-pure-white/70 shrink-0 mt-1" size={24} strokeWidth={1.5} />
              <div className="w-full">
                <h3 className="font-display text-xl mb-3">Jam Operasional</h3>
                <table className="w-full text-warm-white/70 font-light text-sm max-w-sm">
                  <tbody>
                    <tr className="border-b border-pure-white/10">
                      <td className="py-2">Senin – Jumat</td>
                      <td className="py-2 text-right">08:00 – 22:00</td>
                    </tr>
                    <tr className="border-b border-pure-white/10">
                      <td className="py-2">Sabtu</td>
                      <td className="py-2 text-right">08:00 – 23:00</td>
                    </tr>
                    <tr>
                      <td className="py-2">Minggu</td>
                      <td className="py-2 text-right">08:00 – 22:00</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Contact */}
            <div className="flex items-start space-x-4">
              <Phone className="text-pure-white/70 shrink-0 mt-1" size={24} strokeWidth={1.5} />
              <div>
                <h3 className="font-display text-xl mb-2">Reservasi & Kontak</h3>
                <p className="text-warm-white/70 font-light mb-4">
                  0811-1113-446
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-8 py-3 bg-pure-white text-charcoal text-[10px] tracking-[0.2em] font-bold uppercase transition-colors duration-200 hover:bg-warm-white"
                >
                  WhatsApp Reservasi
                </a>
              </div>
            </div>

            {/* Social */}
            <div className="flex items-start space-x-4">
              <Instagram className="text-pure-white/70 shrink-0 mt-1" size={24} strokeWidth={1.5} />
              <div>
                <h3 className="font-display text-xl mb-2">Instagram</h3>
                <a
                  href="https://instagram.com/cuatcafe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-warm-white/70 font-light hover:text-pure-white transition-colors"
                >
                  @cuatcafe
                </a>
              </div>
            </div>

          </motion.div>

          {/* Map Embed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full aspect-square md:aspect-video lg:aspect-square bg-deep-charcoal border border-pure-white/10 overflow-hidden"
          >
            {/* Simple iframe for Google Maps */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.344428051756!2d106.95372331528616!3d-6.388236795377508!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69941a547fae3f%3A0xc3f88f1d7d5cb185!2sCU%40CAFE%20Kota%20Wisata!5e0!3m2!1sen!2sid!4v1689230000000!5m2!1sen!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Location Map"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
