import { Heart, Menu, Search, ShoppingCart, X } from "lucide-react";
import React, { useState } from "react";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="w-full bg-[#1F1F1E] border-b border-white/10 px-4 py-4">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <div className="text-xl font-bold text-white">
          Au<span className="text-orange-700">ra</span>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((state) => !state)}
          className="lg:hidden rounded-full bg-white/5 p-2 text-white transition duration-200 hover:bg-white/10"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <ul
          className={`${
            mobileOpen ? "flex" : "hidden"
          } w-full flex-col gap-2 text-sm text-white transition lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-3`}
        >
          <li className="cursor-pointer rounded-full px-4 py-2 transition duration-200 hover:bg-white/10 hover:text-orange-500">
            Shop
          </li>
          <li className="cursor-pointer rounded-full px-4 py-2 transition duration-200 hover:bg-white/10 hover:text-orange-500">
            Collection
          </li>
          <li className="cursor-pointer rounded-full px-4 py-2 transition duration-200 hover:bg-white/10 hover:text-orange-500">
            New In
          </li>
          <li className="cursor-pointer rounded-full px-4 py-2 transition duration-200 hover:bg-white/10 hover:text-orange-500">
            Sale
          </li>
          <li className="cursor-pointer rounded-full px-4 py-2 transition duration-200 hover:bg-white/10 hover:text-orange-500">
            About
          </li>
        </ul>

        <div className="flex items-center gap-3">
          <button className="rounded-full bg-white/5 p-2 text-white transition duration-200 hover:bg-white/10">
            <Search size={20} />
          </button>
          <button className="rounded-full bg-white/5 p-2 text-white transition duration-200 hover:bg-white/10">
            <Heart size={20} />
          </button>
          <button className="rounded-full bg-white/5 p-2 text-white transition duration-200 hover:bg-white/10">
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
