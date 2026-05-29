import React, { useState, useEffect } from "react";
import axios from "axios";
import { 
  FaSearch, FaChevronLeft, FaChevronRight, FaEdit, 
  FaTrashAlt, FaEye, FaTimes, FaUserCircle, FaCheckCircle,
  FaUserTie, FaClock, FaIdBadge, FaCalendarAlt
} from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import API_URL from "../../api";


const VisitorManagement = () => {
  const [visitors, setVisitors] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVisitor, setSelectedVisitor] = useState(null); 
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({ id: "", status: "" });
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelDate, setCancelDate] = useState("");

  const editableStatuses = ["Pending", "Approved", "On-Hold", "Declined", "Visited", "Not Visited"];
  const statuses = ["All", "Pending", "Approved", "On-Hold", "Declined", "Visited", "Not Visited"];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/appointments/booked`);
        setVisitors(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  const filteredVisitors = [...visitors]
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

  const handleViewDetails = (visitor) => {
    let photo = null;
    if (visitor.visitorPhoto) {
      const cleanBase64 = visitor.visitorPhoto.trim().replace(/^"|"$/g, '');
      photo = cleanBase64.startsWith("data:image") ? cleanBase64 : `data:image/png;base64,${cleanBase64}`;
    }
    setSelectedVisitor({ ...visitor, visitorPhoto: photo });
    setShowModal(true);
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
              // Convert this toast layout block into a processing loader state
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
          <span className="sm:hidden">Cancel by Date</span>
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 md:p-6 border-b border-slate-100 sticky top-0 bg-white z-10">
              <h2 className="text-lg md:text-xl font-bold text-[#E25A45]">Visitor Details</h2>
              <button onClick={() => setShowModal(false)} className="px-4 py-2 md:px-6 md:py-2.5 bg-[#0F172A] text-white rounded-xl text-xs md:text-sm font-bold">Close</button>
            </div>
            <div className="p-5 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              <div className="flex flex-col items-center gap-3">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl border-4 border-slate-50 overflow-hidden shadow-lg bg-white relative">
                  {selectedVisitor.visitorPhoto ? (
                    <img src={selectedVisitor.visitorPhoto} alt="Visitor" className="absolute inset-0 w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-300">
                      <span className="text-3xl font-bold text-[#E25A45]">{selectedVisitor.visitorName?.charAt(0).toUpperCase()}</span>
                    </div>
                  )}
                </div>
                <span className={`px-4 py-1 rounded-full text-[10px] font-bold border ${getStatusStyles(selectedVisitor.status)}`}>
                  {selectedVisitor.status}
                </span>
              </div>
              <div className="md:col-span-2 grid grid-cols-2 gap-y-4 md:gap-y-6 gap-x-4">
                {[
                  { label: "Visitor ID", value: selectedVisitor.displayId },
                  { label: "Full Name", value: selectedVisitor.visitorName },
                  { label: "Phone", value: selectedVisitor.phone },
                  { label: "Email", value: selectedVisitor.email },
                  { label: "Whom to Meet", value: selectedVisitor.whomToMeet },
                  { label: "Purpose", value: selectedVisitor.purpose },
                  { label: "Date", value: selectedVisitor.date },
                  { label: "Time Slot", value: `${selectedVisitor.timeIn} - ${selectedVisitor.timeOut}` },
                  { label: "Address", value: selectedVisitor.address, full: true },
                ].map((item, idx) => (
                  <div key={idx} className={`${item.full ? "col-span-2" : "col-span-1"} min-w-0`}>
                    <p className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">{item.label}</p>
                    <p className="text-xs md:text-sm font-semibold text-slate-700 break-words leading-tight">{item.value || "---"}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VisitorManagement;