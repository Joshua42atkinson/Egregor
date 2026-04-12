import type { Metadata } from "next";
import { Space_Grotesk, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ProgressProvider } from "@/components/ProgressProvider";
import GlobalNav from "@/components/GlobalNav";
import ScrollProgress from "@/components/ScrollProgress";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif-esoteric",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Egregore Lab | Purdue",
  description: "An esoteric exploration of attention architecture and the egregore.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${spaceGrotesk.variable} ${playfair.variable} antialiased min-h-screen flex flex-col items-center justify-start relative`}>
        {/* Subtle, physical grain overlay for esoteric, cinematic texture */}
        <div className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.03] mix-blend-overlay">
          <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <filter id="esoteric-noise">
              <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#esoteric-noise)" />
          </svg>
        </div>
        
        <ProgressProvider>
          <ScrollProgress />
          <GlobalNav />
          {children}
        </ProgressProvider>
      </body>
    </html>
  );
}
