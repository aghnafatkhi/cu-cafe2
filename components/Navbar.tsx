"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Menu", href: "#menu" },
  { name: "Fasilitas", href: "#fasilitas" },
  { name: "Lokasi", href: "#lokasi" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // ScrollSpy logic
      const sections = navLinks.map(link => link.href.substring(1));
      let current = "";
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && window.scrollY >= (element.offsetTop - 100)) {
          current = section;
        }
      }
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const whatsappUrl = "https://wa.me/6281111113446?text=Halo%20CU@CAFE,%20saya%20ingin%20reservasi";

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-pure-white/10 h-16 flex items-center px-4 lg:px-8 ${
        isScrolled ? "bg-charcoal/80 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto w-full flex items-center justify-between">
        {/* Brand */}
        <Link href="#home" className="flex items-center gap-2 z-50">
          <div className="w-6 h-6 border border-pure-white flex items-center justify-center">
            <div className="w-2 h-2 bg-pure-white"></div>
          </div>
          <span className="text-xs font-bold uppercase tracking-[0.4em] text-pure-white">
            CU@CAFE
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          <ul className="flex space-x-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`text-[10px] tracking-[0.2em] font-medium uppercase transition-opacity duration-200 ${
                    activeSection === link.href.substring(1)
                      ? "text-pure-white opacity-100"
                      : "text-pure-white opacity-60 hover:opacity-100"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`border border-pure-white px-5 py-2 text-[10px] tracking-[0.2em] uppercase transition-colors duration-200 ${
              isScrolled 
                ? "bg-pure-white text-charcoal hover:bg-transparent hover:text-pure-white"
                : "bg-transparent text-pure-white hover:bg-pure-white hover:text-charcoal"
            }`}
          >
            Reservasi
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-pure-white z-50 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-charcoal z-40 flex flex-col items-center justify-center space-y-8"
            >
              <ul className="flex flex-col items-center space-y-6">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`text-2xl font-display uppercase tracking-wider ${
                        activeSection === link.href.substring(1)
                          ? "text-pure-white"
                          : "text-warm-white/70"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 px-8 py-3 text-sm uppercase tracking-wider bg-pure-white text-charcoal hover:bg-warm-white transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Reservasi via WhatsApp
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
