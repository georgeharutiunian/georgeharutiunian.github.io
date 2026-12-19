import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { ThemeProvider } from "next-themes";
import { goatcounterEndpoint, siteConfig } from "@/config";
import { identity } from "@/content/profile";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const title = "George Harutyunyan | Full-Cycle Account Executive · AI & SaaS Sales";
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
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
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

export default function RootLayout({ children }: LayoutProps<"/">) {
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
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          storageKey="gh-theme"
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === "production" && goatcounterEndpoint ? (
          <Script
            id="goatcounter"
            data-goatcounter={goatcounterEndpoint}
            src="https://gc.zgo.at/count.js"
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
