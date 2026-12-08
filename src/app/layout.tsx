import type { Metadata } from "next";
import { Newsreader, IBM_Plex_Sans, IBM_Plex_Mono, Anek_Bangla } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { GoogleTagManager } from "@/components/providers/google-tag-manager";
import { generatePersonSchema } from "@/lib/schema-generator";

const newsreader = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const anekBangla = Anek_Bangla({
  variable: "--font-bengali",
  subsets: ["bengali"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zihadhasan.web.app"),
  title: "Zihad Hasan — Generative AI & Full-Stack Developer",
  description:
    "Engineering portfolio of Zihad Hasan featuring production client web platforms, offline-first desktop utilities, and security tooling.",
  keywords: [
    "Zihad Hasan",
    "Generative AI Developer",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "Electron",
    "Python",
    "Cybersecurity",
    "Bangladesh",
  ],
  authors: [{ name: "Zihad Hasan" }],
  creator: "Zihad Hasan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zihadhasan.web.app",
    siteName: "Zihad Hasan",
    title: "Zihad Hasan — Generative AI & Full-Stack Developer",
    description:
      "Production client web platforms, offline-first desktop utilities, and security tools by Zihad Hasan.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zihad Hasan — Generative AI & Full-Stack Developer",
    description:
      "Production client web platforms, offline-first desktop utilities, and security tools by Zihad Hasan.",
  },
  icons: {
    icon: "/favicon.ico",
  },
  verification: {
    google: "jPkgFKbB6U3TsCNK8ijsHyM6hJWLNWwFA3F-sU0zy0I",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${newsreader.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} ${anekBangla.variable}`}
    >
      <body className="font-sans bg-background text-foreground selection:bg-accent/15 selection:text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={true}
          disableTransitionOnChange
        >
          <GoogleTagManager containerId="GTM-WBP6HZV2" />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generatePersonSchema()),
            }}
          />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
