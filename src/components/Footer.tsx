import type { Lang } from "@/lib/phrases";
import { t } from "@/lib/i18n";

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="w-full px-4 py-8 mt-12">
      <div className="mx-auto max-w-6xl text-center">
        <p className="font-display tracking-[0.25em] text-sm text-muted-foreground">
          {t[lang].footer}
        </p>
      </div>
    </footer>
  );
}
