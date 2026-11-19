import localFont from "next/font/local";
import { AppProvider } from "@/context/AppContext";
import { themeInitScript } from "@/hooks/useTheme";
import { site } from "@/data/site";
import SmoothScroll from "@/components/common/SmoothScroll/SmoothScroll";
import ScrollProgress from "@/components/common/ScrollProgress/ScrollProgress";
import Navbar from "@/components/common/Navbar/Navbar";
import Footer from "@/components/common/Footer/Footer";
import BackToTop from "@/components/common/BackToTop/BackToTop";
import "./globals.scss";

// Brand type pairing:
//   Primary   — Noirden (headings, display text, logo-style titles)
//   Secondary — Gilroy (body & UI). Add the Gilroy font files to src/app/fonts/ and
//               load them here with localFont({ variable: "--font-body" }).
const display = localFont({
  src: [
    { path: "./fonts/Noirden-Light.ttf", weight: "300", style: "normal" },
    { path: "./fonts/Noirden-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Noirden-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/Noirden-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — We Build the Future of Digital Experiences`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "NUVOSID TECH",
    "web development",
    "web application development",
    "mobile app development",
    "UI/UX design",
    "AI automation",
    "cloud solutions",
    "Three.js",
    "Next.js",
  ],
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — We Build the Future of Digital Experiences`,
    description: site.description,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — We Build the Future of Digital Experiences`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={display.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      {/* Browser extensions (e.g. ColorZilla's `cz-shortcut-listen`, Grammarly) add attributes to
          <body> before React hydrates. This only ignores attribute diffs on <body> itself. */}
      <body suppressHydrationWarning>
        <AppProvider>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <SmoothScroll />
          <ScrollProgress />
          <Navbar />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <BackToTop />
        </AppProvider>
      </body>
    </html>
  );
}
