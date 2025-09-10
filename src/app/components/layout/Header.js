"use client";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, Menu } from "lucide-react";

export default function Header({ headerBg }) {
  const [bg, setBg] = useState("green");
  useEffect(() => {
    setBg(headerBg);
  }, [headerBg]);

  return (
    <header
      className={`w-full ${
        bg === "green" ? "bg-[#004F41]" : "bg-white"
      } text-white sticky top-0 z-50 ${bg === "green" ? "shadow-2xl" : ""}`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Left: Logo */}
        <Link
          href="/"
          className={`${
            bg === "green" ? "text-white" : "text-black"
          } text-2xl font-bold`}
        >
          Better
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          <NavigationMenu>
            <NavigationMenuList className="flex items-center gap-6 text-md">
              {["Buy", "Refinance", "HELOC", "Rates", "Better+"].map(
                (item, idx) => (
                  <NavigationMenuItem key={idx}>
                    <NavigationMenuTrigger
                      className={`bg-transparent hover:text-[#004F41] hover:bg-white rounded-full px-4 py-2 transition ${
                        bg === "green" ? "" : "text-black"
                      }`}
                    >
                      {item}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="p-4 bg-white text-black rounded-lg shadow-lg">
                      <ul className="flex flex-col gap-2 w-56">
                        <li>
                          <NavigationMenuLink asChild>
                            <Link
                              href="/buy/home-loans"
                              className="block px-4 py-2 rounded-full hover:bg-gray-100 transition"
                            >
                              Home Loans
                            </Link>
                          </NavigationMenuLink>
                        </li>
                        <li>
                          <NavigationMenuLink asChild>
                            <Link
                              href="/buy/first-time"
                              className="block px-4 py-2 rounded-full hover:bg-gray-100 transition"
                            >
                              First-time Buyer
                            </Link>
                          </NavigationMenuLink>
                        </li>
                        <li>
                          <NavigationMenuLink asChild>
                            <Link
                              href="/buy/investment"
                              className="block px-4 py-2 rounded-full hover:bg-gray-100 transition"
                            >
                              Investment Property
                            </Link>
                          </NavigationMenuLink>
                        </li>
                        <li>
                          <NavigationMenuLink asChild>
                            <Link
                              href="/buy/second-home"
                              className="block px-4 py-2 rounded-full hover:bg-gray-100 transition"
                            >
                              Second Home
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                )
              )}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Right: Phone + Sign In */}
          <div className="flex items-center gap-4">
            <button
              className={`w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-white/10 transition ${
                bg === "green" ? "" : "text-black"
              }`}
            >
              <Phone className="w-4 h-4" />
            </button>
            <Link
              href="/signin"
              className={`hover:text-[#004F41] hover:bg-white rounded-full px-4 py-2 transition ${
                bg === "green" ? "" : "text-black"
              }`}
            >
              Sign in
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <button
                className={`w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 ${
                  bg === "green" ? "" : "text-black"
                }`}
              >
                <Menu className="w-5 h-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 bg-white p-6">
              <nav className="flex flex-col gap-4">
                {["Buy", "Refinance", "HELOC", "Rates", "Better+"].map(
                  (item, idx) => (
                    <Link
                      key={idx}
                      href={`/${item.toLowerCase()}`}
                      className="text-lg text-gray-800 hover:text-[#004F41] transition"
                    >
                      {item}
                    </Link>
                  )
                )}
                <div className="mt-6 flex flex-col gap-4">
                  <Link
                    href="/signin"
                    className="text-lg text-gray-800 hover:text-[#004F41]"
                  >
                    Sign in
                  </Link>
                  <div className="flex items-center gap-2 text-gray-800">
                    <Phone className="w-4 h-4" /> 415-523-8837
                  </div>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
