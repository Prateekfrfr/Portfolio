import type { Metadata } from "next";
import localFont from "next/font/local";
import { MotionRuntime } from "./motion-runtime";
import "./globals.css";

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
    <html lang="en" className={plexSans.variable + " " + plexMono.variable}>
      <body>
        <MotionRuntime />
        {children}
      </body>
    </html>
  );
}
