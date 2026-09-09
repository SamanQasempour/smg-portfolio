"use client";

import { Container } from "@/components/ui/Container";
import { SITE_CONFIG } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { locale, t } = useLanguage();
  const currentYear = new Date().getFullYear();
  const displayYear =
    locale === "fa" ? currentYear.toLocaleString("fa-IR") : currentYear.toString();

  const navLinks = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.skills, href: "#skills" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.journey, href: "#journey" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <footer className="border-t border-border py-16" role="contentinfo">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-white text-xs">
              {SITE_CONFIG.name}
            </div>
            <span className="text-sm text-text-secondary">
              &copy; {displayYear} {SITE_CONFIG.fullName}. {t.footer.rights}
            </span>
          </div>

          <nav className="flex items-center gap-8" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-text-secondary hover:text-text transition-colors"
                aria-label={link.label}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-text-secondary">
            {t.footer.builtWith}{" "}
            <span className="text-primary">Next.js</span> {t.footer.and}{" "}
            <span className="text-accent">Tailwind CSS</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
