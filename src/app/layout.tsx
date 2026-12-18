import type { Metadata, Viewport } from "next";
import {
  Archivo_Black,
  DM_Sans,
  Instrument_Serif,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { PortfolioShell } from "@/components/PortfolioShell";

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F4F1E9",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://rahulkumar.is-a.dev"),
  title: {
    default: "THE UNFINISHED — Rahul Kumar | Engineer in Perpetual Beta",
    template: "%s — THE UNFINISHED",
  },
  description:
    "An experimental editorial portfolio by Rahul Kumar — Engineer working across Data Engineering, AI Systems, Cloud Platforms, and Software Architecture.",
  keywords: [
    "Rahul Kumar",
    "THE UNFINISHED",
    "Data Engineer",
    "AI Engineer",
    "Software Engineer",
    "Snowflake FinOps",
    "Databricks",
    "PySpark",
    "Plaksha University",
    "Nagarro",
  ],
  authors: [{ name: "Rahul Kumar" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "THE UNFINISHED — Rahul Kumar",
    description:
      "Data & AI systems engineer at Nagarro. Building governed data platforms, Snowflake FinOps, and systems tooling.",
    url: "/",
    type: "website",
    locale: "en_IN",
    siteName: "THE UNFINISHED",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "THE UNFINISHED — Rahul Kumar, Data & AI Systems Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "THE UNFINISHED — Rahul Kumar",
    description:
      "Data & AI systems engineer at Nagarro. Building governed data platforms, Snowflake FinOps, and systems tooling.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${archivoBlack.variable} ${spaceGrotesk.variable} ${dmSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen paper-grain antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#D7FF3F] focus:px-4 focus:py-2 focus:font-mono-tech focus:text-xs focus:font-semibold focus:text-[#171717] focus:border focus:border-[#171717]"
        >
          SKIP TO MAIN CONTENT
        </a>
        <PortfolioShell>{children}</PortfolioShell>
      </body>
    </html>
  );
}
