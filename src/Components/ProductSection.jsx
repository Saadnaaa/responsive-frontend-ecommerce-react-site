import React from "react";
import { Heart, ShoppingBag } from "lucide-react";
import products from "./products";

const ProductSection = () => {
  return (
    <div className="w-full px-6 pb-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-orange-500">
              Best sellers
            </p>
            <h1 className="text-3xl font-bold text-white">Featured Products</h1>
          </div>

          <div className="flex flex-wrap gap-3">
            <button className="text-white px-4 py-2 text-sm sm:text-base rounded-full bg-[#1F1F1E] border border-white/10 transition duration-200 hover:-translate-y-0.5 hover:bg-gray-700 hover:border-orange-500">
              All
            </button>
            <button className="text-white px-4 py-2 text-sm sm:text-base rounded-full bg-[#1F1F1E] border border-white/10 transition duration-200 hover:-translate-y-0.5 hover:bg-gray-700 hover:border-orange-500">
              Tops
            </button>
            <button className="text-white px-4 py-2 text-sm sm:text-base rounded-full bg-[#1F1F1E] border border-white/10 transition duration-200 hover:-translate-y-0.5 hover:bg-gray-700 hover:border-orange-500">
              Bottoms
            </button>
            <button className="text-white px-4 py-2 text-sm sm:text-base rounded-full bg-[#1F1F1E] border border-white/10 transition duration-200 hover:-translate-y-0.5 hover:bg-gray-700 hover:border-orange-500">
              Accessories
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group w-full max-w-[320px] overflow-hidden rounded-3xl border border-white/10 bg-[#141414] shadow-2xl shadow-black/30 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:bg-white/10"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.img}
                  alt={product.name}
                  className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <button className="absolute right-4 top-4 rounded-full bg-black/60 p-2 text-white transition duration-200 hover:bg-white/10">
                  <Heart size={18} />
                </button>
              </div>

              <div className="p-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-gray-400">
                    New
                  </span>
                  <span className="text-xs text-gray-500">Free shipping</span>
                </div>
                <h2 className="text-white text-xl font-semibold">
                  {product.name}
                </h2>
                <p className="mt-3 text-gray-300">{product.price}</p>
                <button className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2 text-sm text-white transition duration-200 hover:bg-white/10">
                  <ShoppingBag size={16} /> View details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductSection;
