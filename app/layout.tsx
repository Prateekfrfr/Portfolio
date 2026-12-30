import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prateek Kumar Jha — Developer Portfolio",
  description:
    "Prateek Kumar Jha is a full-stack developer at MAIT who learns by building thoughtful software, developer tools, and real-time applications.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
