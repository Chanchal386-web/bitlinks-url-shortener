import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import localFont from "next/font/local"
import { Toaster } from "react-hot-toast";

const poppins = localFont({
  src: "./fonts/Poppins-ExtraBold.ttf",
  variable: "--font-poppins",
  weight: "100 900",
});



export const metadata: Metadata = {
  title: "Bitlinks - Your trusted URL Shortener",
  description: "bitlinks helps you shorten your urls easily",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en">
    
      <body 
      className={`${poppins.variable} h-full antialiased bg-purple-50`}
      
       >
      <Navbar />
        {children}
        <Toaster position="top-right" />
        </body>
    </html>
  );
}
