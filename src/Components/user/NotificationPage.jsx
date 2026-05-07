import React, { useState, useEffect } from "react";
import { FaCheckCircle, FaTimesCircle, FaTrash, FaArrowLeft, FaBellSlash, FaClock } from "react-icons/fa";
import API_URL from "../../api";

const NotificationPage = ({ setActiveTab }) => {
  const userEmail = localStorage.getItem("userEmail");
  const [notifications, setNotifications] = useState([]);

  // 1. Fetch notifications from DB
  const fetchNotifications = async () => {
    if (!userEmail) return;
    try {
      const response = await fetch(
  `${API_URL}/api/notifications/user/${userEmail.toLowerCase().trim()}`
);
      if (response.ok) {
        const data = await response.json();
        setNotifications(data);
      }
    } catch (err) {
      console.error("Error fetching notifications:", err);
    }
  };

  useEffect(() => {
    fetchNotifications();
    window.addEventListener("notificationsUpdated", fetchNotifications);
    return () => window.removeEventListener("notificationsUpdated", fetchNotifications);
  }, [userEmail]);

  // 2. Delete single
  const deleteOne = async (id) => {
    try {
      const response = await fetch(`${API_URL}/api/notifications/${id}`, {
  method: "DELETE"
});
      if (response.ok) {
        setNotifications(prev => prev.filter(n => n._id !== id));
      }
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  // 3. Clear all
  const clearAll = async () => {
    if (window.confirm("Are you sure you want to clear all notifications?")) {
      try {
        const response = await fetch(`${API_URL}/api/notifications/user/${userEmail}`, {
  method: "DELETE"
});
        if (response.ok) {
          setNotifications([]);
          window.dispatchEvent(new Event("notificationsUpdated"));
        }
      } catch (err) {
        console.error("Clear all failed:", err);
      }
    }
  };

  // 4. Theme helper (Syncing colors with Admin UI style)
  const getTheme = (status) => {
    if (status === 'Approved' || status === 'Visited') {
      return { bg: 'bg-emerald-50', text: 'text-emerald-700', icon: <FaCheckCircle size={20} /> };
    }
    if (status === 'Not Visited' || status === 'Declined') {
      return { bg: 'bg-red-50', text: 'text-red-700', icon: <FaTimesCircle size={20} /> };
    }
    return { bg: 'bg-slate-50', text: 'text-slate-700', icon: <FaBellSlash size={20} /> };
  };

  return (
    <div className="w-full bg-slate-50 min-h-full px-3 md:px-0 py-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      {/* Centered Container: mx-auto makes it look like Admin UI */}
      <div className="max-w-5xl mx-auto"> 
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-3">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setActiveTab("dashboard")} 
              className="p-2 hover:bg-white rounded-xl shadow-sm border border-slate-100 transition-all text-slate-600 bg-white hover:text-[#E25A45]"
            >
              <FaArrowLeft size={16} />
            </button>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-[#0F172A]">Notifications</h1>
              <p className="text-[10px] md:text-xs text-slate-400 font-medium">Manage your meeting updates and alerts</p>
            </div>
          </div>
          
          {notifications.length > 0 && (
            <button 
              onClick={clearAll}
              className="flex items-center justify-center gap-2 px-3 py-2 md:px-4 md:py-2 bg-white border border-red-100 text-red-600 rounded-xl text-xs md:text-sm font-bold hover:bg-red-600 hover:text-white transition-all shadow-sm"
            >
              <FaTrash size={12} /> Clear All
            </button>
          )}
        </div>

        {/* Notifications Content */}
        {notifications.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 py-20 text-center flex flex-col items-center gap-4">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
              <FaBellSlash size={28} />
            </div>
            <p className="text-slate-900 font-bold text-sm md:text-base">All caught up!</p>
          </div>
        ) : (
          <>
            {/* DESKTOP VIEW */}
            <div className="hidden md:block bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="divide-y divide-slate-50">
                {notifications.map((n, index) => {
                  const theme = getTheme(n.status);
                  return (
                    <div key={n._id || index} className="p-5 hover:bg-slate-50/80 transition-colors group flex items-start justify-between">
                      <div className="flex gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm ${theme.bg} ${theme.text.replace('700', '600')}`}>
                          {theme.icon}
                        </div>
                        <div>
                          <h4 className={`text-sm font-bold mb-1 ${theme.text}`}>Meeting {n.status}</h4>
                          <p className="text-slate-600 text-sm leading-relaxed max-w-2xl">{n.message}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                              Received at {n.receivedAt}
                            </span>
                            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                            <span className="text-[10px] text-slate-400 font-bold uppercase">{n.status}</span>
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => deleteOne(n._id)}
                        className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all md:opacity-0 group-hover:opacity-100"
                      >
                        <FaTrash size={14} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* MOBILE CARD VIEW */}
            <div className="md:hidden space-y-3">
              {notifications.map((n, index) => {
                const theme = getTheme(n.status);
                return (
                  <div key={n._id  || `mobile-${index}`} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${theme.bg} ${theme.text}`}>
                          {theme.icon}
                        </div>
                        <h4 className={`text-sm font-bold ${theme.text} truncate`}>Meeting {n.status}</h4>
                      </div>
                      <button onClick={() => deleteOne(n._id)} className="p-1 text-slate-400 hover:text-red-500">
                        <FaTrash size={12} />
                      </button>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{n.message}</p>
                    <div className="text-[9px] text-slate-400 font-bold uppercase">{n.receivedAt}</div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default NotificationPage;