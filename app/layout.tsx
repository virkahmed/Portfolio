import type { Metadata } from "next";
import { Share_Tech_Mono, DM_Mono } from "next/font/google";
import "./globals.css";

const shareTechMono = Share_Tech_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-share-tech-mono",
  display: "swap",
});

const dmMono = DM_Mono({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AHMED VIRK / PORTFOLIO BOARD",
  description: "Portfolio of Ahmed Virk — Princeton CS, systems & robotics.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${shareTechMono.variable} ${dmMono.variable} pcb-substrate pcb-vignette pcb-scanlines relative min-h-screen overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
