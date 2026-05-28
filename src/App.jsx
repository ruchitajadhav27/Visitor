import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Splash from "./pages/Splash";
import Header from "./Components/Header/Header";
import Home from "./Components/Home/Home";
import Footer from "./Components/Footer/Footer";
import Login from "./pages/Login";
import UserLogin from "./pages/UserLogin";
import AdminDashboard from "./Components/admin/AdminDashboard";
import UserDashboard from "./Components/user/UserDashboard";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";

function AppContent() {
  const navigate = useNavigate();
  const [showMain, setShowMain] = useState(false);

  // Sync state with localStorage
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(localStorage.getItem("isAdmin") === "true");
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(localStorage.getItem("isUser") === "true");

  const handleAdminLogout = () => {
    localStorage.removeItem("isAdmin");
    setIsAdminLoggedIn(false); // Force state update
    navigate("/", { replace: true }); 
  };

  const handleUserLogout = () => {
    localStorage.removeItem("isUser");
    setIsUserLoggedIn(false); // Force state update
    navigate("/", { replace: true });
  };

  const handleLoginSuccess = (role) => {
    if (role === "admin") {
      localStorage.setItem("isAdmin", "true");
      setIsAdminLoggedIn(true);
      navigate("/admin");
    } else {
      localStorage.setItem("isUser", "true");
      setIsUserLoggedIn(true);
      navigate("/user");
    }
  };

  if (!showMain) return <Splash onGetStarted={() => setShowMain(true)} />;

  return (
    <Routes>
      <Route path="/" element={
        <main className="flex flex-col min-h-screen">
          <Header 
            onAdminClick={() => navigate("/admin-login")} 
            onUserClick={() => navigate("/user-login")} 
          />
          <Home />
          <Footer />
        </main>
      } />

      <Route path="/admin-login" element={
        isAdminLoggedIn ? <Navigate to="/admin" replace /> : 
        <Login onBack={() => navigate("/")} onLoginSuccess={() => handleLoginSuccess("admin")} />
      } />

      <Route path="/user-login" element={
        isUserLoggedIn ? <Navigate to="/user" replace /> : 
        <UserLogin onBack={() => navigate("/")} onLoginSuccess={() => handleLoginSuccess("user")} />
      } />

      <Route path="/admin" element={isAdminLoggedIn ? <AdminDashboard onLogout={handleAdminLogout} /> : <Navigate to="/admin-login" />} />
      <Route path="/user" element={isUserLoggedIn ? <UserDashboard onLogout={handleUserLogout} /> : <Navigate to="/user-login" />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms-of-service" element={<TermsOfService />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}