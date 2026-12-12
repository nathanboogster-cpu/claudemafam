import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SITE_URL, PATHS, business } from "@/lib/site-data";

// Self-hosted by next/font (no request to Google at run time), trimmed to
// the weights the site uses.
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const defaultTitle = "Dog & Cat Grooming in Lakeland, FL | Happy Paws Pet Spa";
const defaultDescription =
  "Dog and cat grooming salon on South Florida Ave in Lakeland, FL. Full grooms from $70, cat lion cuts, doodles and puppies. Call or text (863) 644-4223.";
const ogImage = { url: business.ogImage, width: 1200, height: 630, alt: "Happy Paws Pet Spa, dog and cat grooming in Lakeland, FL" };

// Fallbacks only: every page sets its own title, description, canonical and
// share tags through lib/metadata.ts.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: business.name,
  title: { default: defaultTitle, template: `%s | ${business.name}` },
  description: defaultDescription,
  alternates: { canonical: PATHS.home },
  openGraph: {
    type: "website",
    siteName: business.name,
    locale: "en_US",
    title: defaultTitle,
    description: defaultDescription,
    url: PATHS.home,
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", title: defaultTitle, description: defaultDescription, images: [ogImage.url] },
  // Let Google show full-size image previews and uncut text snippets, which
  // is also what AI answers quote from.
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#2b597d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`h-full antialiased ${playfair.variable} ${inter.variable}`}>
      <body className="flex min-h-full flex-col font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
