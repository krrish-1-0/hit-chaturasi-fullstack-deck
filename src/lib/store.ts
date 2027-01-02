import { create } from "zustand";

export type Lang = "hi" | "en" | "both";
export type ThemeMode = "light" | "dark";

export const FONT_SCALES = [0.9, 1, 1.12, 1.24] as const;

type DeckState = {
  index: number;
  lang: Lang;
  tocOpen: boolean;
  theme: ThemeMode;
  fontScale: number;
  setIndex: (n: number) => void;
  next: (len: number) => void;
  prev: () => void;
  setLang: (l: Lang) => void;
  setToc: (open: boolean) => void;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  incFont: () => void;
  decFont: () => void;
  hydratePrefs: () => void;
};

const THEME_KEY = "hc-theme";
const SCALE_KEY = "hc-font-scale";
const LANG_KEY = "hc-lang";

function applyThemeDom(theme: ThemeMode) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#11131b" : "#fbf7ee");
}

function applyScaleDom(scale: number) {
  if (typeof document === "undefined") return;
  document.documentElement.style.setProperty("--deck-scale", String(scale));
}

export const useDeck = create<DeckState>()((set, get) => ({
  index: 0,
  lang: "both",
  tocOpen: false,
  theme: "light",
  fontScale: 1,
  setIndex: (n) => set({ index: n, tocOpen: false }),
  next: (len) => set({ index: Math.min(len - 1, get().index + 1) }),
  prev: () => set({ index: Math.max(0, get().index - 1) }),
  setLang: (lang) => {
    set({ lang });
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore storage errors
    }
  },
  setToc: (tocOpen) => set({ tocOpen }),
  setTheme: (theme) => {
    set({ theme });
    applyThemeDom(theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  },
  toggleTheme: () => {
    const nextTheme: ThemeMode = get().theme === "dark" ? "light" : "dark";
    get().setTheme(nextTheme);
  },
  incFont: () => {
    const cur = get().fontScale;
    const idx = FONT_SCALES.findIndex((s) => s >= cur);
    const nextScale = FONT_SCALES[Math.min(FONT_SCALES.length - 1, (idx === -1 ? 1 : idx) + 1)];
    set({ fontScale: nextScale });
    applyScaleDom(nextScale);
    try {
      localStorage.setItem(SCALE_KEY, String(nextScale));
    } catch {
      // ignore storage errors
    }
  },
  decFont: () => {
    const cur = get().fontScale;
    const idx = FONT_SCALES.findIndex((s) => s >= cur);
    const nextScale = FONT_SCALES[Math.max(0, (idx === -1 ? 1 : idx) - 1)];
    set({ fontScale: nextScale });
    applyScaleDom(nextScale);
    try {
      localStorage.setItem(SCALE_KEY, String(nextScale));
    } catch {
      // ignore storage errors
    }
  },
  hydratePrefs: () => {
    if (typeof window === "undefined") return;
    let theme: ThemeMode = document.documentElement.classList.contains("dark") ? "dark" : "light";
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === "dark" || savedTheme === "light") theme = savedTheme;

      const savedScale = Number(localStorage.getItem(SCALE_KEY));
      if (Number.isFinite(savedScale) && FONT_SCALES.includes(savedScale as (typeof FONT_SCALES)[number])) {
        set({ fontScale: savedScale });
        applyScaleDom(savedScale);
      }

      const savedLang = localStorage.getItem(LANG_KEY);
      if (savedLang === "hi" || savedLang === "en" || savedLang === "both") {
        set({ lang: savedLang });
      }
    } catch {
      // ignore storage errors
    }
    set({ theme });
    applyThemeDom(theme);
  },
}));
