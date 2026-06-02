import { useEffect, useState } from "react";
import { Flame, Skull, Dice5, Volume2 } from "lucide-react";
import { phrases, type Lang, type Mode } from "@/lib/phrases";
import { t } from "@/lib/i18n";

interface Props {
  mode: Mode;
  lang: Lang;
  onModeChange: (m: Mode) => void;
  onNewPhrase: (phrase: string) => void;
  phrase: string | null;
}

export function MotivationCard({ mode, lang, onModeChange, onNewPhrase, phrase }: Props) {
  const [lastIdx, setLastIdx] = useState<number>(-1);
  const [fading, setFading] = useState(false);
  const labels = t[lang];

  useEffect(() => {
    setLastIdx(-1);
  }, [mode, lang]);

  const speak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  };

  const pickNew = () => {
    const list = phrases[mode][lang];
    let idx = Math.floor(Math.random() * list.length);
    if (list.length > 1) {
      while (idx === lastIdx) idx = Math.floor(Math.random() * list.length);
    }
    setFading(true);
    setTimeout(() => {
      setLastIdx(idx);
      setFading(false);
      onNewPhrase(list[idx]);
      speak(list[idx]);
    }, 220);
  };

  const modeIcon = mode === "motivational" 
    ? "data:image/jpeg;base64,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"
    : "data:image/jpeg;base64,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";

  return (
    <div className="relative w-full max-w-3xl mx-auto px-4">
      <div className="glass rounded-3xl p-6 sm:p-10 retro-shadow relative overflow-visible animate-fade-in pt-[88px] sm:pt-[120px]">
        {/* Mode icon - circular at top */}
        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-primary overflow-hidden shadow-lg bg-card">
         <img
  src={modeIcon}
  alt={mode}
  className={`w-full h-full object-cover transition-transform duration-300 ${
    mode === "demotivational"
      ? "scale-140 -translate-y-2"
      : "scale-100"
  }`}
  loading="lazy"
/>
        </div>

        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-primary/20 blur-3xl pointer-events-none" />

        <div className="flex flex-col items-center justify-center">
          <div className="flex-1 min-h-[140px] flex flex-col justify-center w-full">
            {phrase ? (
              <button
                onClick={() => speak(phrase)}
                className={`group text-center transition-all duration-200 ${
                  fading ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
                }`}
                title={labels.clickToSpeak}
              >
                <p className="font-display text-2xl sm:text-4xl leading-tight text-foreground neon-text">
                  "{phrase}"
                </p>
                <span className="mt-3 justify-center inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors">
                  <Volume2 size={14} /> {labels.clickToSpeak}
                </span>
              </button>
            ) : (
              <p className="font-display text-xl sm:text-2xl text-muted-foreground italic text-center">
                {labels.placeholder}
              </p>
            )}
          </div>
        </div>

        {/* Switch */}
        <div className="mt-8 flex justify-center">
          <div className="relative glass rounded-full p-1 flex items-center retro-shadow">
            <div
              className={`absolute top-1 bottom-1 w-1/2 rounded-full bg-primary transition-all duration-400 ease-out ${
                mode === "motivational" ? "left-1" : "left-[calc(50%-0.25rem)]"
              }`}
              style={{ boxShadow: "var(--glow)" }}
            />
            <button
              onClick={() => onModeChange("motivational")}
              className={`relative z-10 px-5 sm:px-8 py-2.5 rounded-full flex items-center gap-2 font-display tracking-widest text-sm transition-colors ${
                mode === "motivational" ? "text-primary-foreground" : "text-foreground"
              }`}
            >
              <Flame size={16} /> {labels.motivational}
            </button>
            <button
              onClick={() => onModeChange("demotivational")}
              className={`relative z-10 px-5 sm:px-8 py-2.5 rounded-full flex items-center gap-2 font-display tracking-widest text-sm transition-colors ${
                mode === "demotivational" ? "text-primary-foreground" : "text-foreground"
              }`}
            >
              <Skull size={16} /> {labels.demotivational}
            </button>
          </div>
        </div>

        {/* New phrase button */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={pickNew}
            className="btn-retro bg-primary text-primary-foreground px-8 py-4 rounded-xl retro-shadow text-lg flex items-center gap-3"
          >
            <Dice5 size={22} />
            {labels.newPhrase}
          </button>
        </div>
      </div>
    </div>
  );
}
