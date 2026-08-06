"use client";

import { motion } from "framer-motion";
import { Server, Code, Brain } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { stackCategories } from "@/data/stack";
import { useLanguage } from "@/context/LanguageContext";

const iconMap: Record<string, React.ElementType> = {
  Server,
  Code,
  Brain,
};

export function TechStack() {
  const { t } = useLanguage();

  return (
    <section id="stack" className="relative">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-5">
            {t.stack.label}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            {t.stack.title}{" "}
            <span className="gradient-text">{t.stack.titleHighlight}</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed text-lg">
            {t.stack.description}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10">
          {stackCategories.map((category, index) => {
            const Icon = iconMap[category.icon] || Code;
            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <GlassCard className="h-full" padding="lg">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-[var(--radius-sm)] bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold">{category.name}</h3>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    {category.skills.map((skill) => (
                      <div
                        key={skill}
                        className="px-4 py-2 rounded-[var(--radius-sm)] bg-white/5 border border-border hover:border-primary/30 hover:bg-primary/5 transition-all duration-200"
                      >
                        <span className="text-sm text-text-secondary hover:text-text transition-colors">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
