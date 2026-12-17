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
import { site } from "@/shared/config/site";
import { Providers } from "@/shared/providers/providers";
import { ColorThemeScript } from "@/shared/theme/color-theme-script";
import { CustomCursor } from "@/shared/ui/custom-cursor";
import { ScrollProgress } from "@/shared/ui/scroll-progress";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: ["travel creator", "influencer", "vlogger", "travel films", "brand collaborations"],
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
    { media: "(prefers-color-scheme: light)", color: "#fbf6f1" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0710" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ColorThemeScript />
      </head>
      <body className="grain min-h-dvh antialiased">
        <Providers>
          <ScrollProgress />
          <CustomCursor />
          <Navbar />
          <CommandPalette />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
