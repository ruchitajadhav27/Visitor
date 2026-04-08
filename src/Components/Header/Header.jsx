import React, { useEffect, useState } from "react";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c",
    title: "Visitor & Enquiry Management",
    subtitle: "Handle Visitors, Track Enquiries & Improve Efficiency",
  },
  {
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7",
    title: "Smart Enquiry Tracking",
    subtitle: "Monitor All Enquiries in Real-Time with Ease",
  },
  {
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    title: "Secure & Organized System",
    subtitle: "Manage Data Safely with Smart Automation",
  },
];

function Header() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="w-full relative h-[90vh] overflow-hidden">

      {/* ================= SLIDER ================= */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <img
            src={slide.image}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/60"></div>

          <div className="absolute bottom-24 left-10 text-white max-w-2xl">
            <h2 className="text-6xl font-bold">{slide.title}</h2>

            <p className="text-2xl mt-5 text-gray-300">
              {slide.subtitle}
            </p>

            <button className="mt-8 bg-[#E25A45] px-10 py-4 rounded-full text-xl font-bold">
              Enquiry Now
            </button>
          </div>
        </div>
      ))}

      {/* ================= NAVBAR ================= */}
      <div className="absolute top-0 left-0 w-full z-20 bg-black/30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

          {/* LOGO (ONLY COLOR CHANGED TO ORANGE) */}
          <div className="text-3xl font-bold text-[#E25A45]">
            Enquiry System
          </div>

          {/* ================= ORANGE GROUP BUTTON ================= */}
          <div className="flex bg-[#E25A45] rounded-full overflow-hidden shadow-lg">

            <a
              href="#"
              className="px-8 py-3 text-white font-semibold text-lg hover:bg-[#d14d3a] transition"
            >
              Home
            </a>

            <a
              href="#"
              className="px-8 py-3 text-white font-semibold text-lg hover:bg-[#d14d3a] transition"
            >
              About
            </a>

            <a
              href="#"
              className="px-8 py-3 text-white font-semibold text-lg hover:bg-[#d14d3a] transition"
            >
              Contact
            </a>

          </div>

          {/* PROFILE ICON */}
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            className="w-12 h-12 rounded-full bg-white p-1"
          />

        </div>
      </div>

      {/* DOTS */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full ${
              i === current ? "bg-[#E25A45]" : "bg-white/50"
            }`}
          />
        ))}
      </div>

    </header>
  );
}

export default Header;