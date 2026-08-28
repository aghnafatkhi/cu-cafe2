"use client";
import { siteConfig } from "@/config/site";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { name: "Beranda", href: "#home" },
  { name: "Menu", href: "#menu" },
  { name: "Fasilitas", href: "#fasilitas" },
  { name: "Lokasi", href: "#lokasi" },
];

export default function Navbar() {
  const shouldReduceMotion = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Close mobile menu callback
  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Scroll spy
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = navLinks.map((link) => link.href.substring(1));
      let current = "";
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && window.scrollY >= element.offsetTop - 100) {
          current = section;
        }
      }
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll handler
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (isMobileMenuOpen) {
      closeMobileMenu();
    }

    setTimeout(() => {
      const targetId = href.replace("#", "");
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
      } else if (href === "#home") {
        window.scrollTo({ top: 0, behavior: shouldReduceMotion ? "auto" : "smooth" });
      }
    }, 50);
  };

  // Focus trap and keyboard management for mobile menu
  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const menuEl = mobileMenuRef.current;
    if (!menuEl) return;

    // Focus the first link inside menu upon opening
    const focusableElements = menuEl.querySelectorAll<HTMLElement>(
      'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
    if (focusableElements.length > 0) {
      focusableElements[0].focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMobileMenu();
        toggleButtonRef.current?.focus({ preventScroll: true });
        return;
      }

      if (e.key === "Tab") {
        const focusableInMenu = Array.from(
          menuEl.querySelectorAll<HTMLElement>(
            'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null);

        const allFocusable = toggleButtonRef.current
          ? [toggleButtonRef.current, ...focusableInMenu]
          : focusableInMenu;

        if (allFocusable.length === 0) return;

        const firstEl = allFocusable[0];
        const lastEl = allFocusable[allFocusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstEl) {
            e.preventDefault();
            lastEl.focus();
          }
        } else {
          if (document.activeElement === lastEl) {
            e.preventDefault();
            firstEl.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen, closeMobileMenu]);

  // Toggle mobile menu handler
  const handleToggle = () => {
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
      toggleButtonRef.current?.focus({ preventScroll: true });
    } else {
      setIsMobileMenuOpen(true);
    }
  };

  const whatsappUrl = siteConfig.links.whatsapp;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 border-b border-pure-white/10 h-16 flex items-center px-4 lg:px-8 ${
        isMobileMenuOpen
          ? "bg-charcoal"
          : isScrolled
          ? "bg-charcoal/85 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto w-full flex items-center justify-between">
        {/* Brand */}
        <Link
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="flex items-center gap-2 z-50 min-h-[44px] py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white/50 focus-visible:ring-offset-4 focus-visible:ring-offset-charcoal rounded-sm"
          aria-label={`${siteConfig.business.brandShort} Beranda`}
        >
          <div className="w-6 h-6 border border-pure-white flex items-center justify-center" aria-hidden="true">
            <div className="w-2 h-2 bg-pure-white"></div>
          </div>
          <span className="text-xs font-bold uppercase tracking-[0.4em] text-pure-white">
            {siteConfig.business.brandShort}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8" aria-label="Navigasi utama">
          <ul className="flex space-x-6 lg:space-x-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`inline-flex items-center min-h-[44px] px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white/50 focus-visible:ring-offset-4 focus-visible:ring-offset-charcoal rounded-sm text-[11px] tracking-[0.2em] font-medium uppercase transition-opacity duration-200 ${
                    activeSection === link.href.substring(1)
                      ? "text-pure-white opacity-100"
                      : "text-pure-white opacity-60 hover:opacity-100"
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white/50 focus-visible:ring-offset-4 focus-visible:ring-offset-charcoal rounded-sm border border-pure-white px-5 py-2 text-[10px] tracking-[0.2em] uppercase transition-colors duration-200 motion-reduce:transition-none ${
              isScrolled
                ? "bg-pure-white text-charcoal hover:bg-transparent hover:text-pure-white active:scale-95 motion-reduce:active:scale-100"
                : "bg-transparent text-pure-white hover:bg-pure-white hover:text-charcoal active:scale-95 motion-reduce:active:scale-100"
            }`}
          >
            Reservasi
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          ref={toggleButtonRef}
          className="md:hidden text-pure-white z-50 min-w-[44px] min-h-[44px] flex items-center justify-center p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white/50 rounded-sm cursor-pointer"
          onClick={handleToggle}
          aria-label={isMobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMobileMenuOpen ? <X size={24} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={24} strokeWidth={1.5} aria-hidden="true" />}
        </button>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              ref={mobileMenuRef}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: shouldReduceMotion ? 0.05 : 0.25, ease: "easeOut" }}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi"
              className="fixed inset-0 w-full h-[100dvh] min-h-[100dvh] bg-charcoal z-40 flex flex-col items-center justify-center space-y-8 px-6 pt-16"
            >
              <nav aria-label="Navigasi menu seluler" className="w-full max-w-xs text-center">
                <ul className="flex flex-col items-center space-y-4">
                  {navLinks.map((link) => (
                    <li key={link.name} className="w-full">
                      <a
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        className={`inline-flex items-center justify-center min-h-[48px] w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white/50 focus-visible:ring-offset-4 focus-visible:ring-offset-charcoal rounded-sm py-2 text-2xl font-display uppercase tracking-[0.1em] ${
                          activeSection === link.href.substring(1)
                            ? "text-pure-white"
                            : "text-warm-white/70 hover:text-pure-white"
                        }`}
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white/50 focus-visible:ring-offset-4 focus-visible:ring-offset-charcoal rounded-sm mt-4 flex items-center justify-center w-[240px] min-h-[48px] text-[11px] font-bold uppercase tracking-[0.2em] bg-pure-white text-charcoal hover:bg-warm-white transition-colors active:scale-95 motion-reduce:active:scale-100"
                onClick={() => {
                  closeMobileMenu();
                }}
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
