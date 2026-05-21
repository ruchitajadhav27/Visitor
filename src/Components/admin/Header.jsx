// src/Components/admin/Header.jsx
import React, { useState, useEffect, useRef } from "react";
import { FaBell, FaUserCircle, FaCalendarAlt, FaArrowRight, FaBars , FaSignOutAlt, FaUser, FaQrcode, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import SockJS from "sockjs-client";
import Stomp from "stompjs";
import { QRCodeSVG } from "qrcode.react"; 
import API_URL from "../../api";

const Header = ({ setActiveTab, onMenuClick , onLogout}) => {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem("admin_notifications");
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  });
  
  const [showDropdown, setShowDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false); 
  
  const dropdownRef = useRef(null);
  const profileRef = useRef(null);

  const appLink = window.location.origin;

  // Handle Logout Logic
  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    localStorage.removeItem("token");
    localStorage.removeItem("admin_notifications");
    if (onLogout) {
      onLogout(); 
    } else {
      navigate("/login");
    }
  };

  // QR Code to PNG Converter & Downloader
  const downloadQRCode = () => {
    const svg = document.getElementById("vims-header-qr");
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");
      
      const downloadLink = document.createElement("a");
      downloadLink.href = pngFile;
      downloadLink.download = "vims-gate-pass-qr.png";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    };
    
    img.src = "data:image/svg+xml;base64," + btoa(svgData);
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

  useEffect(() => {
    const markNotificationsAsRead = async () => {
      const unreadNotifications = notifications.filter(n => !n.isRead);

      if (!showDropdown && unreadNotifications.length > 0) {
        try {
          const response = await fetch(`${API_URL}/api/notifications/mark-read/ADMIN`, {
            method: "PUT",
          });

          if (response.ok) {
            setNotifications(prev => {
              const updated = prev.map(n => ({ ...n, isRead: true }));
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
    const socket = new SockJS(`${API_URL}/ws-notifications`);
    const stompClient = Stomp.over(socket);
    stompClient.debug = null;

    const loadFromDb = async () => {
      try {
        const response = await fetch(`${API_URL}/api/notifications/ADMIN`);
        const data = await response.json();
        setNotifications(data);
        localStorage.setItem("admin_notifications", JSON.stringify(data));
        window.dispatchEvent(new Event("admin_notifications_updated"));
      } catch (err) {
        console.error("Fetch failed", err);
      }
    };

    stompClient.connect({}, () => {
      stompClient.subscribe("/topic/admin-notifications", () => {
        loadFromDb();
      });
    });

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

                {/* Gate Pass QR Dropdown Option */}
                <button 
                  onClick={() => {
                    setShowQrModal(true);
                    setShowProfileDropdown(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-[#0F172A] transition-colors"
                >
                  <FaQrcode className="text-indigo-500" />
                  <span>Gate Pass QR</span>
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

      {/* POPUP MODAL CONTROL WINDOW */}
      {showQrModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm border border-slate-100 relative">
            
            {/* Close Cross icon Button */}
            <button 
              onClick={() => setShowQrModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <FaTimes size={16} />
            </button>

            <div className="flex flex-col items-center mt-2">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center mb-3">
                <FaQrcode className="text-xl text-indigo-600" />
              </div>
              <h3 className="text-lg font-bold text-[#0F172A]">VIMS Gate Pass QR</h3>
              <p className="text-xs text-slate-400 text-center mt-1 mb-5">
                Is QR Code ko print karke counter par setup karein taaki visitors scan kar sakein.
              </p>

              {/* QR Container Canvas */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/60 mb-5">
                <QRCodeSVG 
                  id="vims-header-qr"
                  value={appLink} 
                  size={180}
                  bgColor={"#ffffff"}
                  fgColor={"#000000"}
                  level={"H"}
                  includeMargin={true}
                />
              </div>

              {/* Download Action Trigger */}
              <button 
                onClick={downloadQRCode}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-xl transition duration-200 shadow-md shadow-indigo-100 text-sm"
              >
                Download QR Code
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;