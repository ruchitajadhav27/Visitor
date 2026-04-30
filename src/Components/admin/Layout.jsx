// src/Components/admin/Layout.jsx
import React, { useState } from "react"; // Added useState here
import Sidebar from "./Sidebar";
import Header from "./Header";

const Layout = ({ children, activeTab, setActiveTab, onLogout }) => {
  // 1. Declare the state and the setter function
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#F3F4F6] font-sans overflow-hidden">
      {/* 2. Pass the state and setter to Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        onLogout={onLogout} 
      />
      
      <div className="flex-1 flex flex-col md:ml-64 h-full relative">
        {/* 3. Pass the function to open the menu to Header */}
        <Header 
          setActiveTab={setActiveTab} 
          onMenuClick={() => setIsSidebarOpen(true)} 
          onLogout={onLogout}
        />
        
        <main className="flex-1 overflow-y-auto p-6 md:p-10 mt-20 bg-[#F8FAFC]">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;