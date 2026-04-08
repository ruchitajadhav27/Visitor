import React, { useEffect, useState } from "react";
import { ShieldCheck, Users, CheckCircle, ArrowUp } from "lucide-react";

/* ================= BACK TO TOP BUTTON ================= */
const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggle = () => {
      setVisible(window.scrollY > 200);
    };

    window.addEventListener("scroll", toggle);
    return () => window.removeEventListener("scroll", toggle);
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    visible && (
      <button
        onClick={scrollTop}
        className="fixed bottom-6 right-6 bg-[#E25A45] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition z-50"
      >
        <ArrowUp />
      </button>
    )
  );
};

/* ================= ABOUT SECTION (ALIGNMENT FIXED) ================= */
const AboutSection = () => {
  const features = [
    {
      icon: <ShieldCheck className="text-orange-600 w-8 h-8" />,
      title: "Secure & Confidential",
      desc: "Enterprise-grade encryption and strict confidentiality protocols protect your sensitive information.",
    },
    {
      icon: <Users className="text-orange-600 w-8 h-8" />,
      title: "Verified Professionals",
      desc: "Our team undergoes rigorous background checks and continuous training.",
    },
    {
      icon: <CheckCircle className="text-orange-600 w-8 h-8" />,
      title: "Multi-Level Approval",
      desc: "Every process is audited through multi-tier verification system.",
    },
  ];

  return (
    <div className="w-full bg-[#0B1220] text-white flex justify-center py-20 px-6 md:px-0 font-sans">
      {/* Container max-width and margin auto matches the slider perfectly */}
      <div className="max-w-[90%] w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div className="space-y-8 animate-fade-in">
          <div>
            <h4 className="text-orange-500 text-3xl italic mb-2 animate-pulse">
              About
            </h4>

            <h2 className="text-5xl md:text-7xl font-bold leading-tight">
              Universal <span className="text-orange-500">Service</span>
            </h2>
          </div>

          <div className="text-gray-400 text-lg space-y-6">
            <p>Founded in 2015, our system delivers smart management solutions.</p>
            <p>We focus on automation, accuracy, and modern digital experience.</p>
          </div>

          <div className="flex gap-6 pt-4">
            <button className="relative px-8 py-4 bg-orange-600 rounded-lg font-bold overflow-hidden group">
              <span className="absolute inset-0 bg-white w-0 group-hover:w-full transition-all duration-300"></span>
              <span className="relative group-hover:text-orange-600 transition">
                Contact Us
              </span>
            </button>

            <button className="relative px-8 py-4 border border-white rounded-lg font-bold overflow-hidden group">
              <span className="absolute inset-0 bg-orange-600 w-0 group-hover:w-full transition-all duration-300"></span>
              <span className="relative group-hover:text-white transition">
                View Services
              </span>
            </button>
          </div>
        </div>

        {/* RIGHT CARDS */}
        <div className="space-y-6">
          {features.map((item, i) => (
            <div
              key={i}
              className="group flex gap-6 p-6 bg-gradient-to-r from-orange-700 to-orange-900 rounded-3xl shadow-2xl hover:scale-[1.03] transition duration-500"
            >
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center group-hover:rotate-12 transition">
                {item.icon}
              </div>

              <div>
                <h3 className="text-xl font-bold group-hover:text-white">
                  {item.title}
                </h3>
                <p className="text-orange-100 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

/* ================= ABOUT SLIDES ================= */
const aboutSlides = [
  {
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216",
    title: "Who We Are",
    desc: "We are a modern technology-driven company focused on Visitor & Enquiry Management Systems.",
  },
  {
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978",
    title: "Our Mission",
    desc: "We aim to simplify business operations through automation and smart solutions.",
  },
  {
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c",
    title: "Why Choose Us",
    desc: "Secure, fast, and scalable system built for modern businesses.",
  },
];

/* ================= HOME PAGE ================= */
function Home() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % aboutSlides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#0f172a] text-white min-h-screen">

      {/* ABOUT SLIDER */}
      <section className="relative w-full h-[600px] overflow-hidden bg-[#121824] flex justify-center items-center">
        {aboutSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ${
              index === current
                ? "opacity-100 translate-x-0 z-10"
                : "opacity-0 translate-x-full z-0"
            }`}
          >
            {/* max-width [90%] ensures alignment with section below */}
            <div className="max-w-[90%] w-full grid md:grid-cols-2 gap-16 items-center px-6 md:px-0">
              <div>
                <h2 className="text-5xl font-bold">{slide.title}</h2>
                <p className="text-gray-400 text-xl mt-4">{slide.desc}</p>
              </div>

              <img
                src={slide.image}
                className="rounded-2xl shadow-2xl h-[400px] object-cover w-full hover:scale-105 transition duration-500"
                alt="About Slide"
              />
            </div>
          </div>
        ))}
      </section>

      {/* ABOUT SECTION (Now Aligned with Slider) */}
      <AboutSection />

      {/* BACK TO TOP BUTTON */}
      <ScrollToTop />

    </div>
  );
}

export default Home;