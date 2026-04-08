import React from "react";

function Header({ onAdminClick }) {
  return (
    <header className="w-full shadow-md bg-white">
      
      {/* Navbar Container */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* LEFT SIDE - Logo / Project Name */}
        <div className="text-2xl font-bold text-blue-600">
          Inquiry System
        </div>

        {/* CENTER - Menu */}
        <nav className="flex space-x-10 text-gray-700 font-medium">
          <a href="#" className="hover:text-blue-500 transition">
            Home
          </a>
          <a href="#" className="hover:text-blue-500 transition">
            About
          </a>
          <a href="#" className="hover:text-blue-500 transition">
            Contact Us
          </a>
        </nav>

        {/* RIGHT SIDE - Admin Logo */}
        <div 
          onClick={onAdminClick} 
          className="flex items-center space-x-3 cursor-pointer hover:opacity-80 transition"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="admin"
            className="w-10 h-10 rounded-full border"
          />
        </div>
      </div>
    </header>                                                                                                           
  );
}

export default Header;