"use client";

import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { projects } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";

const statusColors = {
  live: "bg-green-500/15 text-green-400 border-green-500/20",
  "in-development": "bg-yellow-500/15 text-yellow-400 border-yellow-500/20",
  planned: "bg-blue-500/15 text-blue-400 border-blue-500/20",
};

export function Projects() {
  const { t, locale } = useLanguage();

  return (
    <section id="projects" className="relative py-20 md:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-4">
            {t.projects.label}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            {t.projects.title}{" "}
            <span className="gradient-text">{t.projects.titleHighlight}</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed text-lg md:text-xl">
            {t.projects.description}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard className="h-full flex flex-col group hover:border-primary/20 transition-all duration-300">
                <div className="relative h-52 rounded-[var(--radius-sm)] bg-gradient-to-br from-primary/10 to-accent/10 mb-6 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />
                  <div className="relative text-center">
                    <p className="text-2xl font-bold gradient-text">
                      {t.projects.titles[project.id] || project.title}
                    </p>
                    <span
                      className={`inline-block mt-3 px-3 py-1 text-xs font-medium rounded-full border ${
                        statusColors[project.status]
                      }`}
                    >
                      {project.status === "live"
                        ? t.projects.statuses.live
                        : project.status === "in-development"
                          ? t.projects.statuses.inDevelopment
                          : t.projects.statuses.planned}
                    </span>
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-3">
                    {t.projects.titles[project.id] || project.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed mb-5">
                    {locale === "fa"
                      ? t.projects.descriptions[project.id] || project.descriptionFa
                      : project.description}
                  </p>

                  <div className="flex flex-wrap gap-2.5 mb-6">
                    {project.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                    >
                      <Button variant="ghost" size="sm">
                        <Github className="me-2 w-4 h-4" />
                        {t.projects.github}
                      </Button>
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} live demo`}
                    >
                      <Button variant="ghost" size="sm">
                        <ArrowUpRight className="me-2 w-4 h-4" />
                        {t.projects.live}
                      </Button>
                    </a>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
