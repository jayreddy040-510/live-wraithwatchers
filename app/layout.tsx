import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "./components/Navigation";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WraithWatchers - Ghost Sighting Tracker",
  description: "Track and report ghost sightings in your community",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Navigation />
        {children}
        <footer className="bg-black text-white py-4 text-center">
          <p>Footer</p>
        </footer>
      </body>
    </html>
  );
}
