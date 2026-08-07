"use client";

import { motion } from "framer-motion";
import { Target } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { JOURNEY } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";

export function Journey() {
  const { t } = useLanguage();

  const goalKeys = ["shortTerm", "oneYear", "threeYears", "fiveYears"] as const;

  return (
    <section id="journey" className="relative py-20 md:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-4">
            {t.journey.label}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            {t.journey.title}{" "}
            <span className="gradient-text">{t.journey.titleHighlight}</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed text-lg md:text-xl">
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
              className={`relative flex items-start gap-8 mb-14 last:mb-0 md:gap-0 ${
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

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="mt-20 md:mt-28"
        >
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 mb-3">
              <Target className="w-5 h-5 text-primary" />
              <h3 className="text-2xl font-bold text-3d-strong">
                {t.journey.goalsTitle}
              </h3>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 max-w-5xl mx-auto">
            {goalKeys.map((key, index) => {
              const goal = t.journey.goals[key];
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <GlassCard
                    className="h-full text-center group hover:border-primary/20 transition-all duration-300"
                    padding="lg"
                  >
                    <div className="w-10 h-10 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">{index + 1}</span>
                    </div>
                    <h4 className="text-base font-semibold mb-2 text-3d">
                      {goal.title}
                    </h4>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {goal.description}
                    </p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
