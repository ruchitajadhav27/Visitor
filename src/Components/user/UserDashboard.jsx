// src/Components/user/UserDashboard.jsx
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import Layout from "./Layout";
import UserDashboardHome from "./UserDashboardHome";
import BookAppointment from "./BookAppointment";
import MyMeetings from "./MyMeetings";
import InterviewForm from "./InterviewForm";
import NotificationPage from "./NotificationPage";
import API_URL from "../../api";

const UserDashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [meetingsCache, setMeetingsCache] = useState(null);
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;
    const userEmail = localStorage.getItem("userEmail");
    if (!userEmail) return;
    axios.get(`${API_URL}/api/appointments/my-meetings`, { params: { email: userEmail } })
      .then(res => setMeetingsCache(Array.isArray(res.data) ? res.data : []))
      .catch(err => console.error("Meetings fetch failed:", err));
  }, []);

  const renderTabContent = () => {
    switch (activeTab) {
      case "dashboard": return <UserDashboardHome setActiveTab={setActiveTab} />;
      case "book": return <BookAppointment />;
      case "interview": return <InterviewForm />;
      case "history": return <MyMeetings meetingsCache={meetingsCache} setMeetingsCache={setMeetingsCache} />;
      case "notifications": return <NotificationPage />;
      default: return <UserDashboardHome setActiveTab={setActiveTab} />;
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