"use client";

import { motion } from "framer-motion";
import { Monitor, Container, Network, BarChart3, Brain, Settings } from "lucide-react";
import { Container as ContainerUI } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { useLanguage } from "@/context/LanguageContext";

const labItems = [
  { icon: Monitor, label: "Linux Servers", color: "text-primary" },
  { icon: Container, label: "Docker Environment", color: "text-accent" },
  { icon: Network, label: "Kubernetes", color: "text-primary" },
  { icon: BarChart3, label: "Monitoring Stack", color: "text-accent" },
  { icon: Brain, label: "Local AI Models", color: "text-primary" },
  { icon: Settings, label: "Automation", color: "text-accent" },
];

export function InfrastructureLab() {
  const { t } = useLanguage();

  return (
    <section className="relative py-20 md:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <ContainerUI className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-4">
            {t.infrastructure.label}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            {t.infrastructure.title}{" "}
            <span className="gradient-text">{t.infrastructure.titleHighlight}</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed text-lg md:text-xl">
            {t.infrastructure.description}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {labItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <GlassCard className="h-full group hover:border-primary/20 transition-all duration-300" padding="lg">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-[var(--radius-sm)] bg-white/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                      <Icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                    <span className="text-sm font-medium text-text-secondary group-hover:text-text transition-colors duration-300">
                      {item.label}
                    </span>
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
