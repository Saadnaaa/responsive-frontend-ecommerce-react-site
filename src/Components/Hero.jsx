import React from "react";
import { ArrowRight, ShoppingBag } from "lucide-react";
import hero from "../assets/images/hero2.jpg";

const Hero = () => {
  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#111111] via-[#161616] to-[#1F1F1E] px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="w-full lg:w-1/2 flex flex-col gap-8">
          <div className="inline-flex items-center gap-3 self-start rounded-full bg-blue-200/60 px-4 py-2 text-sm font-bold text-pink-400 shadow-sm shadow-pink-500/10">
            <span>New Collection 2026</span>
            <span className="rounded-full bg-white/10 px-2 py-1 text-xs uppercase tracking-[0.25em] text-white/80">
              Just dropped
            </span>
          </div>

          <div className="space-y-6">
            <h1 className="text-white text-4xl sm:text-5xl lg:text-7xl font-semibold leading-tight">
              Style that <br />
              <span className="text-orange-700">speaks louder.</span>
            </h1>
            <p className="max-w-xl text-gray-400 text-base sm:text-lg">
              Curated fashion for the modern wardrobe — minimal effort, maximum
              impact.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <button className="inline-flex items-center gap-3 rounded-2xl bg-[#1F1F1E] px-5 py-3 text-base sm:text-lg text-white border border-white/10 transition duration-200 ease-in-out hover:-translate-y-0.5 hover:bg-gray-700 hover:border-orange-500">
              <ShoppingBag size={18} />
              Shop Now
            </button>
            <button className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-base sm:text-lg text-white transition duration-200 ease-in-out hover:-translate-y-0.5 hover:bg-white/10 hover:border-orange-500">
              Explore All
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="rounded-3xl bg-white/5 px-5 py-4 text-white shadow-lg shadow-black/20">
              <p className="text-2xl font-semibold">12K+</p>
              <p className="text-sm text-gray-400">Happy buyers</p>
            </div>
            <div className="rounded-3xl bg-white/5 px-5 py-4 text-white shadow-lg shadow-black/20">
              <p className="text-2xl font-semibold">4.9★</p>
              <p className="text-sm text-gray-400">Avg rating</p>
            </div>
            <div className="rounded-3xl bg-white/5 px-5 py-4 text-white shadow-lg shadow-black/20">
              <p className="text-2xl font-semibold">Free</p>
              <p className="text-sm text-gray-400">Returns</p>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="relative w-full max-w-lg overflow-hidden rounded-[32px] border border-white/10 shadow-2xl shadow-black/30">
            <img
              className="w-full h-full object-cover transition duration-700 ease-in-out hover:scale-105"
              src={hero}
              alt="Fashion hero"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
