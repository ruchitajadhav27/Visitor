import React from "react";
import { FaThLarge, FaCalendarPlus, FaHistory, FaSignOutAlt, FaBriefcase, FaTimes } from "react-icons/fa";
import logo2 from "../../assets/logo2.png";

const Sidebar = ({ activeTab, setActiveTab, onLogout, isOpen, setIsOpen }) => {
  const menus = [
    { id: "dashboard", label: "Dashboard", icon: <FaThLarge /> },
    { id: "book", label: "Book Appointment", icon: <FaCalendarPlus /> },
    { id: "interview", label: "Interview/Job", icon: <FaBriefcase /> },
    { id: "history", label: "My Meetings", icon: <FaHistory /> },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-[60] md:hidden backdrop-blur-sm" 
          onClick={() => setIsOpen(false)} 
        />
      )}

      <aside className={`fixed left-0 top-0 bottom-0 w-64 bg-gradient-to-b from-[#1E293B] to-[#0F172A] text-white z-[70] flex flex-col border-r border-slate-700/50 shadow-xl transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
        
        {/* Mobile Close Button */}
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

        <nav className="flex-1 px-4 py-8 space-y-3 overflow-y-auto no-scrollbar">
          {menus.map((menu) => (
            <button
              key={menu.id}
              onClick={() => {
                setActiveTab(menu.id);
                setIsOpen(false); // Close on mobile after selection
              }}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl font-bold transition-all duration-300 relative group overflow-hidden ${
                activeTab === menu.id ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              <div className={`absolute left-0 w-1.5 h-6 bg-[#E25A45] rounded-r-full transition-all ${
                activeTab === menu.id ? "opacity-100" : "opacity-0"
              }`}></div>
              <span className={`text-xl ${activeTab === menu.id ? "text-[#E25A45]" : ""}`}>{menu.icon}</span>
              <span className="text-sm">{menu.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-white/5">
          <button onClick={onLogout} className="w-full h-14 flex items-center gap-4 px-6 rounded-xl font-bold text-sm text-slate-400 hover:bg-red-500/10 hover:text-white transition-all">
            <FaSignOutAlt className="text-lg" /> <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;