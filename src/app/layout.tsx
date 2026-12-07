import ImageProtection from "@/components/ImageProtection";
import type { Metadata } from "next";
import "../app/globals.css";
import { AudioProvider } from "../components/audioProvider";
import SiteMotion from "@/components/SiteMotion";
import Toaster from "@/components/toaster";
import { Providers } from "./providers";

// Import your popup component (adjust path if needed, e.g., @/components/NewsletterCard)


export const metadata: Metadata = {
  title: "Daddieshinor — Ideas That Shape How We Think",
  description: "An independent media publication on technology, culture, branding and life. Original essays and fresh perspectives from Africa and beyond.",

  metadataBase: new URL("https://www.daddieshinor.com"),

  // Verification for Google Search Console (URL prefix property)
  // Use ONLY the code string (no "google-site-verification=" prefix)
  verification: {
    google: "YV1g9ZuomNHfiGncDN38w7gygmaFHpRNpQLy2uG-otc",
  },

  openGraph: {
    title: "Daddieshinor — Ideas That Shape How We Think",
    description: "Daddieshinor is an independent media publication examining technology, culture, branding and life through original essays, critical thinking and an African perspective with global relevance.",
    url: "https://www.daddieshinor.com",
    siteName: "Daddieshinor",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Daddieshinor – Tech, Culture & Thought",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Daddieshinor — Ideas That Shape How We Think",
    description: "Daddieshinor is an independent media publication examining technology, culture, branding and life through original essays, critical thinking and an African perspective with global relevance.",
    images: ["/opengraph-image.png"],
  },

  icons: {
    icon: [
      { url: "/DS.png", type: "image/png", sizes: "any" },
    ],
    apple: "/DS.png",
    shortcut: "/DS.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('dark',t!=='light');}catch(e){document.documentElement.classList.add('dark');}})();` }} />
        <link rel="icon" href="/DS.png" type="image/png" />
        <link rel="apple-touch-icon" href="/DS.png" />
        <link rel="shortcut icon" href="/DS.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/DS.png" />
      </head>

      <body className="min-h-screen bg-white text-black dark:bg-black dark:text-white">
        <Providers>  {/* ← PostHog wrapper added here */}
          <AudioProvider>
            <SiteMotion />
            {children}
            {/* Add the popup here – it will overlay site-wide, appear after 7s for new visitors only */}
           
            <Toaster />
          </AudioProvider>
        </Providers>
      <ImageProtection />
</body>
    </html>
  );
}