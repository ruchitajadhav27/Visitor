import React, { useState, useEffect, useRef } from "react";
import { FaBell, FaUserCircle, FaCheckCircle, FaTimesCircle, FaArrowRight, FaExclamationTriangle } from "react-icons/fa";
import SockJS from "sockjs-client";
import Stomp from "stompjs";
import { useNavigate } from "react-router-dom";

const Header = ({ setActiveTab }) => {
  const userEmail = localStorage.getItem("userEmail");
  const navigate = useNavigate();
  
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem(`user_notifications_${userEmail}`);
    return saved ? JSON.parse(saved) : [];
  });
  
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const stompClientRef = useRef(null);
  const subscriptionRef = useRef(null);

  // Persistence per user
  useEffect(() => {
    if (userEmail) {
      localStorage.setItem(`user_notifications_${userEmail}`, JSON.stringify(notifications));
    }
  }, [notifications, userEmail]);

  // Outside Click Handler
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Mark as read when dropdown closes
  useEffect(() => {
    if (!showDropdown && notifications.some(n => !n.isRead)) {
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    }
  }, [showDropdown]);

  // WebSocket Logic
  useEffect(() => {
    if (!userEmail) return;
    const socket = new SockJS("http://localhost:8080/ws-notifications");
    const client = Stomp.over(socket);
    client.debug = null;
    client.connect({}, () => {
      const topic = `/topic/user-${userEmail.toLowerCase().trim()}`;
      if (subscriptionRef.current) subscriptionRef.current.unsubscribe();
      subscriptionRef.current = client.subscribe(topic, (message) => {
        try {
          const data = JSON.parse(message.body);
          if (data && data.message) {
            setNotifications((prev) => {
              const isDuplicate = prev.some(n => n.message === data.message && n.status === data.status);
              if (isDuplicate) return prev;
              const newNotif = {
                id: Date.now() + Math.random(),
                message: data.message,
                status: data.status,
                isRead: false,
                receivedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
              };
              return [newNotif, ...prev];
            });
          }
        } catch (err) { console.error(err); }
      });
      stompClientRef.current = client;
    });
    return () => {
      if (subscriptionRef.current) subscriptionRef.current.unsubscribe();
      if (stompClientRef.current?.connected) stompClientRef.current.disconnect();
    };
  }, [userEmail]);

  const handleToggleDropdown = () => setShowDropdown(!showDropdown);
  const clearNotifications = () => {
    setNotifications([]);
    setShowDropdown(false);
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <header className="fixed top-0 right-0 left-0 md:left-64 h-20 bg-white border-b border-slate-100 z-40 flex items-center justify-between px-8 shadow-sm" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <div className="flex items-center">
        <h1 className="text-[#0F172A] font-bold text-lg md:text-2xl tracking-tight">
          Visitor <span className="text-[#E25A45]">Integrated</span> Management System
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={handleToggleDropdown}
            className="relative w-10 h-10 flex items-center justify-center bg-[#E25A45]/5 text-[#E25A45] rounded-xl transition-all duration-300 group hover:bg-[#E25A45] hover:text-white"
          >
            <FaBell className="text-lg transition-transform group-hover:rotate-12" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#E25A45] border-2 border-white rounded-full flex items-center justify-center text-[10px] text-white font-bold animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          {showDropdown && (
            <div className="absolute right-0 mt-3 w-80 bg-white border border-slate-100 shadow-2xl rounded-2xl overflow-hidden z-50 animate-fadeIn flex flex-col">
              <div className="p-4 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                <span className="font-bold text-[#0F172A] text-sm">My Notifications</span>
                {notifications.length > 0 && (
                  <button onClick={clearNotifications} className="text-[10px] uppercase font-bold text-[#E25A45] hover:underline">Clear All</button>
                )}
              </div>
              
              <div className="max-h-[350px] overflow-y-auto no-scrollbar flex-grow">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 text-sm italic">No updates yet</div>
                ) : (
                  notifications.map((n) => {
                    // Logic defined INSIDE the map
                    const isSuccess = n.status === 'Approved' || n.status === 'Visited';
                    const isWarning = n.status === 'Not Visited';
                    const isDanger = n.status === 'Declined';

                    return (
                      <div 
                        key={n.id} 
                        className={`p-4 border-b border-slate-50 transition-colors ${!n.isRead ? 'bg-orange-50/80' : 'bg-white'} hover:bg-slate-50`}
                      >
                        <div className="flex gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            isSuccess ? 'bg-emerald-100 text-emerald-600' : 
                            isWarning ? 'bg-amber-100 text-amber-600' : 
                            'bg-red-100 text-red-600'
                          }`}>
                            {isSuccess && <FaCheckCircle size={14} />}
                            {isWarning && <FaExclamationTriangle size={14} />}
                            {isDanger && <FaTimesCircle size={14} />}
                          </div>
                          <div className="flex-1">
                            <p className={`text-xs leading-tight ${!n.isRead ? 'font-bold text-[#0F172A]' : 'font-medium text-slate-600'}`}>
                              {n.message}
                            </p>
                            <div className="flex justify-between items-center mt-2">
                               <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">{n.status} • {n.receivedAt}</span>
                               {!n.isRead && <span className="w-2 h-2 bg-[#E25A45] rounded-full animate-pulse"></span>}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="p-3 border-t border-slate-100 bg-slate-50/50 text-center">
                <button 
                  onClick={() => {
                    setShowDropdown(false);
                    setActiveTab("notifications");
                  }}
                  className="flex items-center justify-center gap-2 w-full text-xs font-bold text-[#0F172A]/70 hover:text-[#E25A45] transition-colors"
                >
                  View All Notifications <FaArrowRight size={10} />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 pl-4 border-l border-slate-100">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-sm font-bold text-[#0F172A]">User Portal</span>
            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">Verified Visitor</span>
          </div>
          <div className="relative w-10 h-10 rounded-xl bg-[#0F172A] flex items-center justify-center shadow-md">
            <FaUserCircle className="text-2xl text-white" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;