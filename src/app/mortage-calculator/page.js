"use client";
import React, { Suspense } from "react";
import MortageCalculator from "../components/MortageCalculator";
export default function Page() {

  return (
    
    <Suspense fallback={<div>Loading...</div>}>
    <MortageCalculator/>
    </Suspense>
    
  );
}
