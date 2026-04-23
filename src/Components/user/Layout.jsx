// src/Components/user/Layout.jsx
import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

const Layout = ({ children, activeTab, setActiveTab, onLogout }) => {
  return (
    <div className="flex h-screen bg-[#F3F4F6] font-sans overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={onLogout} 
      />
      <div className="flex-1 flex flex-col md:ml-64 h-full relative">
        <Header setActiveTab={setActiveTab} />
        <main className="flex-1 overflow-y-auto p-6 md:p-10 mt-20 bg-[#F8FAFC]">
          {children}
        </main>
      </div>
    </div>
  );
};
export default Layout;