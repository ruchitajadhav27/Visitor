import React, { useState, useEffect } from "react";
import axios from "axios";
import { 
  FaSearch, FaChevronLeft, FaChevronRight, FaEdit, 
  FaTrashAlt, FaEye, FaTimes, FaUserCircle, FaCheckCircle,
  FaUserTie, FaClock, FaIdBadge, FaCalendarAlt, FaFilePdf, FaDownload
} from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import API_URL from "../../api";


const VisitorManagement = ({ visitorsCache, setVisitorsCache }) => {
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVisitor, setSelectedVisitor] = useState(null); 
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({ id: "", status: "" });
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelDate, setCancelDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 5;

  const editableStatuses = ["Pending", "Approved", "On-Hold", "Declined", "Visited", "Not Visited"];
  const statuses = ["All", "Pending", "Approved", "On-Hold", "Declined", "Visited", "Not Visited"];

  useEffect(() => {
    if (visitorsCache !== null && visitorsCache !== undefined) {
      setVisitors(visitorsCache);
      setLoading(false);
    } else {
      const fetchData = async () => {
        try {
          setLoading(true);
          const response = await axios.get(`${API_URL}/api/appointments/booked`);
          setVisitors(response.data);
          if (setVisitorsCache) setVisitorsCache(response.data);
        } catch (error) {
          console.error("Error fetching data:", error);
          toast.error("Failed to load visitor records.");
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }
  }, [visitorsCache]);

  const allFilteredVisitors = [...visitors]
    .map((v, index) => ({
      ...v,
      // Assign its absolute VIS ID sequentially based on its creation index 
      displayId: `VIS-${(index + 1).toString().padStart(3, '0')}`
    }))
    .reverse()
    .filter((v) => {
      const matchesTab = activeFilter === "All" || v.status === activeFilter;
      const searchLower = searchQuery.toLowerCase();
      const searchId = v.displayId.toLowerCase();
      return matchesTab && (
        v.visitorName?.toLowerCase().includes(searchLower) || 
        searchId.includes(searchLower) ||
        v.timeIn?.toLowerCase().includes(searchLower)
      );
    });

  const totalPages = Math.ceil(allFilteredVisitors.length / PAGE_SIZE);
  const filteredVisitors = allFilteredVisitors.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handlePageChange = (page) => setCurrentPage(Math.max(1, Math.min(page, totalPages)));

  // Reset to page 1 when filter or search changes
  React.useEffect(() => { setCurrentPage(1); }, [activeFilter, searchQuery]);

  const getStatusStyles = (status) => {
    switch (status) {
      case "Approved": return "bg-emerald-50 text-emerald-600 border-emerald-100";
      case "Pending": return "bg-amber-50 text-amber-600 border-amber-100";
      case "Visited": return "bg-blue-50 text-blue-600 border-blue-100";
      case "Not Visited": return "bg-slate-100 text-slate-600 border-slate-200";
      case "Declined": return "bg-red-50 text-red-600 border-red-100";
      default: return "bg-slate-50 text-slate-500 border-slate-100";
    }
  };

  const handleUpdateStatus = async () => {
    const updateToast = toast.loading(`Updating status to ${editData.status}...`);

    try {
      await axios.put(`${API_URL}/api/appointments/status/${editData.id}`, { 
        status: editData.status 
      });

      setVisitors(prev => prev.map(v => v.id === editData.id ? { ...v, status: editData.status } : v));
      setShowEditModal(false);
      toast.success(`Status updated to ${editData.status}`, { id: updateToast });
    } catch (error) {
      toast.error("Failed to update status.", { id: updateToast });
    }
  };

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

  const handleViewDetails = async (visitor) => {
    try {
      const id = visitor.id || visitor._id;
      const res = await axios.get(`${API_URL}/api/appointments/detail/${id}`);
      const full = res.data;
      let photo = null;
      if (full.visitorPhoto) {
        const cleanBase64 = full.visitorPhoto.trim().replace(/^"|"$/g, '');
        photo = cleanBase64.startsWith("data:image") ? cleanBase64 : `data:image/png;base64,${cleanBase64}`;
      }
      setSelectedVisitor({ ...full, displayId: visitor.displayId, visitorPhoto: photo });
      setShowModal(true);
    } catch (err) {
      console.error("Detail fetch failed:", err);
      setSelectedVisitor({ ...visitor });
      setShowModal(true);
    }
  };

  const handleCancelByDate = async () => {
    if (!cancelDate) return;
    const targeted = visitors.filter(
      (v) => v.date?.startsWith(cancelDate) && (v.status === "Approved" || v.status === "Pending")
    );
    if (targeted.length === 0) {
      toast.error("No active meetings found for selected date.");
      return;
    }
    const loadingToast = toast.loading(`Cancelling ${targeted.length} meeting(s)...`);
    try {
      await Promise.all(
        targeted.map((v) =>
          axios.put(`${API_URL}/api/appointments/status/${v.id || v._id}`, { status: "Declined" })
        )
      );
      setVisitors((prev) =>
        prev.map((v) =>
          targeted.find((m) => (m.id || m._id) === (v.id || v._id)) ? { ...v, status: "Declined" } : v
        )
      );
      toast.success(`${targeted.length} meeting(s) cancelled.`, { id: loadingToast });
      setShowCancelModal(false);
      setCancelDate("");
    } catch (err) {
      toast.error("Failed to cancel some meetings.", { id: loadingToast });
    }
  };

  const handleDeleteVisitor = (id) => {
    toast((t) => (
      <div className="flex flex-col gap-3 p-1">
        <p className="text-xs font-semibold text-white">
          Are you sure you want to delete this visitor record?
        </p>
        <div className="flex justify-end gap-2">
          <button 
            onClick={() => toast.dismiss(t.id)}
            className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-[11px] font-bold transition"
          >
            Cancel
          </button>
          <button 
            onClick={async () => {
              toast.loading("Deleting record...", { id: t.id });
              try {
                await axios.delete(`${API_URL}/api/appointments/${id}`);
                setVisitors((prev) => prev.filter((visitor) => visitor.id !== id));
                toast.success("Record deleted successfully from database", { id: t.id });
              } catch (error) {
                console.error("Error deleting data:", error);
                toast.error("Failed to delete record.", { id: t.id });
              }
            }}
            className="px-3 py-1.5 bg-[#E25A45] hover:opacity-90 text-white rounded-lg text-[11px] font-bold transition"
          >
            Delete
          </button>
        </div>
      </div>
    ), {
      duration: 1000,
      position: "top-right",
    });
  };

  return (
    <div className="p-4 md:p-0 md:space-y-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      <Toaster 
        position="top-right"
        reverseOrder={false}
        gutter={12}
        toastOptions={{
          style: {
            marginRight: '-10px',
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: '600',
            fontSize: '14px',
            borderRadius: '16px 0px 0px 16px',
            background: '#0F172A',
            color: '#fff',
            padding: '20px',
            boxShadow: '-10px 0px 30px rgba(0,0,0,0.2)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRight: 'none',
          },
        }} 
      />

      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-lg md:text-2xl font-bold text-[#0F172A]">
            Visitor <span className="text-[#E25A45]">Records</span>
          </h1>
        </div>
        <button
          onClick={() => setShowCancelModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-orange-50 text-[#E25A45] hover:bg-[#E25A45] hover:text-white border border-[#E25A45]/30 hover:border-[#E25A45] rounded-xl text-xs font-bold transition-all whitespace-nowrap"
        >
          <span>🚫</span>
          <span className="hidden sm:inline">Cancel Meetings by Date</span>
          <span className="sm:hidden">Cancel Meeting by Date</span>
        </button>

        <div className="relative w-full lg:max-w-sm">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by ID or Name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 md:py-3 border border-slate-200 rounded-xl text-sm outline-none focus:border-[#E25A45]"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="grid grid-cols-3 md:flex gap-2 mb-6">
        {statuses.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={`px-2 py-2 md:px-5 md:py-2 rounded-lg text-[10px] md:text-xs font-semibold border transition-all truncate ${
              activeFilter === tab 
                ? "bg-[#E25A45] text-white border-[#E25A45]" 
                : "bg-white text-slate-600 border-slate-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* --- CONDITIONAL LOADING AND CONTENT RENDERING --- */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <div className="w-10 h-10 border-4 border-slate-200 border-t-[#E25A45] rounded-full animate-spin"></div>
          <p className="mt-4 text-sm font-semibold text-slate-500 animate-pulse">
            Fetching visitor logs...
          </p>
        </div>
      ) : filteredVisitors.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-sm font-medium text-slate-400">No records match your criteria.</p>
        </div>
      ) : (
        <>
          {/* --- LAPTOP TABLE VIEW --- */}
          <div className="hidden md:block bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4 font-bold text-slate-700">Visitor ID</th>
                    <th className="px-6 py-4 font-bold text-slate-700">Visitor Info</th>
                    <th className="px-6 py-4 font-bold text-slate-700">Meeting Details</th>
                    <th className="px-6 py-4 font-bold text-slate-700">Timing</th>
                    <th className="px-6 py-4 font-bold text-slate-700 text-center">Status</th>
                    <th className="px-6 py-4 font-bold text-slate-700 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredVisitors.map((visitor) => (
                    <tr key={visitor.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-bold text-[#E25A45]">
                        {visitor.displayId}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-medium text-slate-800">{visitor.visitorName}</span>
                          <span className="text-[11px] text-slate-400">{visitor.email || "N/A"}</span>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-medium text-slate-700">{visitor.whomToMeet}</span>
                          <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-tight">
                            {visitor.visitHistory || "1st Visit"}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-700 text-xs mb-1">{visitor.date}</span>
                          <div className="flex items-center gap-2 text-[11px]">
                            <span className="text-emerald-600 font-bold">In: {visitor.timeIn || "--:--"}</span>
                            <span className="text-slate-300">|</span>
                            <span className="text-amber-600 font-bold">Out: {visitor.timeOut || "--:--"}</span>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${getStatusStyles(visitor.status)}`}>
                          {visitor.status}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button onClick={() => handleViewDetails(visitor)} className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all">
                            <FaEye size={14}/>
                          </button>
                          <button onClick={() => { setEditData({ id: visitor.id, status: visitor.status }); setShowEditModal(true); }} className="p-2 text-slate-400 hover:text-amber-500 hover:bg-amber-50 rounded-lg transition-all">
                            <FaEdit size={14}/>
                          </button>
                          <button 
                            onClick={() => handleDeleteVisitor(visitor.id)} 
                            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          >
                            <FaTrashAlt size={14}/>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* --- PAGINATION --- */}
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

      {/* --- PHONE CARD VIEW --- */}
          <div className="md:hidden space-y-4">
            {filteredVisitors.map((visitor) => (
              <div key={visitor.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-100 shadow-sm flex items-center justify-center bg-slate-50">
                      {visitor.visitorPhoto ? (
                        <img 
                          src={visitor.visitorPhoto.trim().replace(/^"|"$/g, '').startsWith("data:image") 
                            ? visitor.visitorPhoto.trim().replace(/^"|"$/g, '') 
                            : `data:image/png;base64,${visitor.visitorPhoto.trim().replace(/^"|"$/g, '')}`} 
                          alt="Visitor" 
                          className="w-full h-full object-cover" 
                        />
                      ) : (
                        <span className="text-lg font-bold text-[#E25A45]">
                          {visitor.visitorName ? visitor.visitorName.charAt(0).toUpperCase() : "?"}
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 text-sm">{visitor.visitorName}</h3>
                      <p className="text-[10px] font-bold text-[#E25A45]">{visitor.displayId}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-lg text-[9px] font-bold border ${getStatusStyles(visitor.status)}`}>
                    {visitor.status}
                  </span>
                </div>

                {/* INFO GRID */}
                <div className="grid grid-cols-3 gap-2 border-t border-slate-50 pt-3">
                  <div>
                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Host</p>
                    <p className="text-[10px] font-semibold text-slate-700 flex items-center gap-1 mt-0.5 truncate">
                      <FaUserTie className="text-slate-400" size={8}/> {visitor.whomToMeet}
                    </p>
                  </div>
                  <div>
                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Date</p>
                    <p className="text-[10px] font-semibold text-slate-700 flex items-center gap-1 mt-0.5">
                      <FaCalendarAlt className="text-slate-400" size={8}/> {visitor.date || "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Time</p>
                    <p className="text-[10px] font-bold text-emerald-600 flex items-center gap-1 mt-0.5">
                      <FaClock size={8}/> {visitor.timeIn || "--:--"}
                    </p>
                  </div>
                </div>

                {/* --- PHONE CARD RESUME ATTACHMENT SECTION --- */}
                {visitor.resumeFile && (
                  <div className="p-2.5 bg-slate-50 rounded-xl flex items-center justify-between border border-slate-100/70">
                    <div className="flex items-center gap-2 min-w-0">
                      <FaFilePdf size={14} className="text-[#E25A45] shrink-0" />
                      <span className="text-[9px] font-bold text-slate-600 truncate uppercase">
                        {visitor.visitorName ? `${visitor.visitorName}_Resume.pdf` : "RESUME.PDF"}
                      </span>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      <button 
                        onClick={() => openPdf(visitor.resumeFile)} 
                        className="px-2.5 py-1 bg-white border border-slate-200 rounded-md text-[8px] font-bold text-slate-700 active:bg-slate-50 transition"
                      >
                        View
                      </button>
                      <a 
                        href={visitor.resumeFile} 
                        download={`Resume_${visitor.visitorName || "Visitor"}.pdf`} 
                        className="px-2.5 py-1 bg-[#E25A45] text-white rounded-md text-[8px] font-bold flex items-center gap-1 shadow-sm active:opacity-90 transition"
                      >
                        <FaDownload size={7}/> Save
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex gap-2 pt-1">
                  <button onClick={() => handleViewDetails(visitor)} className="flex-1 py-2 bg-blue-50 text-blue-600 rounded-xl text-[11px] font-bold flex items-center justify-center gap-2"><FaEye /> View</button>
                  <button onClick={() => { setEditData({ id: visitor.id, status: visitor.status }); setShowEditModal(true); }} className="flex-1 py-2 bg-amber-50 text-amber-600 rounded-xl text-[11px] font-bold flex items-center justify-center gap-2"><FaEdit /> Edit</button>
                  <button 
                    onClick={() => handleDeleteVisitor(visitor.id)} 
                    className="px-3 bg-red-50 text-red-500 rounded-xl"
                  >
                    <FaTrashAlt size={14}/>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* --- CANCEL BY DATE MODAL --- */}
      {showCancelModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0F172A]/50 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-[#0F172A] py-5 px-6 text-white">
              <h3 className="text-base font-bold">🚫 Cancel Meetings by Date</h3>
              <p className="text-[11px] text-slate-400 mt-1">All Approved & Pending meetings on selected date will be Declined.</p>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-[10px] font-black uppercase text-slate-400 mb-2">Select Date</label>
                <div className="relative">
                  <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="date"
                    value={cancelDate}
                    onChange={(e) => setCancelDate(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold outline-none focus:border-red-400"
                  />
                </div>
                {cancelDate && (
                  <p className="text-[11px] text-slate-500 mt-2 font-medium">
                    {visitors.filter((v) => v.date?.startsWith(cancelDate) && (v.status === "Approved" || v.status === "Pending")).length} active meeting(s) found
                  </p>
                )}
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => { setShowCancelModal(false); setCancelDate(""); }}
                  className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-200 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCancelByDate}
                  disabled={!cancelDate}
                  className="flex-1 py-3 bg-red-500 text-white rounded-xl text-sm font-bold hover:bg-red-600 transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Confirm Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- STATUS EDIT MODAL --- */}
      {showEditModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0F172A]/40 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-[340px] rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-[#0F172A] py-5 text-center text-white">
              <h3 className="text-lg font-bold">Update Status</h3>
            </div>

            <div className="p-5 space-y-3">
              {editableStatuses.map((s) => (
                <button
                  key={s}
                  onClick={() => setEditData({ ...editData, status: s })}
                  className={`w-full py-3 px-4 rounded-xl text-sm font-semibold transition-all border flex items-center justify-between ${
                    editData.status === s
                      ? "bg-[#E25A45] text-white border-[#E25A45]"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {s}
                  {editData.status === s && <FaCheckCircle size={14} />}
                </button>
              ))}

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-200 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateStatus}
                  className="flex-1 py-3 bg-[#0F172A] text-white rounded-xl text-sm font-semibold hover:opacity-90 transition"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- VISITOR DETAILS MODAL --- */}
      {showModal && selectedVisitor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-lg rounded-[2rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-[#0F172A] p-5 flex justify-between items-center text-white shrink-0">
              <h3 className="font-bold text-xs tracking-wide uppercase">Visitor Profile</h3>
              <button onClick={() => setShowModal(false)} className="text-xl hover:text-[#E25A45] transition-colors"><FaTimes size={18}/></button>
            </div>

            <div className="p-6 overflow-y-auto no-scrollbar space-y-6">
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
                  { label: "Visitor ID", value: selectedVisitor.displayId },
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

              {(() => {
                const rf = selectedVisitor.resumeFile;
                const hasReal = rf && rf !== "HAS_RESUME";
                const hasSentinel = !hasReal && selectedVisitor.hasResumeFile;
                if (hasReal) return (
                  <div className="border border-slate-200 rounded-2xl overflow-hidden">
                    <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200">
                      <p className="text-[9px] font-black text-[#0F172A]/40 uppercase tracking-wider">Resume / CV</p>
                    </div>
                    <div className="p-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center shrink-0 border border-red-100">
                          <FaFilePdf size={18} className="text-[#E25A45]" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold text-slate-800 truncate">
                            {selectedVisitor.visitorName ? `${selectedVisitor.visitorName}_Resume.pdf` : "Resume.pdf"}
                          </p>
                          <p className="text-[9px] text-slate-400 font-medium">PDF Document</p>
                        </div>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <button
                          onClick={() => openPdf(rf)}
                          className="flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 text-slate-600 rounded-xl text-[10px] font-bold transition-all"
                        >
                          <FaEye size={10} /> View
                        </button>
                        <a
                          href={rf}
                          download={`Resume_${selectedVisitor.visitorName || "Visitor"}.pdf`}
                          className="flex items-center gap-1.5 px-3 py-2 bg-[#E25A45] hover:bg-[#d14d3a] text-white rounded-xl text-[10px] font-bold transition-all shadow-sm"
                        >
                          <FaDownload size={10} /> Download
                        </a>
                      </div>
                    </div>
                  </div>
                );
                if (hasSentinel) return (
                  <div className="border border-amber-100 bg-amber-50 rounded-2xl p-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center shrink-0">
                      <FaFilePdf size={16} className="text-amber-500" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-amber-700">Resume attached — reopen to load</p>
                      <p className="text-[9px] text-amber-400">Click View again to fetch full data</p>
                    </div>
                  </div>
                );
                return (
                  <div className="border border-dashed border-slate-200 rounded-2xl p-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0">
                      <FaFilePdf size={16} className="text-slate-300" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400">No Resume Attached</p>
                      <p className="text-[9px] text-slate-300">Visitor did not upload a resume</p>
                    </div>
                  </div>
                );
              })()}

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

export default VisitorManagement;