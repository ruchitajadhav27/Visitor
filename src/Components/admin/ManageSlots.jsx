import React, { useState } from "react";
import { FaCalendarAlt, FaPlus, FaTrashAlt, FaClock, FaCheckCircle } from "react-icons/fa";

const ManageSlots = () => {
  const [selectedDate, setSelectedDate] = useState("");
  const [timeInput, setTimeInput] = useState("");
  const [slots, setSlots] = useState([
    { id: 1, date: "2026-04-14", time: "10:00 AM" },
    { id: 2, date: "2026-04-14", time: "02:30 PM" },
  ]);

  const handleAddSlot = (e) => {
    e.preventDefault();
    if (!selectedDate || !timeInput) return;

    const newSlot = {
      id: Date.now(),
      date: selectedDate,
      time: timeInput,
    };

    setSlots([...slots, newSlot]);
    setTimeInput("");
    alert("Slot added successfully!");
  };

  const deleteSlot = (id) => {
    setSlots(slots.filter((slot) => slot.id !== id));
  };

  return (
    <div className="space-y-8 animate-fadeIn" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#0F172A]">
          Manage <span className="text-[#E25A45]">Availability</span>
        </h1>
        <p className="text-slate-500 text-sm font-medium mt-1">Add or remove time slots for user appointments.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Section */}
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
                  <input
                    type="date"
                    required
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-[#0F172A] transition-all font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-slate-400 mb-2 ml-1">Time (e.g. 10:00 AM)</label>
                <div className="relative">
                  <FaClock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0F172A]/40" />
                  <input
                    type="text"
                    placeholder="10:00 AM"
                    required
                    value={timeInput}
                    onChange={(e) => setTimeInput(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-[#0F172A] transition-all font-semibold"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-[#E25A45] text-white font-bold shadow-lg shadow-[#E25A45]/30 hover:scale-[1.02] active:scale-95 transition-all"
              >
                Create Slot
              </button>
            </form>
          </div>
        </div>

        {/* Display List Section */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xl overflow-hidden">
            <div className="p-8 border-b border-slate-50 bg-slate-50/50">
              <h3 className="text-lg font-bold text-[#0F172A]">Active Slots</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-white border-b border-slate-100">
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Time</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {slots.length > 0 ? (
                    slots.map((slot) => (
                      <tr key={slot.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-8 py-6">
                          <span className="font-bold text-[#0F172A] text-sm">{slot.date}</span>
                        </td>
                        <td className="px-8 py-6">
                          <span className="text-xs font-black text-[#E25A45] bg-orange-50 px-3 py-1.5 rounded-lg border border-orange-100 uppercase">
                            {slot.time}
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <span className="flex items-center gap-1.5 text-[10px] font-black text-emerald-600 uppercase">
                            <FaCheckCircle /> Available
                          </span>
                        </td>
                        <td className="px-8 py-6 text-center">
                          <button
                            onClick={() => deleteSlot(slot.id)}
                            className="p-3 text-red-400 hover:text-white hover:bg-red-500 rounded-xl transition-all shadow-sm border border-red-50"
                          >
                            <FaTrashAlt size={14} />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="px-8 py-20 text-center text-slate-400 font-medium">
                        No slots scheduled yet.
                      </td>
                    </tr>
                  )}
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