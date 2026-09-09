"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export function Terminal() {
  const { locale, t } = useLanguage();
  const [history, setHistory] = useState<Array<{ type: "input" | "output"; text: string }>>([
    { type: "output", text: t.terminal.welcome },
    { type: "output", text: t.terminal.helpHint },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHistory([
      { type: "output", text: t.terminal.welcome },
      { type: "output", text: t.terminal.helpHint },
    ]);
  }, [locale, t.terminal.helpHint, t.terminal.welcome]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    const newHistory = [...history, { type: "input" as const, text: trimmed }];

    const output = t.terminal.commands[trimmed];
    if (output) {
      output.forEach((line, i) => {
        setTimeout(() => {
          setHistory((prev) => [...prev, { type: "output" as const, text: line }]);
        }, i * 80);
      });
    } else {
      newHistory.push({
        type: "output" as const,
        text: t.terminal.commandNotFound.replace("{command}", trimmed),
      });
    }

    setHistory(newHistory);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isTyping) {
      setIsTyping(true);
      handleCommand(input);
      setTimeout(() => setIsTyping(false), 100);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.4 }}
      className="glass rounded-[var(--radius-lg)] overflow-hidden shadow-depth-lg border border-white/8"
    >
      <div className="flex items-center gap-2 px-5 py-3 border-b border-white/8 bg-white/5">
        <div className="w-3 h-3 rounded-full bg-red-500/80" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
        <div className="w-3 h-3 rounded-full bg-green-500/80" />
        <span className="ml-3 text-xs text-text-secondary font-mono">
          {t.terminal.title}
        </span>
      </div>

      <div
        ref={scrollRef}
        className="p-5 h-[320px] overflow-y-auto font-mono text-sm"
      >
        {history.map((entry, i) => (
          <div key={i} className="mb-2">
            {entry.type === "input" ? (
              <div className="flex items-center gap-2">
                <span className="text-green-400">{t.terminal.prompt}</span>
                <span className="text-text">{entry.text}</span>
              </div>
            ) : (
              <p className="text-text-secondary ps-0">{entry.text}</p>
            )}
          </div>
        ))}

        <div className="flex items-center gap-2 mt-2">
          <span className="text-green-400">{t.terminal.prompt}</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-text font-mono placeholder:text-text-secondary/50"
            placeholder={t.terminal.placeholder}
            autoFocus
            aria-label="Terminal input"
          />
          <span className="w-2 h-5 bg-primary/80 animate-[blink_1s_infinite]" />
        </div>
      </div>
    </motion.div>
  );
}
