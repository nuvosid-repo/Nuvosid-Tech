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

const DEFAULT_TITLE = `${site.name} — Software Development & Digital Marketing in Udaipur`;

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "software development company in Udaipur",
    "website development Udaipur",
    "custom software development",
    "e-commerce development",
    "social media marketing in Udaipur",
    "digital marketing services",
    "React.js development",
    "Next.js development",
  ],
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: DEFAULT_TITLE,
    description: site.description,
    url: "/",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

// Structured data for search engines (business name, contact, location, services).
const organizationLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  slogan: site.tagline,
  url: site.url,
  logo: `${site.url}/images/logo-nuvosid-dark.png`,
  email: site.contact.email,
  telephone: site.contact.phones,
  address: {
    "@type": "PostalAddress",
    streetAddress: "421–425 S.M. Lodha Complex, Near Court Circle",
    addressLocality: "Udaipur",
    addressRegion: "Rajasthan",
    postalCode: "313001",
    addressCountry: "IN",
  },
  areaServed: "IN",
  knowsAbout: ["Website development", "Custom software development", "E-commerce development", "Social media marketing", "Digital marketing", "Branding"],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd).replace(/</g, "\\u003c") }}
        />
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
