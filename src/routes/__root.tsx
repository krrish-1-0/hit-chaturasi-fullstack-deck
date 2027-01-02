import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

const APP_NAME = "श्री हित चौरासी";

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("hc-theme");if(t==="dark"||(!t&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark";}else{document.documentElement.classList.remove("dark");document.documentElement.style.colorScheme="light";}}catch(e){}})();`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: APP_NAME },
      { name: "theme-color", content: "#f9f5ec" },
      {
        name: "description",
        content:
          "श्री हित हरिवंश महाप्रभु विरचित हित चौरासी — ८४ पद, अर्थ, राग, व्याख्या और वृंदावन रसोपासना का संपूर्ण डिजिटल संग्रह।",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "श्री हित चौरासी — Shri Hit Chaturasi Fullstack Scripture Deck" },
      { property: "og:description", content: "श्री हित हरिवंश महाप्रभु विरचित हित चौरासी — ८४ पद, अर्थ, राग, व्याख्या और वृंदावन रसोपासना का संपूर्ण डिजिटल संग्रह।" },
      { property: "og:url", content: "https://hit-chaturasi-fullstack-deck.vercel.app/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "श्री हित चौरासी — Shri Hit Chaturasi Fullstack Scripture Deck" },
      { name: "twitter:description", content: "श्री हित हरिवंश महाप्रभु विरचित हित चौरासी — ८४ पद, अर्थ, राग, व्याख्या और वृंदावन रसोपासना का संपूर्ण डिजिटल संग्रह।" },
    ],
    links: [
      { rel: "canonical", href: "https://hit-chaturasi-fullstack-deck.vercel.app/" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,500&family=Tiro+Devanagari+Hindi:ital@0;1&family=Tiro+Devanagari+Sanskrit:ital@0;1&display=swap",
      },
    ],
  }),
  component: () => (
    <html lang="hi" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
              <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: `{
  "@context": "https://schema.org",
  "@type": "Book",
  "name": "श्री हित चौरासी — Shri Hit Chaturasi Fullstack Scripture Deck",
  "url": "https://hit-chaturasi-fullstack-deck.vercel.app/",
  "description": "श्री हित हरिवंश महाप्रभु विरचित हित चौरासी — ८४ पद, अर्थ, राग, व्याख्या और वृंदावन रसोपासना का संपूर्ण डिजिटल संग्रह।",
  "inLanguage": [
    "hi",
    "en"
  ],
  "author": {
    "@type": "Person",
    "name": "Shri Hit Harivansh Mahaprabhu"
  },
  "publisher": {
    "@type": "Person",
    "name": "Kaptan Krrish",
    "url": "https://my-website-profiles.vercel.app/"
  }
}` }} />
      </head>
      <body className="bg-canvas text-ink">
        <a href="#main-content" className="skip-to-content">Skip to main content</a>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
        <script defer src="/upgrade-ux.js" />
      </body>
    </html>
  ),
});
