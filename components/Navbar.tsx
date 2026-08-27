"use client";
import { siteConfig } from "@/config/site";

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
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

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

  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  const whatsappUrl = siteConfig.links.whatsapp;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-pure-white/10 h-16 flex items-center px-4 lg:px-8 ${
        isScrolled ? "bg-charcoal/80 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto w-full flex items-center justify-between">
        {/* Brand */}
        <Link href="#home" className="flex items-center gap-2 z-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white/50 focus-visible:ring-offset-4 focus-visible:ring-offset-charcoal rounded-sm ring-offset-0">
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
                  className={`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white/50 focus-visible:ring-offset-4 focus-visible:ring-offset-charcoal rounded-sm text-[10px] tracking-[0.2em] font-medium uppercase transition-opacity duration-200 ${
                    activeSection === link.href.substring(1)
                      ? "text-pure-white opacity-100"
                      : "text-pure-white opacity-60 hover:opacity-100 active:scale-95"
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
            className={`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white/50 focus-visible:ring-offset-4 focus-visible:ring-offset-charcoal rounded-sm border border-pure-white px-5 py-2 text-[10px] tracking-[0.2em] uppercase transition-colors duration-200 ${
              isScrolled 
                ? "bg-pure-white text-charcoal hover:bg-transparent hover:text-pure-white active:scale-95"
                : "bg-transparent text-pure-white hover:bg-pure-white hover:text-charcoal active:scale-95"
            }`}
          >
            Reservasi
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-pure-white z-50 p-3 -mr-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white/50 rounded-sm"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi"
              className="fixed inset-0 bg-charcoal z-40 flex flex-col items-center justify-center space-y-8"
            >
              <ul className="flex flex-col items-center space-y-6">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white/50 focus-visible:ring-offset-4 focus-visible:ring-offset-charcoal rounded-sm p-2 text-2xl font-display uppercase tracking-[0.1em] ${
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
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white/50 focus-visible:ring-offset-4 focus-visible:ring-offset-charcoal rounded-sm mt-8 flex items-center justify-center w-[240px] h-12 text-[11px] font-bold uppercase tracking-[0.2em] bg-pure-white text-charcoal hover:bg-warm-white transition-colors active:scale-95"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Reservasi
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
