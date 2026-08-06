"use client";

import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { products } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";

export function FeaturedProject() {
  const { t } = useLanguage();
  const featured = products.find((p) => p.featured);
  if (!featured) return null;

  return (
    <section className="relative py-4">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-5">
            {t.featured.label}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-3d mb-4">
            <span className="gradient-text">{featured.title}</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="glass rounded-[var(--radius-lg)] overflow-hidden border border-white/8 shadow-depth-lg"
        >
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="relative bg-gradient-to-br from-primary/10 to-accent/10 p-10 md:p-14 flex items-center justify-center min-h-[320px]">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:30px_30px]" />
              <div className="relative text-center">
                <p className="text-4xl font-bold gradient-text mb-2 text-3d-strong">
                  {featured.title}
                </p>
                <p className="text-sm text-text-secondary">
                  {t.featured.serverMonitoring}
                </p>
                <span className="inline-block mt-3 px-4 py-1.5 text-xs font-medium rounded-full border bg-green-500/15 text-green-400 border-green-500/20">
                  Live
                </span>
              </div>
            </div>

            <div className="p-10 md:p-14">
              <h3 className="text-2xl font-bold mb-6 text-3d">
                {featured.title}
              </h3>
              <p className="text-text-secondary leading-relaxed mb-8 text-lg">
                {featured.longDescription}
              </p>

              {featured.architecture && (
                <div className="glass rounded-[var(--radius-sm)] p-5 mb-8 shadow-depth">
                  <p className="text-xs text-text-secondary uppercase tracking-wider mb-2">
                    {t.featured.architecture}
                  </p>
                  <p className="text-sm text-text">{featured.architecture}</p>
                </div>
              )}

              <div className="flex flex-wrap gap-3 mb-10">
                {featured.tags.map((tag) => (
                  <Badge key={tag} variant="primary">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex flex-wrap gap-5">
                {featured.github && (
                  <a
                    href={featured.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${featured.title} source code on GitHub`}
                  >
                    <Button variant="secondary" size="sm">
                      <Github className="me-1 w-4 h-4" />
                      {t.featured.sourceCode}
                    </Button>
                  </a>
                )}
                {featured.demo && (
                  <a
                    href={featured.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${featured.title} live demo`}
                  >
                    <Button variant="primary" size="sm">
                      <ArrowUpRight className="me-1 w-4 h-4" />
                      {t.featured.liveDemo}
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
