// components/Footer.tsx
"use client";
import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#FFFEFA] border-t border-gray-200 text-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-12">
        {/* Left Section */}
        <div>
          <h2 className="text-xl font-semibold text-black mb-3">Better</h2>
          <p className="text-sm leading-relaxed text-gray-600">
            Better Mortgage Corporation is a direct lender dedicated to providing
            a fast, transparent digital mortgage experience backed by superior
            customer support.
          </p>
        </div>

        {/* Middle Section */}
        <div>
          <h2 className="text-base font-semibold text-black mb-4">
            Contact Us
          </h2>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="#" className="hover:text-black">
                Schedule a conversation
              </Link>
            </li>
            <li>
              <a href="mailto:hello@better.com" className="hover:text-black">
                hello@better.com
              </a>
            </li>
            <li>
              <a href="tel:4155238837" className="hover:text-black">
                415-523-8837
              </a>
            </li>
            <li>
              <Link href="#" className="hover:text-black">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-black">
                Resources
              </Link>
            </li>
          </ul>
        </div>

        {/* Right Section */}
        <div>
          <h2 className="text-base font-semibold text-black mb-4">Legal</h2>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="#" className="hover:text-black">
                NMLS Consumer Access
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-black">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-black">
                Terms of Use
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-black">
                Disclosures & Licensing
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-black">
                Affiliated Business
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto px-6 py-6 border-t border-gray-200 text-xs text-gray-500 leading-relaxed">
        <p>
          © 2025 Better Home & Finance Holding Company and/or its affiliates.
          Better is a family of companies. Better Mortgage Corporation provides
          home loans; Better Real Estate, LLC and Better Real Estate California
          Inc License # 02164055 provides real estate services; Better Cover,
          LLC sells insurance products; and Better Settlement Services provides
          title insurance services; Better Connect, LLC dba Better Attorney Match
          provides real estate attorney connection services; and Better Inspect,
          LLC provides home inspection services. All rights reserved.
        </p>
        <p className="mt-4">
          Home lending products offered by Better Mortgage Corporation. Better
          Mortgage Corporation is a direct lender. NMLS #330511. 1 World Trade
          Center, 80th Floor, New York, NY 10007. Loans made or arranged pursuant
          to a California Finance Lenders Law License. Not available in all
          states. Equal Housing Lender. NMLS Consumer Access
        </p>
      </div>
    </footer>
  );
}
