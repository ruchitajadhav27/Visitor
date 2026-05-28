import React, { useState } from "react";
import Layout from "./Layout";
import DashboardHome from "./DashboardHome";
import ScheduleMeeting from "./ScheduleMeeting";
import VisitorManagement from "./VisitorManagement";
import ManageSlots from "./ManageSlots";
import VisitorHistory from "./VisitorHistory";
import AdminNotificationPage from "./AdminNotificationPage";
import InternalMeetings from "./InternalMeetings";
import Reports from "./Reports";

const AdminDashboard = ({ onLogout }) => { 
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderTabContent = () => {
    switch (activeTab) {
      case "dashboard": return <DashboardHome />;
      case "slots": return <ManageSlots />;
      case "schedule": return <ScheduleMeeting />;
      case "internal-log": return <InternalMeetings />;
      case "management": return <VisitorManagement />;
      case "history" :return <VisitorHistory />
      case "reports": return <Reports />;
      case "notifications": 
      return <AdminNotificationPage setActiveTab={setActiveTab} />;
      default: return <DashboardHome />;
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

// ADD THIS LINE AT THE BOTTOM
export default AdminDashboard;