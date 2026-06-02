import { Eye, ToggleLeft, Share2, X } from "lucide-react";
import { useState } from "react";
import type { Lang, Mode } from "@/lib/phrases";
import { t } from "@/lib/i18n";

interface Props {
  count: number;
  mode: Mode;
  lang: Lang;
  phrase: string | null;
}

function buildTweetCanvas(phrase: string, mode: Mode, lang: Lang): HTMLCanvasElement {
  const W = 1200;
  const H = 675;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  // Apply subtle zoom for demotivational mode
  if (mode === "demotivational") {
    const zoomLevel = 1.08;
    ctx.translate(W / 2, H / 2);
    ctx.scale(zoomLevel, zoomLevel);
    ctx.translate(-W / 2, -H / 2);
  }

  // Background — retro 50s tones
  const bg = ctx.createLinearGradient(0, 0, W, H);
  if (mode === "motivational") {
    bg.addColorStop(0, "#f5ecd9");
    bg.addColorStop(1, "#7fd6c2");
  } else {
    bg.addColorStop(0, "#6b2020");
    bg.addColorStop(1, "#c44444");
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Card
  ctx.fillStyle = mode === "motivational" ? "#ffffff" : "#3d1a1a";
  const cx = 60, cy = 60, cw = W - 120, ch = H - 120, r = 32;
  ctx.beginPath();
  ctx.moveTo(cx + r, cy);
  ctx.arcTo(cx + cw, cy, cx + cw, cy + ch, r);
  ctx.arcTo(cx + cw, cy + ch, cx, cy + ch, r);
  ctx.arcTo(cx, cy + ch, cx, cy, r);
  ctx.arcTo(cx, cy, cx + cw, cy, r);
  ctx.closePath();
  ctx.fill();

  const textColor = mode === "motivational" ? "#1a1a2e" : "#ffe8e8";
  const accent = mode === "motivational" ? "#ff6f61" : "#ff6b6b";

  // Header: avatar + handle
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(120, 140, 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.font = "bold 36px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(mode === "motivational" ? "★" : "☠", 120, 142);

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = textColor;
  ctx.font = "bold 32px sans-serif";
  ctx.fillText(lang === "pt-BR" ? "Frase do Dia" : "Quote of the Day", 175, 135);
  ctx.fillStyle = mode === "motivational" ? "#666" : "#d97a7a";
  ctx.font = "26px sans-serif";
  ctx.fillText("@coach_pobre", 175, 168);

  // Phrase (wrap)
  ctx.fillStyle = textColor;
  ctx.font = "bold 54px Georgia, serif";
  const maxW = cw - 120;
  const words = `"${phrase}"`.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (ctx.measureText(test).width > maxW) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  const lineH = 70;
  const startY = cy + ch / 2 - (lines.length * lineH) / 2 + 20;
  lines.forEach((ln, i) => ctx.fillText(ln, 120, startY + i * lineH));

  // Footer
  ctx.fillStyle = mode === "motivational" ? "#666" : "#d97a7a";
  ctx.font = "24px sans-serif";
  const date = new Intl.DateTimeFormat(lang, { dateStyle: "long" }).format(new Date());
  ctx.fillText(date, 120, cy + ch - 50);
  ctx.fillStyle = accent;
  ctx.font = "bold 24px sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("Gerenciamento de Projetos - TDE II", cx + cw - 60, cy + ch - 50);

  return canvas;
}

export function StatsPanel({ count, mode, lang, phrase }: Props) {
  const labels = t[lang];
  const [showDetails, setShowDetails] = useState(false);

  const downloadImage = () => {
    if (!phrase) return;
    const canvas = buildTweetCanvas(phrase, mode, lang);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `frase-${Date.now()}.png`;
      a.click();
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  const tweet = () => {
    if (!phrase) return;
    const text = encodeURIComponent(`"${phrase}" — TDE II`);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 mt-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="glass rounded-2xl p-4 flex items-center gap-3 hover:scale-[1.03] transition-transform">
          <div className="rounded-xl bg-primary/15 p-2.5 text-primary">
            <Eye size={20} />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground truncate">
              {labels.statsViewed}
            </div>
            <div className="font-display text-xl truncate">{count}</div>
          </div>
        </div>

        <div className="glass rounded-2xl p-4 relative">
          <button
            onClick={() => downloadImage()}
            disabled={!phrase}
            className="w-full flex items-center gap-3 hover:scale-[1.03] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="rounded-xl bg-primary/15 p-2.5 text-primary">
              <Share2 size={20} />
            </div>
            <div className="min-w-0 text-left">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground truncate">
                {labels.statsShare}
              </div>
              <div className="font-display text-xl truncate">
                {phrase ? labels.statsShare : labels.shareEmpty}
              </div>
            </div>
          </button>
        </div>

<div className="glass rounded-2xl p-4">
  <button
    onClick={() => setShowDetails(true)}
    className="w-full flex items-center gap-3 hover:scale-[1.03] transition-transform"
  >
    <div className="rounded-xl bg-primary/15 p-2.5 text-primary">
      <ToggleLeft size={20} />
    </div>
    <div className="min-w-0 text-left">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground truncate">
        Detalhes
      </div>
      <div className="font-display text-xl truncate">
        TDE II
      </div>
    </div>
  </button>
</div>

{/* POPUP CENTRALIZADO */}
{showDetails && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
    onClick={() => setShowDetails(false)}
  >
    <div
      onClick={(e) => e.stopPropagation()}
      className="glass relative w-full max-w-2xl rounded-3xl p-8 retro-shadow animate-fade-in border border-white/10"
    >
      <button
        onClick={() => setShowDetails(false)}
        className="absolute top-4 right-4 rounded-full p-2 text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all"
      >
        <X size={20} />
      </button>

      <div className="space-y-8">
        {/* HEADER */}
        <div className="text-center">
          

          <h2 className="font-display text-3xl sm:text-4xl">
            TDE II
          </h2>

          <p className="text-muted-foreground mt-2">
            Gerenciamento de Projetos
          </p>

          <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-4" />
        </div>

        {/* EQUIPE */}
        <div className="glass rounded-2xl p-5">
          <h3 className="font-display uppercase tracking-widest text-primary text-sm mb-4">
            Equipe
          </h3>

          <div className="space-y-3 text-base">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span>Maria Victória Freyre Reis</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span>Arlington Costa Tavares Junior</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span>Marcus Vinícius Costa Pachêco</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span>Dannyelen Christinna Dourado Garcez</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span>Jefferson Freitas Dos Santos</span>
            </div>
          </div>
        </div>

        {/* GITHUB */}
        <div className="glass rounded-2xl p-5">
          <h3 className="font-display uppercase tracking-widest text-primary text-sm mb-4">
            Repositório
          </h3>

          <a
            href="https://github.com/VicFreyre/TDE2-GP-CEST"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 rounded-2xl bg-primary text-primary-foreground px-5 py-4 font-medium hover:scale-[1.02] hover:opacity-90 transition-all"
          >
            <Share2 size={18} />
            Acessar Repositório GitHub
          </a>
        </div>

        {/* FOOTER */}
        <div className="border-t border-border pt-5 text-center">
          <p className="text-sm text-muted-foreground">
            Trabalho desenvolvido para a disciplina
          </p>

          <p className="font-display text-lg mt-1">
            Gerenciamento de Projetos - TDE II
          </p>
        </div>
      </div>
    </div>
  </div>
)}
      </div>
    </div>
  );
}
