"use client"
import React from "react";

const Page = () => {
	return (
		<>
    {/* Top */}
			<div className="flex flex-col items-center justify-center h-screen text-center px-6">
				<h2 className="text-[#004F41] text-4xl font-semibold mb-3">
					Our Mission
				</h2>
				<p className="text-5xl font-semibold text-black">
					We’re making homeownership simpler, faster —
				</p>
				<p className="text-5xl font-semibold text-black">
					and most importantly, more accessible for all
				</p>
				<p className="text-5xl font-semibold text-black">Americans.</p>
			</div>
      {/* Below */}
			<section className="w-full bg-[#FFFEFA] py-16 px-6">
				<div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
					<div className="flex flex-col space-y-6">
						<h2 className="text-3xl md:text-4xl font-semibold text-black">
							The status quo is broken
						</h2>
						<p className="text-base md:text-lg text-gray-700 leading-relaxed">
							The traditional processes around homeownership are opaque and
							stressful. Fees aren’t transparent and some are simply outrageous
							in size. Traditional mortgage lending is rife with unnecessary
							fees and slow, painful processes. It’s a system set up to benefit
							insiders — not you. Better.com CEO, Vishal Garg, set out to change
							that.
						</p>
						<button className="bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-3 rounded-md w-fit">
							Read Vishal’s story
						</button>
					</div>

					
					<div className="w-full aspect-video rounded-2xl overflow-hidden">
						<iframe
							className="w-full h-full"
							src="https://www.youtube.com/embed/1KjYlLBM9j4"
							title="Better CEO - Vishal Garg"
							frameBorder="0"
							allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
							referrerPolicy="strict-origin-when-cross-origin"
							allowFullScreen
						></iframe>
					</div>
				</div>
			</section>
		</>
	);
};

export default Page;
