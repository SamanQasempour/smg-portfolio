"use client";

import { Container } from "@/components/ui/Container";
import { SITE_CONFIG, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-12">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-white text-xs">
              SMG
            </div>
            <span className="text-sm text-text-secondary">
              &copy; {currentYear} {SITE_CONFIG.fullName}. All rights reserved.
            </span>
          </div>

          <nav className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-text-secondary hover:text-text transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-text-secondary">
            Built with{" "}
            <span className="text-primary">Next.js</span> &amp;{" "}
            <span className="text-accent">Tailwind CSS</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
