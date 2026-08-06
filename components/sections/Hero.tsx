"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG, ABOUT } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-32 md:pt-36 pb-20 md:pb-28 overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-[pulse-glow_4s_ease-in-out_infinite]" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-[pulse-glow_4s_ease-in-out_infinite_2s]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black_20%,transparent_100%)]" />
      </div>

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 glass rounded-full mb-10 shadow-depth"
            >
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm text-text-secondary">
                {t.hero.badge}
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-bold leading-[1.1] tracking-tight mb-8 text-3d-strong">
              {t.hero.title1}{" "}
              <span className="gradient-text">{t.hero.titleHighlight}</span>
              <br />
              {t.hero.title2}
            </h1>

            <p className="text-lg text-text-secondary max-w-lg mb-12 leading-relaxed">
              {t.hero.description}
            </p>

            <div className="flex flex-wrap gap-5">
              <a href="#products">
                <Button variant="primary" size="lg">
                  {t.hero.cta1}
                  <ArrowRight className="ms-1 w-5 h-5" />
                </Button>
              </a>
              <a href="#contact">
                <Button variant="secondary" size="lg">
                  <Mail className="me-1 w-5 h-5" />
                  {t.hero.cta2}
                </Button>
              </a>
            </div>

            <div className="flex items-center gap-10 mt-14 pt-8 border-t border-border">
              {ABOUT.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold gradient-text text-3d">
                    {stat.value}
                  </p>
                  <p className="text-sm text-text-secondary">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 rounded-[var(--radius-lg)] bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl" />
              <div className="relative glass rounded-[var(--radius-lg)] p-10 h-full flex flex-col justify-center items-center border border-white/10 shadow-depth-lg">
                <div className="text-6xl mb-8 font-bold gradient-text text-3d-strong">
                  {SITE_CONFIG.name}
                </div>
                <p className="text-text-secondary text-center max-w-xs mb-10">
                  Engineering reliable systems and digital products
                </p>
                <div className="grid grid-cols-2 gap-5 w-full">
                  <div className="glass rounded-[var(--radius-sm)] p-4 text-center shadow-depth">
                    <p className="text-lg font-semibold text-primary">5+</p>
                    <p className="text-xs text-text-secondary">Products</p>
                  </div>
                  <div className="glass rounded-[var(--radius-sm)] p-4 text-center shadow-depth">
                    <p className="text-lg font-semibold text-accent">15+</p>
                    <p className="text-xs text-text-secondary">
                      Technologies
                    </p>
                  </div>
                  <div className="glass rounded-[var(--radius-sm)] p-4 text-center shadow-depth">
                    <p className="text-lg font-semibold text-primary">3+</p>
                    <p className="text-xs text-text-secondary">
                      Years Building
                    </p>
                  </div>
                  <div className="glass rounded-[var(--radius-sm)] p-4 text-center shadow-depth">
                    <p className="text-lg font-semibold text-accent">10+</p>
                    <p className="text-xs text-text-secondary">Open Source</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
