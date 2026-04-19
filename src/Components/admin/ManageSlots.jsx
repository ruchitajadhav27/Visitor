import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaCalendarAlt, FaPlus, FaTrashAlt, FaClock, FaCheckCircle } from "react-icons/fa";

const ManageSlots = () => {
  const [selectedDate, setSelectedDate] = useState("");
  const [timeInput, setTimeInput] = useState("");
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    fetchSlots();
  }, []);

  const fetchSlots = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/appointments/available");
      setSlots(res.data);
    } catch (err) {
      console.error("Fetch failed", err);
    }
  };

  const handleAddSlot = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/api/appointments/slots", {
        date: selectedDate,
        timeIn: timeInput
      });
      alert("Slot created successfully!");
      setTimeInput("");
      fetchSlots();
    } catch (err) {
      alert("Error adding slot. Check time format (e.g., 10:00 AM)");
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      <div>
        <h1 className="text-3xl font-bold text-[#0F172A]">
          Manage <span className="text-[#E25A45]">Availability</span>
        </h1>
        <p className="text-slate-500 text-sm font-medium mt-1">Add or remove time slots for user appointments.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl sticky top-8">
            <h3 className="text-lg font-bold text-[#0F172A] mb-6 flex items-center gap-2">
              <FaPlus className="text-[#E25A45]" /> Add New Slot
            </h3>
            <form onSubmit={handleAddSlot} className="space-y-5">
              <div>
                <label className="block text-xs font-black uppercase text-slate-400 mb-2 ml-1">Select Date</label>
                <div className="relative">
                  <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0F172A]/40" />
                  <input type="date" required value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none font-semibold" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-slate-400 mb-2 ml-1">Time (e.g. 10:00 AM)</label>
                <div className="relative">
                  <FaClock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0F172A]/40" />
                  <input type="text" placeholder="10:00 AM" required value={timeInput} onChange={(e) => setTimeInput(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none font-semibold" />
                </div>
              </div>

              <button type="submit" className="w-full py-4 rounded-xl bg-[#E25A45] text-white font-bold shadow-lg shadow-[#E25A45]/30 hover:scale-[1.02] transition-all">
                Create Slot
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xl overflow-hidden">
            <div className="p-8 border-b border-slate-50 bg-slate-50/50"><h3 className="text-lg font-bold text-[#0F172A]">Active Slots</h3></div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-white border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <th className="px-8 py-5">Date / Day</th>
                    <th className="px-8 py-5">Time Slot</th>
                    <th className="px-8 py-5 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {slots.map((slot) => (
                    <tr key={slot.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-6">
                        <span className="font-bold text-[#0F172A] text-sm">{slot.date}</span><br/>
                        <span className="text-[10px] text-slate-400">{slot.day}</span>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-xs font-black text-[#E25A45] bg-orange-50 px-3 py-1.5 rounded-lg border border-orange-100 uppercase">
                          {slot.timeIn} - {slot.timeOut}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-center">
                        <span className="flex items-center justify-center gap-1.5 text-[10px] font-black text-emerald-600 uppercase">
                          <FaCheckCircle /> Available
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageSlots;