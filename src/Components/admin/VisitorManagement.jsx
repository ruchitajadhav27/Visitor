import React, { useState, useEffect } from "react";
import axios from "axios";
import { 
  FaSearch, FaChevronLeft, FaChevronRight, FaEdit, 
  FaTrashAlt, FaEye, FaTimes, FaUserCircle ,FaCheckCircle
} from "react-icons/fa";

const VisitorManagement = () => {
  const [visitors, setVisitors] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVisitor, setSelectedVisitor] = useState(null); 
  const [showModal, setShowModal] = useState(false);
  // Add these with your other state variables
const [showEditModal, setShowEditModal] = useState(false);
const [editData, setEditData] = useState({ id: "", status: "" });

// Add this list of statuses allowed for editing
const editableStatuses = ["Pending", "Approved", "On-Hold", "Declined", "Visited", "Not Visited"];

  const statuses = ["All", "Pending", "Approved", "On-Hold", "Declined", "Visited", "Not Visited"];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:8080/api/appointments/booked");
        setVisitors(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  const formatVisitorId = (index) => {
    return `VIS-${(index + 1).toString().padStart(3, '0')}`;
  };

  const filteredVisitors = visitors.filter((v, index) => {
    const matchesTab = activeFilter === "All" || v.status === activeFilter;
    const searchLower = searchQuery.toLowerCase();
    const displayId = formatVisitorId(index).toLowerCase();
    
    return matchesTab && (
      v.visitorName?.toLowerCase().includes(searchLower) || 
      displayId.includes(searchLower) ||
      v.timeIn?.toLowerCase().includes(searchLower)
    );
  });

  const getStatusStyles = (status) => {
    switch (status) {
      case "Approved": return "bg-emerald-50 text-emerald-600 border-emerald-100";
      case "Pending": return "bg-amber-50 text-amber-600 border-amber-100";
      case "Visited": return "bg-blue-50 text-blue-600 border-blue-100"; // New style
      case "Not Visited": return "bg-slate-100 text-slate-600 border-slate-200"; // New style
      case "Declined": return "bg-red-50 text-red-600 border-red-100";
      default: return "bg-slate-50 text-slate-500 border-slate-100";
    }
  };

  const handleUpdateStatus = async () => {
  try {
    // 1. Call the Backend API
    await axios.put(`http://localhost:8080/api/appointments/status/${editData.id}`, { 
      status: editData.status 
    });

    // 2. Update the local table state dynamically (so Admin sees it immediately)
    setVisitors(prevVisitors => 
      prevVisitors.map(v => v.id === editData.id ? { ...v, status: editData.status } : v)
    );

    // 3. Close modal and notify
    setShowEditModal(false);
    alert(`Status updated to ${editData.status}`);
    
  } catch (error) {
    console.error("Update failed:", error);
    alert("Failed to update status in database.");
  }
};

  const handleViewDetails = (visitor, index) => {
    let photo = null;
    if (visitor.visitorPhoto) {
      const cleanBase64 = visitor.visitorPhoto.trim().replace(/^"|"$/g, '');
      photo = cleanBase64.startsWith("data:image") ? cleanBase64 : `data:image/png;base64,${cleanBase64}`;
    }
    setSelectedVisitor({ ...visitor, displayId: formatVisitorId(index), visitorPhoto: photo });
    setShowModal(true);
  };

  return (
    <div className="space-y-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">
            Visitor <span className="text-[#E25A45]">Records</span>
          </h1>
        </div>

        <div className="relative w-full max-w-sm">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by ID or Name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border rounded-xl text-sm outline-none focus:border-[#E25A45]"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto">
        {statuses.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={`px-5 py-2 rounded-lg text-xs font-semibold border transition-all ${
              activeFilter === tab 
                ? "bg-[#E25A45] text-white border-[#E25A45]" 
                : "bg-white text-slate-600 border-slate-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 font-bold text-slate-700">Visitor ID</th>
                <th className="px-6 py-4 font-bold text-slate-700">Visitor Info</th>
                <th className="px-6 py-4 font-bold text-slate-700">Host</th>
                <th className="px-6 py-4 font-bold text-slate-700">Time In</th>
                <th className="px-6 py-4 font-bold text-slate-700">Time Out</th>
                <th className="px-6 py-4 font-bold text-slate-700 text-center">Status</th>
                <th className="px-6 py-4 font-bold text-slate-700 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredVisitors.map((visitor, index) => (
                <tr key={visitor.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-[#E25A45]">
                    {formatVisitorId(index)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-800">{visitor.visitorName}</span>
                      <span className="text-[11px] text-slate-400">{visitor.email}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-700">
                    {visitor.whomToMeet}
                  </td>
                  <td className="px-6 py-4 text-emerald-600 font-bold">
                    {visitor.timeIn || "--:--"}
                  </td>
                  <td className="px-6 py-4 text-amber-600 font-bold">
                    {visitor.timeOut || "--:--"}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${getStatusStyles(visitor.status)}`}>
                      {visitor.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button 
                        onClick={() => handleViewDetails(visitor, index)}
                        className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all">
                        <FaEye size={14}/>
                      </button>
                      {/* Replace your existing Edit button with this */}
<button 
  onClick={() => { 
    setEditData({ id: visitor.id, status: visitor.status }); 
    setShowEditModal(true); 
  }}
  className="p-2 text-slate-400 hover:text-amber-500 hover:bg-amber-50 rounded-lg transition-all"
>
  <FaEdit size={14}/>
</button>
                      <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"><FaTrashAlt size={14}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>


{/* --- STATUS EDIT MODAL (For Admin) --- */}
      {showEditModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0F172A]/40 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-sm rounded-[2rem] shadow-2xl overflow-hidden animate-in zoom-in duration-200">
            {/* Header */}
            <div className="bg-[#0F172A] p-6 text-white text-center">
              <h3 className="text-lg font-bold">Update Status</h3>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Admin Control Panel</p>
            </div>

            <div className="p-6 space-y-3">
              {editableStatuses.map((s) => (
                <button
                  key={s}
                  onClick={() => setEditData({ ...editData, status: s })}
                  className={`w-full py-3 px-4 rounded-xl text-xs font-bold transition-all border flex items-center justify-between ${
                    editData.status === s 
                      ? "bg-[#E25A45] text-white border-[#E25A45] shadow-md" 
                      : "bg-slate-50 text-slate-600 border-slate-100 hover:border-slate-300"
                  }`}
                >
                  {s}
                  {editData.status === s && <FaCheckCircle size={14} />}
                </button>
              ))}

              <div className="flex gap-3 pt-4">
                <button 
                  onClick={() => setShowEditModal(false)} 
                  className="flex-1 py-3 bg-slate-100 text-slate-500 rounded-xl text-xs font-bold hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleUpdateStatus} 
                  className="flex-1 py-3 bg-[#0F172A] text-white rounded-xl text-xs font-bold shadow-lg hover:bg-slate-800"
                >
                  Save Status
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- VISITOR DETAILS MODAL --- */}
      {showModal && selectedVisitor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-[#E25A45]">Visitor Details</h2>
               <button 
                onClick={() => setShowModal(false)}
                className="px-6 py-2.5 bg-[#0F172A] text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all">
                Close Profile
              </button>
            </div>

            <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center gap-4">
                <div className="w-32 h-32 rounded-2xl border-4 border-slate-50 overflow-hidden shadow-lg bg-white relative">
  {selectedVisitor.visitorPhoto ? (
    <img 
      src={selectedVisitor.visitorPhoto} 
      alt="Visitor" 
      className="absolute inset-0 w-full h-full object-cover"
      key={selectedVisitor.displayId} // Forces a re-render when switching visitors
      onError={(e) => {
        console.error("Browser cannot render this Base64 string.");
        e.target.src = "https://via.placeholder.com/150?text=Invalid+Image";
      }}
    />
  ) : (
    <div className="w-full h-full bg-slate-100 flex items-center justify-center">
      <FaUserCircle size={64} className="text-slate-300" />
    </div>
  )}
</div>
                <span className={`px-4 py-1 rounded-full text-[10px] font-bold border ${getStatusStyles(selectedVisitor.status)}`}>
                  {selectedVisitor.status}
                </span>
              </div>

              <div className="md:col-span-2 grid grid-cols-2 gap-y-6 gap-x-4">
                {[
                  { label: "Visitor ID", value: selectedVisitor.displayId },
                  { label: "Full Name", value: selectedVisitor.visitorName },
                  { label: "Phone", value: selectedVisitor.phone },
                  { label: "Email", value: selectedVisitor.email },
                  { label: "Gender", value: selectedVisitor.gender },
                  { label: "Whom to Meet", value: selectedVisitor.whomToMeet },
                  { label: "Purpose", value: selectedVisitor.purpose },
                  { label: "Date", value: `${selectedVisitor.day}, ${selectedVisitor.date}` },
                  { label: "Time Slot", value: `${selectedVisitor.timeIn} - ${selectedVisitor.timeOut}` },
                   { label: "Description", value: selectedVisitor.description }, // Added
  
                  { label: "Address", value: selectedVisitor.address }, // Added
 
                ].map((item, idx) => (
                  <div key={idx} className={item.label === "Address" ? "col-span-2" : ""}>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.label}</p>
                    <p className="text-sm font-semibold text-slate-700">{item.value || "---"}</p>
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