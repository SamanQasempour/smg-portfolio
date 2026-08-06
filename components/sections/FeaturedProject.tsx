"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { projects } from "@/data/projects";

export function FeaturedProject() {
  const featured = projects.find((p) => p.featured);
  if (!featured) return null;

  return (
    <section className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-4">
            Featured Project
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="gradient-text">{featured.title}</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="glass rounded-[var(--radius-lg)] overflow-hidden border border-white/8"
        >
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="relative bg-gradient-to-br from-primary/10 to-accent/10 p-8 md:p-12 flex items-center justify-center min-h-[300px]">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:30px_30px]" />
              <div className="relative text-center">
                <div className="text-6xl mb-4">🚀</div>
                <p className="text-xl font-bold gradient-text">
                  {featured.title}
                </p>
                <p className="text-sm text-text-secondary mt-2">
                  DevOps Control Center
                </p>
              </div>
            </div>

            <div className="p-8 md:p-12">
              <h3 className="text-2xl font-bold mb-4">{featured.title}</h3>
              <p className="text-text-secondary leading-relaxed mb-6">
                {featured.longDescription}
              </p>

              {featured.architecture && (
                <div className="glass rounded-[var(--radius-sm)] p-4 mb-6">
                  <p className="text-xs text-text-secondary uppercase tracking-wider mb-2">
                    Architecture
                  </p>
                  <p className="text-sm text-text">{featured.architecture}</p>
                </div>
              )}

              <div className="flex flex-wrap gap-2 mb-8">
                {featured.tags.map((tag) => (
                  <Badge key={tag} variant="primary">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                {featured.github && (
                  <a href={featured.github} target="_blank" rel="noopener noreferrer">
                    <Button variant="secondary" size="sm">
                      <Github className="mr-2 w-4 h-4" />
                      Source Code
                    </Button>
                  </a>
                )}
                {featured.demo && (
                  <a href={featured.demo} target="_blank" rel="noopener noreferrer">
                    <Button variant="primary" size="sm">
                      <ExternalLink className="mr-2 w-4 h-4" />
                      Live Demo
                    </Button>
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
