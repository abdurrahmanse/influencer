import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/manrope";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/syne";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import { CommandPalette } from "@/modules/layout/components/command-palette";
import { Footer } from "@/modules/layout/components/footer";
import { Navbar } from "@/modules/layout/components/navbar";
import { site, socials } from "@/data/site";
import { JsonLd } from "@/shared/components/json-ld";
import { Providers } from "@/shared/providers/providers";
import { ColorThemeScript } from "@/shared/theme/color-theme-script";
import { CustomCursor } from "@/shared/ui/custom-cursor";
import { ScrollProgress } from "@/shared/ui/scroll-progress";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [...site.keywords],
  openGraph: {
    type: "website",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    siteName: site.name,
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: site.themeColors.light },
    { media: "(prefers-color-scheme: dark)", color: site.themeColors.dark },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: site.name,
      alternateName: site.handle,
      description: site.description,
      url: site.url,
      sameAs: socials.map((s) => s.href),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: site.name,
      description: site.description,
      url: site.url,
    },
  ];

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ColorThemeScript />
      </head>
      <body className="grain min-h-dvh antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground"
        >
          Skip to main content
        </a>
        <JsonLd data={structuredData} />
        <Providers>
          <ScrollProgress />
          <CustomCursor />
          <Navbar />
          <CommandPalette />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
