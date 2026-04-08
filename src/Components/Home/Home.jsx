import React, { useEffect, useState } from "react";

const aboutSlides = [
  {
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216",
    title: "Who We Are",
    desc: "We are a modern technology-driven company focused on building intelligent Visitor & Enquiry Management Systems. Our platform helps organizations streamline front-desk operations, track visitor activity in real-time, and maintain a structured enquiry workflow with ease and accuracy.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978",
    title: "Our Mission",
    desc: "Our mission is to simplify and automate business operations through innovative digital solutions. We aim to reduce manual effort, improve operational efficiency, and deliver a seamless user experience for managing enquiries, visitors, and customer interactions in a smart and scalable way.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c",
    title: "Why Choose Us",
    desc: "We provide a secure, fast, and highly reliable system designed for modern businesses. Our solution is built with scalability, performance, and user experience in mind, helping organizations improve productivity, enhance data management, and ensure smooth day-to-day operations.",
  },
];

function Home() {
  const [current, setCurrent] = useState(0);

  // Auto slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % aboutSlides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#0f172a] text-white min-h-screen">

     

       

      {/* ================= ABOUT US SLIDER ================= */}
      <section
        id="about"
        className="relative w-full h-[600px] overflow-hidden bg-[#121824]"
      >
        {aboutSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ${
              index === current
                ? "opacity-100 translate-x-0 z-10"
                : "opacity-0 translate-x-full z-0"
            }`}
          >
            <div className="max-w-[90%] w-full px-6 grid md:grid-cols-2 gap-16 items-center">

              {/* TEXT */}
              <div className="space-y-6">
                <h2 className="text-5xl font-bold">{slide.title}</h2>

                <p className="text-gray-400 text-xl leading-relaxed">
                  {slide.desc}
                </p>
              </div>

              {/* IMAGE */}
              <div className="transform hover:scale-105 transition duration-500">
                <img
                  src={slide.image}
                  alt=""
                  className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
                />
              </div>

            </div>
          </div>
        ))}

        {/* DOTS */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
          {aboutSlides.map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full ${
                i === current ? "bg-[#E25A45]" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </section>

     

    </div>
  );
}

export default Home;