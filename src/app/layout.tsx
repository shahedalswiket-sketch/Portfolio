import type { Metadata, Viewport } from "next";
import { Geist, IBM_Plex_Sans_Arabic, JetBrains_Mono } from "next/font/google";
import { CvButton } from "@/components/CvButton";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { site } from "@/content/site";
import { DEFAULT_COLOR, DEFAULT_THEME, themeBootScript } from "@/lib/theme";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });
const arabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.title}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  keywords: [
    "Shahed Al Swiket",
    "game developer",
    "web developer",
    "computer programmer",
    "Unity",
    "computer science",
    "portfolio",
    "Saudi Arabia",
  ],
  openGraph: {
    type: "website",
    title: `${site.name} — ${site.title}`,
    description: site.description,
    siteName: site.name,
    locale: "en_US",
    images: [{ url: "/brand/logo-for-dark.png", width: 710, height: 580, alt: "Shahed Al Swiket logo" }],
  },
  twitter: {
    card: "summary",
    title: `${site.name} — ${site.title}`,
    description: site.description,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#150f1a" },
    { media: "(prefers-color-scheme: light)", color: "#fff6ec" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      data-color={DEFAULT_COLOR}
      suppressHydrationWarning
      className={`${geist.variable} ${jetbrains.variable} ${arabic.variable}`}
    >
      <head>
        {/* Applies the saved or system theme before first paint (no flash). */}
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="min-h-dvh">
        <Navbar cvButton={<CvButton size="sm" />} cvButtonMobile={<CvButton size="sm" />} />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
