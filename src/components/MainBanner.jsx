import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const MainBanner = () => {
  return (
    <div className="relative w-full overflow-hidden">
      {/* Background Images */}
      <img
        src={assets.main_banner_bg}
        alt="banner"
        className="w-full hidden md:block object-cover"
      />
      <img
        src={assets.main_banner_bg_sm}
        alt="banner"
        className="w-full md:hidden object-cover"
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center items-center md:items-start px-6 md:px-20 lg:px-28">
        <h1
          className="
            text-white
            text-3xl md:text-5xl lg:text-6xl
            font-extrabold
            leading-tight
            text-center md:text-left
            max-w-xl
            drop-shadow-lg
          "
        >
          Fresh Groceries,
          <br />
          <span className="text-primary">Delivered With Care</span>
        </h1>

        <p className="mt-4 text-gray-200 text-sm md:text-base max-w-md text-center md:text-left">
          Farm-fresh products, trusted quality, and prices you’ll love — all in
          one place.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex gap-4">
          <Link
            to="/products"
            className="
              px-8 py-3
              bg-primary
              text-white
              font-semibold
              rounded-full
              shadow-lg
              hover:bg-primary-dull
              hover:scale-105
              transition-all
              flex items-center gap-2
            "
          >
            Shop Now
            <img
              src={assets.white_arrow_icon}
              alt="arrow"
              className="w-4 transition-transform group-hover:translate-x-1"
            />
          </Link>

          <Link
            to="/products"
            className="
              hidden md:flex
              items-center
              gap-2
              px-8 py-3
              border border-white/70
              text-white
              rounded-full
              hover:bg-white
              hover:text-black
              transition-all
            "
          >
            Explore Deals
            <img
              src={assets.black_arrow_icon}
              alt="arrow"
              className="w-4"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MainBanner;

