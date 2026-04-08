import React, { useState } from "react";
import Splash from "./pages/Splash";
import Header from "./Components/Header/Header";
import Home from "./Components/Home/Home";
import Footer from "./Components/Footer/Footer";
import Login from "./pages/Login";

function App() {
  const [showMain, setShowMain] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // 1. Show Splash Screen first
  if (!showMain) {
    return <Splash onGetStarted={() => setShowMain(true)} />;
  }

  // 2. Show Login Screen if Admin icon is clicked
  if (isLoggingIn) {
    return <Login onBack={() => setIsLoggingIn(false)} />;
  }

  // 3. Show Main Website
  return (
    <main className="flex flex-col min-h-screen">
      <Header onAdminClick={() => setIsLoggingIn(true)} />
      <Home />
      <Footer />
    </main>
  );
}

export default App;