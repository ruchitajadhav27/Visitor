import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaProjectDiagram, FaCalendarAlt, FaClock, FaUsers, FaSearch, FaTrashAlt, FaEraser, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import API_URL from "../../api";

const InternalMeetings = () => {
  const [meetings, setMeetings] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 5;

  // Helper function to convert 21:14 to 09:14 PM
  const formatTime = (timeString) => {
    if (!timeString) return "";
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minutes} ${ampm}`;
  };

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

  useEffect(() => {
    fetchInternalMeetings();
  }, []);

  // Single Meeting Delete Handler with Bulletproof ID Fallbacks
  const handleDeleteMeeting = (meeting, index) => {
    // Check all variations of where the MongoDB ID string could live
    const actualId = meeting.id || meeting._id; 
    
    if (!actualId) {
      toast.error("Critical: Meeting ID missing from database record.");
      return;
    }
    
    toast((t) => (
      <div className="flex flex-col gap-3">
        <p className="text-sm font-semibold text-white">
          Are you sure you want to delete this meeting log?
        </p>
        <div className="flex justify-end gap-2">
          <button
            onClick={() => toast.dismiss(t.id)}
            className="px-3 py-1 text-[10px] uppercase font-bold text-slate-400 hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={async () => {
              toast.dismiss(t.id);
              const deletingToast = toast.loading("Deleting meeting log...");
              try {
                // Call backend API with confirmed string key
                await axios.delete(`${API_URL}/api/internal-meetings/${actualId}`);
                
                // ✅ FIXED: Filter out the record using only its unique database ID string
                setMeetings((prev) => prev.filter((m) => {
                  const mId = m.id || m._id;
                  return mId !== actualId;
                }));
                
                toast.success("Meeting log removed successfully.", { id: deletingToast });
              } catch (error) {
                toast.error("Error deleting meeting log.", { id: deletingToast });
                console.error("Delete error:", error);
              }
            }}
            className="px-3 py-1 bg-red-500 text-[10px] uppercase font-bold text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    ), {
      duration: 5000,
      position: 'top-center',
      style: {
        background: '#0F172A',
        minWidth: '300px',
        fontFamily: "'Montserrat', sans-serif",
      },
    });
  };

  // Clear All Meetings Handler
  const handleClearAllMeetings = () => {
    if (meetings.length === 0) {
      toast.error("No meetings available to clear.");
      return;
    }

    toast((t) => (
      <div className="flex flex-col gap-3">
        <p className="text-sm font-semibold text-white">
          ⚠️ WARNING: Are you sure you want to clear ALL meeting logs? This cannot be undone.
        </p>
        <div className="flex justify-end gap-2">
          <button
            onClick={() => toast.dismiss(t.id)}
            className="px-3 py-1 text-[10px] uppercase font-bold text-slate-400 hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={async () => {
              toast.dismiss(t.id);
              const clearingToast = toast.loading("Clearing all records...");
              try {
                await axios.delete(`${API_URL}/api/internal-meetings/clear-all`);
                setMeetings([]);
                toast.success("All meeting logs cleared successfully.", { id: clearingToast });
              } catch (error) {
                toast.error("Error clearing logs from server.", { id: clearingToast });
                console.error("Clear all error:", error);
              }
            }}
            className="px-3 py-1 bg-red-600 text-[10px] uppercase font-bold text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Clear All
          </button>
        </div>
      </div>
    ), {
      duration: 6000,
      position: 'top-center',
      style: {
        background: '#0F172A',
        minWidth: '320px',
        fontFamily: "'Montserrat', sans-serif",
      },
    });
  };

  const allFilteredMeetings = meetings
    .filter(m => m.projectName?.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      const idA = a.id || a._id || "";
      const idB = b.id || b._id || "";
      return idB.localeCompare(idA);
    });

  const totalPages = Math.ceil(allFilteredMeetings.length / PAGE_SIZE);
  const filteredMeetings = allFilteredMeetings.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const handlePageChange = (page) => setCurrentPage(Math.max(1, Math.min(page, totalPages)));

  // eslint-disable-next-line react-hooks/exhaustive-deps
  React.useEffect(() => { setCurrentPage(1); }, [searchQuery]);

  return (
    <div className="space-y-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: '600',
            fontSize: '14px',
            background: '#0F172A',
            color: '#fff',
            borderRadius: '12px',
          },
        }} 
      />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-50/40 p-4 rounded-[2rem] border border-slate-100/80">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">
            Project <span className="text-[#E25A45]">Meetings Log</span>
          </h1>
          <p className="text-slate-500 text-xs mt-1">Archive of all broadcasted internal team meetings.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <div className="relative w-full sm:w-64 md:w-72">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search project..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm outline-none focus:border-[#E25A45] transition-all"
            />
          </div>
          
          <button
            onClick={handleClearAllMeetings}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 bg-white border border-red-100 text-red-500 hover:text-white hover:bg-red-500 rounded-2xl text-xs font-bold uppercase tracking-wider shadow-sm transition-all duration-200 active:scale-95 group"
            title="Clear all records"
          >
            <FaEraser size={14} className="text-red-400 group-hover:text-white transition-colors" />
            Clear All
          </button>
        </div>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMeetings.length > 0 ? (
          filteredMeetings.map((meeting, index) => {
            const displayId = meeting.id || meeting._id;
            return (
              <div key={displayId || `meeting-${index}`} className="bg-white p-7 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 hover:shadow-2xl transition-all duration-300 group relative">
                
                <div className="flex items-start justify-between mb-5">
                  <div className="p-3 bg-orange-50 rounded-2xl text-[#E25A45] group-hover:scale-110 transition-transform">
                    <FaProjectDiagram size={22} />
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold bg-slate-100 text-slate-400 px-3 py-1 rounded-full tracking-widest">
                      ID: {displayId ? displayId.substring(0, 8) : "N/A"}
                    </span>
                    
                    <button
                      onClick={() => handleDeleteMeeting(meeting, index)}
                      className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 border border-transparent hover:border-red-100 rounded-xl transition-all duration-200"
                      title="Delete this log"
                    >
                      <FaTrashAlt size={13} />
                    </button>
                  </div>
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
                    <span className="text-sm font-bold">{formatTime(meeting.startTime)}</span>
                  </div>
                </div>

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
                        <div className="w-8 h-8 rounded-xl bg-[#E25A45] text-white flex items-center justify-center text-[10px] font-bold">
                          {member.name ? member.name.split(' ').map(n => n[0]).join('').toUpperCase() : "??"}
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
            );
          })
        ) : (
          <div className="col-span-full py-24 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
            <p className="text-slate-400 font-medium text-lg">No internal meetings found.</p>
          </div>
        )}
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 px-1">
          <p className="text-xs text-slate-400 font-semibold">
            Showing {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, allFilteredMeetings.length)} of {allFilteredMeetings.length}
          </p>
          <div className="flex items-center gap-2">
            <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}
              className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-30">
              <FaChevronLeft size={12}/>
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => handlePageChange(p)}
                className={`w-8 h-8 rounded-lg text-xs font-bold border transition-all ${
                  p === currentPage ? "bg-[#E25A45] text-white border-[#E25A45]" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}>{p}</button>
            ))}
            <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-30">
              <FaChevronRight size={12}/>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InternalMeetings;