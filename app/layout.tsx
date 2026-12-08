import type { Metadata, Viewport } from "next";
// Font imports removed – Google Fonts cannot be fetched in the sandbox; use system fonts or local fonts instead.
import "./globals.css";
import { LanguageProvider } from "./hooks/useLanguage";
import { Analytics } from "@vercel/analytics/next";

// Font definitions removed – no Google Font imports (see comment above).

const SITE_URL = "https://www.onlinefreebiodata.com";
const SITE_NAME = "Online Free Biodata Maker";
const OG_IMAGE = `${SITE_URL}/templates/design-1.webp?v=3`;

// Comprehensive metadata for SEO
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Online Free Biodata Maker — Marriage Biodata PDF (No Signup)",
    template: "%s | Online Free Biodata Maker",
  },
  description:
    "Create a beautiful marriage biodata in 5 minutes with 20+ templates. English, Hindi & Marathi. Instant HD PDF & PNG download. 100% free, no signup required.",
  keywords: [
    "online free biodata",
    "marriage biodata maker",
    "free biodata maker",
    "marriage biodata online",
    "biodata maker online free",
    "biodata for marriage",
    "marriage biodata format",
    "marriage biodata pdf download",
    "hindi biodata maker",
    "marathi biodata maker",
    "marriage biodata templates",
    "matrimonial biodata",
    "hindu marriage biodata",
    "muslim marriage biodata",
  ],
  authors: [{ name: "Online Free Biodata Maker Team", url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Matrimonial",
  classification: "Marriage biodata creator",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["hi_IN", "mr_IN"],
    url: "/",
    title: "Online Free Biodata Maker — Marriage Biodata PDF (No Signup)",
    description:
      "Create your marriage biodata in 5 minutes with 20+ traditional & modern templates. Instant PDF & HD download. Free, no signup required.",
    siteName: SITE_NAME,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 1900,
        alt: "Marriage biodata templates preview — free online maker",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Free Biodata Maker — Marriage Biodata PDF (No Signup)",
    description:
      "Create a beautiful marriage biodata in 5 minutes. Hindi, Marathi & English. Free, no signup, instant HD PDF download.",
    images: [OG_IMAGE],
    creator: "@biodatamaker",
    site: "@biodatamaker",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Biodata Maker",
  },
  applicationName: SITE_NAME,
  referrer: "origin-when-cross-origin",
};

// Viewport configuration
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#45675d" },
  ],
};

function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon/favicon.png`,
        },
        sameAs: [],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: ["en", "hi", "mr"],
      },
      {
        "@type": "WebApplication",
        name: SITE_NAME,
        description:
          "Free online tool to create professional marriage biodatas in English, Hindi and Marathi with 20+ templates.",
        url: SITE_URL,
        applicationCategory: "UtilityApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
        },
        // NOTE: aggregateRating removed deliberately — Google penalizes
        // ratings that don't come from real on-site reviews. Re-add only
        // after collecting genuine user reviews with a visible review section.
      },
    ],
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd()),
          }}
        />
      </head>
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
