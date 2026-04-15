import React from "react";
import { FaBell, FaUserCircle } from "react-icons/fa";

const Header = () => {
  return (
    <header 
      className="fixed top-0 right-0 left-0 md:left-64 h-20 bg-white border-b border-slate-100 z-40 flex items-center justify-between px-8 shadow-sm"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      {/* Subtle Bottom Accent Line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#E25A45]/20 to-transparent"></div>

      {/* System Title Section */}
      <div className="flex items-center">
        <h1 className="text-[#0F172A] font-bold text-4lg md:text-2xl tracking-tight">
          Visitor <span className="text-[#E25A45]">Integrated</span> Management System
        </h1>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        
        {/* BELL ICON */}
        <button className="relative w-10 h-10 flex items-center justify-center bg-[#E25A45]/5 text-[#E25A45] rounded-xl transition-all duration-300 group hover:bg-[#E25A45] hover:text-white">
          <FaBell className="text-lg transition-transform group-hover:rotate-12" />
          {/* Optional: Notification dot */}
          <span className="absolute top-2 right-2 w-2 h-2 bg-[#E25A45] border-2 border-white rounded-full group-hover:bg-white"></span>
        </button>

        {/* User Profile Section */}
        <div className="flex items-center gap-3 pl-4 border-l border-slate-100">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-sm font-bold text-[#0F172A]">Admin Panel</span>
            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">Super Operator</span>
          </div>
          
          <div className="group relative cursor-pointer">
             <div className="relative w-10 h-10 rounded-xl bg-[#0F172A] flex items-center justify-center shadow-md transition-all duration-300 group-hover:bg-[#E25A45]">
               <FaUserCircle className="text-2xl text-white" />
               <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
             </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;