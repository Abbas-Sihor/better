"use client";
import React, { useState } from "react";
import Image from "next/image";

export default function SecondSection() {
  const [button,setButton]= useState(0)
  return (
    <section className="w-full bg-[#FAFAF7] py-20 px-6" id="second">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        {/* Left: Video + Quote */}
        <div className="flex flex-col items-center md:items-start">
          {/* Responsive video container */}
          <div className="relative w-full max-w-md aspect-[6/7] rounded-xl overflow-hidden shadow-lg">
            {button==0?<iframe className="absolute inset-0 w-full h-full" src="https://www.youtube.com/embed/pKy7cNtaJ0c" title="Why I Loved Using Better Mortgage for My Vacation Home"  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>:button==1?<iframe className="absolute inset-0 w-full h-full" src="https://www.youtube.com/embed/tF60HQo3vhU" title="Why I Chose Better Mortgage for My Refinance"  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>:<iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/Mhkf_1o4v7s"
              title="Why I Trust Better Mortgage for My New Home"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>}

            {/* Quote overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white">
              <p className="text-sm md:text-base font-medium leading-snug">
                {button===0?`VEry Simple Process , Each time it tooks three weeks to close`:button==1?"This was my third refinance over 15 year , Must say smoothest transaction":`“I know that 100% I'm coming back to Better because I've always
                had such a great experience.”`}
              </p>
              <span className="block mt-2 text-xs opacity-90">
                {button===0?"Paul":button===1?"Amenda":"Tiara"} "— Better Mortgage customer"
              </span>
            </div>
          </div>

          {/* Pills */}
          <div className="flex gap-3 mt-6">
            {["Paul", "Amanda", "Tiara"].map((name, idx) => (
              <button
                key={idx}
                className={`px-5 py-2 rounded-full border text-sm font-medium transition ${
                  button === idx
                    ? "bg-[#004F41] border-[#004F41] text-white shadow-md"
                    : "border-gray-300 text-gray-700 hover:border-[#004F41] hover:text-[#004F41]"
                }`}
                onClick={()=>setButton(idx)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Text + CTA */}
        <div className="text-center md:text-left">
          <h2 className="text-4xl md:text-7xl font-bold text-[#1B1B1B] leading-tight">
            Find out why <br /> we’re better.
          </h2>
          <button className="mt-8 px-8 py-4 bg-[#004F41] text-white text-lg rounded-full shadow-md hover:bg-[#00382F] transition">
            See all our stories
          </button>

          {/* Trustpilot */}
          <div className="mt-8 flex items-center justify-center md:justify-start gap-2 text-gray-700">
            <span>★</span>
            <span className="font-medium">Trustpilot</span>
            <span className="text-sm">· Excellent ·</span>
            <span className="font-semibold">4.4 out of 5</span>
          </div>
        </div>
      </div>
    </section>
  );
}
