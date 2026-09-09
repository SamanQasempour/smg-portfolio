"use client";

import { motion } from "framer-motion";
import {
  Github,
  Star,
  GitFork,
  ExternalLink,
  Loader2,
  AlertCircle,
  Code,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import {
  useGitHubRepos,
  useGitHubUser,
  useGitHubStats,
} from "@/hooks/useGitHub";
import { useLanguage } from "@/context/LanguageContext";

const langLabels: Record<string, { en: string; fa: string }> = {
  TypeScript: { en: "TypeScript", fa: "تایپ‌اسکریپت" },
  JavaScript: { en: "JavaScript", fa: "JavaScript" },
  Python: { en: "Python", fa: "پایتون" },
  HTML: { en: "HTML", fa: "اچ‌تی‌ام‌ال" },
  CSS: { en: "CSS", fa: "سی‌اس‌اس" },
  Shell: { en: "Shell", fa: "شل" },
  Dockerfile: { en: "Docker", fa: "داکر" },
  YAML: { en: "YAML", fa: "یام‌ال" },
};

function formatRelativeTime(dateString: string, locale: "en" | "fa"): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (locale === "fa") {
    if (diffDays === 0) return "امروز";
    if (diffDays === 1) return "دیروز";
    if (diffDays < 30) return `${diffDays} روز پیش`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} ماه پیش`;
    return `${Math.floor(diffDays / 365)} سال پیش`;
  }
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 30) return `${diffDays}d ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)}mo ago`;
  return `${Math.floor(diffDays / 365)}y ago`;
}

export function GitHubSection() {
  const { locale } = useLanguage();
  const { repos, loading: reposLoading, error: reposError } = useGitHubRepos();
  const { user, loading: userLoading } = useGitHubUser();
  const stats = useGitHubStats(repos);

  const isLoading = reposLoading || userLoading;

  const labels = {
    en: {
      label: "Open Source",
      title: "GitHub",
      titleHighlight: "Activity",
      description:
        "Real repositories, real contributions. Everything you see is pulled live from GitHub.",
      stars: "Stars",
      forks: "Forks",
      repos: "Repos",
      viewProfile: "View GitHub Profile",
      updated: "Updated",
      loading: "Loading repositories...",
      error: "Could not load repositories",
      languages: "Top Languages",
      followers: "Followers",
    },
    fa: {
      label: "متن‌باز",
      title: "فعالیت",
      titleHighlight: "GitHub",
      description:
        "مخزن‌های واقعی، مشارکت‌های واقعی. هر آنچه می‌بینید مستقیماً از GitHub بارگذاری می‌شود.",
      stars: "ستاره",
      forks: "فورک",
      repos: "مخزن",
      viewProfile: "مشاهده پروفایل GitHub",
      updated: "به‌روز شده",
      loading: "در حال بارگذاری مخزن‌ها...",
      error: "بارگذاری مخزن‌ها ممکن نبود",
      languages: "زبان‌های برتر",
      followers: "دنبال‌کننده",
    },
  };

  const l = labels[locale];

  return (
    <section id="github" className="relative py-20 md:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/3 to-transparent" />
      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-4">
            {l.label}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            {l.title}{" "}
            <span className="gradient-text">{l.titleHighlight}</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed text-lg md:text-xl">
            {l.description}
          </p>
        </motion.div>

        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
            <span className="ms-3 text-text-secondary">{l.loading}</span>
          </div>
        )}

        {reposError && !reposLoading && (
          <div className="flex items-center justify-center py-20">
            <AlertCircle className="w-8 h-8 text-red-400" />
            <span className="ms-3 text-red-400">{l.error}</span>
          </div>
        )}

        {!isLoading && !reposError && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                <GlassCard className="text-center" padding="lg">
                  <p className="text-3xl md:text-4xl font-bold gradient-text text-3d">
                    {stats.totalRepos}
                  </p>
                  <p className="text-sm text-text-secondary mt-2">{l.repos}</p>
                </GlassCard>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <GlassCard className="text-center" padding="lg">
                  <p className="text-3xl md:text-4xl font-bold gradient-text text-3d">
                    {stats.totalStars}
                  </p>
                  <p className="text-sm text-text-secondary mt-2">{l.stars}</p>
                </GlassCard>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <GlassCard className="text-center" padding="lg">
                  <p className="text-3xl md:text-4xl font-bold gradient-text text-3d">
                    {stats.totalForks}
                  </p>
                  <p className="text-sm text-text-secondary mt-2">{l.forks}</p>
                </GlassCard>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                <GlassCard className="text-center" padding="lg">
                  <p className="text-3xl md:text-4xl font-bold gradient-text text-3d">
                    {user?.followers || 0}
                  </p>
                  <p className="text-sm text-text-secondary mt-2">{l.followers}</p>
                </GlassCard>
              </motion.div>
            </div>

            {stats.topLanguages.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mb-16"
              >
                <h3 className="text-lg font-semibold mb-6 text-center text-3d">
                  {l.languages}
                </h3>
                <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
                  {stats.topLanguages.map((lang, index) => (
                    <motion.div
                      key={lang.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="flex items-center gap-2 px-4 py-2.5 glass rounded-full border border-border"
                    >
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                      <span className="text-sm text-text-secondary">
                        {langLabels[lang.name]?.[locale] || lang.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-12">
              {repos.slice(0, 6).map((repo, index) => (
                <motion.div
                  key={repo.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full"
                    aria-label={`${repo.name} - ${repo.description || "GitHub repository"}`}
                  >
                    <GlassCard className="h-full group hover:border-primary/20 transition-all duration-300 cursor-pointer">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <Code className="w-4 h-4 text-primary" />
                          <h3 className="font-semibold text-3d group-hover:text-primary transition-colors">
                            {repo.name}
                          </h3>
                        </div>
                        <ExternalLink className="w-4 h-4 text-text-secondary group-hover:text-primary transition-colors shrink-0" />
                      </div>

                      <p className="text-sm text-text-secondary leading-relaxed mb-5 line-clamp-2">
                        {repo.description || "No description provided."}
                      </p>

                      <div className="flex items-center gap-4 text-xs text-text-secondary">
                        {repo.language && (
                          <span className="flex items-center gap-1.5">
                            <span
                              className="w-2.5 h-2.5 rounded-full"
                              style={{
                                backgroundColor:
                                  LANGUAGE_COLORS[repo.language] || "#6e7681",
                              }}
                            />
                            {langLabels[repo.language]?.[locale] || repo.language}
                          </span>
                        )}
                        {repo.stargazers_count > 0 && (
                          <span className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5" />
                            {repo.stargazers_count}
                          </span>
                        )}
                        {repo.forks_count > 0 && (
                          <span className="flex items-center gap-1">
                            <GitFork className="w-3.5 h-3.5" />
                            {repo.forks_count}
                          </span>
                        )}
                        <span className="ms-auto">
                          {formatRelativeTime(repo.pushed_at, locale)}
                        </span>
                      </div>
                    </GlassCard>
                  </a>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <a
                href={`https://github.com/SamanQasempour`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.viewProfile}
              >
                <Button variant="secondary" size="lg">
                  <Github className="me-2 w-5 h-5" />
                  {l.viewProfile}
                  <ExternalLink className="ms-1 w-4 h-4" />
                </Button>
              </a>
            </motion.div>
          </>
        )}
      </Container>
    </section>
  );
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
  Dockerfile: "#384d54",
  YAML: "#cb171e",
  JSON: "#292929",
  Markdown: "#083fa1",
};
