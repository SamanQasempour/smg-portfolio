"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { JOURNEY } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";

export function Journey() {
  const { t } = useLanguage();

  return (
    <section id="journey" className="relative py-4">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-5">
            {t.journey.label}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            {t.journey.title}{" "}
            <span className="gradient-text">{t.journey.titleHighlight}</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed text-lg">
            {t.journey.description}
          </p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-accent/50 to-primary/50 md:-translate-x-px" />

          {JOURNEY.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`relative flex items-start gap-8 mb-16 last:mb-0 md:gap-0 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary border-2 border-background md:-translate-x-1.5 -translate-x-1.5 mt-2 z-10 shadow-brand" />

              <div className={`flex-1 ps-12 md:ps-0 ${index % 2 === 0 ? "md:pe-16 md:text-right" : "md:ps-16 md:text-left"}`}>
                <span className="inline-block px-4 py-1.5 text-xs font-bold rounded-full bg-primary/15 text-primary border border-primary/20 mb-4">
                  {item.year}
                </span>
                <h3 className="text-xl font-bold mb-3 text-3d">
                  {item.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="hidden md:block flex-1" />
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="relative flex items-start gap-8 md:gap-0"
          >
            <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-green-400 border-2 border-background md:-translate-x-1.5 -translate-x-1.5 mt-2 z-10 shadow-brand animate-pulse" />
            <div className="flex-1 ps-12 md:ps-0 md:pe-16 md:text-right">
              <span className="inline-block px-4 py-1.5 text-xs font-bold rounded-full bg-green-400/15 text-green-400 border border-green-400/20 mb-4">
                Now
              </span>
              <h3 className="text-xl font-bold mb-3 text-3d text-green-400">
                {t.journey.current}
              </h3>
            </div>
            <div className="hidden md:block flex-1" />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
