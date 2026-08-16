import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="container mx-auto px-6 py-8 flex justify-between items-center relative z-50" data-jc-id="EKXZVN">
      <Link to="/" className="text-3xl font-bold font-display text-[#181E4B]" data-jc-id="EKXZ4X">
        Jadoo
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex space-x-10 items-center font-medium text-[#212832]" data-jc-id="EKXYAS">
        <Link
          to="/"
          className="hover:text-[#DF6951] transition-colors"
        data-jc-id="EKXXKA">
          Destinations
        </Link>
        <Link to="/hotels" className="hover:text-[#DF6951] transition-colors" data-jc-id="EKXWPY">
          Hotels
        </Link>
        <Link to="/flights" className="hover:text-[#DF6951] transition-colors" data-jc-id="EKXVFL">
          Flights
        </Link>
        <Link to="/bookings" className="hover:text-[#DF6951] transition-colors" data-jc-id="EKXUN9">
          Bookings
        </Link>
        <a href="#login" className="hover:text-[#DF6951] transition-colors" data-jc-id="PUM85D">
          Login
        </a>
        <button className="border border-[#212832] rounded-md px-5 py-2 hover:bg-[#212832] hover:text-white transition-all" data-jc-id="PUM7DU">
          Sign up
        </button>
        <div className="flex items-center space-x-1 cursor-pointer hover:text-[#DF6951]" data-jc-id="PUM5Z7">
          <span data-jc-id="PUM59A">EN</span>
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          data-jc-id="PUM56S">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            data-jc-id="PUM4BL"></path>
          </svg>
        </div>
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden" data-jc-id="PUM26Z">
        <button onClick={() => setIsOpen(!isOpen)} className="text-[#212832]" data-jc-id="PUM23M">
          {isOpen ? <X size={28} data-jc-id="PUM1DQ"/> : <Menu size={28} data-jc-id="PULL9E"/>}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-24 left-0 w-full bg-white shadow-lg md:hidden p-6 flex flex-col space-y-4 rounded-lg z-50" data-jc-id="PULKGZ">
          <Link
            to="/"
            className="text-[#212832] hover:text-[#DF6951]"
            onClick={() => setIsOpen(false)}
          data-jc-id="PULJNN">
            Destinations
          </Link>
          <Link 
            to="/hotels" 
            className="text-[#212832] hover:text-[#DF6951]"
            onClick={() => setIsOpen(false)}
          data-jc-id="PULI67">
            Hotels
          </Link>
          <Link 
            to="/flights" 
            className="text-[#212832] hover:text-[#DF6951]"
            onClick={() => setIsOpen(false)}
          data-jc-id="PULGO4">
            Flights
          </Link>
          <Link 
            to="/bookings" 
            className="text-[#212832] hover:text-[#DF6951]"
            onClick={() => setIsOpen(false)}
          data-jc-id="PULF6K">
            Bookings
          </Link>
          <a href="#login" className="text-[#212832] hover:text-[#DF6951]" data-jc-id="PUKY3S">
            Login
          </a>
          <button className="border border-[#212832] rounded-md px-5 py-2 w-full" data-jc-id="PUKXC6">
            Sign up
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
