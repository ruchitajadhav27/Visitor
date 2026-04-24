import React, { useEffect, useState } from "react";
import { FaBars, FaTimes ,FaUserShield } from "react-icons/fa"; // Using react-icons for the menu

const slides = [
  { image: "https://images.unsplash.com/photo-1497366216548-37526070297c", title: "Visitor & Enquiry Management", subtitle: "Handle Visitors, Track Enquiries & Improve Efficiency" },
  { image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7", title: "Smart Enquiry Tracking", subtitle: "Monitor All Enquiries in Real-Time with Ease" },
  { image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d", title: "Secure & Organized System", subtitle: "Manage Data Safely with Smart Automation" },
];

function Header({ onAdminClick, onUserClick }) {
  const [current, setCurrent] = useState(0);
  const [active, setActive] = useState("Home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setCurrent((prev) => (prev + 1) % slides.length), 4000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (item) => {
    setActive(item);
    setIsMenuOpen(false); // Close menu on mobile after click
    const element = document.getElementById(item.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="home" className="w-full relative bg-white">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-[100] bg-white shadow-md border-b border-gray-100">
        <div className="w-full px-6 md:px-20 lg:px-25 py-4 md:py-5 flex items-center justify-between">
          
          {/* Logo */}
          <div className="text-xl md:text-3xl font-bold text-[#E25A45] cursor-pointer" onClick={() => scrollToSection("Home")}>
            Enquiry System
          </div>

          {/* DESKTOP MENU (Hidden on Mobile) */}
          <div className="hidden md:flex items-center border border-gray-300 rounded-full overflow-hidden bg-white">
            {["Home", "About", "Service", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`px-6 lg:px-8 py-3 text-base font-semibold transition ${
                  active === item ? "bg-[#E25A45] text-white" : "text-gray-800 hover:bg-gray-100"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* RIGHT SIDE BUTTONS (Admin + Hamburger) */}
          <div className="flex items-center gap-4">
            {/* ADMIN BUTTON */}
            <div 
  onClick={onAdminClick} 
  className="relative group cursor-pointer"
>
  {/* The Container */}
  <div className="w-11 h-11 flex items-center justify-center bg-slate-50 border-2 border-slate-100 rounded-2xl transition-all duration-300 group-hover:bg-[#E25A45] group-hover:border-[#E25A45] group-hover:shadow-lg group-hover:shadow-[#E25A45]/30">
    
   <img 
  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" 
  className="w-6 h-6 transition-all duration-300 group-hover:brightness-0 group-hover:invert" 
  alt="Admin" 
/>

    {/* Subtle Notification/Active Dot */}
    <span className="absolute -top-1 -right-1 flex h-3 w-3">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E25A45] opacity-75"></span>
      <span className="relative inline-flex rounded-full h-3 w-3 bg-[#E25A45] border-2 border-white"></span>
    </span>
  </div>
</div>

            {/* HAMBURGER ICON (Visible on Mobile Only) */}
            <button className="md:hidden text-2xl text-gray-800" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* MOBILE DROPDOWN MENU */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 animate-fadeIn">
            {["Home", "About", "Service", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`block w-full text-left px-6 py-4 text-lg font-semibold border-b border-gray-50 ${
                  active === item ? "text-[#E25A45] bg-gray-50" : "text-gray-800"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* SLIDER */}
      <header className="w-full relative h-[100vh] md:h-[95vh] overflow-hidden">
        {slides.map((slide, index) => (
          <div key={index} className={`absolute inset-0 transition-opacity duration-1000 ${index === current ? "opacity-100 z-10" : "opacity-0 z-0"}`}>
            
            <img src={slide.image} className="w-full h-full object-cover" alt="slide" />
            <div className="absolute inset-0 bg-black/60"></div>

            {/* Content Container - Adjusted for mobile centering/bottom alignment */}
            <div className="absolute bottom-20 md:bottom-32 left-0 w-full px-6 md:px-20 lg:px-25 text-white">
              <div className="max-w-2xl">
                
                {/* Responsive Headings */}
                <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight">
                  {slide.title}
                </h2>
                <p className="text-lg md:text-2xl mt-4 md:mt-5 text-gray-300">
                  {slide.subtitle}
                </p>

                {/* Responsive Button */}
                <button
                  onClick={onUserClick}
                  className="mt-6 md:mt-8 bg-[#E25A45] px-8 md:px-10 py-3 md:py-4 rounded-full text-lg md:text-xl font-bold hover:bg-[#d14d3a] transition shadow-lg"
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