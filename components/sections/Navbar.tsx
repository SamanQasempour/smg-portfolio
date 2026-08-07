"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const { locale, t, toggleLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["home", "about", "skills", "projects", "journey", "contact"];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(`#${sections[i]}`);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.skills, href: "#skills" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.journey, href: "#journey" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/65 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <Container>
        <nav className="flex items-center justify-between h-16 md:h-20">
          <a
            href="#home"
            className="flex items-center gap-3 group"
            aria-label={`${SITE_CONFIG.name} - Go to homepage`}
          >
            <div className="w-10 h-10 rounded-[var(--radius-sm)] bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-white text-sm">
              {SITE_CONFIG.name}
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-text leading-tight">
                {SITE_CONFIG.name}
              </p>
              <p className="text-xs text-text-secondary">DevOps & AI</p>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-sm rounded-[var(--radius-sm)] transition-all duration-200 ${
                  activeSection === link.href
                    ? "text-text bg-white/8"
                    : "text-text-secondary hover:text-text hover:bg-white/5"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-2 text-sm text-text-secondary hover:text-text transition-colors duration-200 rounded-[var(--radius-sm)] hover:bg-white/5"
              aria-label={locale === "en" ? "Switch to Persian" : "Switch to English"}
            >
              <Globe className="w-4 h-4" />
              <span className="font-medium">{locale === "en" ? "FA" : "EN"}</span>
            </button>
            <a href="#contact" aria-label="Contact us">
              <Button variant="primary" size="sm">
                {t.nav.contact}
              </Button>
            </a>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={toggleLanguage}
              className="p-2 text-text-secondary hover:text-text transition-colors"
              aria-label={locale === "en" ? "Switch to Persian" : "Switch to English"}
            >
              <Globe size={20} />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-text-secondary hover:text-text transition-colors"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </Container>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#0a0a0a]/90 backdrop-blur-md border-t border-white/10 overflow-hidden"
          >
            <Container className="py-6">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-3 rounded-[var(--radius-sm)] transition-colors ${
                      activeSection === link.href
                        ? "text-text bg-white/8"
                        : "text-text-secondary hover:text-text hover:bg-white/5"
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="mt-2"
                  aria-label="Contact us"
                >
                  <Button variant="primary" size="md" className="w-full">
                    {t.nav.contact}
                  </Button>
                </a>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
