import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Languages,
  List,
  Printer,
  X,
} from "lucide-react";
import { PADAS } from "@/data/padas";
import { PADA_START, SLIDES } from "@/data/slides";
import { cn } from "@/lib/cn";
import { useDeck, type Lang } from "@/lib/store";
import {
  AvatarSlide,
  BioSlide,
  CloseSlide,
  CoverSlide,
  EightyFourSlide,
  FalSlide,
  HowToSlide,
  MangalSlide,
  PadaSlide,
  RaagsOverviewSlide,
  ReciteSlide,
  SakhisSlide,
  SankhyaSlide,
  ScholarSlide,
  TempleSlide,
  TocSlide,
  SampradayaSlide,
  WhatSlide,
  WorksSlide,
} from "./content-slides";

export function Deck() {
  const { index, lang, tocOpen, setIndex, next, prev, setLang, setToc } = useDeck();
  const len = SLIDES.length;
  const safe = ((index % len) + len) % len;
  const slide = SLIDES[safe];
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        next(len);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      } else if (e.key === "Escape") {
        setToc(false);
      } else if (e.key === "Home") {
        setIndex(0);
      } else if (e.key === "End") {
        setIndex(len - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [len, next, prev, setIndex, setToc]);

  const filtered = useMemo(() => {
    const q = query.trim();
    if (!q) return SLIDES.map((s, i) => ({ s, i }));
    return SLIDES.map((s, i) => ({ s, i })).filter(({ s }) => {
      const pada = s.kind === "pada" ? PADAS[s.n - 1] : null;
      const blob = `${s.title} ${pada?.theme ?? ""} ${pada?.raag ?? ""} ${pada?.original ?? ""}`;
      return blob.includes(q) || blob.toLowerCase().includes(q.toLowerCase());
    });
  }, [query]);

  const progress = ((safe + 1) / len) * 100;

  return (
    <div className="flex h-dvh flex-col bg-crimson-deep text-parchment">
      <nav className="no-print flex items-center gap-2 border-b border-gold/20 bg-crimson-deep px-3 py-2">
        <button
          type="button"
          onClick={() => setToc(true)}
          className="inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-parchment hover:bg-white/5"
          aria-label="अनुक्रम"
        >
          <List className="size-5" />
          <span className="font-display hidden text-sm sm:inline">अनुक्रम</span>
        </button>
        <p className="font-dev min-w-0 flex-1 truncate text-sm text-parchment/90">
          {slide.title}
        </p>
        <LangToggle lang={lang} setLang={setLang} />
        <button
          type="button"
          onClick={() => window.print()}
          className="hidden min-h-11 rounded-md px-2 text-parchment hover:bg-white/5 md:inline-flex"
          aria-label="Print"
        >
          <Printer className="size-5" />
        </button>
        <span className="font-display tabular-nums text-xs text-gold">
          {safe + 1}/{len}
        </span>
      </nav>

      <div
        className="relative min-h-0 flex-1"
        onTouchStart={(e) => {
          const t = e.changedTouches[0];
          touch.current = { x: t.clientX, y: t.clientY };
        }}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const t = e.changedTouches[0];
          const dx = t.clientX - touch.current.x;
          const dy = t.clientY - touch.current.y;
          touch.current = null;
          if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
          if (dx < 0) next(len);
          else prev();
        }}
      >
        <SlideView key={slide.id} lang={lang} />
      </div>

      <div className="no-print h-1 bg-crimson">
        <div className="h-full bg-gold" style={{ width: `${progress}%` }} />
      </div>

      <div className="no-print flex items-center justify-between gap-3 px-3 py-2">
        <button
          type="button"
          onClick={prev}
          disabled={safe === 0}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-gold/30 text-parchment disabled:opacity-30"
          aria-label="Previous"
        >
          <ChevronLeft className="size-6" />
        </button>
        <input
          type="range"
          min={0}
          max={len - 1}
          value={safe}
          onChange={(e) => setIndex(Number(e.target.value))}
          className="w-full accent-gold"
          aria-label="Slide"
        />
        <button
          type="button"
          onClick={() => next(len)}
          disabled={safe === len - 1}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-gold/30 text-parchment disabled:opacity-30"
          aria-label="Next"
        >
          <ChevronRight className="size-6" />
        </button>
      </div>

      {tocOpen ? (
        <div className="no-print fixed inset-0 z-40 flex">
          <button
            type="button"
            className="absolute inset-0 bg-ink/50"
            aria-label="Close contents"
            onClick={() => setToc(false)}
          />
          <aside className="relative z-10 flex h-full w-[min(100%,22rem)] flex-col bg-parchment text-ink shadow-2xl">
            <div className="flex items-center justify-between border-b border-gold/30 px-4 py-3">
              <p className="font-dev text-lg text-crimson">अनुक्रम</p>
              <button
                type="button"
                onClick={() => setToc(false)}
                className="inline-flex size-11 items-center justify-center"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="px-4 py-3">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="पद, राग, शब्द…"
                className="h-11 w-full rounded-md border border-gold/40 bg-cream px-3 font-body text-sm text-ink outline-none focus:border-crimson"
              />
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-6">
              <button
                type="button"
                className="mb-2 w-full rounded-md px-3 py-2 text-left font-dev text-crimson hover:bg-parchment-deep/60"
                onClick={() => setIndex(PADA_START)}
              >
                पद १ पर जाएँ
              </button>
              {filtered.map(({ s, i }) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={cn(
                    "flex w-full items-start justify-between gap-2 rounded-md px-3 py-2 text-left",
                    i === safe ? "bg-crimson text-parchment" : "hover:bg-parchment-deep/50",
                  )}
                >
                  <span className="font-dev text-sm">
                    {s.kind === "pada" ? `पद ${s.n} · ${PADAS[s.n - 1]?.theme}` : s.title}
                  </span>
                  <span className="font-display shrink-0 text-xs opacity-70">{i + 1}</span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      ) : null}
    </div>
  );
}

