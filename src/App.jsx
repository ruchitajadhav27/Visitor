import React, { useState } from "react";
import Splash from "./pages/Splash";
import Header from "./Components/Header/Header";
import Home from "./Components/Home/Home";
import Footer from "./Components/Footer/Footer";

function App() {
  const [showMain, setShowMain] = useState(false);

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
  );
}

export default App;