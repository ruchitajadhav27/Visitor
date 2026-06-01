// src/Components/admin/Sidebar.jsx
import React from "react";
import { FaThLarge, FaCalendarCheck, FaUsers, FaSignOutAlt, FaCalendarAlt, FaIdCard, FaTimes, FaProjectDiagram, FaChartBar } from "react-icons/fa";
import logo2 from "../../assets/logo2.png";

const Sidebar = ({ activeTab, setActiveTab, onLogout, isOpen, setIsOpen }) => {
  const menus = [
    { id: "dashboard", label: "Dashboard", icon: <FaThLarge /> },
    { id: "slots", label: "Manage Slots", icon: <FaCalendarAlt /> },
    { id: "schedule", label: "Schedule Meeting", icon: <FaCalendarCheck /> },
    { id: "internal-log", label: "Internal Logs", icon: <FaProjectDiagram /> },
    { id: "management", label: "Visitor Management", icon: <FaUsers /> },
    { id: "history", label: "Visitor History", icon: <FaIdCard /> },
    { id: "reports", label: "Reports", icon: <FaChartBar /> },
  ];

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 z-[60] md:hidden backdrop-blur-sm" onClick={() => setIsOpen(false)} />
      )}

      <aside className={`fixed left-0 top-0 bottom-0 w-64 bg-gradient-to-b from-[#1E293B] to-[#0F172A] text-white z-[70] flex flex-col border-r border-slate-700/50 shadow-xl transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
        
        {/* FIX: Close button positioned absolutely away from logo */}
        <button 
          onClick={() => setIsOpen(false)}
          className="md:hidden absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-[#E25A45] text-white rounded-full shadow-lg z-[80]"
        >
          <FaTimes size={16} />
        </button>

         <div className="p-8 flex items-center justify-center border-b border-white/5 bg-black/10">
                <div className="flex items-center gap-0">
                  <img src={logo2} alt="Logo" className="w-14 h-14 object-contain" />
                  <span className="text-4xl font-black tracking-tighter">
                    <span className="text-white ml-[-2px]">eet</span>
                    <span className="text-white ml-2">In</span>
                  </span>
                </div>
              </div>

        <nav className="flex-1 px-4 py-8 space-y-3 overflow-y-auto">
          {menus.map((menu) => (
            <button
              key={menu.id}
              onClick={() => { setActiveTab(menu.id); setIsOpen(false); }}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl font-bold transition-all duration-300 relative group ${activeTab === menu.id ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"}`}
            >
              <div className={`absolute left-0 w-1.5 h-6 bg-[#E25A45] rounded-r-full ${activeTab === menu.id ? "opacity-100" : "opacity-0"}`}></div>
              <span className={`text-xl ${activeTab === menu.id ? "text-[#E25A45]" : "group-hover:text-[#E25A45]/80"}`}>{menu.icon}</span>
              <span className="tracking-wide text-sm">{menu.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button onClick={onLogout} className="w-full h-10 flex items-center gap-4 px-6 rounded-lg font-bold text-sm text-slate-400 hover:text-white hover:bg-red-500/10 transition-all">
            <FaSignOutAlt /> <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;