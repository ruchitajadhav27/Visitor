// src/Components/admin/Header.jsx
import React, { useState, useEffect, useRef } from "react";
import { FaBell, FaUserCircle, FaCalendarAlt, FaArrowRight, FaBars , FaSignOutAlt, FaUser } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import SockJS from "sockjs-client";
import Stomp from "stompjs";

const Header = ({ setActiveTab, onMenuClick , onLogout}) => {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState(() => {
  try {
    const saved = localStorage.getItem("admin_notifications");
    const parsed = saved ? JSON.parse(saved) : [];
    // This line guarantees that 'notifications' starts as an array
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
});
  const [showDropdown, setShowDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const profileRef = useRef(null);


  // Handle Logout Logic
  const handleLogout = () => {
    // 1. Clear sensitive data
    localStorage.removeItem("userEmail");
    localStorage.removeItem("token");
    localStorage.removeItem("admin_notifications");
    // 2. Redirect to login
  // 3. Call the central logout logic from props
    if (onLogout) {
      onLogout(); 
    } else {
      // Fallback if prop isn't provided
      navigate("/login");
    }
  };

  // Persistence
  useEffect(() => {
    localStorage.setItem("admin_notifications", JSON.stringify(notifications));
  }, [notifications]);

  // Outside Click Handler
useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

// Inside Header.jsx
useEffect(() => {
  const markNotificationsAsRead = async () => {
    // Check if there are actually any unread notifications locally
    const unreadNotifications = notifications.filter(n => !n.isRead);

    if (!showDropdown && unreadNotifications.length > 0) {
      try {
        // 1. Perform the update on the server
        const response = await fetch("http://localhost:8080/api/notifications/mark-read/ADMIN", {
          method: "PUT",
        });

        if (response.ok) {
          // 2. ONLY update local state AFTER the server confirms success
          setNotifications(prev => {
            const updated = prev.map(n => ({ ...n, isRead: true }));
            // 3. Update localStorage immediately
            localStorage.setItem("admin_notifications", JSON.stringify(updated));
            return updated;
          });
          
          window.dispatchEvent(new Event("admin_notifications_updated"));
        }
      } catch (err) {
        console.error("Failed to sync read status:", err);
      }
    }
  };

  markNotificationsAsRead();
}, [showDropdown]);

useEffect(() => {
  const socket = new SockJS("http://localhost:8080/ws-notifications");
  const stompClient = Stomp.over(socket);
  stompClient.debug = null;

  const loadFromDb = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/notifications/ADMIN");
      const data = await response.json();
      setNotifications(data);
      // Synchronize localStorage as a backup
      localStorage.setItem("admin_notifications", JSON.stringify(data));
      // Tell other components (like AdminNotificationPage) to refresh
      window.dispatchEvent(new Event("admin_notifications_updated"));
    } catch (err) {
      console.error("Fetch failed", err);
    }
  };

  stompClient.connect({}, () => {
    stompClient.subscribe("/topic/admin-notifications", () => {
      // Instead of manual JSON parsing, just pull the fresh list from DB
      loadFromDb();
    });
  });

  // Load initial data on mount
  loadFromDb();

  return () => {
    if (stompClient && stompClient.connected) stompClient.disconnect();
  };
}, []);

  const clearNotifications = () => {
    setNotifications([]);
    setShowDropdown(false);
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <header className="fixed top-0 right-0 left-0 md:left-64 h-20 bg-white border-b border-slate-100 z-40 flex items-center justify-between px-4 md:px-8 shadow-sm">
      
      {/* CSS to hide scrollbar */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
      `}</style>

      {/* LEFT SECTION: Hamburger + Title */}
      <div className="flex items-center gap-3">
        <button 
          onClick={onMenuClick}
          className="md:hidden w-10 h-10 flex items-center justify-center bg-slate-800 text-white rounded-xl shadow-md"
        >
          <FaBars size={18} />
        </button>

        <h1 className="text-[#0F172A] font-bold text-sm sm:text-lg md:text-2xl tracking-tight leading-tight">
          <span className="hidden sm:inline">Visitor <span className="text-[#E25A45]">Integrated</span> Management System</span>
          <span className="sm:hidden">VIMS <span className="text-[#E25A45]">Admin</span></span>
        </h1>
      </div>

      {/* RIGHT SECTION: Notifications + Profile */}
      <div className="flex items-center gap-2 md:gap-4">
        
        {/* Notifications Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setShowDropdown(!showDropdown)}
            className="relative w-10 h-10 flex items-center justify-center bg-[#E25A45]/5 text-[#E25A45] rounded-xl transition-all duration-300 group hover:bg-[#E25A45] hover:text-white"
          >
            <FaBell className="text-lg transition-transform group-hover:rotate-12" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#E25A45] border-2 border-white rounded-full flex items-center justify-center text-[10px] text-white font-bold">
                {unreadCount}
              </span>
            )}
          </button>

          {showDropdown && (
            <div className="absolute right-[-60px] md:right-0 mt-3 w-[280px] sm:w-80 bg-white border border-slate-100 shadow-2xl rounded-2xl overflow-hidden z-50">
              <div className="p-4 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                <span className="font-bold text-[#0F172A] text-sm">Notifications</span>
                {notifications.length > 0 && (
                  <button onClick={clearNotifications} className="text-[10px] uppercase font-bold text-[#E25A45] hover:underline">Clear All</button>
                )}
              </div>
              
              {/* Added hide-scrollbar class here */}
              <div className="max-h-[350px] overflow-y-auto hide-scrollbar">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 text-sm italic">No history found</div>
                ) : (
                  notifications.map((n,index) => (
                    <div 
                      key={n._id || n.id || index} 
                      className={`p-4 border-b border-slate-50 transition-colors ${!n.isRead ? 'bg-orange-50/80' : 'bg-white'} hover:bg-slate-50`}
                    >
                      <div className="flex gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${!n.isRead ? 'bg-[#E25A45]/20' : 'bg-slate-100'}`}>
                          <FaCalendarAlt size={14} className="text-[#E25A45]" />
                        </div>
                        <div className="flex-1">
                          <p className={`text-xs leading-tight ${!n.isRead ? 'font-bold text-[#0F172A]' : 'font-medium text-slate-600'}`}>
                            {n.message}
                          </p>
                          <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-tight">
                            {n.purpose} • {n.dateTime}
                          </p>
                          <div className="flex justify-between items-center mt-2">
                             <span className="text-[9px] text-slate-400">{n.receivedAt}</span>
                             {!n.isRead && <span className="w-2 h-2 bg-[#E25A45] rounded-full animate-pulse"></span>}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="p-3 border-t border-slate-100 bg-slate-50/50 text-center">
                <button 
                  onClick={() => {
                    setShowDropdown(false);
                    setActiveTab("notifications"); 
                  }}
                  className="flex items-center justify-center gap-2 w-full text-xs font-bold text-[#0F172A]/70 hover:text-[#E25A45] transition-colors group/btn"
                >
                  View All Notifications 
                  <FaArrowRight size={10} className="transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile Section */}
        <div className="flex items-center gap-2 md:gap-3 pl-2 md:pl-4 border-l border-slate-100">
          <div className="hidden lg:flex flex-col items-end">
            <span className="text-sm font-bold text-[#0F172A]">Admin Panel</span>
            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">Super Operator</span>
          </div>

          <div className="relative" ref={profileRef}>
            <button 
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              className="relative w-10 h-10 rounded-xl bg-[#0F172A] flex items-center justify-center shadow-md hover:scale-105 transition-transform"
            >
              <FaUserCircle className="text-2xl text-white" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
            </button>

            {/* Profile Dropdown Menu */}
            {showProfileDropdown && (
              <div className="absolute right-0 mt-3 w-48 bg-white border border-slate-100 shadow-2xl rounded-2xl overflow-hidden z-50 py-2">
                <div className="px-4 py-2 border-b border-slate-50 mb-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Account</p>
                </div>
                
                <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-[#0F172A] transition-colors">
                  <FaUser className="text-[#E25A45]" />
                  <span>My Profile</span>
                </button>

                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition-colors font-semibold"
                >
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;