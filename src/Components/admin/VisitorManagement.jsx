import React, { useState } from "react";
import { FaSearch, FaChevronLeft, FaChevronRight, FaEdit, FaTrashAlt, FaEye } from "react-icons/fa";

const VisitorManagement = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const statuses = ["All", "Pending", "Approved", "On-Hold", "Declined", "Blacklisted"];

  // Updated Sample Data with Date and Time fields
  const [visitors] = useState([
    { id: "VIS-001", name: "John Doe", email: "john@example.com", purpose: "Interview", status: "Approved", date: "09 Apr 2026", day: "Thu", timeIn: "10:00 AM", timeOut: "11:30 AM" },
    { id: "VIS-002", name: "Jane Smith", email: "jane@example.com", purpose: "Business", status: "Pending", date: "09 Apr 2026", day: "Thu", timeIn: "01:15 PM", timeOut: "02:45 PM" },
    { id: "VIS-003", name: "Mike Ross", email: "mike@example.com", purpose: "Delivery", status: "Declined", date: "08 Apr 2026", day: "Wed", timeIn: "09:00 AM", timeOut: "09:15 AM" },
    { id: "VIS-004", name: "Harvey Specter", email: "harvey@law.com", purpose: "Client Meet", status: "On-Hold", date: "08 Apr 2026", day: "Wed", timeIn: "03:30 PM", timeOut: "05:00 PM" },
    { id: "VIS-005", name: "Louis Litt", email: "louis@litt.com", purpose: "Vendor", status: "Blacklisted", date: "07 Apr 2026", day: "Tue", timeIn: "11:45 AM", timeOut: "12:30 PM" },
  ]);

  const filteredVisitors = visitors.filter((v) => {
    const matchesTab = activeFilter === "All" || v.status === activeFilter;
    const matchesSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          v.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const getStatusStyles = (status) => {
    switch (status) {
      case "Approved": return "bg-emerald-50 text-emerald-600 border-emerald-100";
      case "Pending": return "bg-amber-50 text-amber-600 border-amber-100";
      case "On-Hold": return "bg-blue-50 text-blue-600 border-blue-100";
      case "Declined": return "bg-orange-50 text-orange-600 border-orange-100";
      case "Blacklisted": return "bg-red-50 text-red-600 border-red-100";
      default: return "bg-slate-50 text-slate-500 border-slate-100";
    }
  };

  return (
    <div className="space-y-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">
             <span className="text-[#E25A45]">Visitor Records</span>
          </h1>
          <p className="text-slate-500 text-sm font-medium">Manage and track visitor entries.</p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full max-w-sm">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by ID or Name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-[#E25A45] transition-all font-medium"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {statuses.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={`px-5 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all whitespace-nowrap border ${
              activeFilter === tab 
                ? "bg-[#E25A45] text-white border-[#E25A45] shadow-md shadow-[#E25A45]/20" 
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-700 uppercase tracking-wider">Visitor ID</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-700 uppercase tracking-wider">Visitor Info</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-700 uppercase tracking-wider text-center">Day/Date</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-700 uppercase tracking-wider text-center">Time In</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-700 uppercase tracking-wider text-center">Time Out</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-700 uppercase tracking-wider">Purpose</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-700 uppercase tracking-wider text-center">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-700 uppercase tracking-wider text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredVisitors.map((visitor) => (
                <tr key={visitor.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="text-[#E25A45] font-bold text-sm tracking-tight">{visitor.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-semibold text-slate-800 text-sm">{visitor.name}</span>
                      <span className="text-[11px] text-slate-400 font-medium">{visitor.email}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-700 text-xs">{visitor.date}</span>
                      <span className="text-[10px] text-slate-400 font-semibold uppercase">{visitor.day}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">{visitor.timeIn}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-xs font-bold text-slate-600 bg-slate-50 px-2 py-1 rounded-md">{visitor.timeOut}</span>
                  </td>
                  <td className="px-6 py-4 text-slate-600 text-sm font-medium">{visitor.purpose}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${getStatusStyles(visitor.status)}`}>
                      {visitor.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-1.5">
                      <button className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all"><FaEye size={14}/></button>
                      <button className="p-2 text-slate-400 hover:text-amber-500 hover:bg-amber-50 rounded-lg transition-all"><FaEdit size={14}/></button>
                      <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"><FaTrashAlt size={14}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 flex items-center justify-between border-t border-slate-100 bg-slate-50/30">
          <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-widest">
            Results: <span className="text-[#0F172A]">{filteredVisitors.length}</span>
          </span>
          <div className="flex gap-2">
            <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-[#E25A45] hover:border-[#E25A45] transition-all"><FaChevronLeft size={10} /></button>
            <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-[#E25A45] hover:border-[#E25A45] transition-all"><FaChevronRight size={10} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisitorManagement;