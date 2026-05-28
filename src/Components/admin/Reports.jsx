import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import {
  FaUsers, FaHourglassHalf, FaCheckCircle, FaTimesCircle,
  FaCalendarAlt, FaClock, FaDownload, FaSyncAlt, FaPhoneAlt, FaFileAlt
} from "react-icons/fa";
import API_URL from "../../api";

const statusStyle = (status) => {
  switch (status) {
    case "Approved":   return "bg-emerald-50 text-emerald-600 border-emerald-100";
    case "Pending":    return "bg-amber-50 text-amber-600 border-amber-100";
    case "Visited":    return "bg-blue-50 text-blue-600 border-blue-100";
    case "Declined":   return "bg-red-50 text-red-600 border-red-100";
    case "On-Hold":    return "bg-purple-50 text-purple-600 border-purple-100";
    default:           return "bg-slate-50 text-slate-500 border-slate-100";
  }
};

const formatWaitingTime = (timeIn) => {
  try {
    const [time, modifier] = timeIn.trim().toUpperCase().split(" ");
    let [hours, minutes] = time.split(":").map(Number);
    if (modifier === "PM" && hours !== 12) hours += 12;
    if (modifier === "AM" && hours === 12) hours = 0;
    const slotDate = new Date();
    slotDate.setHours(hours, minutes, 0, 0);
    const diff = Math.floor((Date.now() - slotDate.getTime()) / 60000);
    if (diff < 0) return `In ${Math.abs(diff)} mins`;
    if (diff === 0) return "Just now";
    return `${diff} min${diff > 1 ? "s" : ""} ago`;
  } catch { return "--"; }
};

