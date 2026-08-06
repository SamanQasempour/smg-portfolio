"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SITE_CONFIG } from "@/lib/constants";

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    href: SITE_CONFIG.links.github,
    label: "View GitHub Profile",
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
  return (
    <section id="contact" className="py-24 md:py-32 relative">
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
              Get In Touch
            </p>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to build{" "}
              <span className="gradient-text">something?</span>
            </h2>
            <p className="text-xl text-text-secondary mb-12">
              Let&apos;s connect.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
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
                  className="group glass rounded-[var(--radius-md)] px-8 py-6 flex items-center gap-4 hover:bg-white/8 hover:border-white/12 transition-all duration-300"
                  aria-label={link.label}
                >
                  <link.icon className="w-6 h-6 text-text-secondary group-hover:text-primary transition-colors" />
                  <span className="text-lg font-medium">{link.name}</span>
                  <ArrowUpRight className="w-4 h-4 text-text-secondary group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </motion.a>
              ))}
            </div>

            <div className="mt-16 pt-8 border-t border-border">
              <p className="text-sm text-text-secondary">
                Or email me directly at{" "}
                <a
                  href="mailto:hello@samanmg.ir"
                  className="text-primary hover:text-primary-light transition-colors underline underline-offset-4"
                >
                  hello@samanmg.ir
                </a>
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
