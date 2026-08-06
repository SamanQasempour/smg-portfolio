"use client";

import { motion } from "framer-motion";
import { Terminal, Cpu, Workflow, Zap } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";

const highlights = [
  {
    icon: Terminal,
    title: "System Architecture",
    description: "Designing and building scalable infrastructure systems.",
  },
  {
    icon: Cpu,
    title: "DevOps Automation",
    description: "Automating deployments, monitoring, and operations.",
  },
  {
    icon: Workflow,
    title: "CI/CD Pipelines",
    description: "Streamlining development workflows and delivery.",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Optimizing systems for speed and reliability.",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-4">
            About Me
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Engineering the{" "}
            <span className="gradient-text">Future of Infrastructure</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed">
            I build reliable systems and automate complex workflows. My passion
            lies at the intersection of infrastructure engineering and modern
            technology, where I create solutions that make a real difference.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard className="h-full text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-[var(--radius-sm)] bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
