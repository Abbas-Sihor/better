"use client";

import React from "react";
import { Clock } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function HeroBanner() {
  const router = useRouter
  return (
    <section className="relative w-full bg-[#004F41] text-white pt-20 px-6 overflow-hidden" id="hero">
      <div className="max-w-6xl mx-auto text-center flex flex-col items-center">
        
        {/* Headings */}
        <h1 className="text-4xl md:text-8xl font-extrabold leading-tight">
          The First
        </h1>
       <h1 className="text-5xl md:text-8xl font-extrabold leading-tight">
          <span className="bg-gradient-to-r from-green-400 via-teal-400 to-pink-500 bg-clip-text text-transparent">
            AI-powered
          </span>{" "}
          Mortgage
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg md:text-2xl text-gray-200 max-w-2xl">
          Our tech unlocks lower rates, higher chances of approval, and a
          lightning-fast process from approval to closing. Over{" "}
          <span className="font-semibold">$100 billion</span> funded.
        </p>

        {/* CTA Button */}
        <div className="mt-8">
          <button className="px-10 py-4 bg-green-400 hover:bg-green-500 text-black font-semibold rounded-full shadow-lg transition" onClick={()=>router.push("/start")}>
            Start
          </button>
          <div className="flex items-center justify-center gap-2 mt-3 text-sm text-gray-300">
            <Clock className="w-4 h-4" />
            <span>3 min | No hard credit check</span>
          </div>
        </div>

        {/* Phone Mockup with Floating Cards */}
        <div className="relative mt-12 flex justify-center">
          {/* Phone Image */}
          <Image
            src="/betterhome.webp"
            alt="App Preview"
            width={400}
            height={700}
            className="object-contain"
            priority
          />

        
        </div>
      </div>
    </section>
  );
}
