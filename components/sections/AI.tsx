"use client";

import { motion } from "framer-motion";
import {
  MessageSquare,
  Sparkles,
  Brain,
  Cpu,
  WandSparkles,
  CheckCircle,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { useLanguage } from "@/context/LanguageContext";

const toolIcons = [MessageSquare, Sparkles, Brain, Cpu, WandSparkles];

export function AIDev() {
  const { t } = useLanguage();

  const toolKeys = [
    "chatgpt",
    "gemini",
    "ollama",
    "localLlms",
    "aiCoding",
  ] as const;

  return (
    <section id="ai" className="relative py-20 md:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />
      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-4">
            {t.ai.label}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            {t.ai.title}{" "}
            <span className="gradient-text">{t.ai.titleHighlight}</span>
          </h2>
          <p className="text-text-secondary max-w-3xl mx-auto leading-relaxed text-lg md:text-xl">
            {t.ai.description}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20">
          {toolKeys.map((key, index) => {
            const Icon = toolIcons[index];
            const tool = t.ai.tools[key];
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <GlassCard
                  className="h-full group hover:border-primary/20 transition-all duration-300"
                  padding="lg"
                >
                  <div className="w-12 h-12 rounded-[var(--radius-sm)] bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-5 group-hover:shadow-brand transition-shadow duration-300">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3 text-3d">
                    {tool.name}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {tool.description}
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
          className="glass rounded-[var(--radius-lg)] p-8 md:p-12 shadow-depth-lg"
        >
          <h3 className="text-xl font-bold mb-8 text-center text-3d-strong">
            {t.ai.usageTitle}
          </h3>
          <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
            {t.ai.usage.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center gap-3"
              >
                <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                <span className="text-text-secondary">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
