import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Languages,
  List,
  Minus,
  Moon,
  Plus,
  Printer,
  Search,
  Sun,
  X,
} from "lucide-react";
import { PADAS } from "@/data/padas";
import { PADA_START, SLIDES } from "@/data/slides";
import { cn } from "@/lib/cn";
import { FONT_SCALES, useDeck, type Lang } from "@/lib/store";
import { LotusGlyph } from "./ornament";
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
  SampradayaSlide,
  SankhyaSlide,
  ScholarSlide,
  TempleSlide,
  TocSlide,
  WhatSlide,
  WorksSlide,
} from "./content-slides";

export function Deck() {
  const {
    index,
    lang,
    tocOpen,
    theme,
    fontScale,
    setIndex,
    next,
    prev,
    setLang,
    setToc,
    toggleTheme,
    incFont,
    decFont,
    hydratePrefs,
  } = useDeck();
  const len = SLIDES.length;
  const safe = ((index % len) + len) % len;
  const slide = SLIDES[safe];
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [query, setQuery] = useState("");
  const activeItemRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    hydratePrefs();
    try {
      const m = window.location.hash.match(/^#slide-(\d+)$/);
      if (m) {
        const parsed = Math.max(0, Math.min(len - 1, Number(m[1]) - 1));
        if (!Number.isNaN(parsed)) setIndex(parsed);
      }
    } catch {}
  }, [hydratePrefs, len, setIndex]);

  useEffect(() => {
    try {
      const targetHash = safe > 0 ? `#slide-${safe + 1}` : "";
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, "", targetHash || window.location.pathname + window.location.search);
      }
    } catch {}
  }, [safe]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) {
        if (e.key === "Escape") setToc(false);
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        next(len);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      } else if (e.key === "Escape") {
        setToc(false);
      } else if (e.key === "Home") {
        e.preventDefault();
        setIndex(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setIndex(len - 1);
      } else if (e.key === "t" || e.key === "T") {
        e.preventDefault();
        toggleTheme();
      } else if (e.key === "i" || e.key === "I" || e.key === "g" || e.key === "G") {
        e.preventDefault();
        setToc(!tocOpen);
      } else if (e.key === "l" || e.key === "L") {
        e.preventDefault();
        const order: Lang[] = ["both", "hi", "en"];
        setLang(order[(order.indexOf(lang) + 1) % order.length]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [len, next, prev, setIndex, setToc, toggleTheme, tocOpen, lang, setLang]);

  useEffect(() => {
    if (tocOpen && activeItemRef.current) {
      activeItemRef.current.scrollIntoView({ block: "center" });
    }
  }, [tocOpen]);

  const filtered = useMemo(() => {
    const q = query.trim();
    if (!q) return SLIDES.map((s, i) => ({ s, i }));
    const ql = q.toLowerCase();
    return SLIDES.map((s, i) => ({ s, i })).filter(({ s }) => {
      const pada = s.kind === "pada" ? PADAS[s.n - 1] : null;
      const blob = `${s.title} ${pada?.theme ?? ""} ${pada?.raag ?? ""} ${pada?.raagEn ?? ""} ${pada?.original ?? ""}`;
      return blob.includes(q) || blob.toLowerCase().includes(ql);
    });
  }, [query]);

  const progress = ((safe + 1) / len) * 100;
  const minScale = FONT_SCALES[0];
  const maxScale = FONT_SCALES[FONT_SCALES.length - 1];

  return (
    <div className="flex h-dvh flex-col bg-canvas text-ink">
      {/* Calm minimal top chrome */}
      <nav
        aria-label="Deck controls"
        className="no-print flex h-14 shrink-0 items-center justify-between gap-2 border-b border-line bg-canvas/95 px-3 backdrop-blur-sm sm:px-5"
      >
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
          <a
            href="https://my-website-profiles.vercel.app"
            className="inline-flex h-9 shrink-0 items-center gap-1 rounded-md border border-transparent px-2 font-ui text-xs font-medium text-ink-muted transition-colors hover:border-line hover:bg-surface-tint hover:text-ink"
            aria-label="Return to Profiles Hub"
            title="Return to Profiles Hub"
          >
            ← <span className="hidden sm:inline">Hub</span>
          </a>

          <button
            type="button"
            onClick={() => setToc(true)}
            className="inline-flex h-9 shrink-0 items-center gap-2 rounded-md border border-transparent px-2 text-ink-soft transition-colors hover:border-line hover:bg-surface-tint hover:text-ink"
            aria-label="अनुक्रम · Open slide index"
          >
            <List className="size-4" />
            <span className="font-ui hidden text-xs font-medium tracking-wide sm:inline">
              अनुक्रम
            </span>
          </button>

          <span className="hidden h-4 w-px bg-line sm:inline-block" aria-hidden="true" />

          <div className="flex min-w-0 items-center gap-2">
            <LotusGlyph className="hidden size-3.5 shrink-0 text-accent/80 md:inline-block" />
            <p className="font-dev truncate text-sm text-ink-soft">{slide.title}</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          {/* Font scaling control */}
          <div
            className="inline-flex items-center rounded-md border border-line bg-surface-elevated/60 p-0.5"
            role="group"
            aria-label="Font size"
          >
            <button
              type="button"
              onClick={decFont}
              disabled={fontScale <= minScale}
              className="inline-flex size-7 items-center justify-center rounded-sm text-ink-muted transition-colors hover:bg-surface-tint hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent"
              aria-label="Decrease text size"
              title="Smaller text"
            >
              <Minus className="size-3.5" />
            </button>
            <span className="font-ui w-7 text-center text-[0.7rem] font-medium tabular-nums text-ink-soft">
              {Math.round(fontScale * 100)}
            </span>
            <button
              type="button"
              onClick={incFont}
              disabled={fontScale >= maxScale}
              className="inline-flex size-7 items-center justify-center rounded-sm text-ink-muted transition-colors hover:bg-surface-tint hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent"
              aria-label="Increase text size"
              title="Larger text"
            >
              <Plus className="size-3.5" />
            </button>
          </div>

          <LangToggle lang={lang} setLang={setLang} />

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex size-9 items-center justify-center rounded-md border border-transparent text-ink-soft transition-colors hover:border-line hover:bg-surface-tint hover:text-ink"
            aria-label={theme === "dark" ? "Switch to parchment light theme" : "Switch to warm umber dark theme"}
            title={theme === "dark" ? "Parchment light" : "Umber night"}
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="hidden size-9 items-center justify-center rounded-md border border-transparent text-ink-soft transition-colors hover:border-line hover:bg-surface-tint hover:text-ink md:inline-flex"
            aria-label="Print deck"
            title="Print"
          >
            <Printer className="size-4" />
          </button>

          <span className="font-ui ml-1 min-w-[3.2rem] text-right text-xs font-medium tabular-nums text-ink-muted">
            {safe + 1} / {len}
          </span>
        </div>
      </nav>

      {/* Main manuscript folio viewport */}
      <div className="sr-only" role="status" aria-live="polite">{`स्लाइड ${safe + 1} / ${len}: ${slide.title}`}</div>
      <main id="slide-stage"
        className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-3 py-3 sm:px-6 sm:py-5 md:px-10 md:py-6"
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
          if (Math.abs(dx) < 52 || Math.abs(dx) < Math.abs(dy)) return;
          if (dx < 0) next(len);
          else prev();
        }}
      >
        <SlideView key={slide.id} lang={lang} />
      </main>

      {/* Bottom progress hairline + restrained navigation rail */}
      <footer className="no-print relative shrink-0 border-t border-line bg-canvas/95">
        <div
          className="absolute top-[-1px] left-0 h-[2px] bg-accent transition-[width] duration-300 ease-out"
          style={{ width: `${progress}%` }}
          aria-hidden="true"
        />

        <div className="mx-auto flex h-14 w-full max-w-[78rem] items-center gap-3 px-3 sm:gap-5 sm:px-6">
          <button
            type="button"
            onClick={prev}
            disabled={safe === 0}
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1 rounded-md border border-line bg-surface-elevated/60 px-2.5 text-ink-soft transition-colors hover:border-line-strong hover:text-ink disabled:cursor-not-allowed disabled:opacity-35 sm:px-3"
            aria-label="Previous slide"
          >
            <ChevronLeft className="size-4" />
            <span className="font-ui hidden text-xs font-medium sm:inline">पिछला</span>
          </button>

          <div className="flex min-w-0 flex-1 items-center gap-3">
            <input
              type="range"
              min={0}
              max={len - 1}
              value={safe}
              onChange={(e) => setIndex(Number(e.target.value))}
              className="deck-range w-full"
              aria-label="Jump to slide" aria-valuetext={`Slide ${safe + 1} of ${len}: ${slide.title}`}
            />
          </div>

          <button
            type="button"
            onClick={() => next(len)}
            disabled={safe === len - 1}
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1 rounded-md border border-line bg-surface-elevated/60 px-2.5 text-ink-soft transition-colors hover:border-line-strong hover:text-ink disabled:cursor-not-allowed disabled:opacity-35 sm:px-3"
            aria-label="Next slide"
          >
            <span className="font-ui hidden text-xs font-medium sm:inline">अगला</span>
            <ChevronRight className="size-4" />
          </button>
        </div>
      </footer>

      {/* Serene slide index drawer */}
      {tocOpen ? (
        <div
          className="no-print fixed inset-0 z-40 flex"
          role="dialog"
          aria-modal="true"
          aria-label="अनुक्रम · Slide Index"
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/35 backdrop-blur-[2px] transition-opacity"
            aria-label="Close slide index"
            onClick={() => setToc(false)}
          />
          <aside className="relative z-10 flex h-full w-[min(100%,23rem)] flex-col border-r border-line bg-surface text-ink shadow-2xl">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div className="flex items-center gap-2.5">
                <LotusGlyph className="size-4 text-accent" />
                <div>
                  <p className="font-dev text-lg leading-tight text-ink">अनुक्रम</p>
                  <p className="font-ui text-[0.68rem] tracking-[0.14em] text-ink-muted uppercase">
                    Index · {len} Slides
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setToc(false)}
                className="inline-flex size-9 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-surface-tint hover:text-ink"
                aria-label="Close index"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="border-b border-line px-4 py-3">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-ink-muted" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="पद, राग, शब्द खोजें…"
                  autoFocus
                  className="font-dev h-10 w-full rounded-md border border-line bg-surface-elevated pr-9 pl-9 text-sm text-ink placeholder:text-ink-muted outline-none transition-colors focus:border-accent"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="absolute top-1/2 right-2 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-sm text-ink-muted hover:text-ink"
                    aria-label="Clear search"
                  >
                    <X className="size-3.5" />
                  </button>
                ) : null}
              </div>

              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {[
                  [0, "आवरण"],
                  [12, "मंगलाचरण"],
                  [PADA_START, "पद १"],
                  [PADA_START + 84, "फलस्तुति"],
                ].map(([idx, label]) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setIndex(Number(idx))}
                    className="font-dev rounded-full border border-line bg-canvas px-2.5 py-0.5 text-xs text-ink-soft transition-colors hover:border-line-strong hover:text-accent-ink"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="folio-scroll min-h-0 flex-1 overflow-y-auto px-3 py-3">
              {filtered.length === 0 ? (
                <p className="font-ui px-3 py-8 text-center text-xs text-ink-muted">
                  कोई परिणाम नहीं मिला · No matching slides
                </p>
              ) : (
                <div className="space-y-0.5">
                  {filtered.map(({ s, i }) => {
                    const isActive = i === safe;
                    const pada = s.kind === "pada" ? PADAS[s.n - 1] : null;
                    return (
                      <button
                        key={s.id}
                        ref={isActive ? activeItemRef : undefined} aria-current={isActive ? "step" : undefined}
                        type="button"
                        onClick={() => setIndex(i)}
                        className={cn(
                          "flex w-full items-start justify-between gap-3 rounded-md border-l-2 px-3 py-2 text-left transition-colors",
                          isActive
                            ? "border-accent bg-accent-soft text-ink"
                            : "border-transparent text-ink-soft hover:bg-surface-tint hover:text-ink",
                        )}
                      >
                        <div className="min-w-0 flex-1">
                          <p className="font-dev truncate text-sm leading-snug">
                            {pada ? `पद ${pada.n} · ${pada.theme}` : s.title}
                          </p>
                          {pada ? (
                            <p className="font-ui mt-0.5 text-[0.68rem] text-ink-muted">
                              {pada.raag} · {pada.raagEn}
                            </p>
                          ) : null}
                        </div>
                        <span
                          className={cn(
                            "font-ui shrink-0 pt-0.5 text-[0.7rem] tabular-nums",
                            isActive ? "font-medium text-accent-ink" : "text-ink-muted",
                          )}
                        >
                          {i + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Compact font scale control inside drawer for mobile convenience */}
            <div className="flex items-center justify-between border-t border-line px-4 py-3 sm:hidden">
              <span className="font-ui text-xs text-ink-muted">अक्षर आकार · Text Size</span>
              <div className="inline-flex items-center rounded-md border border-line bg-surface-elevated p-0.5">
                <button
                  type="button"
                  onClick={decFont}
                  disabled={fontScale <= minScale}
                  className="inline-flex size-7 items-center justify-center rounded-sm text-ink-soft disabled:opacity-30"
                  aria-label="Decrease text size"
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="font-ui w-9 text-center text-[0.7rem] tabular-nums text-ink-soft">
                  {Math.round(fontScale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={incFont}
                  disabled={fontScale >= maxScale}
                  className="inline-flex size-7 items-center justify-center rounded-sm text-ink-soft disabled:opacity-30"
                  aria-label="Increase text size"
                >
                  <Plus className="size-3.5" />
                </button>
              </div>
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
      className="inline-flex h-9 items-center gap-1.5 rounded-md border border-transparent px-2 text-ink-soft transition-colors hover:border-line hover:bg-surface-tint hover:text-ink"
      aria-label={`Language mode: ${label[lang]}. Click to cycle.`}
      title="Cycle language (दोनों / हिन्दी / EN)"
    >
      <Languages className="size-3.5 text-ink-muted" />
      <span className="font-ui text-xs font-medium">{label[lang]}</span>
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
