import type { Metadata } from "next";
import { IBM_Plex_Serif, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
});

const plexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-serif",
});

const title = "Kevin Liu | Design Portfolio";
const description =
  "Product designer at IGS Energy helping teams ship better enterprise, AI, and consumer experiences.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfoliov4.vercel.app"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://portfoliov4.vercel.app",
    siteName: "Kevin Liu · Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${plexSerif.variable}`}>
        {children}
      </body>
    </html>
  );
}
