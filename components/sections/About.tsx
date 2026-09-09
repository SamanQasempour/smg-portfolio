"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Lightbulb, Layers, Heart } from "lucide-react";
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
    <section id="about" className="relative py-20 md:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-4">
            {t.about.label}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-3d-strong">
            {t.about.title}{" "}
            <span className="gradient-text">{t.about.titleHighlight}</span>
          </h2>
          <p className="text-text-secondary max-w-3xl mx-auto leading-relaxed text-lg md:text-xl">
            {t.about.description}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-20 md:mb-28">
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
          transition={{ duration: 0.5 }}
          className="mb-20 md:mb-28"
        >
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-3">
              <Heart className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-bold text-3d">{t.about.interestsTitle}</h3>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {t.about.interests.map((interest, index) => (
              <motion.span
                key={interest}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="px-5 py-2.5 rounded-full glass border border-border hover:border-primary/30 hover:bg-primary/5 transition-all duration-200 text-sm text-text-secondary hover:text-text"
              >
                {interest}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="glass rounded-[var(--radius-lg)] p-10 md:p-14 text-center shadow-depth-lg"
        >
          <div className="flex flex-wrap justify-center gap-12 md:gap-16">
            {[
              { value: "8+", label: t.about.stats.projects },
              { value: "25+", label: t.about.stats.technologies },
              { value: "3+", label: t.about.stats.experience },
              { value: "6+", label: t.about.stats.openSource },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold gradient-text text-3d">{stat.value}</p>
                <p className="text-sm text-text-secondary mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
