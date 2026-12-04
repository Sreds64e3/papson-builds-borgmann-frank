import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Borgmann | Frank Immobilien — Website, CMS & EverReal Integration | Papson Builds",
  description:
    "Technical case study: website development in Framer, CMS architecture and a custom Node.js integration connecting EverReal to the Borgmann | Frank Immobilien website.",
  metadataBase: new URL("https://papsonbuilds.dev"),
  openGraph: {
    title: "Borgmann | Frank Immobilien — Website, CMS & EverReal Integration",
    description:
      "Website development, CMS architecture and a custom Node.js backend connecting EverReal to a public real-estate website.",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Borgmann | Frank Immobilien — Website, CMS & EverReal Integration",
    description:
      "Website development, CMS architecture and a custom Node.js backend connecting EverReal to a public real-estate website.",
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
      className={`${inter.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans bg-ink text-text antialiased">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}