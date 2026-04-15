// src/Components/user/UserDashboard.jsx
import React, { useState } from "react";
import Layout from "./Layout";
import UserDashboardHome from "./UserDashboardHome";
import BookAppointment from "./BookAppointment";
import MyMeetings from "./MyMeetings";

const UserDashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderTabContent = () => {
    switch (activeTab) {
      case "dashboard": 
        return <UserDashboardHome setActiveTab={setActiveTab} />;
      case "book": return <BookAppointment />;
      case "history": // 2. Ensure this matches your Sidebar button ID
        return <MyMeetings />;
      default: 
        return <UserDashboardHome setActiveTab={setActiveTab} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} onLogout={onLogout}>
      <div className="animate-in fade-in duration-500">
        {renderTabContent()}
      </div>
    </Layout>
  );
};
export default UserDashboard;