export default function Reports() {
  const [all, setAll] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [now, setNow] = useState(new Date());
  const [activeTab, setActiveTab] = useState("queue");

  const fetchData = useCallback(() => {
    axios.get(`${API_URL}/api/appointments/all`)
      .then(res => setAll(res.data.filter(v => v.visitorName?.trim())))
      .catch(console.error);
  }, []);

  useEffect(() => {
    fetchData();
    const dataInterval = setInterval(fetchData, 30000);
    const clockInterval = setInterval(() => setNow(new Date()), 1000);
    return () => { clearInterval(dataInterval); clearInterval(clockInterval); };
  }, [fetchData]);

  const todayStr = new Date().toISOString().split("T")[0];
  const isToday = selectedDate === todayStr;

  const dayVisitors = all.filter(v => v.date === selectedDate);

  // Live queue: Approved for selected date, not yet Visited
  const liveQueue = dayVisitors
    .filter(v => v.status === "Approved")
    .sort((a, b) => (a.queuePosition || 0) - (b.queuePosition || 0));

  // Schedule: all booked for selected date sorted by time
  const schedule = dayVisitors
    .filter(v => v.status && v.status !== "")
    .sort((a, b) => a.timeIn?.localeCompare(b.timeIn));

  const stats = [
    { label: "Total", sublabel: "Visitors", value: dayVisitors.length, icon: <FaUsers />, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Waiting", sublabel: "In Queue", value: liveQueue.length, icon: <FaHourglassHalf />, color: "text-amber-500", bg: "bg-amber-50" },
    { label: "Visited", sublabel: "Completed", value: dayVisitors.filter(v => v.status === "Visited").length, icon: <FaCheckCircle />, color: "text-emerald-500", bg: "bg-emerald-50" },
    { label: "Declined", sublabel: "Rejected", value: dayVisitors.filter(v => v.status === "Declined").length, icon: <FaTimesCircle />, color: "text-red-500", bg: "bg-red-50" },
  ];

  const downloadCSV = () => {
    const headers = ["Token", "Name", "Phone", "Purpose", "Host", "Time In", "Time Out", "Status"];
    const rows = schedule.map(v => [v.tokenNumber, v.visitorName, v.phone, v.purpose, v.whomToMeet, v.timeIn, v.timeOut, v.status]);
    const csv = [headers, ...rows].map(r => r.map(c => `"${c || ""}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `report-${selectedDate}.csv`;
    a.click();
  };

  return (
    <div className="px-3 sm:px-4 md:px-6 py-4 space-y-5">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-[#0F172A]">
            Live <span className="text-[#E25A45]">Queue & Reports</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-2">
            <FaCalendarAlt size={10} />
            {isToday ? "Today" : selectedDate} &nbsp;|&nbsp;
            <FaClock size={10} />
            {now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
            {isToday && <span className="ml-1 w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block" />}
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <input
            type="date"
            value={selectedDate}
            onChange={e => setSelectedDate(e.target.value)}
            className="border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-[#E25A45] bg-white"
          />
          <button onClick={fetchData} className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all" title="Refresh">
            <FaSyncAlt size={13} className="text-slate-600" />
          </button>
          <button onClick={downloadCSV} className="flex items-center gap-2 px-4 py-2.5 bg-[#E25A45] text-white rounded-xl text-sm font-bold hover:bg-[#c94a37] transition-all">
            <FaDownload size={12} /> Export
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((s, i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex items-center gap-3">
            <div className={`p-3 rounded-xl ${s.bg} ${s.color} text-lg shrink-0`}>{s.icon}</div>
            <div>
              <p className="text-[10px] text-slate-400 font-semibold uppercase">{s.label}</p>
              <p className="text-2xl font-black text-[#0F172A] leading-tight">{s.value}</p>
              <p className="text-[10px] text-slate-400">({s.sublabel})</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-100 pb-0">
        {[
          { id: "queue", label: "🟢 Live Queue" },
          { id: "schedule", label: "📋 Schedule" },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-4 py-2 text-sm font-bold rounded-t-xl border-b-2 transition-all ${activeTab === t.id ? "border-[#E25A45] text-[#E25A45] bg-red-50" : "border-transparent text-slate-400 hover:text-slate-600"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Live Queue Tab */}
      {activeTab === "queue" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm font-bold text-slate-700">Waiting to Meet</span>
            </div>
            <span className="text-xs text-slate-400 font-medium">{liveQueue.length} in queue</span>
          </div>

          {liveQueue.length === 0 ? (
            <div className="py-14 text-center text-slate-400 text-sm">
              <FaHourglassHalf size={28} className="mx-auto mb-3 opacity-30" />
              No one in queue for {isToday ? "today" : selectedDate}
            </div>
          ) : (
            <>
              {/* Desktop */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      {["Token", "Visitor", "Purpose", "Host", "Time", "Waiting", "Status"].map(h => (
                        <th key={h} className="px-4 py-3 font-bold text-slate-600 whitespace-nowrap text-xs uppercase">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {liveQueue.map((v, i) => (
                      <tr key={i} className="hover:bg-slate-50/60 transition-colors">
                        <td className="px-4 py-4">
                          <span className="font-black text-[#E25A45] text-xs">{v.tokenNumber || `#${v.queuePosition || i + 1}`}</span>
                        </td>
                        <td className="px-4 py-4">
                          <p className="font-bold text-slate-800 text-sm">{v.visitorName}</p>
                          <p className="text-[10px] text-slate-400">{v.phone}</p>
                        </td>
                        <td className="px-4 py-4 text-slate-600 text-xs max-w-[140px] truncate">{v.purpose}</td>
                        <td className="px-4 py-4 text-slate-600 text-xs">{v.whomToMeet || "---"}</td>
                        <td className="px-4 py-4 text-xs font-semibold text-slate-700 whitespace-nowrap">{v.timeIn}</td>
                        <td className="px-4 py-4">
                          <span className="text-xs font-bold text-amber-500">{formatWaitingTime(v.timeIn)}</span>
                        </td>
                        <td className="px-4 py-4">
                          <span className={`px-2 py-1 rounded-full text-[10px] font-bold border ${statusStyle(v.status)}`}>{v.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile */}
              <div className="md:hidden divide-y divide-slate-50">
                {liveQueue.map((v, i) => (
                  <div key={i} className="p-4 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-black text-[#E25A45]">{v.tokenNumber || `#${i + 1}`}</span>
                        <p className="font-bold text-slate-800 text-sm">{v.visitorName}</p>
                        <p className="text-[10px] text-slate-400">{v.phone}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-[9px] font-bold border ${statusStyle(v.status)}`}>{v.status}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-[10px]">
                      <div><p className="text-slate-400 uppercase font-bold">Purpose</p><p className="text-slate-700 font-semibold truncate">{v.purpose}</p></div>
                      <div><p className="text-slate-400 uppercase font-bold">Host</p><p className="text-slate-700 font-semibold">{v.whomToMeet || "---"}</p></div>
                      <div><p className="text-slate-400 uppercase font-bold">Waiting</p><p className="text-amber-500 font-bold">{formatWaitingTime(v.timeIn)}</p></div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Schedule Tab */}
      {activeTab === "schedule" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
            <span className="text-sm font-bold text-slate-700">📋 Full Day Schedule</span>
            <span className="text-xs text-slate-400">{schedule.length} appointments</span>
          </div>

          {schedule.length === 0 ? (
            <div className="py-14 text-center text-slate-400 text-sm">
              <FaCalendarAlt size={28} className="mx-auto mb-3 opacity-30" />
              No appointments for {isToday ? "today" : selectedDate}
            </div>
          ) : (
            <>
              {/* Desktop */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      {["Token", "Time", "Visitor", "Purpose", "Host", "Status"].map(h => (
                        <th key={h} className="px-4 py-3 font-bold text-slate-600 whitespace-nowrap text-xs uppercase">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {schedule.map((v, i) => (
                      <tr key={i} className={`hover:bg-slate-50/60 transition-colors ${v.status === "Visited" ? "opacity-60" : ""}`}>
                        <td className="px-4 py-4 font-black text-[#E25A45] text-xs">{v.tokenNumber || "---"}</td>
                        <td className="px-4 py-4 font-semibold text-slate-700 whitespace-nowrap text-xs">{v.timeIn} - {v.timeOut}</td>
                        <td className="px-4 py-4">
                          <p className="font-bold text-slate-800 text-sm">{v.visitorName}</p>
                          <p className="text-[10px] text-slate-400">{v.email}</p>
                        </td>
                        <td className="px-4 py-4 text-slate-600 text-xs max-w-[150px] truncate">{v.purpose}</td>
                        <td className="px-4 py-4 text-slate-600 text-xs">{v.whomToMeet || "---"}</td>
                        <td className="px-4 py-4">
                          <span className={`px-2 py-1 rounded-full text-[10px] font-bold border ${statusStyle(v.status)}`}>{v.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile */}
              <div className="md:hidden divide-y divide-slate-50">
                {schedule.map((v, i) => (
                  <div key={i} className={`p-4 space-y-2 ${v.status === "Visited" ? "opacity-60" : ""}`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-[10px] font-black text-[#E25A45]">{v.tokenNumber || "---"} · {v.timeIn}</p>
                        <p className="font-bold text-slate-800 text-sm">{v.visitorName}</p>
                        <p className="text-[10px] text-slate-400">{v.purpose}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-[9px] font-bold border ${statusStyle(v.status)}`}>{v.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
