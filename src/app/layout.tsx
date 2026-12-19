import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { ThemeProvider } from "next-themes";
import { goatcounterEndpoint, siteConfig } from "@/config";
import { education, headshot, identity, languages, links, skillGroups } from "@/content/profile";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { MotionRuntime } from "@/components/motion/MotionRuntime";
import { AnalyticsEvents } from "@/components/site/AnalyticsEvents";
import { InPageLinks } from "@/components/site/InPageLinks";
import { DialogFocusTrap } from "@/components/site/DialogFocusTrap";
import { Toaster } from "@/components/ui/Toaster";
import "./globals.css";

// Self-hosted, trimmed Latin subsets of Fraunces, Inter and JetBrains Mono (SIL OFL 1.1).
// Fraunces keeps optical size and weight; its SOFT axis is fixed at 50 ("slightly soft").
// How they were made: src/app/fonts/README.md.
const fraunces = localFont({
  src: [{ path: "./fonts/fraunces-latin.woff2", weight: "300 700", style: "normal" }],
  variable: "--font-fraunces",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const inter = localFont({
  src: [{ path: "./fonts/inter-latin.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-inter",
  display: "swap",
  adjustFontFallback: "Arial",
});

const jetbrains = localFont({
  src: [{ path: "./fonts/jetbrains-mono-latin.woff2", weight: "100 800", style: "normal" }],
  variable: "--font-jetbrains",
  display: "swap",
  adjustFontFallback: "Arial",
});

const title = "George Harutyunyan | Full-Cycle Account Executive · AI & SaaS Sales";
const ogAlt =
  "George Harutyunyan, Full-Cycle Account Executive: 112%, 107% and 102% of quota, about $2.6M closed in B2B SaaS and AI sales.";
const description =
  "Full-cycle Account Executive: 112% / 107% / 102% of quota, ~$2.6M closed in B2B SaaS and AI sales. Open to remote AE and SDR/BDR roles, US hours.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description,
  applicationName: identity.name,
  authors: [{ name: identity.name, url: siteConfig.url }],
  creator: identity.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: identity.name,
    title,
    description,
    locale: "en_US",
    firstName: identity.firstName,
    lastName: identity.lastName,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: ogAlt, type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: ogAlt }],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#0d1b2a",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before first paint: decides motion mode and whether to play the intro.
 * - Reduced motion (OS setting or the footer switch) → `reduce-motion`, final states.
 * - Otherwise `motion`, plus `intro` on the first view of this browser session.
 * - Safety net: if the motion runtime hasn't started after 5s, show final states.
 */
const motionBootScript = `(function(){var d=document.documentElement;try{var s=localStorage.getItem("gh-reduce-motion");var r=s==="1"||(s!=="0"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);if(r){d.classList.add("reduce-motion")}else{d.classList.add("motion");if(!sessionStorage.getItem("gh-intro")){d.classList.add("intro");sessionStorage.setItem("gh-intro","1")}setTimeout(function(){if(!window.__ghMotion){d.classList.remove("motion")}},5000)}}catch(e){}})();`;

/** Structured data: schema.org Person. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: identity.name,
  givenName: identity.firstName,
  familyName: identity.lastName,
  jobTitle: identity.title,
  description: identity.summary,
  url: `${siteConfig.url}/`,
  image: `${siteConfig.url}${headshot.base}-480.webp`,
  email: `mailto:${links.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Yerevan",
    addressCountry: "AM",
  },
  sameAs: [links.linkedin],
  knowsAbout: [
    ...skillGroups.filter((g) => g.id !== "markets").flatMap((g) => g.items),
    "B2B SaaS sales",
    "AI sales",
  ],
  knowsLanguage: languages.map((l) => ({ "@type": "Language", name: l.name })),
  alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="no-print fixed top-3 left-3 z-[100] -translate-y-24 rounded-full bg-gold px-4 py-2.5 text-sm font-semibold text-on-gold focus:translate-y-0"
        >
          Skip to content
        </a>
        <div
          id="scroll-sentinel"
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-6 w-px"
        />
        <div className="page-texture" aria-hidden="true" />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          storageKey="gh-theme"
          disableTransitionOnChange
        >
          <MotionProvider>
            {children}
            <Toaster />
          </MotionProvider>
        </ThemeProvider>
        <AnalyticsEvents />
        <InPageLinks />
        <DialogFocusTrap />
        <MotionRuntime />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {process.env.NODE_ENV === "production" && goatcounterEndpoint ? (
          <Script
            id="goatcounter"
            data-goatcounter={goatcounterEndpoint}
            src="https://gc.zgo.at/count.js"
            strategy="lazyOnload"
          />
        ) : null}
      </body>
    </html>
  );
}
