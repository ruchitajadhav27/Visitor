import React, { useState } from "react";
import { 
  FaCalendarCheck, FaClock, FaUser, FaPhone, FaEnvelope, 
  FaMapMarkerAlt, FaVenusMars, FaBullseye, FaAlignLeft, 
  FaUserFriends, FaIdCard, FaShareAlt, FaCamera, FaPen 
} from "react-icons/fa";

const BookAppointment = () => {
  const [selectedSlot, setSelectedSlot] = useState(null);

  const availableSlots = [
    { id: 1, time: "10:00 AM" },
    { id: 2, time: "11:30 AM" },
    { id: 3, time: "02:00 PM" },
    { id: 4, time: "04:30 PM" },
  ];

  // Updated styles for White/Navy/Orange combination
  const inputStyle = "w-full bg-slate-50 border border-slate-200 rounded-xl px-12 py-4 text-[#0F172A] outline-none focus:border-[#0F172A] focus:bg-white transition-all placeholder:text-slate-400";
  const iconStyle = "absolute left-4 top-1/2 -translate-y-1/2 text-[#0F172A]/60 group-focus-within:text-[#0F172A] transition-colors";

  return (
    <div className="space-y-8 animate-fadeIn pb-20" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      <div>
        <h1 className="text-3xl font-bold text-[#0F172A]">
          Book <span className="text-[#E25A45]">Appointment</span>
        </h1>
        <p className="text-slate-500 text-sm font-medium mt-1">Select a slot and provide your details to confirm.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          
          {/* Slot Selection */}
          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl">
            <h3 className="text-lg font-bold text-[#0F172A] mb-6 flex items-center gap-2">
              <FaClock className="text-[#E25A45]" /> Available Slots Today
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {availableSlots.map((slot) => (
                <button
                  key={slot.id}
                  onClick={() => setSelectedSlot(slot.time)}
                  className={`p-4 rounded-2xl font-bold text-sm transition-all border-2 ${
                    selectedSlot === slot.time
                      ? "bg-[#0F172A] text-white border-[#0F172A] shadow-lg"
                      : "bg-white text-slate-600 border-slate-100 hover:border-[#0F172A]"
                  }`}
                >
                  {slot.time}
                </button>
              ))}
            </div>
          </div>

          {/* Visitor Form - White Background Theme */}
          {selectedSlot && (
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-2xl animate-slideUp">
              <div className="mb-8 p-4 bg-orange-50 rounded-2xl border border-orange-100">
                <p className="text-[#E25A45] text-sm font-bold text-center">
                  You have selected the {selectedSlot} slot. Please fill your details.
                </p>
              </div>

              <h2 className="text-2xl font-bold text-[#0F172A] mb-8">Visitor's Detail</h2>
              
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative group">
                    <FaUser className={iconStyle} />
                    <input type="text" placeholder="Visitor Name" className={inputStyle} />
                  </div>
                  <div className="relative group">
                    <FaPhone className={iconStyle} />
                    <input type="tel" placeholder="Phone number" className={inputStyle} />
                  </div>
                </div>

                <div className="relative group">
                  <FaEnvelope className={iconStyle} />
                  <input type="email" placeholder="Email" className={inputStyle} />
                </div>

                <div className="relative group">
                  <FaMapMarkerAlt className={iconStyle} />
                  <input type="text" placeholder="Address" className={inputStyle} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative group">
                    <FaVenusMars className={iconStyle} />
                    <select className={`${inputStyle} appearance-none`}>
                      <option>Gender</option>
                      <option>Male</option>
                      <option>Female</option>
                    </select>
                  </div>
                  <div className="relative group">
                    <FaBullseye className={iconStyle} />
                    <select className={`${inputStyle} appearance-none`}>
                      <option>Purpose</option>
                      <option>Business Meeting</option>
                      <option>Interview</option>
                      <option>Inquiry</option>
                    </select>
                  </div>
                </div>

                <div className="relative group">
                  <FaAlignLeft className="absolute left-4 top-6 text-[#0F172A]/60 group-focus-within:text-[#0F172A]" />
                  <textarea placeholder="Description" rows="3" className={`${inputStyle} py-5`}></textarea>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative group">
                    <FaUserFriends className={iconStyle} />
                    <input type="text" placeholder="Whom to meet" className={inputStyle} />
                  </div>
                  <div className="relative group">
                    <FaIdCard className={iconStyle} />
                    <input type="text" placeholder="ID proof (optional)" className={inputStyle} />
                  </div>
                </div>

                <div className="relative group">
                  <FaShareAlt className={iconStyle} />
                  <select className={`${inputStyle} appearance-none`}>
                    <option>Reference by (optional)</option>
                    <option>Social Media</option>
                    <option>Friend</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button type="button" className="flex items-center justify-center gap-3 bg-[#0F172A] text-white rounded-xl py-4 font-bold hover:bg-[#1e293b] transition-all">
                    <FaCamera /> Photo
                  </button>
                  <div className="relative group">
                    <FaPen className={iconStyle} />
                    <input type="text" placeholder="Remark (optional)" className={inputStyle} />
                  </div>
                </div>

                <div className="flex gap-4 pt-6">
                  <button 
                    type="button" 
                    onClick={() => setSelectedSlot(null)} 
                    className="flex-1 py-4 rounded-xl border border-slate-200 text-slate-500 font-bold hover:bg-slate-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="flex-1 py-4 rounded-xl bg-[#E25A45] text-white font-bold shadow-lg shadow-[#E25A45]/30 hover:bg-[#d14d3a] hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    Save Appointment
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Navy Sidebar Info Card */}
        <div className="h-fit bg-[#0F172A] rounded-[2.5rem] p-8 text-white shadow-2xl">
          <div className="w-12 h-12 bg-[#E25A45] rounded-2xl flex items-center justify-center mb-6">
            <FaCalendarCheck className="text-xl" />
          </div>
          <h3 className="text-xl font-bold mb-4">Booking Policy</h3>
          <ul className="text-slate-300 text-sm space-y-4">
            <li className="flex gap-3">
              <span className="text-[#E25A45] font-bold">•</span> 
              Please arrive 5 mins before {selectedSlot || 'your slot'}.
            </li>
            <li className="flex gap-3">
              <span className="text-[#E25A45] font-bold">•</span> 
              Carry the ID proof mentioned in the form.
            </li>
            <li className="flex gap-3">
              <span className="text-[#E25A45] font-bold">•</span> 
              A confirmation email will be sent upon approval.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;