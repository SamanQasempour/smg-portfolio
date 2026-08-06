"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Lightbulb, Layers } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";

import { useLanguage } from "@/context/LanguageContext";

const iconMap = [Shield, Zap, Lightbulb, Layers];

export function About() {
  const { t } = useLanguage();

  const values = [
    t.about.values.engineering,
    t.about.values.reliability,
    t.about.values.innovation,
    t.about.values.simplicity,
  ];

  return (
    <section id="about" className="relative py-4">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-5">
            {t.about.label}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-3d-strong">
            {t.about.title}{" "}
            <span className="gradient-text">{t.about.titleHighlight}</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed text-lg">
            {t.about.description}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24 md:mb-32">
          {values.map((item, index) => {
            const Icon = iconMap[index];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <GlassCard className="h-full text-center" padding="lg">
                  <div className="w-14 h-14 mx-auto mb-5 rounded-[var(--radius-sm)] bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shadow-brand">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3 text-3d">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="glass rounded-[var(--radius-lg)] p-10 md:p-14 text-center shadow-depth-lg"
        >
          <h3 className="text-2xl font-bold mb-6 text-3d">
            {t.about.whyTitle}{" "}
            <span className="gradient-text">{t.about.whyHighlight}</span>?
          </h3>
          <p className="text-text-secondary max-w-3xl mx-auto leading-relaxed mb-10 text-lg">
            {t.about.whyDescription}
          </p>
          <div className="flex flex-wrap justify-center gap-12">
            <div className="text-center">
              <p className="text-3xl font-bold gradient-text text-3d">100%</p>
              <p className="text-sm text-text-secondary">
                {t.about.stats.focus}
              </p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold gradient-text text-3d">24/7</p>
              <p className="text-sm text-text-secondary">
                {t.about.stats.reliability}
              </p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold gradient-text text-3d">Open</p>
              <p className="text-sm text-text-secondary">
                {t.about.stats.openSource}
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
