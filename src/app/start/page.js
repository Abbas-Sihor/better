"use client";
import React from "react";
import { CircleDollarSignIcon, LucideArrowBigUpDash, PercentCircleIcon, Phone, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function Page() {
  const router=useRouter()
  return (
    <div className="min-h-screen bg-[#FFFEFA] flex flex-col items-center justify-between py-10 px-6">
      {/* Header */}
      <header className="w-full bg-[#FFFEFA] py-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between relative">
        {/* Left: Logo */}
        <div className="flex items-center space-x-1">
          <span className="text-green-700 text-2xl font-bold">Better</span>
          <span className="text-gray-600 text-lg">Mortgage</span>
        </div>

        {/* Center: Line with Icon */}
        <div className="absolute left-0 right-0 flex justify-center items-center mt-16">
          {/* Line */}
          <div className="w-full border-t border-gray-500 relative "></div>
          {/* Icon on top of line */}
          <div className="absolute bg-green-600 w-12 h-12 flex items-center justify-center rounded-full shadow-lg animate-pulse">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="white"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 9.75L12 4.5l9 5.25M4.5 10.5v9.75h15V10.5"
              />
            </svg>
          </div>
        </div>

        {/* Right: Phone */}
        <div className="flex items-center space-x-2 text-sm md:text-base text-gray-700">
          <div className="w-7 h-7 rounded-full bg-green-100 flex items-center justify-center">
            <Phone className="w-4 h-4 text-green-700" />
          </div>
          <span>
            Need help? Call <strong className="block md:inline">415-523-8837</strong>
          </span>
        </div>
      </div>
    </header>

      {/* Main Content */}
      <main className="flex flex-col items-center text-center mt-16 space-y-8 w-full max-w-2xl">

        <h1 className="text-3xl md:text-5xl font-semibold text-gray-900">
          Hi, I am Betsy!
        </h1>
        <p className="text-lg md:text-2xl text-gray-800 font-medium">
          What can I help you with?
        </p>

        <div className="flex flex-col space-y-4 w-full">
          <Button
            variant="outline"
            className="w-full py-6 text-lg border-2 border-gray-300 hover:border-green-600 hover:text-green-700"
            onClick={()=>router.push("/")}
          >
            🏠 Home Page
          </Button>
          <Button
            variant="outline"
            className="w-full py-6 text-lg border-2 border-gray-300 hover:border-green-600 hover:text-green-700"
            onClick={()=>router.push("/mortage-calculator")}
          >
            💰 Calculate Mortgage
          </Button>
          <Button
            variant="outline"
            className="w-full py-6 text-lg border-2 border-gray-300 hover:border-green-600 hover:text-green-700"
            onClick={()=>router.push("/about-us")}
          >
            <LucideArrowBigUpDash/> About Us
          </Button>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-10 mt-10">
          <div className="text-3xl font-bold text-gray-900">$100B</div>
          <div className="text-3xl font-bold text-gray-900">400K</div>
        </div>
        <div className="flex flex-col md:flex-row gap-2 text-gray-600 text-sm md:text-base">
          <span>home loans funded entirely online</span>
          <span>•</span>
          <span>Customers who chose a Better Mortgage</span>
        </div>
      </main>

      {/* Footer Section */}
      <footer className="mt-16 bg-green-50 py-6 px-6 rounded-xl shadow-sm max-w-2xl text-center gap-3 flex flex-col">
        <p className="text-gray-700 font-medium">
          After a few questions, you will unlock:
        </p>
        <p> <PercentCircleIcon className="inline mr-2"/> Custom mortgage rates</p>
        <p> <CircleDollarSignIcon className="inline mr-2"/>Exclusive offers for You</p>
        <p> <Smartphone className="inline mr-2"/>A personalized dashboard</p>
      </footer>
    </div>
  );
}
