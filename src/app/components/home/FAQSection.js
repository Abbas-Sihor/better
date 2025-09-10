"use client";
import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function FAQSection() {
  const router = useRouter()
  const [id,setId]=useState(2)
  return (
    <section className="w-full bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-black">Got questions?</h2>
          <p className="text-4xl font-bold text-black">
            We&apos;ve got answers
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center gap-4 mb-12">
          <button className={`px-6 py-2 rounded-full border ${id===1?"border-green-700 border-2":"border-gray-300"}  text-sm font-medium hover:border-black`} onClick={()=>setId(1)}>
            Our products
          </button>
          <button className={`px-6 py-2 rounded-full border-2 ${id===2?"border-green-700 border-2":"border-gray-300"} text-sm font-medium bg-white shadow-sm`} onClick={()=>setId(2)}>
            Calculators
          </button>
          <button className={`px-6 py-2 rounded-full border ${id===3?"border-green-700 border-2":"border-gray-300"}  text-sm font-medium hover:border-black`} onClick={()=>setId(3)}>
            Guides & FAQs
          </button>
        </div>

        {/* Cards */}
        {id===2?<div className="grid md:grid-cols-2 gap-8">
          {/* Card 1: Mortgage Calculator */}
          <div className="bg-[#F7FCFA] rounded-xl p-6 shadow-sm hover:shadow-md transition">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Mortgage calculator
              </h3>
              <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 cursor-pointer" onClick={()=>router.push("/mortage-calculator")}>
                <ArrowRight className="w-5 h-5 text-gray-700" />
              </button>
            </div>
            <div className="bg-green-500 rounded-lg h-40 flex items-center justify-center">
              {/* Placeholder for Chart */}
              <div className="flex gap-2 items-end">
                <div className="w-16 h-24 bg-green-800 text-white flex items-center justify-center rounded-lg text-sm">
                  40%
                </div>
                <div className="w-14 h-20 bg-green-900 text-white flex items-center justify-center rounded-lg text-sm">
                  30%
                </div>
                <div className="w-10 h-16 bg-orange-700 text-white flex items-center justify-center rounded-lg text-sm">
                  20%
                </div>
                <div className="w-8 h-12 bg-yellow-400 text-black flex items-center justify-center rounded-lg text-sm">
                  5%
                </div>
                <div className="w-8 h-12 bg-purple-600 text-white flex items-center justify-center rounded-lg text-sm">
                  5%
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Affordability Calculator */}
          <div className="bg-[#F7FCFA] rounded-xl p-6 shadow-sm hover:shadow-md transition">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Affordability calculator
              </h3>
              <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 cursor-pointer" onClick={()=>router.push("/mortage-calculator")}>
                <ArrowRight className="w-5 h-5 text-gray-700" />
              </button>
            </div>
            <p className="text-gray-600 text-sm mb-6">
              Got homeownership dreams? Let&apos;s put some numbers behind them.
              Our affordability calculator estimates the maximum home you can
              afford.
            </p>
            <div className="bg-green-900 rounded-lg h-40 flex items-center justify-center">
              {/* Placeholder for Donut Chart */}
              <div className="relative w-40 h-40 rounded-full bg-green-700 flex items-center justify-center text-white font-medium text-center">
                Total monthly <br /> payments
                <div className="absolute -right-6 top-6 w-20 h-20 rounded-full border-[12px] border-yellow-400 border-l-transparent border-t-transparent"></div>
                <div className="absolute -left-6 top-6 w-20 h-20 rounded-full border-[12px] border-green-400 border-r-transparent border-t-transparent"></div>
              </div>
            </div>
          </div>
        </div>:<p className="items-center text-gray-500  text-xl">Components Yet To Implement</p>}
      </div>
    </section>
  );
}
