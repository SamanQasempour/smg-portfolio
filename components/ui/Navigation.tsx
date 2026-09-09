"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { Home, User, Terminal, Briefcase, Mail, Globe, Map } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  home: Home,
  about: User,
  skills: Terminal,
  projects: Briefcase,
  journey: Map,
  contact: Mail,
};

const SPRING = { stiffness: 420, damping: 34, mass: 0.75 } as const;

export function Navigation() {
  const [active, setActive] = useState("#home");
  const [hovered, setHovered] = useState<string | null>(null);
  const { locale, t, toggleLanguage } = useLanguage();
  const navLabels: Record<string, string> = {
    home: t.nav.home,
    about: t.nav.about,
    skills: t.nav.skills,
    projects: t.nav.projects,
    journey: t.nav.journey,
    contact: t.nav.contact,
  };
  const tooltipTimeout = useRef<ReturnType<typeof setTimeout>>(null);

  const { scrollY } = useScroll();
  const navScale = useTransform(scrollY, [0, 120], [1, 0.92]);
  const navBgOpacity = useTransform(scrollY, [0, 120], [0.3, 0.55]);
  const navBlur = useTransform(scrollY, [0, 120], [16, 24]);
  const navBorderOpacity = useTransform(scrollY, [0, 120], [0.04, 0.1]);

  const smoothScale = useSpring(navScale, SPRING);
  const smoothBg = useSpring(navBgOpacity, SPRING);
  const smoothBlur = useSpring(navBlur, SPRING);
  const smoothBorder = useSpring(navBorderOpacity, SPRING);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => {
            const aRatio = a.intersectionRatio;
            const bRatio = b.intersectionRatio;
            return bRatio - aRatio;
          });
        if (visible.length > 0) {
          setActive(`#${visible[0].target.id}`);
        }
      },
      {
        threshold: [0.1, 0.3, 0.5],
        rootMargin: "-80px 0px -20% 0px",
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const handleScroll = () => {
      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 100;
      if (isAtBottom) {
        setActive("#contact");
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollTo = useCallback((href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleHoverStart = useCallback((id: string) => {
    if (tooltipTimeout.current) clearTimeout(tooltipTimeout.current);
    setHovered(id);
  }, []);

  const handleHoverEnd = useCallback(() => {
    tooltipTimeout.current = setTimeout(() => setHovered(null), 100);
  }, []);

  return (
    <>
      {/* Desktop - Top Centered */}
      <motion.div
        className="hidden md:flex fixed top-4 left-1/2 -translate-x-1/2 z-50 items-center"
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ scale: smoothScale }}
      >
        <motion.div
          className="flex items-center gap-1 px-2 py-2 rounded-full"
          style={{
            backgroundColor: useTransform(
              smoothBg,
              (v) => `rgba(0, 0, 0, ${v})`
            ),
            backdropFilter: useTransform(
              smoothBlur,
              (v) => `blur(${v}px) saturate(1.2)`
            ),
            WebkitBackdropFilter: useTransform(
              smoothBlur,
              (v) => `blur(${v}px) saturate(1.2)`
            ),
            borderColor: useTransform(
              smoothBorder,
              (v) => `rgba(255, 255, 255, ${v})`
            ),
            borderWidth: "1px",
            borderStyle: "solid",
            boxShadow: `0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)`,
          }}
          role="navigation"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => {
            const Icon = ICONS[link.id];
            const isActive = active === link.href;
            return (
              <button
                key={link.id}
                onClick={() => scrollTo(link.href)}
                onMouseEnter={() => handleHoverStart(link.id)}
                onMouseLeave={handleHoverEnd}
                className="relative flex items-center justify-center w-11 h-11 rounded-full cursor-pointer transition-colors duration-200"
                aria-label={navLabels[link.id]}
                aria-current={isActive ? "page" : undefined}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    scrollTo(link.href);
                  }
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-active-desktop"
                    className="absolute inset-0 rounded-full"
                    style={{
                      backgroundColor: "rgba(139, 92, 246, 0.9)",
                      boxShadow: `0 0 12px rgba(139, 92, 246, 0.3), 0 0 24px rgba(139, 92, 246, 0.1)`,
                    }}
                    transition={SPRING}
                  />
                )}
                <Icon
                  className={`relative z-10 w-[18px] h-[18px] transition-all duration-200 ${
                    isActive
                      ? "text-white scale-110"
                      : "text-gray-400 opacity-70"
                  }`}
                />
              </button>
            );
          })}

          <div className="w-px h-6 bg-white/10 mx-1" aria-hidden="true" />

          <button
            onClick={toggleLanguage}
            onMouseEnter={() => handleHoverStart("lang")}
            onMouseLeave={handleHoverEnd}
            className="relative flex items-center justify-center w-11 h-11 rounded-full cursor-pointer transition-colors duration-200"
            aria-label={
              locale === "en" ? "Switch to Persian" : "Switch to English"
            }
            tabIndex={0}
          >
            <Globe className="relative z-10 w-[18px] h-[18px] text-gray-400 opacity-70 hover:text-white hover:opacity-100 transition-all duration-200" />
          </button>
        </motion.div>

        {/* Desktop Tooltips */}
        <AnimatePresence>
          {hovered && hovered !== "lang" && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="absolute top-full mt-3 px-2 py-1 rounded-md bg-black/80 text-white text-xs whitespace-nowrap pointer-events-none"
              style={{
                left: `${
                  NAV_LINKS.findIndex((l) => l.id === hovered) * 48 + 22
                }px`,
                transform: "translateX(-50%)",
              }}
            >
              {hovered ? navLabels[hovered] : ""}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Mobile - Bottom Centered */}
      <motion.div
        className="flex md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50 items-center"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ scale: smoothScale }}
      >
        <motion.div
          className="flex items-center gap-1 px-2 py-2 rounded-full"
          style={{
            backgroundColor: useTransform(
              smoothBg,
              (v) => `rgba(0, 0, 0, ${v})`
            ),
            backdropFilter: useTransform(
              smoothBlur,
              (v) => `blur(${v}px) saturate(1.2)`
            ),
            WebkitBackdropFilter: useTransform(
              smoothBlur,
              (v) => `blur(${v}px) saturate(1.2)`
            ),
            borderColor: useTransform(
              smoothBorder,
              (v) => `rgba(255, 255, 255, ${v})`
            ),
            borderWidth: "1px",
            borderStyle: "solid",
            boxShadow: `0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)`,
          }}
          role="navigation"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => {
            const Icon = ICONS[link.id];
            const isActive = active === link.href;
            return (
              <button
                key={link.id}
                onClick={() => scrollTo(link.href)}
                onMouseEnter={() => handleHoverStart(link.id)}
                onMouseLeave={handleHoverEnd}
                className="relative flex items-center justify-center w-11 h-11 rounded-full cursor-pointer transition-colors duration-200"
                aria-label={navLabels[link.id]}
                aria-current={isActive ? "page" : undefined}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    scrollTo(link.href);
                  }
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-active-mobile"
                    className="absolute inset-0 rounded-full"
                    style={{
                      backgroundColor: "rgba(139, 92, 246, 0.9)",
                      boxShadow: `0 0 12px rgba(139, 92, 246, 0.3), 0 0 24px rgba(139, 92, 246, 0.1)`,
                    }}
                    transition={SPRING}
                  />
                )}
                <Icon
                  className={`relative z-10 w-[18px] h-[18px] transition-all duration-200 ${
                    isActive
                      ? "text-white scale-110"
                      : "text-gray-400 opacity-70"
                  }`}
                />
              </button>
            );
          })}

          <div className="w-px h-6 bg-white/10 mx-1" aria-hidden="true" />

          <button
            onClick={toggleLanguage}
            onMouseEnter={() => handleHoverStart("lang")}
            onMouseLeave={handleHoverEnd}
            className="relative flex items-center justify-center w-11 h-11 rounded-full cursor-pointer transition-colors duration-200"
            aria-label={
              locale === "en" ? "Switch to Persian" : "Switch to English"
            }
            tabIndex={0}
          >
            <Globe className="relative z-10 w-[18px] h-[18px] text-gray-400 opacity-70 hover:text-white hover:opacity-100 transition-all duration-200" />
          </button>
        </motion.div>

        {/* Mobile Tooltips - above */}
        <AnimatePresence>
          {hovered && hovered !== "lang" && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="absolute bottom-full mb-3 px-2 py-1 rounded-md bg-black/80 text-white text-xs whitespace-nowrap pointer-events-none"
              style={{
                left: `${
                  NAV_LINKS.findIndex((l) => l.id === hovered) * 48 + 22
                }px`,
                transform: "translateX(-50%)",
              }}
            >
              {hovered ? navLabels[hovered] : ""}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
