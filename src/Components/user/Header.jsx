// src/Components/user/Header.jsx
import React from "react";
import { FaBell, FaUserCircle } from "react-icons/fa";

const Header = () => {
  return (
    <header className="fixed top-0 right-0 left-0 md:left-64 h-20 bg-white border-b border-slate-100 z-40 flex items-center justify-between px-8 shadow-sm" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      <div className="flex items-center">
        <h1 className="text-[#0F172A] font-bold text-lg md:text-2xl tracking-tight">
          Visitor <span className="text-[#E25A45]">Integrated</span> Management System
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative w-10 h-10 flex items-center justify-center bg-[#E25A45]/5 text-[#E25A45] rounded-xl hover:bg-[#E25A45] hover:text-white transition-all">
          <FaBell />
          <span className="absolute top-2 right-2 w-2 h-2 bg-[#E25A45] border-2 border-white rounded-full"></span>
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-slate-100">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-sm font-bold text-[#0F172A]">User Portal</span>
            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">Verified Visitor</span>
          </div>
          <FaUserCircle className="text-3xl text-[#0F172A]" />
        </div>
      </div>
    </header>
  );
};
export default Header;