import React, { useState } from "react";
import Splash from "./pages/Splash";
import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";

function App() {
  const [showMain, setShowMain] = useState(false);

  if (!showMain) {
    return <Splash onGetStarted={() => setShowMain(true)} />;
  }

  return (
    <main>
      <Header />
      <Footer />
    </main>
  );
}

export default App;