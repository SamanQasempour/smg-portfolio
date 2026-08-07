"use client";

import { motion } from "framer-motion";
import {
  Rocket,
  Brain,
  Server,
  Terminal,
  Cloud,
  Zap,
  GitBranch,
  Code,
  FileCode,
  Globe,
  Boxes,
  MessageSquare,
  Sparkles,
  CloudCog,
  Network,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { useLanguage } from "@/context/LanguageContext";

const focusIcons = [Rocket, Brain, Server, Terminal, Cloud, Zap, GitBranch];

const toolkitIcons: Record<string, React.ElementType> = {
  python: Code,
  typescript: FileCode,
  javascript: FileCode,
  nextjs: Globe,
  django: Server,
  docker: Boxes,
  linux: Terminal,
  git: GitBranch,
  github: Globe,
  vscode: Code,
  ollama: Brain,
  chatgpt: MessageSquare,
  gemini: Sparkles,
  aws: CloudCog,
  terraform: Network,
  kubernetes: Boxes,
};

export function Focus() {
  const { t } = useLanguage();

  const focusKeys = [
    "devops",
    "ai",
    "backend",
    "linux",
    "cloud",
    "automation",
    "openSource",
  ] as const;

  const toolkitKeys = [
    "python",
    "typescript",
    "javascript",
    "nextjs",
    "django",
    "docker",
    "linux",
    "git",
    "github",
    "vscode",
    "ollama",
    "chatgpt",
    "gemini",
    "aws",
    "terraform",
    "kubernetes",
  ] as const;

  return (
    <section id="focus" className="relative py-20 md:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-4">
            {t.focus.label}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            {t.focus.title}{" "}
            <span className="gradient-text">{t.focus.titleHighlight}</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed text-lg md:text-xl">
            {t.focus.description}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6 mb-20 md:mb-28">
          {focusKeys.map((key, index) => {
            const Icon = focusIcons[index];
            const area = t.focus.areas[key];
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <GlassCard
                  className="h-full group hover:border-primary/20 transition-all duration-300"
                  padding="lg"
                >
                  <div className="w-12 h-12 rounded-[var(--radius-sm)] bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-5 group-hover:shadow-brand transition-shadow duration-300">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-3d">
                    {area.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {area.description}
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
          className="text-center mb-10"
        >
          <h3 className="text-2xl font-bold text-3d-strong">
            {t.focus.toolkitTitle}
          </h3>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4 max-w-4xl mx-auto">
          {toolkitKeys.map((key, index) => {
            const Icon = toolkitIcons[key] || Code;
            const name = t.focus.toolkit[key];
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
              >
                <div className="glass rounded-[var(--radius-md)] px-5 py-4 flex items-center gap-3 border border-border hover:border-primary/20 hover:bg-primary/5 transition-all duration-200 group cursor-default">
                  <Icon className="w-5 h-5 text-text-secondary group-hover:text-primary transition-colors" />
                  <span className="text-sm font-medium text-text-secondary group-hover:text-text transition-colors">
                    {name}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
