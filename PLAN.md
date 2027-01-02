# Audit, Research & Plan — Hit Chaturasi Deck (2027 Redesign)

**Date:** 2027-01-02 | **Stack:** TanStack Start, React 19, Vite 8, Tailwind CSS v4, Nitro (Vercel preset)
**Design System:** `design-system/hit-chaturasi-deck/MASTER.md` (`Web-App-Builder-Skills`)
**References:** Slidev (`https://sli.dev/`), Pitch (`https://pitch.com/`), Genially (`https://genially.com/create/presentations/`), WCAG 2.2 AA (`https://www.w3.org/TR/WCAG22/`), CWV (`https://web.dev/articles/defining-core-web-vitals-thresholds`).

## Inventory (100% Preserved)
- All 84 Padas (`src/data/padas.ts`), `originals.json`, `extras.ts`, `slides.ts`, intro & closing slides (`103` total slides).
- Persistent prefs: `hc-theme`, `hc-font-scale`, `hc-lang`, `#slide-N` URL hash deep linking.
- Controls: TOC slide index drawer with live Devanagari/English search & quick-jump chips, font scale `A-/A+`, `दोनों/हिन्दी/EN` language toggle, light/dark toggle, print button, swipe & keyboard shortcuts (`←/→/Space/Home/End/T/I/G/L/Esc`), `← Hub` link.

## Key Upgrades
1. **Visual Redesign:** Vrindavan Temple Ivory (`#FBF7EE`) & Kumkum Vermilion (`#9B2C1F`, ≥ 7.3:1 contrast) / Antique Gold (`#B7791F`) in light mode; Nikunj Midnight Indigo-Umber (`#11131B` / `#181B26`) & Lamp Gold (`#EAB354`) in dark mode.
2. **Performance:** Compressed all 8 `public/art/*.jpg` assets (`~8.7 MB → ~1.1 MB`, -87%), added `fetchPriority="high"` on hero cover art, `loading="lazy" decoding="async"` on secondary art, and immutable cache headers in `vercel.json`.
3. **Accessibility (WCAG 2.2 AA):** Added skip-to-slide link, `aria-live="polite"` slide announcer, `aria-current="step"` on active index items, high-contrast muted tokens (`>= 4.5:1`), `prefers-reduced-motion`, and keyboard-accessible **Reader View** toggle.
4. **SEO & Security:** Added `public/robots.txt`, `public/sitemap.xml`, Open Graph / Twitter metadata, `Book` JSON-LD, and HSTS/Permissions-Policy headers in `vercel.json`.
