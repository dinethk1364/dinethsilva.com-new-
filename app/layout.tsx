import type { Metadata } from "next";
import { Inter, Capriola, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./(components)/Navbar/Navbar";
import MagneticEffect from "./(components)/MagneticEffect/MagneticEffect";
import DotGridBg from "./(components)/DotGridBg/DotGridBg";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const capriola = Capriola({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-capriola",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Dineth Silva",
  description:
    "Software Developer with expertise in full-stack web development",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${capriola.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <Navbar />
        <MagneticEffect />
        <DotGridBg />
        {children}
      </body>
    </html>
  );
}
