import React, { useState, useEffect, useRef, useCallback } from "react";
import axios from "axios";
import Webcam from "react-webcam";
import API_URL from "../../api";
import { 
  FaCalendarCheck, FaClock, FaUser, FaPhone, FaEnvelope, 
  FaMapMarkerAlt, FaVenusMars, FaBullseye, FaAlignLeft, 
  FaUserFriends, FaIdCard, FaShareAlt, FaCamera, FaPen, FaCheckCircle, FaTrash
} from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";

const BookAppointment = () => {
  const webcamRef = useRef(null);
  const [showCamera, setShowCamera] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [visitHistory, setVisitHistory] = useState("");
  const [formData, setFormData] = useState({
    visitorName: "", phone: "", email: "", address: "", gender: "Male",
    purpose: "", description: "", whomToMeet: "",
    idProof: "", reference: "Social Media", visitorPhoto: null , remark: "", resumeFile: ""
  });
  const [loadingSlots, setLoadingSlots] = useState(true);

  const capture = useCallback(() => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      // Compress the captured image before storing
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX = 400;
        const ratio = Math.min(MAX / img.width, MAX / img.height);
        canvas.width = img.width * ratio;
        canvas.height = img.height * ratio;
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL('image/jpeg', 0.6);
        setFormData((prev) => ({ ...prev, visitorPhoto: compressed }));
      };
      img.src = imageSrc;
      setShowCamera(false);
    }
  }, [webcamRef]);

  useEffect(() => {
    fetchSlots();
    // Reduced from 3s to 30s — slots don't change every 3 seconds
    const interval = setInterval(fetchSlots, 30000);
    return () => clearInterval(interval);
  }, []);

 const firstLoad = useRef(true);

