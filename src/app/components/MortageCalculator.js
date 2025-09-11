"use client";
import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

const MortageCalculator = () => {
  const searchParams = useSearchParams();
  
  
  
    const [homePrice, setHomePrice] = useState(0);
    const [downPaymentPercent, setDownPaymentPercent] = useState(0);
    const [loanTerm, setLoanTerm] = useState(15);
    const [interestRate, setInterestRate] = useState(0);
    const [zipCode, setZipCode] = useState("1000");
    const [propertyTax,setPropertyTax]=useState(0)
    const [hI ,setHI]=useState(0)
    const [HQA,setHQA]=useState(0)
    const [url,setURL]=useState()
    const [monthlyPayment, setMonthlyPayment] = useState(0);
    const [copied,setCopied]=useState(false)
  
    useEffect(() => {
      const ihomePrice = searchParams.get("homeprice") || "0";
      const idownPayment = searchParams.get("downpayment") || "0";
      const iloanTerm = searchParams.get("loanterm") || "15";
      const iinterestRate = searchParams.get("interestrate") || "0";
      const ipropertyTax = searchParams.get("tax") || "0";
      const ihi = searchParams.get("hi") || "0";
      const ihqa = searchParams.get("hqa") || "0";
  
      setHomePrice(ihomePrice);
      setDownPaymentPercent(idownPayment);
      setLoanTerm(iloanTerm);
      setInterestRate(iinterestRate);
      setPropertyTax(ipropertyTax);
      setHI(ihi);
      setHQA(ihqa);
    }, [searchParams]);
  
  
    useEffect(() => {
      calculatePayment();
    }, [homePrice, downPaymentPercent, loanTerm, interestRate,propertyTax,hI,HQA]);
  
    const calculatePayment = () => {
      const downPayment = (downPaymentPercent / 100) * homePrice;
      const loanAmount = homePrice - downPayment;
  
      const monthlyInterest = interestRate / 100 / 12;
      const numberOfPayments = loanTerm * 12;
  
      const payment =
        loanAmount *
        (monthlyInterest *
          Math.pow(1 + monthlyInterest, numberOfPayments)) /
        (Math.pow(1 + monthlyInterest, numberOfPayments) - 1);
  
      const total = payment + Number(hI) + Number(propertyTax) + Number(HQA);
    setMonthlyPayment(Number.isFinite(total) ? total : 0);
    };
  
    const formURL = () => {
    const url = new URL("http://localhost:3000/mortage-calculator");
    url.searchParams.set("homeprice", homePrice.toString());
    url.searchParams.set("downpayment", downPaymentPercent.toString());
    url.searchParams.set("loanterm", loanTerm.toString());
    url.searchParams.set("interestrate", interestRate.toString());
    url.searchParams.set("tax", propertyTax.toString());
    url.searchParams.set("hi", hI.toString());
    url.searchParams.set("hqa", HQA.toString());
    setURL(url.toString());
     navigator.clipboard.writeText(url).then(() => {
      console.log("URL copied to clipboard ✅");
      setCopied(true)
    }).catch((err) => {
      console.error("Failed to copy: ", err);
    });
  };
  return (
    <>
    <section className="w-full bg-[#F6FAF7] py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">
          Estimate your monthly mortgage payments
        </h2>

        <div className="bg-white rounded-xl shadow-md p-6 md:p-10 flex flex-col md:flex-row gap-6">
          
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Home price</label>
              <input
  type="number"
  value={homePrice}
  onChange={(e) => setHomePrice(Number(e.target.value))}
  className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 text-lg font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#004F41] focus:ring-2 focus:ring-[#004F41]/50 hover:border-[#004F41] shadow-sm transition duration-200"
  placeholder="Enter Home Price"
/>


            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Down payment (%)</label>
              <input
                type="number"
                value={downPaymentPercent}
                onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 text-lg font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#004F41] focus:ring-2 focus:ring-[#004F41]/50 hover:border-[#004F41] shadow-sm transition duration-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Length of loan (years)</label>
              <select
                value={loanTerm}
                onChange={(e) => setLoanTerm(Number(e.target.value))}
                className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 text-lg font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#004F41] focus:ring-2 focus:ring-[#004F41]/50 hover:border-[#004F41] shadow-sm transition duration-200"
              >
                <option value={15}>15 years</option>
                <option value={20}>20 years</option>
                <option value={25}>25 years</option>
                <option value={30}>30 years</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Interest rate (%)</label>
              <input
                type="number"
                step="0.01"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 text-lg font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#004F41] focus:ring-2 focus:ring-[#004F41]/50 hover:border-[#004F41] shadow-sm transition duration-200"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">ZIP code</label>
              <input
                type="text"
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 text-lg font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#004F41] focus:ring-2 focus:ring-[#004F41]/50 hover:border-[#004F41] shadow-sm transition duration-200"
              />
            </div>
          </div>

         
          <div className="flex flex-col justify-center items-center bg-[#F8FAF8] rounded-xl p-6 min-w-[250px]">
            <p className="text-sm font-medium">Monthly payment</p>
            <p className="text-3xl md:text-4xl font-bold text-green-700">
               ${(monthlyPayment).toFixed(0)}/mo
            </p>
            <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800 transition">
              Get pre-approved
            </button>
          </div>
        </div>
      </div>
    </section>
    <section className="w-full bg-[#F7FCF9] py-10 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        
        <div>
          <h2 className="text-lg font-medium text-gray-800 mb-6">
            Monthly payment breakdown
          </h2>
          <div className="w-full bg-gray-200 rounded-full h-20 flex items-center justify-center">
            <div className="w-[100%] h-20 bg-green-700 rounded-full flex items-center justify-center text-white font-semibold text-sm">
              100%
            </div>
          </div>
        </div>

        
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
             ${(monthlyPayment).toFixed(0)}<span className="text-lg font-medium">/mo</span>
          </h2>

          <div className="space-y-4">
            
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-sm bg-green-700"></span>
              <p className="text-gray-700">Principal & interest</p>
              <span className="ml-auto text-gray-900 font-medium">${monthlyPayment.toFixed(0)}</span>
            </div>

            
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-sm bg-violet-600"></span>
              <p className="text-gray-700">Property taxes</p>
              <input
              onChange={(e) => setPropertyTax(Number(e.target.value))}
                type="number"
                defaultValue={propertyTax}
                className="ml-auto w-28 border rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-violet-400"
              />
            </div>

           
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-sm bg-indigo-400"></span>
              <p className="text-gray-700">Homeowners insurance</p>
              <input
              onChange={(e) => setHI(Number(e.target.value))}
                type="number"
                defaultValue={hI}
                className="ml-auto w-28 border rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              />
            </div>

            
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-sm bg-yellow-400"></span>
              <p className="text-gray-700">HOA fees</p>
              <input
              onChange={(e) => setHQA(Number(e.target.value))}
                type="number"
                defaultValue={HQA}
                className="ml-auto w-28 border rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-300"
              />
            </div>

            
          </div>

          
          <button className="mt-8 px-6 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium transition" onClick={formURL}>
            {copied?"Copied":"Copy estimate link"}
          </button>
        </div>
      </div>
    </section>
    </>
  )
}

export default MortageCalculator
