"use client"
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/layout/Header";
import { useEffect, useState } from "react";
import Footer from "./components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export default function RootLayout({ children }) {

  
  const [headerBg, setHeaderBg] = useState("green")

  useEffect(() => {
    const second = document.getElementById("second");

    const handleScroll = () => {
      if (!second) return;

      const secondTop = second.offsetTop;
      if (window.scrollY  >= secondTop) {
        setHeaderBg("white");
      } else {
        setHeaderBg("green");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
        <Header headerBg={headerBg}/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
