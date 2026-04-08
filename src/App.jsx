import React, { useState } from "react";
import Splash from "./pages/Splash";
import Header from "./Components/Header/Header";
import Home from "./Components/Home/Home";
import Footer from "./Components/Footer/Footer";
import Login from "./pages/Login";

function App() {
  const [showMain, setShowMain] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

<<<<<<< HEAD
  // If we haven't clicked "Get Started" on Splash, show Splash
  if (!showMain) {
    return <Splash onGetStarted={() => setShowMain(true)} />;
  }

  // If we clicked the Admin icon, show Login
  if (isLoggingIn) {
    return <Login onBack={() => setIsLoggingIn(false)} />;
  }

  // Otherwise, show the main website
  return (
    <main className="flex flex-col min-h-screen">
      {/* Passing the function here fixes the ReferenceError */}
      <Header onAdminClick={() => setIsLoggingIn(true)} />
      
      <div className="flex-grow flex items-center justify-center bg-slate-100">
          <h2 className="text-xl text-gray-400">Main Dashboard Content...</h2>
      </div>

      <Footer />
    </main>
=======
  return (
    <>
      {!showMain ? (
        <Splash onGetStarted={() => setShowMain(true)} />
      ) : (
        <>
          <Header />
          <Home />
          <Footer />
        </>
      )}
    </>
>>>>>>> 8809f338510cc07a5f35f1c777fb6a93635602ad
  );
}

export default App;