"use client";

import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { products } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";

const statusColors = {
  live: "bg-green-500/15 text-green-400 border-green-500/20",
  "in-development": "bg-yellow-500/15 text-yellow-400 border-yellow-500/20",
  planned: "bg-blue-500/15 text-blue-400 border-blue-500/20",
};

export function Products() {
  const { t } = useLanguage();
  const nonFeatured = products.filter((p) => !p.featured);

  const getStatusLabel = (status: string) => {
    if (status === "live") return t.products.statuses.live;
    if (status === "in-development") return t.products.statuses.inDevelopment;
    return t.products.statuses.planned;
  };

  return (
    <section id="products" className="relative">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-5">
            {t.products.label}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            {t.products.title}{" "}
            <span className="gradient-text">{t.products.titleHighlight}</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed text-lg">
            {t.products.description}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {nonFeatured.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard className="h-full flex flex-col">
                <div className="relative h-52 rounded-[var(--radius-sm)] bg-gradient-to-br from-primary/10 to-accent/10 mb-8 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />
                  <div className="relative text-center">
                    <p className="text-2xl font-bold gradient-text">
                      {product.title}
                    </p>
                    <span
                      className={`inline-block mt-2 px-3 py-1 text-xs font-medium rounded-full border ${
                        statusColors[product.status]
                      }`}
                    >
                      {getStatusLabel(product.status)}
                    </span>
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-3">{product.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed mb-5">
                    {product.description}
                  </p>

                  <div className="flex flex-wrap gap-3 mb-8">
                    {product.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  {product.github && (
                    <a
                      href={product.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${product.title} source code on GitHub`}
                    >
                      <Button variant="ghost" size="sm">
                        <Github className="me-2 w-4 h-4" />
                        {t.products.code}
                      </Button>
                    </a>
                  )}
                  {product.demo && (
                    <a
                      href={product.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${product.title} live demo`}
                    >
                      <Button variant="ghost" size="sm">
                        <ArrowUpRight className="me-2 w-4 h-4" />
                        {t.products.demo}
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
