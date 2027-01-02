import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

const APP_NAME = "श्री हित चौरासी — Hita-Caurāsī Sacred Manuscript Deck";

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("hc-theme");if(t==="dark"||(!t&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark";var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","#11131b");}else{document.documentElement.classList.remove("dark");document.documentElement.style.colorScheme="light";}}catch(e){}})();`;

const JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Book",
  name: "श्री हित चौरासी (Hita-Caurāsī)",
  author: {
    "@type": "Person",
    name: "Śrī Hita Harivaṃśa Chandra Mahāprabhu",
  },
  inLanguage: ["hi", "en"],
  description:
    "Interactive bilingual manuscript presentation of all 84 Braj hymns of Śrī Hita-Caurāsī with Hindi bhāvārtha, English meaning, and 14 rāgas.",
});

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: APP_NAME },
      { name: "theme-color", content: "#fbf7ee" },
      {
        name: "description",
        content:
          "श्री हित हरिवंश महाप्रभु विरचित हित चौरासी — ८४ दिव्य पद, हिन्दी भावार्थ, अंग्रेज़ी अर्थ, १४ राग और वृंदावन रसोपासना।",
      },
      { property: "og:type", content: "website" },
      { property: "og:title", content: APP_NAME },
      {
        property: "og:description",
        content: "Eighty-four hymns of nitya-vihāra rasa by Śrī Hita Harivaṃśa Mahāprabhu — interactive bilingual manuscript deck.",
      },
      { property: "og:image", content: "/og.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=Tiro+Devanagari+Hindi&family=Tiro+Devanagari+Sanskrit&display=swap",
      },
    ],
  }),
  component: () => (
    <html lang="hi" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="bg-canvas text-ink">
        <a href="#slide-stage" className="skip-link">
          स्लाइड पर जाएँ · Skip to slide
        </a>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
