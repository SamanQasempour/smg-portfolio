"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { journey } from "@/data/journey";

export function Journey() {
  return (
    <section id="journey" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-4">
            Journey
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            My{" "}
            <span className="gradient-text">Technical Journey</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed">
            A timeline of growth, learning, and building. From writing my
            first line of code to shipping production systems.
          </p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />

          {journey.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0
                  ? "md:flex-row"
                  : "md:flex-row-reverse"
              }`}
            >
              <div
                className={`flex-1 ml-12 md:ml-0 ${
                  index % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"
                }`}
              >
                <div
                  className={`inline-block glass rounded-[var(--radius-md)] p-6 max-w-sm ${
                    index % 2 === 0 ? "md:ml-auto" : ""
                  }`}
                >
                  <span className="text-sm text-primary font-semibold uppercase tracking-wider">
                    {item.year}
                  </span>
                  <h3 className="text-xl font-bold mt-2 mb-3">{item.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-primary to-accent border-4 border-background z-10" />

              <div className="hidden md:block flex-1" />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
