import React, { useState, useEffect } from "react";
import axios from "axios";
import { 
  FaSearch, FaEye, FaTrashAlt, FaUserCircle, 
  FaFilePdf, FaDownload, FaHistory, FaMapMarkerAlt 
} from "react-icons/fa";

const VisitorHistory = () => {
  const [visitors, setVisitors] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVisitor, setSelectedVisitor] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const purposes = ["All", "Business Meeting", "Interview", "Course Inquiry", "Job Discussion", "Client Visit"];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/appointments/all");
      const actualVisits = response.data.filter(v => v.visitorName && v.visitorName.trim() !== "");
      setVisitors(actualVisits);
    } catch (error) {
      console.error("Error fetching history:", error);
    }
  };

  const formatVisitorId = (index) => `HIS-${(index + 1).toString().padStart(3, '0')}`;

  const filteredVisitors = visitors.filter((v, index) => {
    const matchesTab = activeFilter === "All" || v.purpose === activeFilter;
    const searchLower = searchQuery.toLowerCase();
    return matchesTab && (
      v.visitorName?.toLowerCase().includes(searchLower) || 
      v.email?.toLowerCase().includes(searchLower)
    );
  });

  // Add this inside your component before the 'return'
const openPdf = (base64String) => {
  try {
    // Remove metadata prefix if present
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
    console.error("Error opening PDF:", e);
    alert("Could not open PDF preview.");
  }
};

  const handleViewDetails = (visitor, index) => {
    setSelectedVisitor({ ...visitor, displayId: formatVisitorId(index) });
    setShowModal(true);
  };

  return (
    <div className="space-y-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">
            Visitor <span className="text-[#E25A45]">History</span>
          </h1>
        </div>

        <div className="relative w-full max-w-sm">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search archive..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm outline-none focus:border-[#E25A45] shadow-sm"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {purposes.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={`px-5 py-2 rounded-lg text-xs font-semibold border transition-all whitespace-nowrap ${
              activeFilter === tab 
                ? "bg-[#E25A45] text-white border-[#E25A45] shadow-md" 
                : "bg-white text-slate-600 border-slate-200 hover:border-[#E25A45]"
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
                <th className="px-6 py-4 font-bold text-slate-700">Meeting Details</th>
                <th className="px-6 py-4 font-bold text-slate-700">Timing</th>
                <th className="px-6 py-4 font-bold text-slate-700 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredVisitors.map((visitor, index) => (
                <tr key={visitor.id || visitor._id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-[#E25A45]">{formatVisitorId(index)}</td>
                  
                  {/* Visitor Info Column */}
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-800">{visitor.visitorName}</span>
                      <span className="text-[11px] text-slate-400 font-medium">{visitor.email}</span>
                    </div>
                  </td>

                  {/* Purpose & Frequency Column */}
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-semibold text-slate-700">{visitor.purpose}</span>
                      <span className="text-[10px] text-emerald-600 font-bold uppercase flex items-center gap-1 mt-0.5">
                        <FaHistory size={10}/> {visitor.visitHistory || "1st Visit"}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                       <span className="text-slate-700 font-medium">{visitor.date}</span>
                       <span className="text-[10px] text-slate-400 font-bold">{visitor.timeIn} - {visitor.timeOut}</span>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center">
                      <button 
                        onClick={() => handleViewDetails(visitor, index)}
                        className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold hover:bg-[#0F172A] hover:text-white transition-all"
                      >
                        <FaEye /> View Profile
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

     {/* --- SMALL ATTRACTIVE VIEW MODAL --- */}
      {showModal && selectedVisitor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/30 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in duration-200">
            
            {/* Modal Header */}
            <div className="bg-[#0F172A] p-5 flex justify-between items-center text-white">
              <h3 className="font-bold text-sm tracking-wide uppercase">Visitor Profile</h3>
              <button onClick={() => setShowModal(false)} className="text-xl hover:text-[#E25A45]">✕</button>
            </div>

            <div className="p-4">
              <div className="flex items-center gap-6 mb-3">
                <img 
                  src={selectedVisitor.visitorPhoto} 
                  className="w-24 h-24 rounded-2xl object-cover border-2 border-slate-100 shadow-md"
                  onError={(e) => e.target.src = "https://via.placeholder.com/100"}
                />
                <div>
                  <h4 className="text-lg font-bold text-[#0F172A]">{selectedVisitor.visitorName}</h4>
                  <p className="text-xs text-slate-400 font-medium">{selectedVisitor.email}</p>
                  <span className="inline-block mt-2 px-3 py-1 bg-emerald-50 text-emerald-600 text-[9px] font-black rounded-full border border-emerald-100 uppercase">
                    {selectedVisitor.visitHistory || "New Visitor"}
                  </span>
                </div>
              </div>

             {/* Compact Details Grid */}
<div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-6">
  {[
    { label: "Phone Number", value: selectedVisitor.phone },
    { label: "Gender", value: selectedVisitor.gender },
    { label: "Visiting Host", value: selectedVisitor.whomToMeet },
    { label: "Meeting Purpose", value: selectedVisitor.purpose },
    { label: "Date of Visit", value: selectedVisitor.date },
    { label: "Time Schedule", value: `${selectedVisitor.timeIn} - ${selectedVisitor.timeOut}` },
  ].map((item, idx) => (
    <div key={idx} className="bg-slate-50/80 p-3 rounded-xl border-l-4 border-[#E25A45] hover:bg-white hover:shadow-md transition-all duration-200">
      <p className="text-[10px] font-black text-[#0F172A]/40 uppercase tracking-tighter mb-0.5">
        {item.label}
      </p>
      <p className="text-[13px] font-bold text-slate-700">
        {item.value || "---"}
      </p>
    </div>
  ))}

  {/* Full Width Address Card */}
  <div className="col-span-2 mt-2 bg-[#0F172A]/5 p-4 rounded-2xl border border-dashed border-slate-200">
    <div className="flex items-center gap-2 mb-2">
       <div className="w-1.5 h-1.5 rounded-full bg-[#E25A45]"></div>
       <p className="text-[10px] font-black text-[#0F172A] uppercase tracking-widest">
          Address
       </p>
    </div>
    <p className="text-xs font-medium text-slate-600 leading-relaxed italic">
      {selectedVisitor.address || "No address provided in the visitor form."}
    </p>
  </div>
</div>

              {/* Resume Compact Card */}
              {selectedVisitor.resumeFile && (
                <div className="mt-8 p-4 bg-slate-50 rounded-2xl flex items-center justify-between border border-slate-100">
                  <div className="flex items-center gap-3">
                    <FaFilePdf size={20} className="text-[#E25A45]" />
                    <span className="text-[10px] font-bold text-slate-700">RESUME.PDF</span>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => openPdf(selectedVisitor.resumeFile)}
                      className="px-4 py-1.5 bg-white border border-slate-200 text-[#0F172A] rounded-lg text-[10px] font-bold hover:bg-slate-100"
                    >
                      View
                    </button>
                    <a 
                      href={selectedVisitor.resumeFile} 
                      download={`Resume_${selectedVisitor.visitorName}.pdf`}
                      className="px-4 py-1.5 bg-[#E25A45] text-white rounded-lg text-[10px] font-bold flex items-center gap-1 shadow-md"
                    >
                      <FaDownload size={10}/> Save
                    </a>
                  </div>
                </div>
              )}
              
              <button 
                onClick={() => setShowModal(false)}
                className="w-full mt-8 py-3 bg-[#0F172A] text-white rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-lg"
              >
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