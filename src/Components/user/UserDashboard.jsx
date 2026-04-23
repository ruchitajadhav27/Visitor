// src/Components/user/UserDashboard.jsx
import React, { useState } from "react";
import Layout from "./Layout";
import UserDashboardHome from "./UserDashboardHome";
import BookAppointment from "./BookAppointment";
import MyMeetings from "./MyMeetings";
import InterviewForm from "./InterviewForm";
import NotificationPage from "./NotificationPage";

const UserDashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderTabContent = () => {
    switch (activeTab) {
      case "dashboard": 
        return <UserDashboardHome setActiveTab={setActiveTab} />;
      case "book": return <BookAppointment />;
      case "interview": return <InterviewForm />;
      case "history": // 2. Ensure this matches your Sidebar button ID
        return <MyMeetings />;
      case "notifications": // 2. Add this case
        return <NotificationPage />;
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