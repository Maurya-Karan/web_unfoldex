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
  metadataBase: new URL("https://unfoldex.mauryakaran.com"),
  title: "Unfoldex | Instant Multi-Folder Preview for Windows",
  description:
    "Quick-Look for folders on Windows. Highlight multiple folders in File Explorer, hit a custom hotkey, and peek, traverse, and copy paths side-by-side.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Unfoldex | Instant Multi-Folder Preview for Windows",
    description:
      "Highlight multiple folders in Windows File Explorer and peek, traverse, and copy paths side-by-side.",
    url: "https://unfoldex.mauryakaran.com",
    siteName: "Unfoldex",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Unfoldex multi-folder preview overlay on Windows",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Unfoldex | Instant Multi-Folder Preview for Windows",
    description:
      "Quick-Look for folders on Windows File Explorer. Peek, traverse, and copy paths side-by-side.",
    images: ["/og-image.png"],
  },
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