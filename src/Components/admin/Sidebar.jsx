// src/Components/admin/Sidebar.jsx
import React from "react";
import { FaThLarge, FaCalendarCheck, FaUsers, FaSignOutAlt, FaCalendarAlt,FaIdCard } from "react-icons/fa";
import logo2 from "../../assets/logo2.png"; // Adjusted path based on your src/assets structure

const Sidebar = ({ activeTab, setActiveTab, onLogout }) => {
  const menus = [
    { id: "dashboard", label: "Dashboard", icon: <FaThLarge /> },
    { id: "slots", label: "Manage Slots", icon: <FaCalendarAlt /> },
    { id: "schedule", label: "Schedule Meeting", icon: <FaCalendarCheck /> },
    { id: "management", label: "Visitor Management", icon: <FaUsers /> },
    { id: "history", label: "Visitor History", icon: <FaIdCard /> },
  ];

  return (
    // Lighter, more modern background using a refined Slate-Navy gradient
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-gradient-to-b from-[#1E293B] to-[#0F172A] text-white z-50 flex flex-col border-r border-slate-700/50 shadow-xl">
      
      {/* Brand Logo Section: Using your orange logo and custom text */}
      <div className="p-8 flex items-center justify-center border-b border-white/5 bg-black/10">
        <div className="flex items-center gap-0">
          <img 
            src={logo2} 
            alt="Logo" 
            className="w-14 h-14 object-contain drop-shadow-[0_0_8px_rgba(226,90,69,0.3)]"
          />
          <span className="text-4xl font-black tracking-tighter flex items-center">
            <span className="text-white ml-[-2px]">eet</span>
            <span className="text-white ml-2">In</span>
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-8 space-y-3">
        {menus.map((menu) => (
          <button
            key={menu.id}
            onClick={() => setActiveTab(menu.id)}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl font-bold transition-all duration-300 relative group overflow-hidden ${
              activeTab === menu.id 
                ? "bg-white/10 text-white shadow-lg shadow-black/20" 
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            {/* Active Indicator (Orange Bar) */}
            <div className={`absolute left-0 w-1.5 h-6 bg-[#E25A45] rounded-r-full transition-all duration-500 ${
              activeTab === menu.id ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
            }`}></div>

            <span className={`text-xl transition-colors duration-300 ${
              activeTab === menu.id ? "text-[#E25A45]" : "group-hover:text-[#E25A45]/80"
            }`}>
              {menu.icon}
            </span>
            <span className="tracking-wide text-sm">{menu.label}</span>
          </button>
        ))}
      </nav>

      {/* Logout Button */}
      <div className="p-6 border-t border-white/5">
        <button 
          onClick={onLogout} 
          className="w-full h-14 flex items-center gap-4 px-6 rounded-xl font-bold text-sm text-slate-400 hover:text-white hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all duration-300 group"
        >
          <FaSignOutAlt className="text-lg group-hover:rotate-12 transition-transform" /> 
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;