import { create } from "zustand";

export type Lang = "hi" | "en" | "both";

type DeckState = {
  index: number;
  lang: Lang;
  tocOpen: boolean;
  setIndex: (n: number) => void;
  next: (len: number) => void;
  prev: () => void;
  setLang: (l: Lang) => void;
  setToc: (open: boolean) => void;
};

export const useDeck = create<DeckState>()((set, get) => ({
  index: 0,
  lang: "both",
  tocOpen: false,
  setIndex: (n) => set({ index: n, tocOpen: false }),
  next: (len) => set({ index: Math.min(len - 1, get().index + 1) }),
  prev: () => set({ index: Math.max(0, get().index - 1) }),
  setLang: (lang) => set({ lang }),
  setToc: (tocOpen) => set({ tocOpen }),
}));
