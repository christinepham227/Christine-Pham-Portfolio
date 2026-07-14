import type { Metadata } from "next";
import { Space_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Christine Pham — Product Design Leader",
  description:
    "Product Design Leader with 10+ years designing and scaling SaaS, CRM, automotive, finance, and enterprise platforms across global teams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} h-full`}
    >
      <body className="min-h-full bg-[#f4f3ee] text-[#1c1c1c] antialiased">
        {children}
      </body>
    </html>
  );
}
