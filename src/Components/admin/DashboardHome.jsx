import React, { useState, useEffect } from "react";
import axios from "axios";
import { 
  FaCheckCircle, FaTimesCircle, FaClock, FaUsers, FaArrowRight, FaChartPie 
} from "react-icons/fa";

const DashboardHome = () => {
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await axios.get("http://localhost:8080/api/appointments/booked");
        setVisitors(response.data);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const getPurposeStats = () => {
    if (visitors.length === 0) return [];
    const purposes = ["Course Inquiry", "Job Discussion", "Client Visit", "Interview"];
    return purposes.map((label) => {
      const count = visitors.filter(v => v.purpose === label).length;
      const percentage = Math.round((count / visitors.length) * 100) || 0;
      return { label, percentage };
    });
  };

  const stats = [
    { label: "Approved", count: visitors.filter(v => v.status === "Approved").length, icon: <FaCheckCircle />, color: "text-emerald-600", bg: "bg-emerald-50/50", border: "border-emerald-100" },
    { label: "Declined", count: visitors.filter(v => v.status === "Declined").length, icon: <FaTimesCircle />, color: "text-[#E25A45]", bg: "bg-red-50/50", border: "border-red-100" },
    { label: "Pending", count: visitors.filter(v => v.status === "Pending").length, icon: <FaClock />, color: "text-amber-600", bg: "bg-amber-50/50", border: "border-amber-100" },
    { label: "Total Visitors", count: visitors.length, icon: <FaUsers />, color: "text-[#0F172A]", bg: "bg-slate-50/50", border: "border-slate-200" },
  ];

  const recentVisitors = [...visitors].reverse().slice(0, 3);

  if (loading) return <div className="p-10 text-center font-bold text-slate-400">Loading Dashboard...</div>;

  return (
    <div className="space-y-8 animate-fadeIn" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      
      {/* Header Section */}
      <div>
        <h1 className="text-3xl font-bold text-[#0F172A] tracking-tight">
          Dashboard <span className="text-[#E25A45]">Overview</span>
        </h1>
    
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, index) => (
          <div key={index} className={`${item.bg} border ${item.border} p-6 rounded-[2rem] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group`}>
            <div className="flex justify-between items-center mb-4">
              <div className={`w-12 h-12 flex items-center justify-center rounded-2xl bg-white shadow-sm text-xl ${item.color}`}>
                {item.icon}
              </div>
            </div>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-wide">{item.label}</p>
            <h2 className={`text-4xl font-extrabold mt-1 ${item.color}`}>{item.count}</h2>
          </div>
        ))}
      </div>

      {/* Grid for Table and Rating Card */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Recent Visitors Table (Taking 2 columns) */}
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
  {recentVisitors.map((v, index) => (
    <tr key={index} className="hover:bg-slate-50/50 transition-colors group">
      {/* Combined ID & Name Column to prevent "going down" look */}
      <td className="pl-8 py-5">
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0">
            <span className="text-[#E25A45] font-black text-[10px] bg-orange-50 px-2 py-1 rounded-md border border-orange-100 uppercase tracking-tighter">
              {`VIS-${String(visitors.indexOf(v) + 1).padStart(3, '0')}`}
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-black text-[#0F172A] truncate group-hover:text-[#E25A45] transition-colors">
              {v.visitorName}
            </span>
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight truncate">
              {v.purpose}
            </span>
          </div>
        </div>
      </td>

      {/* Time Column - Fixed width to prevent jumping */}
      <td className="px-6 py-5 text-[11px] font-black text-slate-600 whitespace-nowrap">
        {v.timeIn}
      </td>

      {/* Status Column - Aligned to the right with standard padding */}
      <td className="pr-8 py-5 text-right">
        <span className={`inline-flex px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${
          v.status === "Approved" ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
          v.status === "Pending" ? "bg-amber-50 text-amber-600 border-amber-100" :
          "bg-red-50 text-[#E25A45] border-red-100"
        }`}>
          {v.status || "Pending"}
        </span>
      </td>
    </tr>
  ))}
</tbody>
            </table>
          </div>
        </div>

        {/* --- BIG WHITE PURPOSE RATING CARD (Taking 2 columns) --- */}
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-8">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#0F172A] rounded-2xl flex items-center justify-center shadow-lg shadow-slate-200">
                  <FaChartPie className="text-2xl text-[#E25A45]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#0F172A]">Visitor Intent</h3>
                  <p className="text-xs text-slate-400 font-medium tracking-wide uppercase">Real-time Analytics</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Volume</p>
                <p className="text-3xl font-black text-[#0F172A]">{visitors.length}</p>
              </div>
            </div>

            <div className="space-y-8">
              {getPurposeStats().map((item, idx) => (
                <div key={idx} className="group">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-[#0F172A] group-hover:text-[#E25A45] transition-colors uppercase tracking-wide">
                      {item.label}
                    </span>
                    <span className="text-xs font-black text-[#E25A45]">
                      {item.percentage}%
                    </span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
                    <div 
                      className="h-full bg-[#E25A45] rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(226,90,69,0.2)]"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

         
        </div>

      </div>
    </div>
  );
};

export default DashboardHome;