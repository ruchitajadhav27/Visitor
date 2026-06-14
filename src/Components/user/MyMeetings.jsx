import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import axios from "axios";
import { useLocation } from 'react-router-dom';
import { 
  FaSearch, FaChevronLeft, FaChevronRight, FaEdit, 
  FaTrashAlt, FaEye, FaClock, FaTimes, FaUser, FaPhone, 
  FaEnvelope, FaMapMarkerAlt, FaBullseye, FaUserFriends 
} from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import API_URL from "../../api";
import useWebPush from "../../useWebPush"; 

const MyMeetings = ({ meetingsCache, setMeetingsCache }) => {
  useWebPush();
  const [meetings, setMeetings] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 5;
  
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingMeeting, setEditingMeeting] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [formData, setFormData] = useState({
    visitorName: "", phone: "", email: "", address: "", 
    purpose: "", whomToMeet: "", idProof: "", visitorPhoto: ""
  });

  // Audio Context Ref to avoid multiple instances & memory leaks
  const buzzerAudioRef = useRef(null);
  const isAudioUnlockedRef = useRef(false);

  const statuses = ["All", "Pending", "Approved", "Declined" ,"Visited", "Not Visited"];

  const fetchMeetings = useCallback(async (showSpinner = true) => {
    const userEmail = localStorage.getItem("userEmail");
    if (!userEmail) return setLoading(false);
    try {
      if (showSpinner) setLoading(true);
      const response = await axios.get(`${API_URL}/api/appointments/my-meetings`, {
        params: { email: userEmail }
      });
      const data = Array.isArray(response.data) ? response.data : [];
      setMeetings(data);
      if (setMeetingsCache) setMeetingsCache(data);
    } catch (error) { 
      console.error(error); 
    } finally { 
      setLoading(false); 
    }
  }, [setMeetingsCache]);

  const fetchSlots = useCallback(async () => {
    try {
      const res = await axios.get(`${API_URL}/api/appointments/available`);
      setAvailableSlots(res.data);
    } catch (err) { console.error(err); }
  }, []);

  useEffect(() => {
    if (meetingsCache !== null && meetingsCache !== undefined) {
      // Use cache instantly — no spinner, no API call
      setMeetings(meetingsCache);
      setLoading(false);
      fetchSlots(); // still fetch slots in background (lightweight)
    } else {
      Promise.all([fetchMeetings(true), fetchSlots()]);
    }
  }, []);  // eslint-disable-line react-hooks/exhaustive-deps

  // --- 1. EMAIL SYNC LOGIC ---
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const rescheduleId = params.get("reschedule");

    if (rescheduleId && meetings.length > 0) {
      const meetingToEdit = meetings.find(
        (m) => (m._id || m.id) === rescheduleId
      );

      if (meetingToEdit) {
        handleEditClick(meetingToEdit);
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    }
  }, [meetings]);

  // --- INTERACTION LIFTER FOR AUDIO ---
  useEffect(() => {
    buzzerAudioRef.current = new Audio("/sounds/buzzer.mp3");

    const unlockAudio = () => {
      if (buzzerAudioRef.current && !isAudioUnlockedRef.current) {
        buzzerAudioRef.current.play().then(() => {
          buzzerAudioRef.current.pause();
          buzzerAudioRef.current.currentTime = 0;
          isAudioUnlockedRef.current = true;
          window.removeEventListener("click", unlockAudio);
        }).catch(err => console.log("Audio preservation context initializing...", err));
      }
    };
    window.addEventListener("click", unlockAudio);
    return () => window.removeEventListener("click", unlockAudio);
  }, []);

  // --- 2. REAL-WORLD BUZZER FOR TIME UP ---
  useEffect(() => {
    const checkTimeUp = () => {
      const now = new Date();
      const currentHours = now.getHours();
      const currentMinutes = now.getMinutes();
      const totalCurrentMinutes = currentHours * 60 + currentMinutes;

      meetings.forEach((meeting) => {
        if (meeting.status === "Approved" && meeting.timeOut) {
          try {
            const [time, modifier] = meeting.timeOut.split(" ");
            let [hours, minutes] = time.split(":").map(Number);

            if (modifier === "PM" && hours < 12) hours += 12;
            if (modifier === "AM" && hours === 12) hours = 0;

            const totalTimeoutMinutes = hours * 60 + minutes;
            const minutesRemaining = totalTimeoutMinutes - totalCurrentMinutes;

            if (minutesRemaining === 0) {
              if (buzzerAudioRef.current) {
                buzzerAudioRef.current.play().catch((err) => {
                  console.log("Audio playback deferred pending interaction window:", err);
                });

                let playCount = 1;
                buzzerAudioRef.current.onended = () => {
                  if (playCount < 3) {
                    playCount++;
                    buzzerAudioRef.current.play();
                  }
                };
              }
              
              toast.error(`⏰ TIME IS UP! Meeting ${formatMeetingId(meeting.id || meeting._id)} has ended.`, {
                duration: 10000,
                position: "top-right",
                style: {
                  background: "#E25A45",
                  color: "#fff",
                  fontSize: "15px",
                  fontWeight: "700"
                }
              });
            }
          } catch (e) {
            console.error("Error parsing meeting time string structural attributes", e);
          }
        }
      });
    };

    checkTimeUp(); 
    const intervalId = setInterval(checkTimeUp, 60000);

    return () => {
      clearInterval(intervalId);
      if (buzzerAudioRef.current) {
        buzzerAudioRef.current.onended = null;
      }
    };
  }, [meetings]);

  const formatMeetingId = (id) => {
    if (!id) return "MTG-000";
    const numericPart = String(id).match(/\d+/g);
    const displayId = numericPart ? numericPart.join('').slice(-3) : "001";
    return `MTG-${displayId.padStart(3, '0')}`;
  };

  const getStatusStyles = (status) => {
    switch (status) {
      case "Approved": return "bg-emerald-50 text-emerald-600 border-emerald-100";
      case "Pending": return "bg-amber-50 text-amber-600 border-amber-100";
      case "Declined": return "bg-red-50 text-red-600 border-red-100"; 
      case "Visited": return "bg-blue-50 text-blue-600 border-blue-100";
      case "Not Visited":
      case "No Visited": return "bg-slate-50 text-slate-500 border-slate-100";
      default: return "bg-slate-50 text-slate-500 border-slate-100";
    }
  };

  const handleDelete = async (meeting) => {
    const targetId = meeting._id || meeting.id;
    if (!targetId) {
      toast.error("Error: Meeting ID not found.");
      return;
    }

    toast((t) => (
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <FaTrashAlt className="text-[#E25A45]" />
          <span className="text-sm">Cancel meeting <b>{formatMeetingId(meeting.id || meeting._id)}</b>?</span>
        </div>
        <div className="flex justify-end gap-2">
          <button onClick={() => toast.dismiss(t.id)} className="px-3 py-1.5 text-[10px] font-bold text-slate-400 hover:text-slate-600">BACK</button>
          <button 
            onClick={() => { toast.dismiss(t.id); executeDeletion(targetId); }}
            className="px-4 py-1.5 bg-[#E25A45] text-white text-[10px] font-bold rounded-lg shadow-lg"
          >
            YES, CANCEL
          </button>
        </div>
      </div>
    ), { duration: 6000, position: "top-right" });
  };

  const executeDeletion = async (targetId) => {
    const cancelToast = toast.loading("Processing cancellation...");
    try {
      await axios.put(`${API_URL}/api/appointments/cancel/${targetId}`);
      toast.success("Meeting cancelled successfully!", { id: cancelToast });
      fetchMeetings(false);
      fetchSlots();
    } catch (error) {
      console.error(error);
      toast.error("Failed to cancel meeting.", { id: cancelToast });
    }
  };

  const handleEditClick = (meeting) => {
    setEditingMeeting(meeting);
    setSelectedSlot({ 
      id: meeting.slotId || meeting._id || meeting.id, 
      timeIn: meeting.timeIn, 
      date: meeting.date 
    });
    setFormData({ 
      visitorName: meeting.visitorName || "",
      phone: meeting.phone || "",
      email: meeting.email || "",
      address: meeting.address || "", 
      purpose: meeting.purpose || "", 
      whomToMeet: meeting.whomToMeet || "",
      idProof: meeting.idProof || "",
      visitorPhoto: meeting.visitorPhoto || ""
    });
    setShowEditModal(true);
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    const oldSlotId = editingMeeting._id || editingMeeting.id;
    const newSlotId = selectedSlot?.id || oldSlotId; 
    const updateToast = toast.loading("Updating appointment details...");

    try {
      const updatePayload = { ...formData, newSlotId: newSlotId };
      await axios.put(`${API_URL}/api/appointments/reschedule/${oldSlotId}`, updatePayload);
      toast.success("Appointment updated successfully!", { id: updateToast });
      setShowEditModal(false);
      fetchMeetings(false);
      fetchSlots();
    } catch (error) {
      console.error(error);
      const errorMessage = error.response?.status === 413 ? "Image size too large." : "Update failed.";
      toast.error(errorMessage, { id: updateToast });
    }
  };

  const allFilteredMeetings = useMemo(() => {
    return [...meetings].reverse().filter((m) => {
      const meetingStatus = m.status || "Pending";
      let matchesTab = activeFilter === "All";
      if (!matchesTab) {
        if (activeFilter === "Not Visited") {
          matchesTab = meetingStatus === "Not Visited" || meetingStatus === "No Visited";
        } else {
          matchesTab = meetingStatus === activeFilter;
        }
      }
      const search = searchQuery.toLowerCase();
      const formattedId = formatMeetingId(m.id || m._id).toLowerCase();
      return matchesTab && (
        m.whomToMeet?.toLowerCase().includes(search) || 
        formattedId.includes(search) ||
        m.visitorName?.toLowerCase().includes(search)
      );
    });
  }, [meetings, activeFilter, searchQuery]);

  const totalPages = Math.ceil(allFilteredMeetings.length / PAGE_SIZE);
  const filteredMeetings = allFilteredMeetings.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const handlePageChange = (page) => setCurrentPage(Math.max(1, Math.min(page, totalPages)));

  useEffect(() => { setCurrentPage(1); }, [activeFilter, searchQuery]);

  const inputStyle = "w-full bg-slate-50 border border-slate-200 rounded-xl px-10 py-3 text-sm outline-none focus:border-[#E25A45]";

  return (
    <div className="space-y-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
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
          
      <div className="grid grid-cols-3 md:flex gap-2 mb-6">
        {statuses.map((tab) => (
          <button
            key={tab} onClick={() => setActiveFilter(tab)}
            className={`px-2 py-2 md:px-5 md:py-2 rounded-lg text-[10px] md:text-xs font-semibold border transition-all truncate ${
              activeFilter === tab ? "bg-[#E25A45] text-white border-[#E25A45]" : "bg-white text-slate-600 border-slate-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* LOADING SPINNER */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-10 h-10 border-4 border-slate-200 border-t-[#E25A45] rounded-full animate-spin"></div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Fetching your appointments...</p>
        </div>
      ) : filteredMeetings.length === 0 ? (
        <div className="text-center py-20 bg-white border border-dashed rounded-2xl border-slate-200">
          <p className="text-sm font-medium text-slate-400">No appointments matched your query layout.</p>
        </div>
      ) : (
        <>
          {/* DESKTOP TABLE */}
          <div className="hidden md:block bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4 font-bold text-slate-700">Meeting ID</th>
                    <th className="px-6 py-4 font-bold text-slate-700">Host</th>
                    <th className="px-6 py-4 font-bold text-slate-700">Date</th>
                    <th className="px-6 py-4 font-bold text-slate-700">Purpose</th>
                    <th className="px-6 py-4 font-bold text-slate-700">Time In</th>
                    <th className="px-6 py-4 font-bold text-slate-700">Time Out</th>
                    <th className="px-6 py-4 font-bold text-slate-700 text-center">Status</th>
                    <th className="px-6 py-4 font-bold text-slate-700 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredMeetings.map((meeting) => (
                    <tr key={meeting.id || meeting._id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-bold text-[#E25A45] whitespace-nowrap">{formatMeetingId(meeting.id || meeting._id)}</td>
                      <td className="px-6 py-4 font-medium truncate max-w-[150px]">{meeting.whomToMeet}</td>
                      <td className="px-6 py-4 text-slate-600 font-medium whitespace-nowrap">{meeting.date || "N/A"}</td>
                      <td className="px-6 py-4 text-slate-600 font-medium max-w-[200px] truncate" title={meeting.purpose}>{meeting.purpose || "No purpose stated"}</td>
                      <td className="px-6 py-4 text-emerald-600 font-bold whitespace-nowrap">{meeting.timeIn || "--:--"}</td>
                      <td className="px-6 py-4 text-amber-600 font-bold whitespace-nowrap">{meeting.timeOut || "--:--"}</td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${getStatusStyles(meeting.status || "Pending")}`}>
                          {meeting.status || "Pending"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-center gap-4">
                          <button onClick={() => handleEditClick(meeting)} className="flex items-center gap-1 text-slate-500 hover:text-amber-500 transition-colors font-semibold">
                            <FaEdit /> Reschedule
                          </button>
                          <button onClick={() => handleDelete(meeting)} className="flex items-center gap-1 text-slate-500 hover:text-red-500 transition-colors font-semibold">
                            <FaTrashAlt /> Cancel
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* MOBILE CARD VIEW */}
          <div className="block md:hidden space-y-4 px-2">
            {filteredMeetings.map((meeting) => (
              <div key={meeting.id || meeting._id} className="w-full bg-white p-3 rounded-xl border border-slate-100 shadow-sm space-y-3 overflow-hidden">
                <div className="flex justify-between items-start gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-10 h-10 flex-shrink-0 rounded-lg overflow-hidden border bg-slate-50 flex items-center justify-center">
                      {meeting.visitorPhoto ? (
                        <img src={meeting.visitorPhoto} className="w-full h-full object-cover" alt=""/>
                      ) : (
                        <span className="text-sm font-bold text-[#E25A45]">{meeting.visitorName?.charAt(0)?.toUpperCase()}</span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-sm text-slate-800 truncate">{meeting.visitorName}</h3>
                      <p className="text-[10px] font-bold text-[#E25A45]">{formatMeetingId(meeting.id || meeting._id)}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold border whitespace-nowrap ${getStatusStyles(meeting.status)}`}>
                    {meeting.status || "Pending"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 border-t pt-2 text-[11px]">
                  <div className="min-w-0">
                    <p className="text-[9px] text-slate-400 font-bold">Host</p>
                    <p className="font-semibold text-slate-700 truncate">{meeting.whomToMeet}</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-400 font-bold">Date</p>
                    <p className="font-semibold text-slate-700">{meeting.date || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-400 font-bold">In</p>
                    <p className="font-bold text-emerald-600">{meeting.timeIn || "--:--"}</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-400 font-bold">Out</p>
                    <p className="font-bold text-amber-600">{meeting.timeOut || "--:--"}</p>
                  </div>
                </div>

                <div className="flex gap-2 pt-1">
                  <button onClick={() => handleEditClick(meeting)} className="flex-1 py-2 bg-amber-50 text-amber-600 rounded-lg text-[11px] font-bold flex items-center justify-center gap-2"><FaEdit />Reschedule</button>
                  <button onClick={() => handleDelete(meeting)} className="flex-1 py-2 bg-red-50 text-red-600 rounded-lg text-[11px] font-bold flex items-center justify-center gap-2"><FaTrashAlt />  Cancel</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* PAGINATION */}
      {!loading && totalPages > 1 && (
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

      {/* EDIT MODAL */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[2.5rem] shadow-2xl overflow-y-auto p-8 border border-slate-100">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-slate-800">Edit Appointment <span className="text-[#E25A45]">{formatMeetingId(editingMeeting?.id || editingMeeting?._id)}</span></h2>
              <button onClick={() => setShowEditModal(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400"><FaTimes /></button>
            </div>
            
            <form onSubmit={handleSaveEdit} className="space-y-6">
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200">
                <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2"><FaClock className="text-[#E25A45]"/> Change Time Slot</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <button type="button" className="p-3 rounded-xl font-bold text-xs bg-[#0F172A] text-white border-2 border-[#0F172A]">
                    {editingMeeting?.timeIn} <br/> <span className="text-[10px] opacity-70">Current</span>
                  </button>
                  {availableSlots.map((slot) => (
                    <button key={slot.id || slot._id} type="button" onClick={() => setSelectedSlot(slot)}
                      className={`p-3 rounded-xl font-bold text-xs border-2 transition-all ${selectedSlot?.id === slot.id ? "bg-[#E25A45] text-white border-[#E25A45]" : "bg-white border-slate-100"}`}
                    > {slot.timeIn} <br/> <span className="text-[10px] opacity-50">{slot.date}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative"><FaUser className="absolute left-4 top-4 text-slate-400"/><input className={inputStyle} required value={formData.visitorName} onChange={(e)=>setFormData({...formData, visitorName: e.target.value})} placeholder="Visitor Name"/></div>
                <div className="relative"><FaPhone className="absolute left-4 top-4 text-slate-400"/><input className={inputStyle} required value={formData.phone} onChange={(e)=>setFormData({...formData, phone: e.target.value})} placeholder="Phone"/></div>
                <div className="relative"><FaEnvelope className="absolute left-4 top-4 text-slate-400"/><input className={inputStyle} required type="email" value={formData.email} onChange={(e)=>setFormData({...formData, email: e.target.value})} placeholder="Email"/></div>
                <div className="relative"><FaUserFriends className="absolute left-4 top-4 text-slate-400"/><input className={inputStyle} required value={formData.whomToMeet} onChange={(e)=>setFormData({...formData, whomToMeet: e.target.value})} placeholder="Whom to Meet"/></div>
                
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
                        type="file" accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              const img = new Image();
                              img.onload = () => {
                                const canvas = document.createElement('canvas');
                                const MAX = 400;
                                const ratio = Math.min(MAX / img.width, MAX / img.height);
                                canvas.width = img.width * ratio;
                                canvas.height = img.height * ratio;
                                canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
                                setFormData({...formData, visitorPhoto: canvas.toDataURL('image/jpeg', 0.6)});
                              };
                              img.src = reader.result;
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="text-[10px] w-full file:hidden cursor-pointer text-slate-500 font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div className="relative"><FaMapMarkerAlt className="absolute left-4 top-4 text-slate-400"/><input className={inputStyle} value={formData.address} onChange={(e)=>setFormData({...formData, address: e.target.value})} placeholder="Address"/></div>
                <div className="relative md:col-span-2"><FaBullseye className="absolute left-4 top-4 text-slate-400"/><input className={inputStyle} required value={formData.purpose} onChange={(e)=>setFormData({...formData, purpose: e.target.value})} placeholder="Purpose"/></div>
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