function LangToggle({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const cycle: Lang[] = ["both", "hi", "en"];
  const label: Record<Lang, string> = { both: "दोनों", hi: "हिन्दी", en: "EN" };
  return (
    <button
      type="button"
      onClick={() => setLang(cycle[(cycle.indexOf(lang) + 1) % cycle.length])}
      className="inline-flex min-h-11 items-center gap-1 rounded-md px-2 text-parchment hover:bg-white/5"
      aria-label="Language"
    >
      <Languages className="size-4" />
      <span className="font-display text-xs">{label[lang]}</span>
    </button>
  );
}

function SlideView({ lang }: { lang: Lang }) {
  const index = useDeck((s) => s.index);
  const len = SLIDES.length;
  const safe = ((index % len) + len) % len;
  const slide = SLIDES[safe];

  switch (slide.kind) {
    case "cover":
      return <CoverSlide />;
    case "howto":
      return <HowToSlide />;
    case "toc":
      return <TocSlide />;
    case "bio":
      return <BioSlide lang={lang} />;
    case "avatar":
      return <AvatarSlide lang={lang} />;
    case "works":
      return <WorksSlide />;
    case "sampradaya":
      return <SampradayaSlide lang={lang} />;
    case "temple":
      return <TempleSlide lang={lang} />;
    case "what":
      return <WhatSlide lang={lang} />;
    case "eightyfour":
      return <EightyFourSlide lang={lang} />;
    case "raags":
      return <RaagsOverviewSlide />;
    case "recite":
      return <ReciteSlide lang={lang} />;
    case "mangal":
      return <MangalSlide lang={lang} />;
    case "pada":
      return <PadaSlide n={slide.n} lang={lang} />;
    case "fal":
      return <FalSlide lang={lang} />;
    case "sankhya":
      return <SankhyaSlide lang={lang} />;
    case "sakhis":
      return <SakhisSlide />;
    case "scholar":
      return <ScholarSlide lang={lang} />;
    case "close":
      return <CloseSlide />;
    default:
      return <CoverSlide />;
  }
}
