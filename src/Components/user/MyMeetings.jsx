import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { 
  FaSearch, FaChevronLeft, FaChevronRight, FaEdit, 
  FaTrashAlt, FaEye, FaClock, FaTimes, FaUser, FaPhone, 
  FaEnvelope, FaMapMarkerAlt, FaBullseye, FaUserFriends 
} from "react-icons/fa";

const MyMeetings = () => {
  const [meetings, setMeetings] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingMeeting, setEditingMeeting] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [formData, setFormData] = useState({
  visitorName: "", phone: "", email: "", address: "", 
  purpose: "", whomToMeet: "", idProof: "", visitorPhoto: "" // Add photo here
});

  const statuses = ["All", "Pending", "Approved", "Declined" ,"Visited", "Not Visited"];

  const fetchMeetings = useCallback(async () => {
    const userEmail = localStorage.getItem("userEmail");
    if (!userEmail) return setLoading(false);
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:8080/api/appointments/my-meetings`, {
        params: { email: userEmail }
      });
      setMeetings(Array.isArray(response.data) ? response.data : []);
    } catch (error) { console.error(error); } finally { setLoading(false); }
  }, []);

  const fetchSlots = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/appointments/available");
      setAvailableSlots(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => {
    fetchMeetings();
    fetchSlots();
  }, [fetchMeetings]);

  // FIX: Handles both numeric IDs and long strings to ensure "MTG-001" format
  const formatMeetingId = (id) => {
    if (!id) return "MTG-000";
    // If it's a long MongoDB-style string, we take the last 3 digits or a simple index
    const numericPart = String(id).match(/\d+/g);
    const displayId = numericPart ? numericPart.join('').slice(-3) : "001";
    return `MTG-${displayId.padStart(3, '0')}`;
  };

  // FIX: Matching status colors to your specific requirements
  const getStatusStyles = (status) => {
    switch (status) {
      case "Approved": 
        return "bg-emerald-50 text-emerald-600 border-emerald-100"; // Green
      case "Pending": 
        return "bg-amber-50 text-amber-600 border-amber-100"; // Orange/Amber
      case "Declined": 
        return "bg-red-50 text-red-600 border-red-100"; 
      case "Visited": 
      return "bg-blue-50 text-blue-600 border-blue-100"; // Added Visited Style
      case "No Visited": 
      case "Not Visited":
      return "bg-slate-50 text-slate-500 border-slate-100";
      default: 
        return "bg-slate-50 text-slate-500 border-slate-100";
    }
  };

  const handleDelete = async (meeting) => {
  // Use _id for MongoDB or id for standard JPA
  const targetId = meeting._id || meeting.id;

  if (!targetId) {
    alert("Error: Meeting ID not found.");
    return;
  }

  if (window.confirm("Are you sure you want to cancel this meeting?")) {
    try {
      // Point to your @PutMapping("/cancel/{id}")
      await axios.put(`http://localhost:8080/api/appointments/cancel/${targetId}`);
      
      alert("Meeting cancelled and slot is now available!");
      
      // REFRESH BOTH: This removes the meeting from 'My Meetings' 
      // and puts the slot back into the 'Available' list
      fetchMeetings(); 
      fetchSlots(); 
    } catch (error) {
      console.error("Cancellation failed:", error);
      alert("Failed to cancel meeting.");
    }
  }
};

 const handleEditClick = (meeting) => {
  setEditingMeeting(meeting);
  setSelectedSlot({ id: meeting.id, timeIn: meeting.timeIn, date: meeting.date });
  setFormData({ 
    visitorName: meeting.visitorName || "",
    phone: meeting.phone || "",
    email: meeting.email || "",
    address: meeting.address || "", // Capture address
    purpose: meeting.purpose || "", 
    whomToMeet: meeting.whomToMeet || "",
    idProof: meeting.idProof || "",
    visitorPhoto: meeting.visitorPhoto || "" // Capture existing photo
  });
  setShowEditModal(true);
};

