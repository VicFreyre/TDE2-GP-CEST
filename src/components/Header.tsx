import { useEffect, useState } from "react";
import { Sun, Moon, Languages } from "lucide-react";
import type { Lang } from "@/lib/phrases";

interface Props {
  lang: Lang;
  theme: "light" | "dark";
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export function Header({ lang, theme, onToggleLang, onToggleTheme }: Props) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const dateStr = new Intl.DateTimeFormat(lang, {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(now);

  const timeStr = new Intl.DateTimeFormat(lang, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);

  return (
    <header className="w-full px-4 sm:px-8 py-5">
      <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col">
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {dateStr}
          </span>
          <span className="font-display text-3xl sm:text-4xl neon-text text-primary tabular-nums">
            {timeStr}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="glass rounded-full p-3 hover:scale-110 transition-transform"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={onToggleLang}
            aria-label="Toggle language"
            className="glass rounded-full px-4 py-3 flex items-center gap-2 hover:scale-105 transition-transform font-display tracking-wider text-sm"
          >
            <Languages size={16} />
            {lang === "pt-BR" ? "PT-BR" : "EN-US"}
          </button>
        </div>
      </div>
    </header>
  );
}