const fetchSlots = async () => {
  try {
    if (firstLoad.current) {
      setLoadingSlots(true);
    }

    const res = await axios.get(
      `${API_URL}/api/appointments/available`
    );

    setAvailableSlots(res.data);

  } catch (err) {
    console.error(err);
  } finally {
    setLoadingSlots(false);
    firstLoad.current = false;
  }
};

  const checkVisitHistory = async (email) => {
    if (!email || !email.includes("@")) return;
    try {
      const res = await axios.get(`${API_URL}/api/appointments/my-meetings`, {
        params: { email: email }
      });
      const previousMeetings = res.data;
      if (previousMeetings && previousMeetings.length > 0) {
        const lastMeeting = previousMeetings[previousMeetings.length - 1];
        const count = previousMeetings.length + 1;
        setVisitHistory(`${count}${getOrdinal(count)} visit (Last: ${lastMeeting.date} - ${lastMeeting.purpose})`);
      } else {
        setVisitHistory("1st Visit");
      }
    } catch (err) {
      setVisitHistory("1st Visit");
    }
  };

  const getOrdinal = (n) => {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return s[(v - 20) % 10] || s[v] || s[0];
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, resumeFile: reader.result }));
        toast.success("Resume attached successfully!");
      };
      reader.readAsDataURL(file);
    } else {
      toast.error("Please upload a PDF file only.");
      e.target.value = "";
    }
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, ""); 
    if (value.length <= 10) {
      setFormData({ ...formData, phone: value });
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    
    // Validation Toasts
    if (!selectedSlot) return toast.error("Please select a time slot");
    
    if (formData.phone.length !== 10) {
      return toast.error("Phone number must be 10 digits.");
    }

    if (!formData.email || formData.email.trim() === "") {
      return toast.error("Email is required.");
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    if (!emailRegex.test(formData.email)) {
      return toast.error("Invalid email format (e.g., name@gmail.com)");
    }
    if (formData.email.toLowerCase().endsWith(".co")) {
      return toast.error("Did you mean .com? Please check your email.");
    }
    // Visitor Photo Mandatory
if (!formData.visitorPhoto) {
  return toast.error("Please capture your live photo.");
}

    // Purpose Field Strict Validation
    if (!formData.purpose || formData.purpose.trim() === "") {
      return toast.error("Please select a purpose for your visit.");
    }

    if (!formData.whomToMeet) {
      return toast.error("Whom do you want to meet?");
    }

    // Dynamic Resume Validation Logic
    if ((formData.purpose === "Interview" || formData.purpose === "Job Discussion") && !formData.resumeFile) {
      return toast.error(`Resume is required for ${formData.purpose}!`);
    }

    const bookingToast = toast.loading("Processing your booking...");

    try {
      const payload = { ...formData, visitHistory };
      await axios.put(
        `${API_URL}/api/appointments/book/${selectedSlot.id}`,
        payload
      );
      
      toast.success("Appointment Booked Successfully!", { id: bookingToast });
      
      setSelectedSlot(null);
      setVisitHistory("");
      setFormData({
        visitorName: "", phone: "", email: "", address: "", gender: "Male",
        purpose: "", description: "", whomToMeet: "",
        idProof: "", reference: "Social Media", visitorPhoto: null, remark: "", resumeFile: ""
      });
      fetchSlots();
    } catch (err) {
      toast.error("Booking failed. Please try again.", { id: bookingToast });
    }
  };

  const inputStyle = "w-full bg-slate-50 border border-slate-200 rounded-xl px-12 py-4 text-[#0F172A] outline-none focus:border-[#0F172A] focus:bg-white transition-all placeholder:text-slate-400";
  const iconStyle = "absolute left-4 top-1/2 -translate-y-1/2 text-[#0F172A]/60 group-focus-within:text-[#0F172A] transition-colors";
  const starStyle = "absolute right-4 top-1/2 -translate-y-1/2 text-red-500 font-bold text-lg pointer-events-none";

  const isResumeRequired = formData.purpose === "Interview" || formData.purpose === "Job Discussion";

  return (
    <div className="space-y-8 animate-fadeIn pb-20" style={{ fontFamily: "'Montserrat', sans-serif" }}>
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
      
      <div>
        <h1 className="text-3xl font-bold text-[#0F172A]">
          Book <span className="text-[#E25A45]">Appointment</span>
        </h1>
        <p className="text-slate-500 text-sm font-medium mt-1">Select a slot and provide your details to confirm.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl">
            <h3 className="text-lg font-bold text-[#0F172A] mb-6 flex items-center gap-2">
              <FaClock className="text-[#E25A45]" /> Available Slots <span className="text-red-500 text-sm">*</span>
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

  {loadingSlots ? (

    [...Array(8)].map((_, i) => (
      <div
        key={i}
        className="h-20 rounded-2xl bg-slate-200 animate-pulse"
      />
    ))

  ) : availableSlots.length > 0 ? (

    availableSlots.map((slot) => (
      <button
        key={slot.id}
        type="button"
        onClick={() => setSelectedSlot(slot)}
        className={`p-4 rounded-2xl font-bold text-sm transition-all border-2 ${
          selectedSlot?.id === slot.id
            ? "bg-[#0F172A] text-white border-[#0F172A] shadow-lg"
            : "bg-white text-slate-600 border-slate-100 hover:border-[#0F172A]"
        }`}
      >
        {slot.timeIn}
        <br />
        <span className="text-[10px] opacity-70">
          {slot.date}
        </span>
      </button>
    ))

  ) : (

    <div className="col-span-full">
      <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6 text-center">

        <div className="flex justify-center mb-3">
          <FaCalendarCheck className="text-[#E25A45] text-3xl" />
        </div>

        <h4 className="text-[#0F172A] font-bold text-lg mb-2">
          No Slots Available
        </h4>

        <p className="text-slate-600 text-sm">
          No appointment slots have been added by the administrator yet.
        </p>

      </div>
    </div>

  )}

</div>
          </div>

          {selectedSlot && (
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-2xl animate-slideUp">
              <div className="mb-8 p-4 bg-orange-50 rounded-2xl border border-orange-100 text-center">
                <p className="text-[#E25A45] text-sm font-bold">
                  Selected: {selectedSlot.timeIn} on {selectedSlot.day}, {selectedSlot.date}
                </p>
              </div>

              {visitHistory && (
                <div className="mb-4 inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-full">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <p className="text-xs font-bold text-emerald-700 uppercase tracking-wide">
                    Visit History: <span className="text-emerald-900">{visitHistory}</span>
                  </p>
                </div>
              )}

              <h2 className="text-2xl font-bold text-[#0F172A] mb-8">Visitor's Detail</h2>
              
              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative group">
                    <FaUser className={iconStyle} />
                    <input type="text" placeholder="Visitor Name" required className={inputStyle} 
                      value={formData.visitorName}
                      onChange={(e)=>setFormData({...formData, visitorName: e.target.value})}/>
                    {!formData.visitorName && <span className={starStyle}>*</span>}
                  </div>
                  <div className="relative group">
                    <FaPhone className={iconStyle} />
                    <input 
                      type="text" 
                      placeholder="Phone number" 
                      required 
                      className={inputStyle} 
                      value={formData.phone}
                      onChange={handlePhoneChange} 
                    />
                    {!formData.phone && <span className={starStyle}>*</span>}
                  </div>
                </div>

                <div className="relative group">
                  <FaEnvelope className={iconStyle} />
                  <input type="email" placeholder="Email" required className={inputStyle} 
                    value={formData.email}
                    onChange={(e)=>setFormData({...formData, email: e.target.value})}
                    onBlur={(e) => checkVisitHistory(e.target.value)}
                    />
                  {!formData.email && <span className={starStyle}>*</span>}
                </div>

                <div className="relative group">
                  <FaMapMarkerAlt className={iconStyle} />
                  <input type="text" placeholder="Address" required className={inputStyle} 
                    value={formData.address}
                    onChange={(e)=>setFormData({...formData, address: e.target.value})}/>
                  {!formData.address && <span className={starStyle}>*</span>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative group">
                    <FaVenusMars className={iconStyle} />
                    <select className={`${inputStyle} appearance-none`} value={formData.gender} onChange={(e)=>setFormData({...formData, gender: e.target.value})}>
                      <option>Male</option>
                      <option>Female</option>
                    </select>
                  </div>
                  
                  {/* 🌟 PURPOSE SELECT WITH FIXED RED STAR */}
                  <div className="relative group">
                    <FaBullseye className={iconStyle} />
                    <select 
                      required
                      className={`${inputStyle} appearance-none pr-10`} 
                      value={formData.purpose} 
                      onChange={(e)=>setFormData({...formData, purpose: e.target.value})}
                    >
                      <option value="">Select Purpose</option>
                      <option value="Business Meeting">Business Meeting</option>
                      <option value="Interview">Interview</option>
                      <option value="Course Inquiry">Course Inquiry</option>
                      <option value="Job Discussion">Job Discussion</option>
                      <option value="Client Visit">Client Visit</option>
                    </select>
                    {!formData.purpose && <span className={starStyle}>*</span>}
                  </div>
                </div>

                <div className="relative group">
                  <FaAlignLeft className="absolute left-4 top-6 text-[#0F172A]/60 group-focus-within:text-[#0F172A]" />
                  <textarea placeholder="Description" rows="3" className={`${inputStyle} py-5`}
                    value={formData.description}
                    onChange={(e)=>setFormData({...formData, description: e.target.value})}></textarea>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* 🌟 WHOM TO MEET SELECT WITH FIXED RED STAR */}
                  <div className="relative group">
                    <FaUserFriends className={iconStyle} />
                    <select 
                        required 
                        className={`${inputStyle} appearance-none pr-10`} 
                        onChange={(e)=>setFormData({...formData, whomToMeet: e.target.value})}
                        value={formData.whomToMeet}
                    >
                        <option value="">Select Person to Meet</option>
                        <option value="Sanjay Sir">Sanjay Sir</option>
                        <option value="Sagar Sir">Sagar Sir</option>
                        <option value="Abhijit Sir">Abhijit Sir</option>
                        <option value="Gudiya Mam">Gudiya Mam</option>
                    </select>
                    {!formData.whomToMeet && <span className={starStyle}>*</span>}
                  </div>
                  <div className="relative group">
                    <FaIdCard className={iconStyle} />
                    <input type="text" placeholder="ID proof" className={inputStyle} 
                      value={formData.idProof}
                      onChange={(e)=>setFormData({...formData, idProof: e.target.value})}/>
                  </div>
                </div>

                <div className="relative group">
                  <FaShareAlt className={iconStyle} />
                  <select className={`${inputStyle} appearance-none`} value={formData.reference} onChange={(e)=>setFormData({...formData, reference: e.target.value})}>
                    <option>Social Media</option>
                    <option>Friend</option>
                    <option>Advertisement</option>
                  </select>
                </div>

                {/* PHOTO SECTION */}
                <div className="space-y-4">
                  {!showCamera && !formData.visitorPhoto && (
                    <button type="button" onClick={() => setShowCamera(true)}
                      className="w-full flex flex-col items-center justify-center gap-3 rounded-2xl py-10 border-2 border-dashed border-slate-200 text-slate-400 hover:border-[#E25A45] hover:text-[#E25A45] transition-all bg-slate-50">
                      <FaCamera className="text-3xl" />
                      <span className="font-bold">Open Live Camera</span>
                    </button>
                  )}

                  {showCamera && (
                    <div className="relative rounded-2xl overflow-hidden border-4 border-[#0F172A] bg-black">
                      <Webcam audio={false} ref={webcamRef} screenshotFormat="image/jpeg" className="w-full h-auto" />
                      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-4">
                        <button type="button" onClick={capture} className="bg-[#E25A45] text-white px-8 py-3 rounded-full font-bold">Capture Now</button>
                        <button type="button" onClick={() => setShowCamera(false)} className="bg-white text-slate-800 px-8 py-3 rounded-full font-bold">Cancel</button>
                      </div>
                    </div>
                  )}

                  {formData.visitorPhoto && !showCamera && (
                    <div className="relative w-full max-w-sm mx-auto">
                      <img src={formData.visitorPhoto} alt="captured" className="rounded-2xl border-4 border-emerald-500 w-full" />
                      <button type="button" onClick={() => setFormData({...formData, visitorPhoto: null})} className="absolute top-2 right-2 bg-white p-2 rounded-full text-red-500 shadow-md"><FaTrash /></button>
                    </div>
                  )}
                </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

  {(formData.purpose === "Interview" ||
    formData.purpose === "Job Discussion") && (
    <div className="relative group">
      <input
        type="file"
        id="resumeInput"
        className="hidden"
        accept=".pdf"
        onChange={handleResumeUpload}
      />

      <button
        type="button"
        onClick={() =>
          document.getElementById("resumeInput").click()
        }
        className={`w-full flex items-center justify-center gap-3 rounded-xl py-4 font-bold transition-all ${
          formData.resumeFile
            ? "bg-blue-500 text-white"
            : "bg-orange-50 text-orange-700 border border-dashed border-orange-300 hover:bg-orange-100"
        }`}
      >
        <FaAlignLeft />
        {formData.resumeFile
          ? "Resume Uploaded"
          : "Upload Resume (PDF) *"}
      </button>

      {!formData.resumeFile && (
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500 font-bold text-lg">
          *
        </span>
      )}
    </div>
  )}

  <div className="relative group">
    <FaPen className={iconStyle} />
    <input
      type="text"
      placeholder="Remark (optional)"
      className={inputStyle}
      value={formData.remark}
      onChange={(e) =>
        setFormData({
          ...formData,
          remark: e.target.value,
        })
      }
    />
  </div>

</div>

                <div className="flex gap-4 pt-6">
                  <button type="button" onClick={() => setSelectedSlot(null)} className="flex-1 py-4 rounded-xl border border-slate-200 text-slate-500 font-bold hover:bg-slate-50">Cancel</button>
                  <button type="submit" className="flex-1 py-4 rounded-xl bg-[#E25A45] text-white font-bold shadow-lg shadow-[#E25A45]/30 hover:scale-[1.02] transition-all">Save Appointment</button>
                </div>
              </form>
            </div>
          )}
        </div>

        <div className="h-fit bg-[#0F172A] rounded-[2.5rem] p-8 text-white shadow-2xl">
          <div className="w-12 h-12 bg-[#E25A45] rounded-2xl flex items-center justify-center mb-6"><FaCalendarCheck className="text-xl" /></div>
          <h3 className="text-xl font-bold mb-4">Booking Policy</h3>
          <ul className="text-slate-300 text-sm space-y-4">
            <li className="flex gap-3"><span className="text-[#E25A45] font-bold">•</span> Please arrive 5 minutes early.</li>
            <li className="flex gap-3"><span className="text-[#E25A45] font-bold">•</span> Please carry a valid government-issued ID.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;