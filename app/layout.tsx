import type { Metadata } from "next";
import localFont from "next/font/local";
import { Bricolage_Grotesque, Courier_Prime, Instrument_Sans } from "next/font/google";
import { MotionRuntime } from "./motion-runtime";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const courierPrime = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-courier-prime",
  display: "swap",
});

const plexSans = localFont({
  src: [
    { path: "./fonts/ibm-plex-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexMono = localFont({
  src: "./fonts/ibm-plex-mono-latin-400-normal.woff2",
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prateek Kumar Jha — Developer Portfolio",
  description:
    "Prateek Jha is a full-stack developer and computer science student at MAIT, building developer tools and reliable applications.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${instrument.variable} ${courierPrime.variable} ${plexMono.variable} ${plexSans.variable}`}>
      <body>
        <MotionRuntime />
        {children}
      </body>
    </html>
  );
}
