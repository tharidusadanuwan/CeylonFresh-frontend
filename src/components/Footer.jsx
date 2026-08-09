import React from "react";
import { assets, footerLinks } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="mt-28 bg-gradient-to-b from-primary/10 to-primary/20 text-gray-600">
      <div className="px-6 md:px-16 lg:px-24 xl:px-32 py-14">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between gap-12 border-b border-gray-400/30 pb-10">
          
          {/* Brand */}
          <div className="max-w-md">
            <img
              src={assets.logo}
              alt="logo"
              className="w-32 mb-5"
            />
            <p className="text-sm leading-relaxed">
              We deliver fresh groceries and snacks straight to your door.
              Trusted by thousands, we aim to make your shopping experience
              simple, fast, and affordable.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 w-full md:w-[55%]">
            {footerLinks.map((section, index) => (
              <div key={index}>
                <h3 className="font-semibold text-gray-900 mb-4 text-base">
                  {section.title}
                </h3>
                <ul className="space-y-2 text-sm">
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <a
                        href={link.url}
                        className="hover:text-primary transition duration-200"
                      >
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500/80 text-center md:text-left">
            © {new Date().getFullYear()} Ceylon Fresh. All Rights Reserved.
          </p>

          {/* Social icons (optional placeholders) */}
          <div className="flex gap-4">
            <span className="cursor-pointer hover:text-primary transition">www.Rigo.com pvt,ltd</span>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
