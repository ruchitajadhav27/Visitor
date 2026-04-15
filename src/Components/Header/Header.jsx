import React, { useEffect, useState } from "react";

const slides = [
  { image: "https://images.unsplash.com/photo-1497366216548-37526070297c", title: "Visitor & Enquiry Management", subtitle: "Handle Visitors, Track Enquiries & Improve Efficiency" },
  { image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7", title: "Smart Enquiry Tracking", subtitle: "Monitor All Enquiries in Real-Time with Ease" },
  { image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d", title: "Secure & Organized System", subtitle: "Manage Data Safely with Smart Automation" },
];

function Header({ onAdminClick, onUserClick }) {
  const [current, setCurrent] = useState(0);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const interval = setInterval(() => setCurrent((prev) => (prev + 1) % slides.length), 4000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (item) => {
    setActive(item);
    const element = document.getElementById(item.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="home" className="w-full relative bg-white">
      
      {/* NAVBAR (Partner UI) */}
      <nav className="fixed top-0 left-0 w-full z-[100] bg-white shadow-md border-b border-gray-100">
        <div className="w-full px-6 md:px-25 py-5 flex items-center justify-between">
          
          <div className="text-3xl font-bold text-[#E25A45] cursor-pointer" onClick={() => scrollToSection("Home")}>
            Enquiry System
          </div>

          <div className="hidden md:flex items-center border border-gray-300 rounded-full overflow-hidden bg-white">
            {["Home", "About", "Service", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`px-8 py-3 text-base font-semibold transition ${
                  active === item ? "bg-[#E25A45] text-white" : "text-gray-800 hover:bg-gray-100"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* ADMIN BUTTON */}
          <div onClick={onAdminClick} className="w-10 h-10 rounded-full bg-[#E25A45] flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-md">
            <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" className="w-6 h-6" alt="Admin" />
          </div>
        </div>
      </nav>

      {/* SLIDER */}
      <header className="w-full relative h-[95vh] overflow-hidden">
        {slides.map((slide, index) => (
          <div key={index} className={`absolute inset-0 transition-opacity duration-1000 ${index === current ? "opacity-100 z-10" : "opacity-0 z-0"}`}>
            
            <img src={slide.image} className="w-full h-full object-cover" alt="slide" />
            <div className="absolute inset-0 bg-black/60"></div>

            <div className="absolute bottom-32 left-0 w-full px-6 md:px-25 text-white">
              <div className="max-w-2xl">
                
                <h2 className="text-4xl md:text-6xl font-bold">{slide.title}</h2>
                <p className="text-xl md:text-2xl mt-5 text-gray-300">{slide.subtitle}</p>

                {/* ✅ YOUR USER LOGIN BUTTON */}
                <button
                  onClick={onUserClick}
                  className="mt-8 bg-[#E25A45] px-10 py-4 rounded-full text-xl font-bold hover:bg-[#d14d3a] transition"
                >
                  Enquiry Now / User Login
                </button>

              </div>
            </div>
          </div>
        ))}
      </header>
    </div>
  );
}

export default Header;