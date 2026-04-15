import React from "react";
import { FaCheckCircle, FaTimesCircle, FaClock, FaUsers, FaArrowRight } from "react-icons/fa";

const DashboardHome = () => {
  const stats = [
    { label: "Approved", count: "124", icon: <FaCheckCircle />, color: "text-emerald-600", bg: "bg-emerald-50/50", border: "border-emerald-100" },
    { label: "Declined", count: "12", icon: <FaTimesCircle />, color: "text-[#E25A45]", bg: "bg-red-50/50", border: "border-red-100" },
    { label: "Pending", count: "45", icon: <FaClock />, color: "text-amber-600", bg: "bg-amber-50/50", border: "border-amber-100" },
    { label: "Total Visitors", count: "181", icon: <FaUsers />, color: "text-[#0F172A]", bg: "bg-slate-50/50", border: "border-slate-200" },
  ];

  const recentVisitors = [
    { id: "VIS-098", name: "Anjali Sharma", purpose: "Interview", time: "10:30 AM", status: "Approved" },
    { id: "VIS-097", name: "Rajesh Kumar", purpose: "Maintenance", time: "09:15 AM", status: "Pending" },
    { id: "VIS-096", name: "Vikram Singh", purpose: "Client Meet", time: "Yesterday", status: "Declined" },
  ];

  return (
    <div className="space-y-10 animate-fadeIn" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      {/* Header Section */}
      <div>
        <h1 className="text-3xl font-bold text-[#0F172A] tracking-tight">
          Dashboard <span className="text-[#E25A45]">Overview</span>
        </h1>
        <p className="text-slate-500 text-sm font-medium mt-1">Quick summary of visitor activity today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, index) => (
          <div key={index} className={`${item.bg} border ${item.border} p-6 rounded-[2rem] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group`}>
            <div className="flex justify-between items-center mb-4">
              <div className={`w-12 h-12 flex items-center justify-center rounded-2xl bg-white shadow-sm text-xl ${item.color}`}>
                {item.icon}
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Live</span>
            </div>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-wide">{item.label}</p>
            <h2 className={`text-4xl font-extrabold mt-1 ${item.color}`}>{item.count}</h2>
          </div>
        ))}
      </div>

      {/* Recent Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Visitors Table */}
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
          <div className="p-8 border-b border-slate-50 flex justify-between items-center">
            <h3 className="text-lg font-bold text-[#0F172A]">Recent Visitor History</h3>
            <button className="text-[#E25A45] text-xs font-bold flex items-center gap-2 hover:underline">
              View All <FaArrowRight />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <tbody className="divide-y divide-slate-50">
                {recentVisitors.map((visitor) => (
                  <tr key={visitor.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-5">
                      <span className="text-[#E25A45] font-bold text-xs bg-[#E25A45]/5 px-2 py-1 rounded">
                        {visitor.id}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-[#0F172A]">{visitor.name}</span>
                        <span className="text-[10px] text-slate-400 font-medium">{visitor.purpose}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-xs font-semibold text-slate-500">{visitor.time}</td>
                    <td className="px-8 py-5 text-right">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${
                        visitor.status === "Approved" ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
                        visitor.status === "Pending" ? "bg-amber-50 text-amber-600 border-amber-100" :
                        "bg-red-50 text-[#E25A45] border-red-100"
                      }`}>
                        {visitor.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Tips/Status Card */}
        <div className="bg-[#0F172A] rounded-[2.5rem] p-8 text-white flex flex-col justify-between shadow-2xl shadow-[#0F172A]/20">
          <div>
            <div className="w-12 h-12 bg-[#E25A45] rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-[#E25A45]/30">
              <FaUsers className="text-xl" />
            </div>
            <h3 className="text-xl font-bold mb-2">System Health</h3>
            <p className="text-slate-400 text-sm font-medium leading-relaxed">
              All check-in points are active. 14 new appointments scheduled for the afternoon shift.
            </p>
          </div>
          <button className="mt-8 w-full py-4 bg-white/10 hover:bg-[#E25A45] rounded-2xl text-sm font-bold transition-all border border-white/10">
            Generate Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;