import React from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="container mx-auto px-6 py-10 mb-10 text-[#5E6282] mt-20" data-jc-id="A92KF4">
      <div className="grid md:grid-cols-4 gap-8 mb-16" data-jc-id="A92JQ1">
        {/* Brand */}
        <div className="md:col-span-1 space-y-6" data-jc-id="A92JJ3">
          <h2 className="text-4xl font-bold font-display text-[#181E4B]" data-jc-id="A92IW1">
            Jadoo.
          </h2>
          <p className="text-sm leading-loose max-w-xs font-medium" data-jc-id="A92I4F">
            Book your trip in minute, get full Control for much longer.
          </p>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 md:col-span-2" data-jc-id="A92GN3">
          <div className="space-y-6" data-jc-id="A92FY3">
            <h4 className="font-bold text-[#080809] text-xl" data-jc-id="A92FUM">Company</h4>
            <ul className="space-y-3 font-medium" data-jc-id="A92F6D">
              <li data-jc-id="A92EJA">
                <a href="#" className="hover:text-[#DF6951] transition" data-jc-id="A92EHI">
                  About
                </a>
              </li>
              <li data-jc-id="XORF6C">
                <a href="#" className="hover:text-[#DF6951] transition" data-jc-id="XORF4K">
                  Careers
                </a>
              </li>
              <li data-jc-id="XORDSA">
                <a href="#" className="hover:text-[#DF6951] transition" data-jc-id="XORDPX">
                  Mobile
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-6" data-jc-id="XORCB0">
            <h4 className="font-bold text-[#080809] text-xl" data-jc-id="XORC7J">Contact</h4>
            <ul className="space-y-3 font-medium" data-jc-id="XORBIP">
              <li data-jc-id="XORAW7">
                <a href="#" className="hover:text-[#DF6951] transition" data-jc-id="XORAUF">
                  Help/FAQ
                </a>
              </li>
              <li data-jc-id="XORA07">
                <a href="#" className="hover:text-[#DF6951] transition" data-jc-id="XOR9XU">
                  Press
                </a>
              </li>
              <li data-jc-id="XOR8LM">
                <a href="#" className="hover:text-[#DF6951] transition" data-jc-id="XOR8JU">
                  Affiliates
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-6" data-jc-id="XOQRJN">
            <h4 className="font-bold text-[#080809] text-xl" data-jc-id="XOQRG6">More</h4>
            <ul className="space-y-3 font-medium" data-jc-id="XOQQS0">
              <li data-jc-id="XOQQNL">
                <a href="#" className="hover:text-[#DF6951] transition" data-jc-id="XOQQ35">
                  Airlinefees
                </a>
              </li>
              <li data-jc-id="XOQP8U">
                <a href="#" className="hover:text-[#DF6951] transition" data-jc-id="XOQP72">
                  Airline
                </a>
              </li>
              <li data-jc-id="XOQNU7">
                <a href="#" className="hover:text-[#DF6951] transition" data-jc-id="XOQNSF">
                  Low fare tips
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social + App */}
        <div className="space-y-8" data-jc-id="XOQM94">
          <div className="flex space-x-6" data-jc-id="XOQLNM">
            <button className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#DF6951] transition-all group" data-jc-id="XOQLJF">
              <Facebook
                size={20}
                className="group-hover:text-white text-black transition-colors"
              data-jc-id="XOQ4LQ"/>
            </button>
            <button className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#DF6951] transition-all group" data-jc-id="XOQ3OY">
              <Instagram
                size={20}
                className="group-hover:text-white text-black transition-colors"
              data-jc-id="XOQ2BU"/>
            </button>
            <button className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#DF6951] transition-all group" data-jc-id="XOQ0WD">
              <Twitter
                size={20}
                className="group-hover:text-white text-black transition-colors"
              data-jc-id="XOQ01C"/>
            </button>
          </div>
          <h4 className="text-xl text-[#5E6282] font-medium" data-jc-id="XOPYLH">
            Discover our app
          </h4>
          <div className="flex flex-col sm:flex-row gap-4" data-jc-id="XOPI9C">
            <button className="bg-black text-white px-6 py-2 rounded-full flex items-center space-x-2 hover:bg-[#333] transition w-fit" data-jc-id="XOPHLF">
              <div className="text-white text-xl font-bold" data-jc-id="XOPGRA">▶</div>
              <div className="text-left" data-jc-id="XOPG37">
                <div className="text-[10px] uppercase font-semibold" data-jc-id="XOPFZM">
                  Get it on
                </div>
                <div className="font-bold text-xs" data-jc-id="XOPEOF">Google Play</div>
              </div>
            </button>
            <button className="bg-black text-white px-6 py-2 rounded-full flex items-center space-x-2 hover:bg-[#333] transition w-fit" data-jc-id="XOPDWU">
              <div className="text-white text-xl font-bold" data-jc-id="XOPD2P"></div>
              <div className="text-left" data-jc-id="XOPCEM">
                <div className="text-[10px] uppercase font-semibold" data-jc-id="XOPCB1">
                  Available on the
                </div>
                <div className="font-bold text-xs" data-jc-id="XOPBHQ">Apple Store</div>
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="text-center pt-8 mt-8" data-jc-id="XOOUJC">
        <p className="font-medium text-sm text-[#5E6282]" data-jc-id="XOOTWZ">
          All rights reserved@jadoo.co
        </p>
      </div>
    </footer>
  );
};

export default Footer;
