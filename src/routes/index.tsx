import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { MotivationCard } from "@/components/MotivationCard";
import { StatsPanel } from "@/components/StatsPanel";
import { Footer } from "@/components/Footer";
import { Particles } from "@/components/Particles";
import type { Lang, Mode } from "@/lib/phrases";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Frases para o seu dia" },
      { name: "description", content: "Página motivacional retrô anos 50 com frases inspiradoras e desmotivacionais, leitura em voz alta, tema claro/escuro e idiomas PT-BR/EN-US." },
      { property: "og:title", content: "Frases para o seu dia" },
      { property: "og:description", content: "Página motivacional retrô anos 50 com frases inspiradoras e desmotivacionais." },
    ],
  }),
  component: Index,
});

function Index() {
  const [mode, setMode] = useState<Mode>("motivational");
  const [lang, setLang] = useState<Lang>("pt-BR");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [count, setCount] = useState(0);
  const [phrase, setPhrase] = useState<string | null>(null);

  // Load prefs
  useEffect(() => {
    if (typeof window === "undefined") return;
    const t = (localStorage.getItem("theme") as "light" | "dark") || "light";
    const l = (localStorage.getItem("lang") as Lang) || "pt-BR";
    setTheme(t);
    setLang(l);
  }, []);

  // Apply theme + mode classes
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.classList.toggle("demotivational", mode === "demotivational");
    localStorage.setItem("theme", theme);
  }, [theme, mode]);

  useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem("lang", lang);
  }, [lang]);

  // Reset phrase when switching mode/lang
  useEffect(() => {
    setPhrase(null);
  }, [mode, lang]);

  const handleModeChange = (m: Mode) => {
    if (m === mode) return;
    setMode(m);
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <Particles />
      <Header
        lang={lang}
        theme={theme}
        onToggleLang={() => setLang((l) => (l === "pt-BR" ? "en-US" : "pt-BR"))}
        onToggleTheme={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
      />
      <main className="flex-1 flex flex-col items-center justify-center py-8">
        <MotivationCard
          mode={mode}
          lang={lang}
          phrase={phrase}
          onModeChange={handleModeChange}
          onNewPhrase={(p) => { setPhrase(p); setCount((c) => c + 1); }}
        />
        <StatsPanel count={count} mode={mode} phrase={phrase} lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
