import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Noto_Serif_Devanagari } from "next/font/google";
import { CustomCursor } from "@/features/cursor/CustomCursor";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
  weight: ["300", "500", "600", "700"],
  display: "fallback",
  fallback: ["Georgia", "Cambria", "Times New Roman", "serif"],
});

const body = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  display: "fallback",
  fallback: [
    "system-ui",
    "-apple-system",
    "BlinkMacSystemFont",
    "Segoe UI",
    "sans-serif",
  ],
});

const devanagari = Noto_Serif_Devanagari({
  variable: "--font-noto-serif-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "700"],
  display: "fallback",
  fallback: ["Georgia", "serif"],
});

export const metadata: Metadata = {
  title: "Bikash Baniya",
  description: "The personal journey, poetry and photographs of Bikash Baniya, from Manahari to the chapters still unfolding.",
  icons: {
    icon: [
      { url: '/icon', sizes: '32x32', type: 'image/svg+xml' },
    ],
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
      className={`${display.variable} ${body.variable} ${devanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
