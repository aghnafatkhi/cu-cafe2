import { siteConfig } from "@/config/site";
import Link from "next/link";

export default function Footer() {
  const whatsappUrl = siteConfig.links.whatsapp;
  
  return (
    <footer className="bg-ink-black py-12 w-full text-pure-white border-t border-pure-white/5">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl flex flex-col md:flex-row items-center justify-between">
        
        <div className="mb-8 md:mb-0 text-center md:text-left">
          <Link href="#home" className="flex items-center gap-2 justify-center md:justify-start mb-2">
            <div className="w-6 h-6 border border-pure-white flex items-center justify-center">
              <div className="w-2 h-2 bg-pure-white"></div>
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-pure-white">
              {siteConfig.business.brandShort}
            </span>
          </Link>
          <p className="text-pure-white/60 text-xs font-light tracking-wide mt-3">
            {siteConfig.presenter}
          </p>
        </div>

        <div className="mb-8 md:mb-0 flex flex-col items-center space-y-4">
          <nav aria-label="Navigasi footer">
            <ul className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <li><Link href="#home" className="inline-flex items-center min-h-[44px] px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white/50 rounded-sm text-[10px] uppercase tracking-[0.2em] font-medium text-pure-white/70 hover:text-pure-white transition-colors duration-200">Beranda</Link></li>
              <li><Link href="#menu" className="inline-flex items-center min-h-[44px] px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white/50 rounded-sm text-[10px] uppercase tracking-[0.2em] font-medium text-pure-white/70 hover:text-pure-white transition-colors duration-200">Menu</Link></li>
              <li><Link href="#fasilitas" className="inline-flex items-center min-h-[44px] px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white/50 rounded-sm text-[10px] uppercase tracking-[0.2em] font-medium text-pure-white/70 hover:text-pure-white transition-colors duration-200">Fasilitas</Link></li>
              <li><Link href="#lokasi" className="inline-flex items-center min-h-[44px] px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white/50 rounded-sm text-[10px] uppercase tracking-[0.2em] font-medium text-pure-white/70 hover:text-pure-white transition-colors duration-200">Lokasi</Link></li>
            </ul>
          </nav>
          <div className="flex space-x-6">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-[44px] px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white/50 rounded-sm text-[10px] uppercase tracking-[0.2em] font-medium text-pure-white/70 hover:text-pure-white transition-colors duration-200">
              WhatsApp
            </a>
            <a href={siteConfig.links.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-[44px] px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white/50 rounded-sm text-[10px] uppercase tracking-[0.2em] font-medium text-pure-white/70 hover:text-pure-white transition-colors duration-200">
              Instagram
            </a>
          </div>
        </div>

        <div className="text-center md:text-right">
          <p className="text-pure-white/60 text-[10px] uppercase tracking-widest">
            &copy; {new Date().getFullYear()} {siteConfig.business.brandShort}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
