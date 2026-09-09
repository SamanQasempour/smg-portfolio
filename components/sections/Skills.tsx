"use client";

import { motion } from "framer-motion";
import { Code, Server, Container, Cloud, BarChart3, Brain } from "lucide-react";
import { Container as ContainerUI } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { stackCategories } from "@/data/stack";
import { useLanguage } from "@/context/LanguageContext";

const iconMap: Record<string, React.ElementType> = {
  Code,
  Server,
  Container,
  Cloud,
  BarChart3,
  Brain,
};

export function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="relative py-20 md:py-28">
      <ContainerUI>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-4">
            {t.skills.label}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            {t.skills.title}{" "}
            <span className="gradient-text">{t.skills.titleHighlight}</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed text-lg md:text-xl">
            {t.skills.description}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {stackCategories.map((category, index) => {
            const Icon = iconMap[category.icon] || Code;
            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <GlassCard className="h-full group hover:border-primary/20 transition-all duration-300" padding="lg">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-[var(--radius-sm)] bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:shadow-brand transition-shadow duration-300">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold">
                      {t.skills.categories[category.name.toLowerCase() as keyof typeof t.skills.categories] || category.name}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3.5 py-2 rounded-[var(--radius-sm)] bg-white/5 border border-border hover:border-primary/30 hover:bg-primary/5 transition-all duration-200 text-sm text-text-secondary hover:text-text"
                      >
                        {t.skills.items[skill] || skill}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </ContainerUI>
    </section>
  );
}
