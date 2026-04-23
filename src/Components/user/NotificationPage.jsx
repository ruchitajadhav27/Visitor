import React, { useState, useEffect } from "react";
import { FaCheckCircle, FaTimesCircle, FaTrash, FaArrowLeft, FaBellSlash } from "react-icons/fa";

const NotificationPage = ({ setActiveTab }) => {
  const userEmail = localStorage.getItem("userEmail");
  
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem(`user_notifications_${userEmail}`);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (userEmail) {
      localStorage.setItem(`user_notifications_${userEmail}`, JSON.stringify(notifications));
    }
  }, [notifications, userEmail]);

  const deleteOne = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAll = () => {
    if (window.confirm("Are you sure you want to clear all notifications?")) {
      setNotifications([]);
    }
  };

  return (
    // Removed md:ml-64 and pt-24 because Layout handles the positioning
    <div className="w-full bg-slate-50 min-h-full" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      <div className="max-w-5xl"> {/* Increased width and removed mx-auto to align left */}
        
        {/* Header Section */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setActiveTab("dashboard")} 
              className="p-2 hover:bg-white rounded-xl shadow-sm border border-slate-100 transition-all text-slate-600 bg-white"
            >
              <FaArrowLeft size={16} />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-[#0F172A]">Notifications</h1>
              <p className="text-xs text-slate-400 font-medium">Manage your meeting updates and alerts</p>
            </div>
          </div>
          
          {notifications.length > 0 && (
            <button 
              onClick={clearAll}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-red-100 text-red-600 rounded-xl text-sm font-bold hover:bg-red-50 transition-colors shadow-sm"
            >
              <FaTrash size={12} /> Clear All
            </button>
          )}
        </div>

        {/* Notifications List */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          {notifications.length === 0 ? (
            <div className="py-24 text-center flex flex-col items-center justify-center gap-4">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
                <FaBellSlash size={32} />
              </div>
              <div className="space-y-1">
                <p className="text-slate-900 font-bold">All caught up!</p>
                <p className="text-slate-400 text-sm italic">No new notifications found.</p>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-slate-50">
              {notifications.map((n) => (
                <div key={n.id} className="p-5 hover:bg-slate-50/80 transition-colors group flex items-start justify-between">
                  <div className="flex gap-4">
                    
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm ${
    (n.status === 'Approved' || n.status === 'Visited') 
      ? 'bg-emerald-50 text-emerald-600' 
      : (n.status === 'No Visited' || n.status === 'Declined')
      ? 'bg-red-50 text-red-600'
      : 'bg-slate-50 text-slate-500'
  }`}>
    {/* Update Icon Type */}
    {(n.status === 'Approved' || n.status === 'Visited') ? (
      <FaCheckCircle size={20} />
    ) : (
      <FaTimesCircle size={20} />
    )}
  </div>

  <div>
    {/* Update Title Text Color */}
    <h4 className={`text-sm font-bold mb-1 ${
      (n.status === 'Approved' || n.status === 'Visited') ? 'text-emerald-700' : 'text-red-700'
    }`}>
      Meeting {n.status}
    </h4>
                      <p className="text-slate-600 text-sm leading-relaxed max-w-2xl">
                        {n.message}
                      </p>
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
                    onClick={() => deleteOne(n.id)}
                    className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all md:opacity-0 group-hover:opacity-100"
                  >
                    <FaTrash size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationPage;