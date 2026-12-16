import type { Metadata } from "next";
import { Poppins, Space_Mono } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  title: "Unfoldex — Instant Multi-Folder Preview for Windows File Explorer",
  description:
    "Quick-Look for folders on Windows 10 & 11. Highlight multiple folders in File Explorer, use custom hotkey, and peek, traverse, and copy paths side-by-side.",
  keywords: [
    "Unfoldex",
    "QuickLook for folders",
    "Windows File Explorer folder preview",
    "preview multiple folders Windows 11",
    "Windows utility",
    "Productivity",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${spaceMono.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}