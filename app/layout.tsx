import type { Metadata } from "next";
import "./globals.css";

import { Inter, Manrope, Source_Code_Pro } from "next/font/google";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-sourceCode",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Edge Ambassador Portal",
  description:
    "Your Edge ambassador performance, referrals, and payouts in one place.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`bg-background h-full antialiased ${manrope.variable} ${inter.variable}${sourceCodePro.variable} `}
    >
      <body>{children}</body>
    </html>
  );
}
