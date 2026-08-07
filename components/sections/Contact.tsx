"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SITE_CONFIG } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";

const TelegramIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
);

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    href: SITE_CONFIG.links.github,
    label: "View Saman on GitHub",
  },
  {
    name: "Telegram",
    icon: TelegramIcon,
    href: SITE_CONFIG.links.telegram,
    label: "Contact on Telegram",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: SITE_CONFIG.links.linkedin,
    label: "Connect on LinkedIn",
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: SITE_CONFIG.links.instagram,
    label: "Follow on Instagram",
  },
];

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="relative py-20 md:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="max-w-2xl mx-auto">
            <p className="text-sm text-primary font-medium uppercase tracking-wider mb-4">
              {t.contact.label}
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-3d-strong">
              {t.contact.title}{" "}
              <span className="gradient-text">{t.contact.titleHighlight}</span>
            </h2>
            <p className="text-lg md:text-xl text-text-secondary mb-12">
              {t.contact.description}
            </p>

            <div className="flex flex-wrap justify-center gap-4 md:gap-5">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="group glass rounded-[14px] px-8 md:px-10 py-6 md:py-7 flex items-center gap-4 shadow-depth hover:shadow-depth-lg hover:bg-white/[0.06] hover:border-white/[0.1] transition-all duration-300 hover:-translate-y-[2px]"
                  aria-label={link.label}
                >
                  <link.icon className="w-5 h-5 md:w-6 md:h-6 text-text-secondary group-hover:text-primary transition-colors" />
                  <span className="text-base md:text-lg font-medium">{link.name}</span>
                  <ArrowUpRight className="w-4 h-4 text-text-secondary group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </motion.a>
              ))}
            </div>

            <div className="mt-16 md:mt-20 pt-8 border-t border-border">
              <p className="text-sm text-text-secondary">
                {t.contact.email}{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-primary hover:text-primary-light transition-colors underline underline-offset-4"
                  aria-label={t.contact.emailLabel}
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
