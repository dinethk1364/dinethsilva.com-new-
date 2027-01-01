import type { Metadata } from "next";
import { Inter, Capriola, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./(components)/Navbar/Navbar";
import MagneticEffect from "./(components)/MagneticEffect/MagneticEffect";
import DotGridBg from "./(components)/DotGridBg/DotGridBg";
import ScrollToTop from "./(components)/ScrollToTop/ScrollToTop";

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
  metadataBase: new URL("https://dinethsilva.com"),
  title: {
    default: "Dineth Silva",
    template: "%s | Dineth Silva",
  },
  description:
    "Software Developer with expertise in full-stack web development",
  openGraph: {
    title: "Dineth Silva",
    description:
      "Software Developer with expertise in full-stack web development",
    url: "/",
    siteName: "Dineth Silva",
    type: "website",
    images: [
      {
        url: "/images/preview.png",
        width: 1200,
        height: 630,
        alt: "Dineth Silva Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dineth Silva",
    description:
      "Software Developer with expertise in full-stack web development",
    images: [
      {
        url: "/images/preview.png",
        width: 1200,
        height: 630,
        alt: "Dineth Silva Portfolio",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${capriola.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <ScrollToTop />
        <Navbar />
        <MagneticEffect />
        <DotGridBg />
        {children}
      </body>
    </html>
  );
}
