import React, { useState, useEffect } from "react";
import { FaCheckCircle, FaTimesCircle, FaTrash, FaArrowLeft, FaBellSlash, FaExclamationCircle, FaClock } from "react-icons/fa";

const AdminNotificationPage = ({ setActiveTab }) => {
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem("admin_notifications");
    return saved ? JSON.parse(saved) : [];
  });


useEffect(() => {
  const loadNotifications = async () => {
    const response = await fetch("http://localhost:8080/api/notifications/ADMIN");
    const data = await response.json();
    setNotifications(data);
  };

  loadNotifications();
  
  // Keep your custom event listener so the page refreshes when a new notification hits the Header
  window.addEventListener("admin_notifications_updated", loadNotifications);
  return () => window.removeEventListener("admin_notifications_updated", loadNotifications);
}, []);

const deleteOne = async (id) => {
  await fetch(`http://localhost:8080/api/notifications/${id}`, { method: 'DELETE' });
  setNotifications(prev => prev.filter(n => n._id !== id)); // Check against _id
};

  const clearAll = async () => {
  if (window.confirm("Are you sure you want to clear all notifications?")) {
    try {
      // Assuming you create a DELETE endpoint for the recipient
      await fetch("http://localhost:8080/api/notifications/recipient/ADMIN", { 
        method: 'DELETE' 
      });
      setNotifications([]);
      localStorage.removeItem("admin_notifications");
    } catch (err) {
      alert("Failed to clear notifications");
    }
  }
};

  const getNotificationTheme = (notif) => {
    const msg = notif.message?.toLowerCase() || "";
    if (msg.includes("approve") || msg.includes("success") || notif.status === "Approved") {
      return {
        title: "Request Approved",
        icon: <FaCheckCircle size={20} />,
        textCol: "text-emerald-700",
        bgCol: "bg-emerald-50",
      };
    }
    if (msg.includes("cancel") || msg.includes("decline") || msg.includes("sorry") || notif.status === "Declined") {
      return {
        title: "Request Declined",
        icon: <FaTimesCircle size={20} />,
        textCol: "text-red-700",
        bgCol: "bg-red-50",
      };
    }
    return {
      title: "System Notification",
      icon: <FaExclamationCircle size={20} />,
      textCol: "text-slate-700",
      bgCol: "bg-slate-50",
    };
  };

  return (
  <div className="w-full bg-slate-50 min-h-full px-3 md:px-0" style={{ fontFamily: "'Montserrat', sans-serif" }}>
    
    <div className="max-w-5xl mx-auto">

      {/* HEADER */}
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
            <p className="text-[10px] md:text-xs text-slate-400 font-medium">
              System-wide logs and visitor activity updates
            </p>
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

      {/* EMPTY STATE */}
      {notifications.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 py-20 text-center flex flex-col items-center gap-4">
          <div className="w-16 h-16 md:w-20 md:h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
            <FaBellSlash size={28} />
          </div>
          <p className="text-slate-900 font-bold text-sm md:text-base">No new activity</p>
        </div>
      ) : (
        <>
          {/* ---------------- DESKTOP VIEW ---------------- */}
          <div className="hidden md:block bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="divide-y divide-slate-50">
              {notifications.map((n, index) => {
                const theme = getNotificationTheme(n);
                return (
                  <div key={n._id || index} className="p-5 hover:bg-slate-50/80 transition-colors group flex items-start justify-between">
                    <div className="flex gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm ${theme.bgCol} ${theme.textCol.replace('700', '600')}`}>
                        {theme.icon}
                      </div>

                      <div>
                        <h4 className={`text-sm font-bold mb-1 ${theme.textCol}`}>{theme.title}</h4>
                        <p className="text-slate-600 text-sm leading-relaxed max-w-2xl">{n.message}</p>

                        {(n.purpose || n.dateTime) && (
                          <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                            {n.purpose && (
                              <span className="text-[10px] font-bold text-slate-500 italic">
                                Purpose: {n.purpose}
                              </span>
                            )}
                            {n.purpose && n.dateTime && <span className="text-slate-300">|</span>}
                            {n.dateTime && (
                              <div className="flex items-center gap-1 text-slate-500">
                                <FaClock size={10} className="text-slate-400" />
                                <span className="text-[11px] font-semibold">{n.dateTime}</span>
                              </div>
                            )}
                          </div>
                        )}

                        <div className="mt-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                          Received at {n.receivedAt}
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

                  {/* ---------------- MOBILE CARD VIEW ---------------- */}
                  <div className="md:hidden space-y-3">
                    {notifications.map((n, index) => {
                      const theme = getNotificationTheme(n);

                      return (
                        <div key={n._id || `mobile-${index}`} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm space-y-3">

                          {/* TOP WITH TITLE INLINE */}
        <div className="flex justify-between items-center">

          {/* ICON + TITLE */}
          <div className="flex items-center gap-2 min-w-0">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${theme.bgCol} ${theme.textCol}`}>
              {theme.icon}
            </div>

            <h4 className={`text-sm font-bold ${theme.textCol} truncate`}>
              {theme.title}
            </h4>
          </div>

          {/* DELETE BUTTON */}
          <button 
            onClick={() => deleteOne(n._id)}
            className="p-1 text-slate-400 hover:text-red-500 flex-shrink-0"
          >
            <FaTrash size={12} />
          </button>
        </div>

        {/* CONTENT */}
        <div>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            {n.message}
          </p>

                    {(n.purpose || n.dateTime) && (
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        {n.purpose && (
                          <span className="text-[10px] font-bold text-slate-500 italic">
                            {n.purpose}
                          </span>
                        )}
                        {n.dateTime && (
                          <span className="flex items-center gap-1 text-[10px] text-slate-500">
                            <FaClock size={10} />
                            {n.dateTime}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="text-[9px] text-slate-400 font-bold mt-2">
                      {n.receivedAt}
                    </div>
                  </div>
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

export default AdminNotificationPage;