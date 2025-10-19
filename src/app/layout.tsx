import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "./components/ThemeProvider";
import Navbar from "./components/Navbar";
import ParticlesHero from "./components/ParticlesHero";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bilqees Shahid | Portfolio",
  description: "Web Developer Portfolio built with Next.js 15 and Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
     <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased relative`}>
        {/* 🔹 Global Particles Background */}
        <div className="fixed inset-0 -z-10">
          <ParticlesHero />
        </div>

        {/* 🔹 Site Content */}
        <ThemeProvider>
          <Navbar />
          <main className="pt-6">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
