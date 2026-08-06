"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-[pulse-glow_4s_ease-in-out_infinite]" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-[pulse-glow_4s_ease-in-out_infinite_2s]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black_20%,transparent_100%)]" />
      </div>

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8"
            >
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm text-text-secondary">
                Available for new projects
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-bold leading-[1.1] tracking-tight mb-6">
              Building{" "}
              <span className="gradient-text">Reliable Systems</span>
              <br />
              and Digital Products.
            </h1>

            <p className="text-lg text-text-secondary max-w-lg mb-10 leading-relaxed">
              I&apos;m Saman Qasempour, a DevOps Engineer and Developer
              focused on infrastructure, automation and modern technology.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#projects">
                <Button variant="primary" size="lg">
                  View Projects
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </a>
              <a href="#contact">
                <Button variant="secondary" size="lg">
                  <Mail className="mr-2 w-5 h-5" />
                  Contact Me
                </Button>
              </a>
            </div>

            <div className="flex items-center gap-8 mt-12 pt-8 border-t border-border">
              <div>
                <p className="text-2xl font-bold gradient-text">5+</p>
                <p className="text-sm text-text-secondary">Projects</p>
              </div>
              <div>
                <p className="text-2xl font-bold gradient-text">3+</p>
                <p className="text-sm text-text-secondary">Years Learning</p>
              </div>
              <div>
                <p className="text-2xl font-bold gradient-text">10+</p>
                <p className="text-sm text-text-secondary">Technologies</p>
              </div>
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
              <div className="relative glass rounded-[var(--radius-lg)] p-8 h-full flex flex-col justify-center items-center border border-white/10">
                <div className="grid grid-cols-2 gap-4 w-full">
                  <div className="glass rounded-[var(--radius-sm)] p-4 text-center">
                    <div className="text-3xl mb-2">🐳</div>
                    <p className="text-xs text-text-secondary">Docker</p>
                  </div>
                  <div className="glass rounded-[var(--radius-sm)] p-4 text-center">
                    <div className="text-3xl mb-2">🐧</div>
                    <p className="text-xs text-text-secondary">Linux</p>
                  </div>
                  <div className="glass rounded-[var(--radius-sm)] p-4 text-center">
                    <div className="text-3xl mb-2">☸️</div>
                    <p className="text-xs text-text-secondary">Kubernetes</p>
                  </div>
                  <div className="glass rounded-[var(--radius-sm)] p-4 text-center">
                    <div className="text-3xl mb-2">🤖</div>
                    <p className="text-xs text-text-secondary">AI/ML</p>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <p className="text-sm text-text-secondary">Building with</p>
                  <p className="text-lg font-semibold gradient-text">
                    Passion & Precision
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
