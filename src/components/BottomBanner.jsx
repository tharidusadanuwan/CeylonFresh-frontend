import React from "react";
import { assets, features } from "../assets/assets";

const BottomBanner = () => {
  return (
    <div className="relative mt-28 w-full overflow-hidden">
      {/* Background Images */}
      <img
        src={assets.bottom_banner_image}
        alt="banner"
        className="w-full hidden md:block object-cover"
      />
      <img
        src={assets.bottom_banner_image_sm}
        alt="banner"
        className="w-full md:hidden object-cover"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-2 from-black/50 via-black/30 to-transparent"></div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center justify-center md:justify-end px-5 md:px-24">
        <div
          className="
            backdrop-blur-lg
            bg-white/85
            rounded-2xl
            shadow-2xl
            p-6 md:p-8
            max-w-md
            w-full
          "
        >
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-2">
            Why Choose Us?
          </h1>

          <p className="text-gray-600 text-sm mb-6">
            We focus on quality, speed, and customer happiness in every order.
          </p>

          {/* Features */}
          <div className="space-y-5">
            {features.map((feature, index) => (
              <div
                key={index}
                className="
                  flex items-start gap-4
                  p-3 rounded-xl
                  hover:bg-primary/5
                  transition
                "
              >
                <div className="flex-shrink-0">
                  <img
                    src={feature.icon}
                    alt={feature.title}
                    className="w-9 md:w-11"
                  />
                </div>

                <div>
                  <h3 className="text-base md:text-lg font-semibold">
                    {feature.title}
                  </h3>
                  <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BottomBanner;
