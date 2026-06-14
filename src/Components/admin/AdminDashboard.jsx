import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import Layout from "./Layout";
import DashboardHome from "./DashboardHome";
import ScheduleMeeting from "./ScheduleMeeting";
import VisitorManagement from "./VisitorManagement";
import ManageSlots from "./ManageSlots";
import VisitorHistory from "./VisitorHistory";
import AdminNotificationPage from "./AdminNotificationPage";
import InternalMeetings from "./InternalMeetings";
import Reports from "./Reports";
import API_URL from "../../api";

const AdminDashboard = ({ onLogout }) => { 
  const [activeTab, setActiveTab] = useState("dashboard");
  const [visitorsCache, setVisitorsCache] = useState(null);
  const fetchedRef = useRef(false);

  // Fetch once at mount, share with all child tabs that need it
  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;
    axios.get(`${API_URL}/api/appointments/booked`)
      .then(res => setVisitorsCache(res.data))
      .catch(err => console.error("Admin data fetch failed:", err));
  }, []);

  const renderTabContent = () => {
    switch (activeTab) {
      case "dashboard": return <DashboardHome visitorsCache={visitorsCache} />;
      case "slots": return <ManageSlots />;
      case "schedule": return <ScheduleMeeting />;
      case "internal-log": return <InternalMeetings />;
      case "management": return <VisitorManagement visitorsCache={visitorsCache} setVisitorsCache={setVisitorsCache} />;
      case "history": return <VisitorHistory visitorsCache={visitorsCache} />;
      case "reports": return <Reports />;
      case "notifications": return <AdminNotificationPage setActiveTab={setActiveTab} />;
      default: return <DashboardHome visitorsCache={visitorsCache} />;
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

export default AdminDashboard;