import type { Metadata } from "next";
import { Antic_Didone, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const anticDidone = Antic_Didone({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lucy Interior Design — Birmingham",
  description:
    "Residential interior design from Birmingham — interiors that hold the light.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${anticDidone.variable} ${hankenGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bone text-ink font-body">
        {children}
      </body>
    </html>
  );
}
