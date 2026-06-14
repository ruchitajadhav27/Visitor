import React, { useState, useEffect } from "react";
import axios from "axios";
import { 
  FaSearch, FaEye, FaFilePdf, FaDownload, FaHistory, 
  FaUserTie, FaClock, FaCalendarAlt, FaTimes, FaChevronLeft, FaChevronRight
} from "react-icons/fa";
import API_URL from "../../api";

const VisitorHistory = () => {
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVisitor, setSelectedVisitor] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 5;

  const purposes = ["All", "Business Meeting", "Interview", "Course Inquiry", "Job Discussion", "Client Visit"];

  useEffect(() => {
    fetchData();
  }, []);

  const parseDateString = (dateString) => {
    if (!dateString) return null;
    const raw = String(dateString).trim();
    const direct = new Date(raw);
    if (!isNaN(direct.getTime())) return direct;
    const normalized = raw.replace(/\//g, "-").replace(/\s+/g, " ");
    const parts = normalized.split(/[- ]+/);
    if (parts.length >= 3) {
      const [p1, p2, p3] = parts;
      const candidates = [];
      if (p1.length === 4) {
        candidates.push(`${p1}-${p2}-${p3}`);
      }
      if (p3.length === 4) {
        candidates.push(`${p3}-${p2}-${p1}`);
        candidates.push(`${p3}-${p1}-${p2}`);
      }
      for (const candidate of candidates) {
        const attempt = new Date(candidate);
        if (!isNaN(attempt.getTime())) return attempt;
      }
    }
    return null;
  };

  const parseTimeString = (timeString) => {
    if (!timeString) return { hours: 0, minutes: 0 };
    const match = String(timeString).trim().match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
    if (!match) return { hours: 0, minutes: 0 };
    let [, hours, minutes, period] = match;
    hours = Number(hours);
    const mins = Number(minutes);
    if (period) {
      const ampm = period.toUpperCase();
      if (ampm === "PM" && hours < 12) hours += 12;
      if (ampm === "AM" && hours === 12) hours = 0;
    }
    return { hours, minutes: mins };
  };

  const parseObjectIdTimestamp = (id) => {
    if (!id) return null;
    const hex = String(id).trim().slice(0, 8);
    if (/^[0-9a-fA-F]{8}$/.test(hex)) {
      return new Date(parseInt(hex, 16) * 1000);
    }
    return null;
  };

  const getVisitorTimestamp = (visitor) => {
    const date = parseDateString(visitor.date)
      || parseDateString(visitor.createdAt)
      || parseDateString(visitor.updatedAt)
      || parseObjectIdTimestamp(visitor._id || visitor.id)
      || new Date(0);

    const time = parseTimeString(visitor.timeIn || visitor.time || "00:00");
    const timestamp = new Date(date);
    timestamp.setHours(time.hours, time.minutes, 0, 0);
    return isNaN(timestamp.getTime()) ? 0 : timestamp.getTime();
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/appointments/all`);
      const actualVisits = response.data
        .map((v, index) => ({ ...v, _originalOrder: index }))
        .filter(v => v.visitorName && v.visitorName.trim() !== "")
        .sort((a, b) => {
          const aTs = getVisitorTimestamp(a);
          const bTs = getVisitorTimestamp(b);
          if (aTs !== bTs) return bTs - aTs;
          return b._originalOrder - a._originalOrder;
        });
      setVisitors(actualVisits);
    } catch (error) {
      console.error("Error fetching history:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusStyles = (status) => {
    switch (status) {
      case "Approved":
        return "bg-emerald-50 text-emerald-600 border-emerald-100";
      case "Pending":
        return "bg-amber-50 text-amber-600 border-amber-100";
      case "Visited":
        return "bg-blue-50 text-blue-600 border-blue-100";
      case "Not Visited":
        return "bg-slate-100 text-slate-600 border-slate-200";
      case "Declined":
        return "bg-red-50 text-red-600 border-red-100";
      case "On-Hold":
        return "bg-purple-50 text-purple-600 border-purple-100";
      default:
        return "bg-slate-50 text-slate-500 border-slate-100";
    }
  };

  const formatVisitorId = (index, total) => `HIS-${(total - index).toString().padStart(3, '0')}`;

  const allFilteredVisitors = visitors.filter((v) => {
    const matchesTab = activeFilter === "All" || v.purpose === activeFilter;
    const searchLower = searchQuery.toLowerCase();
    return matchesTab && (
      v.visitorName?.toLowerCase().includes(searchLower) || 
      v.email?.toLowerCase().includes(searchLower)
    );
  });

  const totalPages = Math.ceil(allFilteredVisitors.length / PAGE_SIZE);
  const filteredVisitors = allFilteredVisitors.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const handlePageChange = (page) => setCurrentPage(Math.max(1, Math.min(page, totalPages)));

  // eslint-disable-next-line react-hooks/exhaustive-deps
  React.useEffect(() => { setCurrentPage(1); }, [activeFilter, searchQuery]);

  const openPdf = (base64String) => {
    try {
      const base64WithoutPrefix = base64String.includes(",") ? base64String.split(",")[1] : base64String;
      const byteCharacters = atob(base64WithoutPrefix);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/pdf' });
      const fileURL = URL.createObjectURL(blob);
      window.open(fileURL, '_blank');
    } catch (e) {
      alert("Could not open PDF preview.");
    }
  };

  const handleViewDetails = (visitor, index) => {
    setSelectedVisitor({ ...visitor, displayId: formatVisitorId(index, visitors.length) });
    setShowModal(true);
  };

  return (
    <div className="w-full max-w-full overflow-x-hidden box-border px-3 sm:px-4 md:px-6 py-4 space-y-6">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full">
        <h1 className="text-xl md:text-2xl font-bold text-[#0F172A] shrink-0">
          Visitor <span className="text-[#E25A45]">History</span>
        </h1>

        <div className="relative w-full sm:max-w-sm min-w-0">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search archive..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-[#E25A45] bg-white"
          />
        </div>
      </div>

      {/* FILTER TABS (FIXED) */}
      <div className="flex flex-wrap gap-2 w-full">
        {purposes.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={`px-4 py-2 rounded-lg text-[10px] md:text-xs font-semibold border transition-all whitespace-nowrap ${
              activeFilter === tab 
                ? "bg-[#E25A45] text-white border-[#E25A45]" 
                : "bg-white text-slate-600 border-slate-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* CONDITIONAL RENDERING FOR LOADING STATE */}
      {loading ? (
        <div className="w-full flex flex-col items-center justify-center py-20 space-y-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <div className="w-10 h-10 border-4 border-slate-200 border-t-[#E25A45] rounded-full animate-spin"></div>
          <p className="text-sm font-semibold text-slate-500 tracking-wide">Loading history logs...</p>
        </div>
      ) : (
        <>
          {/* LAPTOP VIEW */}
          <div className="hidden md:block bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left text-sm border-collapse table-auto">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-4 py-4 font-bold text-slate-700 w-[10%]">Visitor ID</th>
                  <th className="px-4 py-4 font-bold text-slate-700 w-[20%]">Visitor Info</th>
                  <th className="px-4 py-4 font-bold text-slate-700 w-[20%]">Meeting Details</th>
                  <th className="px-4 py-4 font-bold text-slate-700 w-[25%]">Timing</th>
                  <th className="px-4 py-4 font-bold text-slate-700 text-center w-[10%]">Status</th>
                  <th className="px-4 py-4 font-bold text-slate-700 text-center w-[15%]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredVisitors.map((visitor, index) => (
                  <tr key={visitor.id || index} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-4 py-5 font-bold text-[#E25A45] whitespace-nowrap">
                      {formatVisitorId(index, visitors.length)}
                    </td>

                    <td className="px-4 py-5">
                      <div className="flex flex-col min-w-0">
                        <span className="font-bold text-slate-800 truncate">
                          {visitor.visitorName}
                        </span>
                        <span className="text-[11px] text-slate-400 font-medium truncate">
                          {visitor.email || "No email provided"}
                        </span>
                      </div>
                    </td>
                    
                    <td className="px-4 py-5">
                      <div className="flex flex-col">
                        <span className="font-medium text-slate-700 leading-tight">{visitor.purpose}</span>
                        <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-tight">
                          {visitor.visitHistory || "1st Visit"}
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-5 text-xs">
                      <div className="flex flex-col gap-1 whitespace-nowrap">
                        <div className="font-semibold text-slate-700">{visitor.date}</div>
                        <div className="flex items-center gap-1 text-slate-500 font-medium">
                           <span className="text-emerald-500">In: {visitor.timeIn || "--:--"}</span>
                           <span className="text-slate-300">|</span>
                           <span className="text-red-400">Out: {visitor.timeOut || "--:--"}</span>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-5 text-center">
                      <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold border whitespace-nowrap ${getStatusStyles(visitor.status)}`}>
                        {visitor.status}
                      </span>
                    </td>

                    <td className="px-4 py-5 text-center">
                      <button 
                        onClick={() => handleViewDetails(visitor, index)} 
                        className="inline-flex items-center justify-center whitespace-nowrap px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition-all w-full max-w-[120px] mx-auto"
                      >
                        <FaEye className="mr-2 flex-shrink-0" /> 
                        <span>View Profile</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* PHONE CARD VIEW */}
          <div className="md:hidden space-y-4">
            {filteredVisitors.map((visitor, index) => (
              <div
                key={visitor.id || index}
                className="bg-white p-4 rounded-2xl border border-slate-200 shadow-md space-y-4 w-full"
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center overflow-hidden">
                      {visitor.visitorPhoto ? (
                        <img
                          src={
                            visitor.visitorPhoto.startsWith("data:image")
                              ? visitor.visitorPhoto
                              : `data:image/png;base64,${visitor.visitorPhoto}`
                          }
                          className="w-full h-full object-cover"
                          alt=""
                        />
                      ) : (
                        <span className="text-[#E25A45] font-bold text-lg">
                          {visitor.visitorName?.charAt(0)?.toUpperCase()}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-bold text-sm text-slate-800 truncate">
                        {visitor.visitorName}
                      </h3>
                      <p className="text-[10px] text-[#E25A45] font-semibold">
                        {formatVisitorId(index, visitors.length)}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`px-2 py-1 rounded-full text-[9px] font-bold border ${getStatusStyles(
                      visitor.status
                    )}`}
                  >
                    {visitor.status}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 border-t border-slate-100 pt-3">
                  <div className="min-w-0">
                    <p className="text-[8px] font-bold text-slate-400 uppercase">
                      Host
                    </p>
                    <p className="text-[10px] font-semibold text-slate-700 truncate">
                      {visitor.whomToMeet || "---"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[8px] font-bold text-slate-400 uppercase">
                      Date
                    </p>
                    <p className="text-[10px] font-semibold text-slate-700">
                      {visitor.date || "N/A"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[8px] font-bold text-slate-400 uppercase">
                      Time
                    </p>
                    <p className="text-[10px] font-bold text-emerald-600">
                      {visitor.timeIn || "--:--"}
                    </p>
                  </div>
                </div>

                <button 
                  onClick={() => handleViewDetails(visitor, index)} 
                  className="w-full py-3 rounded-xl bg-blue-50 text-blue-600 text-[12px] font-semibold 
                             flex items-center justify-center gap-2 
                             transition-all duration-200 
                             hover:bg-blue-100 active:scale-[0.98]"
                >
                  <FaEye size={14} className="opacity-80" />
                  View Profile
                </button>
              </div>
            ))}
          </div>

          {/* EMPTY STATE ARCHIVE NOTE */}
          {!loading && filteredVisitors.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200 text-slate-400 font-medium text-sm">
              No historic records matching your parameters were identified.
            </div>
          )}

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4 px-1">
              <p className="text-xs text-slate-400 font-semibold">
                Showing {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, allFilteredVisitors.length)} of {allFilteredVisitors.length}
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
        </>
      )}

      {/* MODAL */}
      {showModal && selectedVisitor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-lg rounded-[2rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-[#0F172A] p-5 flex justify-between items-center text-white shrink-0">
              <h3 className="font-bold text-xs tracking-wide uppercase">Visitor Profile</h3>
              <button onClick={() => setShowModal(false)} className="text-xl hover:text-[#E25A45] transition-colors"><FaTimes size={18}/></button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              <div className="flex items-center gap-5">
                <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-slate-100 shadow-md flex items-center justify-center shrink-0">
                  {selectedVisitor.visitorPhoto ? (
                    <img src={selectedVisitor.visitorPhoto} className="w-full h-full object-cover" alt="Profile" />
                  ) : (
                    <span className="text-3xl font-bold text-[#E25A45]">{selectedVisitor.visitorName?.charAt(0).toUpperCase()}</span>
                  )}
                </div>
                <div className="min-w-0">
                  <h4 className="text-base font-bold text-[#0F172A] truncate">{selectedVisitor.visitorName}</h4>
                  <p className="text-[10px] text-slate-400 font-medium truncate">{selectedVisitor.email}</p>
                  <span className="inline-block mt-2 px-3 py-1 bg-emerald-50 text-emerald-600 text-[9px] font-black rounded-full border border-emerald-100 uppercase">
                    {selectedVisitor.visitHistory || "History"}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-6">
                {[
                  { label: "Phone", value: selectedVisitor.phone },
                  { label: "Gender", value: selectedVisitor.gender },
                  { label: "Host", value: selectedVisitor.whomToMeet },
                  { label: "Purpose", value: selectedVisitor.purpose },
                  { label: "Date", value: selectedVisitor.date },
                  { label: "Schedule", value: `${selectedVisitor.timeIn} - ${selectedVisitor.timeOut}` },
                ].map((item, idx) => (
                  <div key={idx} className="bg-slate-50/80 p-3 rounded-xl border-l-4 border-[#E25A45]">
                    <p className="text-[9px] font-black text-[#0F172A]/40 uppercase mb-0.5">{item.label}</p>
                    <p className="text-[11px] font-bold text-slate-700 truncate">{item.value || "---"}</p>
                  </div>
                ))}
                <div className="col-span-2 bg-slate-50/80 p-3 rounded-xl border border-dashed border-slate-200">
                  <p className="text-[9px] font-black text-[#0F172A]/40 uppercase mb-1">Address</p>
                  <p className="text-[11px] font-medium text-slate-600 leading-relaxed">{selectedVisitor.address || "No address provided."}</p>
                </div>
              </div>

              {selectedVisitor.resumeFile && (
                <div className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between border border-slate-100">
                  <div className="flex items-center gap-3">
                    <FaFilePdf size={18} className="text-[#E25A45]" />
                    <span className="text-[10px] font-bold text-slate-700">RESUME.PDF</span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => openPdf(selectedVisitor.resumeFile)} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[9px] font-bold">View</button>
                    <a href={selectedVisitor.resumeFile} download={`Resume_${selectedVisitor.visitorName}.pdf`} className="px-3 py-1.5 bg-[#E25A45] text-white rounded-lg text-[9px] font-bold shadow-md flex items-center gap-1">
                      <FaDownload size={9}/> Save
                    </a>
                  </div>
                </div>
              )}
              
              <button onClick={() => setShowModal(false)} className="w-full py-3.5 bg-[#0F172A] text-white rounded-xl text-[11px] font-bold uppercase tracking-widest active:scale-[0.98] transition-all">
                Close Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VisitorHistory;