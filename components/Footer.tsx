"use client";

import Link from "next/link";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Menu", href: "#menu" },
  { name: "Fasilitas", href: "#fasilitas" },
  { name: "Lokasi", href: "#lokasi" },
];

export default function Footer() {
  return (
    <footer className="bg-ink-black py-12 w-full text-pure-white border-t border-pure-white/5">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl flex flex-col md:flex-row items-center justify-between">
        
        <div className="mb-8 md:mb-0 text-center md:text-left">
          <Link href="#home" className="flex items-center gap-2 justify-center md:justify-start mb-2">
            <div className="w-6 h-6 border border-pure-white flex items-center justify-center">
              <div className="w-2 h-2 bg-pure-white"></div>
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-pure-white">
              CU@CAFE
            </span>
          </Link>
          <p className="text-pure-white/50 text-[10px] uppercase tracking-[0.2em] font-medium mt-4">
            Presented by Chicken Union
          </p>
        </div>

        <nav className="mb-8 md:mb-0">
          <ul className="flex flex-wrap justify-center space-x-6 md:space-x-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="text-[10px] uppercase tracking-[0.2em] font-medium text-pure-white/70 hover:text-pure-white transition-colors duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-center md:text-right">
          <p className="text-pure-white/40 text-xs tracking-wider">
            &copy; {new Date().getFullYear()} CU@CAFE. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
