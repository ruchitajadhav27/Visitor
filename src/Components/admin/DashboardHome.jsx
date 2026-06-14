import React, { useState, useEffect } from "react";
import axios from "axios";
import { 
  FaCheckCircle, FaTimesCircle, FaClock, FaUsers, FaArrowRight, FaChartPie 
} from "react-icons/fa";
import API_URL from "../../api";

const DashboardHome = ({ visitorsCache }) => {
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (visitorsCache !== null) {
      setVisitors(visitorsCache);
      setLoading(false);
    } else {
      // fallback: fetch independently if cache not ready
      axios.get(`${API_URL}/api/appointments/booked`)
        .then(res => { setVisitors(res.data); setLoading(false); })
        .catch(() => setLoading(false));
    }
  }, [visitorsCache]);

  const normalizePurpose = (purpose) => {
  if (!purpose) return "Other";

  if (purpose.toLowerCase().includes("interview")) return "Interview";
  if (purpose.toLowerCase().includes("business")) return "Business Meeting";
  if (purpose.toLowerCase().includes("course")) return "Course Inquiry";
  if (purpose.toLowerCase().includes("job")) return "Job Discussion";
  if (purpose.toLowerCase().includes("client")) return "Client Visit";

  return "Other";
};

const getPurposeStats = () => {
  if (visitors.length === 0) return [];

  const purposes = [
    "Business Meeting",
    "Course Inquiry",
    "Job Discussion",
    "Client Visit",
    "Interview"
  ];

  const normalizedVisitors = visitors.map(v => normalizePurpose(v.purpose));

  let totalPercentage = 0;

  const result = purposes.map((label, index) => {
    const count = normalizedVisitors.filter(p => p === label).length;

    let percentage = Math.round((count / visitors.length) * 100);

    // For last item → fix remaining %
    if (index === purposes.length - 1) {
      percentage = 100 - totalPercentage;
    } else {
      totalPercentage += percentage;
    }

    return { label, percentage };
  });

  return result;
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
    <div className="space-y-4 md:space-y-8 animate-fadeIn overflow-x-hidden" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      
      {/* Global CSS to hide scrollbar while keeping functionality */}
      <style>{`
        ::-webkit-scrollbar { display: none; }
        * { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
      
      {/* Header Section */}
      <div className="px-1">
        <h1 className="text-xl md:text-3xl font-bold text-[#0F172A] tracking-tight">
          Dashboard <span className="text-[#E25A45]">Overview</span>
        </h1>
      </div>

      {/* Stats Cards - Grid adjusted for 2 columns on small phones */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        {stats.map((item, index) => (
          <div key={index} className={`${item.bg} border ${item.border} p-3 md:p-6 rounded-[1.2rem] md:rounded-[2rem] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group`}>
            <div className="flex justify-between items-center mb-2 md:mb-4">
              <div className={`w-8 h-8 md:w-12 md:h-12 flex items-center justify-center rounded-lg md:rounded-2xl bg-white shadow-sm text-sm md:text-xl ${item.color}`}>
                {item.icon}
              </div>
            </div>
            <p className="text-slate-500 font-bold text-[8px] md:text-xs uppercase tracking-wide truncate">{item.label}</p>
            <h2 className={`text-xl md:text-4xl font-extrabold mt-0.5 md:mt-1 ${item.color}`}>{item.count}</h2>
          </div>
        ))}
      </div>

      {/* Grid for Table and Rating Card */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 md:gap-8">
        
        {/* Recent Visitors Table (Taking 2 columns) */}
        <div className="lg:col-span-2 bg-white rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
          <div className="p-4 md:p-8 border-b border-slate-50 flex justify-between items-center">
            <h3 className="text-sm md:text-lg font-bold text-[#0F172A]">Recent History</h3>
            <button className="text-[#E25A45] text-[10px] md:text-xs font-bold flex items-center gap-2 hover:underline">
              View All <FaArrowRight />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[320px] md:min-w-0">
              <tbody className="divide-y divide-slate-50">
                {recentVisitors.map((v, index) => (
                  <tr key={index} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="pl-4 md:pl-8 py-3 md:py-5">
                      <div className="flex items-center gap-3 md:gap-4">
                        <div className="flex-shrink-0">
                          <span className="text-[#E25A45] font-black text-[7px] md:text-[10px] bg-orange-50 px-1.5 py-0.5 md:px-2 md:py-1 rounded-md border border-orange-100 uppercase tracking-tighter">
                            {`VIS-${String(visitors.indexOf(v) + 1).padStart(2, '0')}`}
                          </span>
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-[11px] md:text-sm font-black text-[#0F172A] truncate group-hover:text-[#E25A45] transition-colors">
                            {v.visitorName}
                          </span>
                          <span className="text-[8px] md:text-[9px] text-slate-400 font-bold uppercase tracking-tight truncate">
                            {v.purpose}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-2 md:px-6 py-3 md:py-5 text-[9px] md:text-[11px] font-black text-slate-600 whitespace-nowrap">
                      {v.timeIn}
                    </td>
                    <td className="pr-4 md:pr-8 py-3 md:py-5 text-right">
                      <span className={`inline-flex px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[7px] md:text-[9px] font-black uppercase tracking-widest border ${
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

        {/* Visitor Intent Rating Card */}
        <div className="lg:col-span-2 bg-white rounded-[1.5rem] md:rounded-[2.5rem] p-5 md:p-8 border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-4 md:mb-8">
              <div className="flex items-center gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-14 md:h-14 bg-[#0F172A] rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg shadow-slate-200">
                  <FaChartPie className="text-lg md:text-2xl text-[#E25A45]" />
                </div>
                <div>
                  <h3 className="text-sm md:text-xl font-bold text-[#0F172A]">Visitor Intent</h3>
                  <p className="text-[8px] md:text-xs text-slate-400 font-medium tracking-wide uppercase">Analytics</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[8px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total</p>
                <p className="text-xl md:text-3xl font-black text-[#0F172A]">{visitors.length}</p>
              </div>
            </div>

            <div className="space-y-4 md:space-y-8">
              {getPurposeStats().map((item, idx) => (
                <div key={idx} className="group">
                  <div className="flex justify-between items-center mb-1 md:mb-2">
                    <span className="text-[9px] md:text-xs font-bold text-[#0F172A] group-hover:text-[#E25A45] transition-colors uppercase tracking-wide">
                      {item.label}
                    </span>
                    <span className="text-[9px] md:text-xs font-black text-[#E25A45]">
                      {item.percentage}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 md:h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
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