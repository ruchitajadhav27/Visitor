import React, { useState, useEffect, useRef } from "react";
import { 
  FaBell, FaUserCircle, FaCheckCircle, FaTimesCircle, 
  FaArrowRight, FaExclamationTriangle, FaBars ,FaUser, FaSignOutAlt
} from "react-icons/fa";
import SockJS from "sockjs-client";
import Stomp from "stompjs";
import { useNavigate } from "react-router-dom";

const Header = ({ setActiveTab, onMenuClick , onLogout}) => {
  const userEmail = localStorage.getItem("userEmail");
  const navigate = useNavigate();
  
  
  // 1. Initialize notifications as an empty array (No longer using localStorage here)
  const [notifications, setNotifications] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const profileRef = useRef(null);
  const stompClientRef = useRef(null);
  const subscriptionRef = useRef(null);

  // 2. Function to fetch notifications from the Database
  const fetchNotifications = async () => {
    if (!userEmail) return;
    try {
      const response = await fetch(`http://localhost:8080/api/notifications/user/${userEmail}`);
      if (response.ok) {
        const data = await response.json();
        setNotifications(data);
      }
    } catch (err) {
      console.error("Error fetching notifications:", err);
    }
  };

  // 3. Initial load and WebSocket setup
  useEffect(() => {
    fetchNotifications();

    if (!userEmail) return;

    const socket = new SockJS("http://localhost:8080/ws-notifications");
    const client = Stomp.over(socket);
    client.debug = null; // Clean up console logs

    client.connect({}, () => {
      stompClientRef.current = client;
      const topic = `/topic/user-${userEmail.toLowerCase().trim()}`;
      
      subscriptionRef.current = client.subscribe(topic, (message) => {
        // When a new message hits the DB via WebSocket, re-fetch the list
        fetchNotifications();
      });
    });

    return () => {
      if (subscriptionRef.current) subscriptionRef.current.unsubscribe();
      if (stompClientRef.current) stompClientRef.current.disconnect();
    };
  }, [userEmail]);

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

  // 5. Mark as read in DB when dropdown closes
  useEffect(() => {
    const markReadInDb = async () => {
      // Only call the API if there are actually unread notifications
      if (!showDropdown && notifications.some(n => !n.isRead)) {
        try {
          await fetch(`http://localhost:8080/api/notifications/mark-read/user/${userEmail}`, {
            method: "PUT"
          });
          
          // Refresh local state and notify other components (like NotificationPage)
          fetchNotifications();
          window.dispatchEvent(new Event("notificationsUpdated"));
        } catch (err) {
          console.error("Failed to mark notifications as read:", err);
        }
      }
    };
    markReadInDb();
  }, [showDropdown]);

  const handleToggleDropdown = () => setShowDropdown(!showDropdown);

  // 6. Clear All Notifications in Database
  const clearNotifications = async () => {
    if (!window.confirm("Delete all notifications?")) return;
    
    try {
      const response = await fetch(`http://localhost:8080/api/notifications/user/${userEmail}`, {
        method: "DELETE"
      });
      
      if (response.ok) {
        setNotifications([]);
        setShowDropdown(false);
        window.dispatchEvent(new Event("notificationsUpdated"));
      }
    } catch (err) {
      console.error("Failed to clear notifications:", err);
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  // return (...) starts here
  return (
    <header className="fixed top-0 right-0 left-0 md:left-64 h-20 bg-white border-b border-slate-100 z-40 flex items-center justify-between px-4 md:px-8 shadow-sm" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* LEFT SECTION: Hamburger + Responsive Title */}
      <div className="flex items-center gap-3">
        {/* Mobile Hamburger - Only visible on small screens */}
        <button 
          onClick={onMenuClick}
          className="md:hidden w-10 h-10 flex items-center justify-center bg-slate-800 text-white rounded-xl shadow-md active:scale-95 transition-transform"
        >
          <FaBars size={18} />
        </button>

        <h1 className="text-[#0F172A] font-bold text-sm sm:text-lg md:text-2xl tracking-tight leading-tight">
          <span className="hidden lg:inline">Visitor <span className="text-[#E25A45]">Integrated</span> Management System</span>
          <span className="lg:hidden">VIMS <span className="text-[#E25A45]">Portal</span></span>
        </h1>
      </div>

      {/* RIGHT SECTION: Notifications + Profile */}
      <div className="flex items-center gap-2 md:gap-4">
        
        {/* Notifications */}
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={handleToggleDropdown}
            className="relative w-9 h-9 md:w-10 md:h-10 flex items-center justify-center bg-[#E25A45]/5 text-[#E25A45] rounded-xl transition-all duration-300 group hover:bg-[#E25A45] hover:text-white"
          >
            <FaBell className="text-base md:text-lg transition-transform group-hover:rotate-12" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 md:w-5 md:h-5 bg-[#E25A45] border-2 border-white rounded-full flex items-center justify-center text-[8px] md:text-[10px] text-white font-bold animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          {showDropdown && (
            /* responsive right positioning: -50px for mobile, 0 for desktop */
            <div className="absolute right-[-50px] md:right-0 mt-3 w-[280px] sm:w-80 bg-white border border-slate-100 shadow-2xl rounded-2xl overflow-hidden z-50 flex flex-col animate-in fade-in slide-in-from-top-2">
              <div className="p-4 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                <span className="font-bold text-[#0F172A] text-sm">Notifications</span>
                {notifications.length > 0 && (
                  <button onClick={clearNotifications} className="text-[10px] uppercase font-bold text-[#E25A45] hover:underline">Clear All</button>
                )}
              </div>
              
              <div className="max-h-[300px] md:max-h-[350px] overflow-y-auto no-scrollbar flex-grow">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 text-sm italic">No updates yet</div>
                ) : (
                  notifications.map((n, index) => {
                    const isSuccess = n.status === 'Approved' || n.status === 'Visited';
                    const isWarning = n.status === 'Not Visited';
                    const isDanger = n.status === 'Declined';

                    return (
                      <div 
                        key={n._id || index} 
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
                          <div className="flex-1 min-w-0">
                            <p className={`text-xs leading-tight break-words ${!n.isRead ? 'font-bold text-[#0F172A]' : 'font-medium text-slate-600'}`}>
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
                  View All Notification <FaArrowRight size={10} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile Section */}
        <div className="flex items-center gap-2 md:gap-3 pl-2 md:pl-4 border-l border-slate-100">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[12px] md:text-sm font-bold text-[#0F172A]">User Portal</span>
            <span className="text-[9px] md:text-[10px] font-medium text-slate-400 uppercase tracking-wider line-clamp-1">Verified Visitor</span>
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