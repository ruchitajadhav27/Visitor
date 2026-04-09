import React, { useEffect, useState } from "react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c",
    title: "Visitor & Enquiry Management",
    subtitle: "Handle Visitors, Track Enquiries & Improve Efficiency",
  },
  {
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7",
    title: "Smart Enquiry Tracking",
    subtitle: "Monitor All Enquiries in Real-Time with Ease",
  },
  {
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    title: "Secure & Organized System",
    subtitle: "Manage Data Safely with Smart Automation",
  },
];

function Header({ onAdminClick }) {
  const [current, setCurrent] = useState(0);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="w-full relative h-[90vh] overflow-hidden">

      {/* SLIDER */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <img src={slide.image} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60"></div>

          <div className="absolute bottom-24 left-10 text-white max-w-2xl">
            <h2 className="text-6xl font-bold">{slide.title}</h2>
            <p className="text-2xl mt-5 text-gray-300">{slide.subtitle}</p>

            <button className="mt-8 bg-[#E25A45] px-10 py-4 rounded-full text-xl font-bold hover:bg-[#d14d3a] transition">
              Enquiry Now
            </button>
          </div>
        </div>
      ))}

      {/* NAVBAR */}
      <div className="absolute top-0 left-0 w-full z-20 bg-black/30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

          {/* LOGO */}
          <div className="text-3xl font-bold text-[#E25A45]">
            Enquiry System
          </div>

          {/* ================= UPDATED MENU ================= */}
          <div className="flex items-center border border-white/50 rounded-full overflow-hidden">

            {/* HOME */}
            <button
              onClick={() => setActive("Home")}
              className={`px-8 py-3 text-base font-semibold transition ${
                active === "Home"
                  ? "bg-[#E25A45] text-white"
                  : "text-white hover:bg-white/10"
              }`}
            >
              Home
            </button>

            {/* ABOUT */}
            <button
              onClick={() => setActive("About")}
              className={`px-8 py-3 text-base font-semibold transition ${
                active === "About"
                  ? "bg-[#E25A45] text-white"
                  : "text-white hover:bg-white/10"
              }`}
            >
              About
            </button>

             {/* SERVICES */}
            <button
              onClick={() => setActive("Service")}
              className={`px-8 py-3 text-base font-semibold transition ${
                active === "Service"
                  ? "bg-[#E25A45] text-white"
                  : "text-white hover:bg-white/10"
              }`}
            >
              Service
            </button>


            {/* CONTACT */}
            <button
              onClick={() => setActive("Contact")}
              className={`px-8 py-3 text-base font-semibold transition ${
                active === "Contact"
                  ? "bg-[#E25A45] text-white"
                  : "text-white hover:bg-white/10"
              }`}
            >
              Contact
            </button>

          </div>

          {/* AVATAR (UNCHANGED) */}
          <div
            onClick={onAdminClick}
            className="w-10 h-10 rounded-full bg-[#E25A45] flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-md"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              className="w-6 h-6"
              alt="Admin"
            />
          </div>

        </div>
      </div>

    </header>
  );
}

export default Header;