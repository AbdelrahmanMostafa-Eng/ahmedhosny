import type { Metadata, Viewport } from "next";
import { Inter, Cairo, Space_Grotesk } from "next/font/google";
import "./globals.css";
import "katex/dist/katex.min.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo" });
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: {
    default: "Mr Ahmed Hosny — Mathematics",
    template: "%s · Mr Ahmed Hosny",
  },
  description:
    "A complete bilingual mathematics platform — Egyptian & American curricula, exams, competitions, games, and an AI tutor. In English and Arabic.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f8fb" },
    { media: "(prefers-color-scheme: dark)", color: "#070d1a" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning className="bg-background">
      <body
        className={`${inter.variable} ${cairo.variable} ${display.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