const handleSaveEdit = async (e) => {
  e.preventDefault();
  const oldSlotId = editingMeeting._id || editingMeeting.id;
  
  // Logic: if user didn't pick a new slot, use the old one's ID
  const newSlotId = selectedSlot.id || oldSlotId; 

  try {
    const updatePayload = {
      ...formData, // This MUST include visitorPhoto and address
      newSlotId: newSlotId 
    };

    await axios.put(`http://localhost:8080/api/appointments/reschedule/${oldSlotId}`, updatePayload);
    
    setShowEditModal(false);
    fetchMeetings();
    fetchSlots();
    alert("Profile updated successfully!");
  } catch (error) {
    console.error("Update failed:", error);
    alert("Update failed. Check if the image size is too large for the backend.");
  }
};

  const filteredMeetings = meetings.filter((m) => {
  const meetingStatus = m.status || "Pending";
  
  // Logic to handle "Not Visited" filter which might match "No Visited" in DB
  let matchesTab = activeFilter === "All";
  if (!matchesTab) {
    if (activeFilter === "Not Visited") {
      matchesTab = meetingStatus === "Not Visited" || meetingStatus === "No Visited";
    } else {
      matchesTab = meetingStatus === activeFilter;
    }
  }

  const search = searchQuery.toLowerCase();
  const formattedId = formatMeetingId(m.id).toLowerCase();
  
  return matchesTab && (
    m.whomToMeet?.toLowerCase().includes(search) || 
    formattedId.includes(search) ||
    m.visitorName?.toLowerCase().includes(search) // Added name search for better UX
  );
});

  const inputStyle = "w-full bg-slate-50 border border-slate-200 rounded-xl px-10 py-3 text-sm outline-none focus:border-[#E25A45]";

  return (
    <div className="space-y-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#0F172A]">My <span className="text-[#E25A45]">Meetings</span></h1>
        <div className="relative w-full max-w-sm">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text" placeholder="Search by MTG-ID or Host..."
            value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border rounded-xl text-sm outline-none focus:border-[#E25A45]"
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

     {/* -------- DESKTOP TABLE (HIDDEN ON MOBILE) -------- */}
<div className="hidden md:block bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
  <div className="overflow-x-auto">
    <table className="w-full text-left text-sm">
  <thead className="bg-slate-50 border-b border-slate-100">
    <tr>
      <th className="px-6 py-4 font-bold text-slate-700">Meeting ID</th>
      {/* Visitor column removed */}
      <th className="px-6 py-4 font-bold text-slate-700">Host</th>
      <th className="px-6 py-4 font-bold text-slate-700">Date</th> {/* Added Date */}
      <th className="px-6 py-4 font-bold text-slate-700">Purpose</th> {/* Added Purpose */}
      <th className="px-6 py-4 font-bold text-slate-700">Time In</th>
      <th className="px-6 py-4 font-bold text-slate-700">Time Out</th>
      <th className="px-6 py-4 font-bold text-slate-700 text-center">Status</th>
      <th className="px-6 py-4 font-bold text-slate-700 text-center">Actions</th>
    </tr>
  </thead>

  <tbody className="divide-y divide-slate-50">
    {filteredMeetings.map((meeting) => (
      <tr key={meeting.id} className="hover:bg-slate-50/50 transition-colors">
        <td className="px-6 py-4 font-bold text-[#E25A45]">
          {formatMeetingId(meeting.id)}
        </td>
        {/* Visitor name <td> removed */}
        <td className="px-6 py-4 font-medium">{meeting.whomToMeet}</td>
        
        {/* New Date Column */}
        <td className="px-6 py-4 text-slate-600 font-medium">
          {meeting.date || "N/A"}
        </td>

        {/* New Purpose Column - includes a max-width to keep things tidy */}
        <td className="px-6 py-4 text-slate-500 italic max-w-[200px] truncate">
          {meeting.purpose || "No purpose stated"}
        </td>

        <td className="px-6 py-4 text-emerald-600 font-bold">{meeting.timeIn || "--:--"}</td>
        <td className="px-6 py-4 text-amber-600 font-bold">{meeting.timeOut || "--:--"}</td>
        
        <td className="px-6 py-4 text-center">
          <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${getStatusStyles(meeting.status || "Pending")}`}>
            {meeting.status || "Pending"}
          </span>
        </td>
        
        <td className="px-6 py-4">
          <div className="flex justify-center gap-2">
            <button onClick={() => handleEditClick(meeting)}
              className="p-2 text-slate-400 hover:text-amber-500 hover:bg-amber-50 rounded-lg">
              <FaEdit/>
            </button>

            <button onClick={() => handleDelete(meeting)}
              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg">
              <FaTrashAlt/>
            </button>
          </div>
        </td>
      </tr>
    ))}
  </tbody>
</table>
  </div>
</div>


{/* -------- MOBILE CARD VIEW (FIXED) -------- */}
<div className="block md:hidden space-y-4 px-2">
  {filteredMeetings.map((meeting) => (
    <div 
      key={meeting.id} 
      className="w-full bg-white p-3 rounded-xl border border-slate-100 shadow-sm space-y-3 overflow-hidden"
    >

      {/* HEADER */}
      <div className="flex justify-between items-start gap-2">
        
        <div className="flex items-center gap-2 min-w-0">
          
          {/* PROFILE */}
          <div className="w-10 h-10 flex-shrink-0 rounded-lg overflow-hidden border bg-slate-50 flex items-center justify-center">
            {meeting.visitorPhoto ? (
              <img src={meeting.visitorPhoto} className="w-full h-full object-cover"/>
            ) : (
              <span className="text-sm font-bold text-[#E25A45]">
                {meeting.visitorName?.charAt(0)?.toUpperCase()}
              </span>
            )}
          </div>

          {/* NAME + ID */}
          <div className="min-w-0">
            <h3 className="font-bold text-sm text-slate-800 truncate">
              {meeting.visitorName}
            </h3>
            <p className="text-[10px] font-bold text-[#E25A45]">
              {formatMeetingId(meeting.id)}
            </p>
          </div>
        </div>

        {/* STATUS */}
        <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold border whitespace-nowrap ${getStatusStyles(meeting.status)}`}>
          {meeting.status || "Pending"}
        </span>
      </div>

      {/* DETAILS */}
      <div className="grid grid-cols-2 gap-2 border-t pt-2 text-[11px]">

        <div className="min-w-0">
          <p className="text-[9px] text-slate-400 font-bold">Host</p>
          <p className="font-semibold text-slate-700 truncate">
            {meeting.whomToMeet}
          </p>
        </div>

        <div>
          <p className="text-[9px] text-slate-400 font-bold">Date</p>
          <p className="font-semibold text-slate-700">
            {meeting.date || "N/A"}
          </p>
        </div>

        <div>
          <p className="text-[9px] text-slate-400 font-bold">In</p>
          <p className="font-bold text-emerald-600">
            {meeting.timeIn || "--:--"}
          </p>
        </div>

        <div>
          <p className="text-[9px] text-slate-400 font-bold">Out</p>
          <p className="font-bold text-amber-600">
            {meeting.timeOut || "--:--"}
          </p>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="flex gap-2 pt-1">
        <button 
          onClick={() => handleEditClick(meeting)}
          className="flex-1 py-2 bg-amber-50 text-amber-600 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1"
        >
          <FaEdit /> Edit
        </button>

        <button 
          onClick={() => handleDelete(meeting)}
          className="flex-1 py-2 bg-red-50 text-red-600 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1"
        >
          <FaTrashAlt /> Delete
        </button>
      </div>

    </div>
  ))}
</div>

      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[2.5rem] shadow-2xl overflow-y-auto no-scrollbar p-8 border border-slate-100">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-slate-800">Edit Appointment <span className="text-[#E25A45]">{formatMeetingId(editingMeeting.id)}</span></h2>
              <button onClick={() => setShowEditModal(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400"><FaTimes /></button>
            </div>
            
            <form onSubmit={handleSaveEdit} className="space-y-6">
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200">
                <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2"><FaClock className="text-[#E25A45]"/> Change Time Slot</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <button type="button" className="p-3 rounded-xl font-bold text-xs bg-[#0F172A] text-white border-2 border-[#0F172A]">
                    {selectedSlot.timeIn} <br/> <span className="text-[10px] opacity-70">Current</span>
                  </button>
                  {availableSlots.map((slot) => (
                    <button key={slot.id} type="button" onClick={() => setSelectedSlot(slot)}
                      className={`p-3 rounded-xl font-bold text-xs border-2 transition-all ${selectedSlot?.id === slot.id ? "bg-[#E25A45] text-white border-[#E25A45]" : "bg-white border-slate-100"}`}
                    > {slot.timeIn} <br/> <span className="text-[10px] opacity-50">{slot.date}</span>
                    </button>
                  ))}
                </div>
              </div>

             {/* INPUT FIELDS GRID */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div className="relative"><FaUser className="absolute left-4 top-4 text-slate-400"/><input className={inputStyle} value={formData.visitorName} onChange={(e)=>setFormData({...formData, visitorName: e.target.value})} placeholder="Visitor Name"/></div>
    <div className="relative"><FaPhone className="absolute left-4 top-4 text-slate-400"/><input className={inputStyle} value={formData.phone} onChange={(e)=>setFormData({...formData, phone: e.target.value})} placeholder="Phone"/></div>
    <div className="relative"><FaEnvelope className="absolute left-4 top-4 text-slate-400"/><input className={inputStyle} value={formData.email} onChange={(e)=>setFormData({...formData, email: e.target.value})} placeholder="Email"/></div>
    <div className="relative"><FaUserFriends className="absolute left-4 top-4 text-slate-400"/><input className={inputStyle} value={formData.whomToMeet} onChange={(e)=>setFormData({...formData, whomToMeet: e.target.value})} placeholder="Whom to Meet"/></div>
    
    {/* COMPACT PHOTO FIELD - Fits in the grid like a normal input */}
    <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
      <div className="flex items-center gap-3 w-full">
        {formData.visitorPhoto ? (
          <img src={formData.visitorPhoto} className="w-10 h-10 rounded-full object-cover border-2 border-[#E25A45]" alt="User" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-400"><FaUser size={12}/></div>
        )}
        <div className="flex-1">
          <label className="block text-[10px] font-bold text-slate-400 uppercase ml-1">Update Photo</label>
          <input 
            type="file" 
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                const reader = new FileReader();
                reader.onloadend = () => setFormData({...formData, visitorPhoto: reader.result});
                reader.readAsDataURL(file);
              }
            }}
            className="text-[10px] w-full file:hidden cursor-pointer text-slate-500 font-medium"
          />
        </div>
      </div>
    </div>

    <div className="relative"><FaMapMarkerAlt className="absolute left-4 top-4 text-slate-400"/><input className={inputStyle} value={formData.address} onChange={(e)=>setFormData({...formData, address: e.target.value})} placeholder="Address"/></div>
    <div className="relative md:col-span-2"><FaBullseye className="absolute left-4 top-4 text-slate-400"/><input className={inputStyle} value={formData.purpose} onChange={(e)=>setFormData({...formData, purpose: e.target.value})} placeholder="Purpose"/></div>
  </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setShowEditModal(false)} className="flex-1 py-4 rounded-2xl border border-slate-200 text-slate-500 font-bold hover:bg-slate-50">Cancel</button>
                <button type="submit" className="flex-1 py-4 rounded-2xl bg-[#E25A45] text-white font-bold shadow-lg shadow-[#E25A45]/30 transition-all hover:scale-[1.01]">Update Appointment</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyMeetings;