import React, { useState } from "react";
import axios from "axios";
import { FaUsers, FaCalendarAlt, FaClock, FaProjectDiagram, FaCheckCircle, FaChevronDown } from "react-icons/fa";

const ScheduleTeamMeeting = () => {
  // Mock data for employees
  const employeeList = [
    { id: 1, name: "Ruchita Jadhav", email: "jadhavruchita588@gmail.com" },
    { id: 2, name: "Ruchii", email: "jadhavruchita27@gmail.com" },
    { id: 3, name: "Rahul Verma", email: "rahul@company.com" },
    { id: 4, name: "Priya Das", email: "priya@company.com" }
  ];

  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    projectName: "",
    meetingDate: "",
    startTime: ""
  });

  const toggleEmployee = (email) => {
    setSelectedEmployees(prev => 
      prev.includes(email) ? prev.filter(e => e !== email) : [...prev, email]
    );
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (selectedEmployees.length === 0) {
    alert("Please select at least one team member.");
    return;
  }

  setLoading(true);

  // --- ADD THIS LOGIC HERE ---
  // We need to find the full objects from the employeeList for the selected emails
  const selectedDetails = employeeList
    .filter(emp => selectedEmployees.includes(emp.email))
    .map(emp => ({ name: emp.name, email: emp.email }));

  const payload = {
    projectName: formData.projectName,
    selectedEmployees: selectedDetails, // Now this is defined!
    meetingDate: formData.meetingDate,
    startTime: formData.startTime
  };

  try {
    const response = await axios.post("http://localhost:8080/api/internal-meetings/schedule", payload);
    alert("Success! Meeting broadcasted.");
    setFormData({ projectName: "", meetingDate: "", startTime: "" });
    setSelectedEmployees([]);
    setShowDropdown(false);
  } catch (error) {
    console.error("Meeting Broadcast Failed:", error);
    alert("Failed to schedule meeting.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="max-w-4xl mx-auto p-6 animate-fadeIn" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-3xl font-bold text-[#0F172A] tracking-tight">
          Internal <span className="text-[#E25A45]">Team Meeting</span>
        </h1>
        <p className="text-slate-500 text-sm font-medium mt-1">Coordinate project updates with your internal team members.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/50 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
        
        {/* Project Selection */}
        <div className="space-y-2 md:col-span-2">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-widest ml-1">
            <FaProjectDiagram className="text-[#E25A45]" /> Project Name
          </label>
          <input 
            required
            type="text" 
            value={formData.projectName}
            onChange={(e) => setFormData({...formData, projectName: e.target.value})}
            placeholder="e.g. Nexus Dashboard Revamp" 
            className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-medium outline-none focus:bg-white focus:border-[#E25A45] transition-all" 
          />
        </div>

        {/* Multi-Select Employee Dropdown */}
        <div className="space-y-2 md:col-span-2 relative">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-widest ml-1">
            <FaUsers className="text-[#E25A45]" /> Select Team Members
          </label>
          
          <div 
            onClick={() => setShowDropdown(!showDropdown)}
            className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-medium cursor-pointer flex justify-between items-center"
          >
            <div className="flex flex-wrap gap-2">
              {selectedEmployees.length > 0 
                ? selectedEmployees.map(email => (
                    <span key={email} className="bg-[#E25A45] text-white px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1">
                      {email}
                    </span>
                  ))
                : <span className="text-slate-400">Select employees to notify...</span>
              }
            </div>
            <FaChevronDown className={`text-slate-400 transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
          </div>

          {showDropdown && (
            <div className="absolute z-50 w-full mt-2 bg-white border border-slate-100 rounded-2xl shadow-xl max-h-48 overflow-y-auto p-2">
              {employeeList.map((emp) => (
                <div 
                  key={emp.id}
                  onClick={() => toggleEmployee(emp.email)}
                  className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl cursor-pointer transition-colors"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-800">{emp.name}</p>
                    <p className="text-xs text-slate-500">{emp.email}</p>
                  </div>
                  {selectedEmployees.includes(emp.email) && <FaCheckCircle className="text-[#E25A45]" />}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Date and Time */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-widest ml-1">
            <FaCalendarAlt className="text-[#E25A45]" /> Meeting Date
          </label>
          <input 
            required
            type="date" 
            value={formData.meetingDate}
            onChange={(e) => setFormData({...formData, meetingDate: e.target.value})}
            className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-medium outline-none focus:bg-white focus:border-[#E25A45] transition-all" 
          />
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-widest ml-1">
            <FaClock className="text-[#E25A45]" /> Start Time
          </label>
          <input 
            required
            type="time" 
            value={formData.startTime}
            onChange={(e) => setFormData({...formData, startTime: e.target.value})}
            className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-medium outline-none focus:bg-white focus:border-[#E25A45] transition-all" 
          />
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2 pt-4">
          <button 
            type="submit" 
            disabled={loading}
            className={`w-full ${loading ? 'bg-slate-400' : 'bg-[#0F172A]'} text-white py-5 rounded-2xl font-bold text-base shadow-xl hover:bg-[#E25A45] transition-all duration-300 flex items-center justify-center gap-3 group`}
          >
            {loading ? "Processing..." : "Broadcast Meeting Invite"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ScheduleTeamMeeting;