import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaProjectDiagram, FaCalendarAlt, FaClock, FaUsers, FaSearch } from "react-icons/fa";
import API_URL from "../../api";

const InternalMeetings = () => {
  const [meetings, setMeetings] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  // Helper function to convert 21:14 to 09:14 PM
  const formatTime = (timeString) => {
    if (!timeString) return "";
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minutes} ${ampm}`;
  };

  useEffect(() => {
    const fetchInternalMeetings = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/internal-meetings/all`);
        setMeetings(res.data);
      } catch (err) {
        console.error("Error fetching internal meetings:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchInternalMeetings();
  }, []);

  const filteredMeetings = meetings.filter(m => 
    m.projectName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">
            Project <span className="text-[#E25A45]">Meetings Log</span>
          </h1>
          <p className="text-slate-500 text-xs mt-1">Archive of all broadcasted internal team meetings.</p>
        </div>
        <div className="relative w-full md:w-72">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search project..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm outline-none focus:border-[#E25A45] transition-all"
          />
        </div>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMeetings.length > 0 ? (
          filteredMeetings.map((meeting, index) => (
  // Using a combination of ID and Index ensures uniqueness even if ID is missing
  <div key={meeting.id || `meeting-${index}`} className="bg-white p-7 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 hover:shadow-2xl transition-all duration-300 group">
              <div className="flex items-start justify-between mb-5">
                <div className="p-3 bg-orange-50 rounded-2xl text-[#E25A45] group-hover:scale-110 transition-transform">
                  <FaProjectDiagram size={22} />
                </div>
                <span className="text-[10px] font-bold bg-slate-100 text-slate-400 px-3 py-1 rounded-full tracking-widest">
                  ID: {meeting.id?.substring(0, 8) || "N/A"}
                </span>
              </div>

              <h3 className="font-bold text-[#E25A45] text-xl mb-4 transition-colors">
                {meeting.projectName}
              </h3>

              <div className="space-y-3 mb-3">
                <div className="flex items-center gap-3 text-slate-600">
                  <FaCalendarAlt className="text-slate-400" />
                  <span className="text-sm font-semibold tracking-tight">{meeting.meetingDate}</span>
                </div>
                <div className="flex items-center gap-3 text-[#10B981]">
                  <FaClock className="text-slate-400" />
                  {/* Applied the formatTime helper here */}
                  <span className="text-sm font-bold">{formatTime(meeting.startTime)}</span>
                </div>
              </div>

              {/* Replace the Team Members section with this */}
<div className="pt-4 border-t border-slate-50">
  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
    <FaUsers size={14} className="text-[#E25A45]" /> Project Team Members
  </p>
  
  <div className="flex flex-col gap-3">
    {meeting.selectedEmployees?.map((member, idx) => (
      <div 
        key={idx} 
        className="flex items-center gap-3 bg-slate-50 p-2 rounded-2xl border border-slate-100"
      >
        {/* Profile Circle with Initials */}
        <div className="w-8 h-8 rounded-xl bg-[#E25A45] text-white flex items-center justify-center text-[10px] font-bold">
          {member.name.split(' ').map(n => n[0]).join('').toUpperCase()}
        </div>
        
        <div className="flex flex-col">
          <span className="text-[12px] font-bold text-slate-700 leading-tight">
            {member.name}
          </span>
          <span className="text-[9px] text-slate-400 font-medium italic">
            {member.email}
          </span>
        </div>
      </div>
    ))}
  </div>
</div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-24 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
            <p className="text-slate-400 font-medium text-lg">No internal meetings found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InternalMeetings;