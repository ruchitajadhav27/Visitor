import React, { useState } from "react";
import { Users, ArrowRight, ShieldCheck, CheckCircle, Lock, Search, FileText } from "lucide-react";
import API_URL from "../../api";
import toast, { Toaster } from "react-hot-toast";

const HeroSection = () => {
  return (
    <section id="about" className="relative w-full bg-white pt-12 md:pt-20 pb-2 md:pb-10 px-6 md:px-12 lg:px-24 flex flex-col md:flex-row items-center justify-between overflow-hidden">
      {/* Background Shape - Adjusted for mobile */}
      <div className="absolute right-0 top-0 w-full md:w-[55%] h-[50%] md:h-full bg-[#EAF2FF] -z-10 rounded-b-[100px] md:rounded-b-none md:rounded-l-[300px]"></div>
      
      <div className="w-full md:w-1/2 space-y-6 md:space-y-8 z-10 text-center md:text-left">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.2] md:leading-[1.1] text-gray-900">
          We help people to <br className="hidden md:block" /> get appointment <br className="hidden md:block" /> online
        </h1>
        <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-xl font-medium mx-auto md:mx-0">
          Loom Media provides innovative solutions to improve your branding and public relations. We strive to develop a community around your business, polishing your branding, and improving your public relations.
        </p>
      </div>

      <div className="w-full md:w-1/2 relative flex justify-center md:justify-end items-center mt-10 md:mt-0 z-10">
        <img 
          src="https://static.vecteezy.com/system/resources/previews/050/980/818/non_2x/3d-young-man-working-on-laptop-while-login-on-website-illustration-png.png"
          alt="3D Character" 
          className="w-full h-auto max-w-[320px] sm:max-w-[400px] md:max-w-[500px] drop-shadow-2xl animate-float"
        />
      </div>
    </section>
  );
};

const AboutDetectiveSection = () => {
  const allFeatures = [
    { icon: <ShieldCheck className="w-6 h-6 text-orange-600" />, title: "Training Programs", desc: "Professional training designed to build practical skills." },
    { icon: <Users className="w-6 h-6 text-orange-600" />, title: "Classes & Workshops", desc: "Interactive sessions to enhance learning through hands-on practice." },
    { icon: <CheckCircle className="w-6 h-6 text-orange-600" />, title: "Employee Support", desc: "Efficient coordination between staff and administration." },
    { icon: <Lock className="w-6 h-6 text-orange-600" />, title: "Internship Opportunities", desc: "Real-world experience on live projects." },
    { icon: <Search className="w-6 h-6 text-orange-600" />, title: "Job Assistance", desc: "Guidance and interview preparation for candidates." },
    { icon: <FileText className="w-6 h-6 text-orange-600" />, title: "Career Guidance", desc: "Expert advice to help individuals choose the right path." },
  ];

  return (
    <section id="service" className="w-full bg-white py-6 md:py-10 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="w-full grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="space-y-4 md:space-y-6 text-center lg:text-left">
          <h4 className="text-6xl md:text-8xl font-bold text-gray-400">Service</h4>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">Universal Detective</h2>
          <p className="text-base md:text-lg text-gray-600 leading-relaxed font-medium">Professional ecosystem bridging the gap between education and employment. Loom Media provides innovative solutions to improve your branding and public relations.</p>
        </div>
        
        {/* Scrollable container height adjusted for mobile */}
        <div className="relative h-[400px] md:h-[500px] overflow-hidden group">
          <div className="space-y-4 md:space-y-6 animate-vertical-scroll hover:pause-scroll">
            {[...allFeatures, ...allFeatures].map((item, index) => (
              <div key={index} className="bg-orange-500 rounded-[24px] md:rounded-[30px] p-6 md:p-8 text-white shadow-xl">
                <div className="flex items-start gap-4 md:gap-6">
                  <div className="bg-white p-3 rounded-2xl shrink-0">{item.icon}</div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold mb-1 md:mb-2">{item.title}</h3>
                    <p className="text-orange-50 text-xs md:text-sm">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{` 
        @keyframes vertical-scroll { 0% { transform: translateY(0); } 100% { transform: translateY(-50%); } } 
        .animate-vertical-scroll { animation: vertical-scroll 25s linear infinite; } 
        .pause-scroll:hover { animation-play-state: paused; } 
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }
        .animate-float { animation: float 4s ease-in-out infinite; }
      `}</style>
    </section>
  );
};

const CourseCardsSection = () => {
  const courses = [
    { id: 1, students: "240 students", duration: "1h 10m", title: "Full Stack Developer", author: "Mr.Pradip Dere", price: "16LPA", videoUrl: "https://www.instagram.com/reel/DWNxprAApKs/" },
    { id: 3, students: "310 students", duration: "3h 20m", title: "Product Support Executive", author: "Mr.Pramod Ptil.", price: "10LPA", videoUrl: "https://www.instagram.com/reel/DJioafboQHS/" },
    { id: 4, students: "120 students", duration: "4h 15m", title: "Ar Associate", author: "vaibhavi Shetve", price: "5.5LPA", videoUrl: "https://www.instagram.com/reel/DVgBH_qAq1g/" },
    { id: 5, students: "450 students", duration: "2h 10m", title: "SR.Application Support Engineer", author: "Mr.Yogesh Khillare", price: "12LPA", videoUrl: "https://www.instagram.com/reel/DUAH_P8AlIm/" },
    { id: 6, students: "280 students", duration: "1h 50m", title: "Power BI Developer", author: "Ms.Shraddha Parekh", price: "10LPA", videoUrl: "https://www.instagram.com/reel/DTmhZiQAtu7/" },
  ];

  return (
    <section className="w-full bg-white py-16 md:py-20 overflow-hidden">
      <div className="px-6 md:px-24 mb-10 md:mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">Featured Courses</h2>
      </div>

      <div className="relative w-full overflow-x-auto no-scrollbar">
        <div className="flex animate-horizontal-scroll hover:pause-scroll gap-4 md:gap-6 px-6 md:px-24 w-max">
          {[...courses, ...courses].map((course, index) => (
            <a 
              href={course.videoUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              key={index} 
              /* ADDED 'overflow-hidden' and 'no-scrollbar' here */
              className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[360px] h-[430px] md:h-[490px] bg-black rounded-xl overflow-hidden no-scrollbar shadow-2xl flex flex-col transition-transform hover:scale-105 cursor-pointer"
            >
              <div className="h-70 md:h-80 bg-gray-200 relative pointer-events-none overflow-hidden">
                {/* ADDED 'scrolling="no"' and 'no-scrollbar' to the iframe */}
                <iframe 
                  src={`${course.videoUrl}embed`} 
                  className="w-full h-full border-none no-scrollbar" 
                  scrolling="no"
                ></iframe>
              </div>
              <div className="p-4 md:p-6 text-white flex flex-col flex-grow overflow-hidden">
                <div className="flex justify-between text-[10px] text-gray-400"><span>{course.students}</span><span>{course.duration}</span></div>
                <h3 className="text-base md:text-lg font-bold mt-2 md:mt-0 mb-4 md:mb-6 line-clamp-2">{course.title}</h3>
                <div className="mt-auto pt-4 border-t border-gray-800 flex justify-between items-end">
                  <span className="text-[10px] italic">{course.author}</span>
                  <span className="text-lg md:text-xl font-bold">{course.price}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      <style>{` 
        @keyframes horizontal-scroll { 
          0% { transform: translateX(0); } 
          100% { transform: translateX(-50%); } 
        } 
        .animate-horizontal-scroll { 
          animation: horizontal-scroll 30s linear infinite; 
        } 
        .pause-scroll:hover { 
          animation-play-state: paused; 
        } 

        /* FORCE HIDE SCROLLBARS ON EVERYTHING WITH THIS CLASS */
        .no-scrollbar::-webkit-scrollbar {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }
        .no-scrollbar {
          -ms-overflow-style: none !important;
          scrollbar-width: none !important;
          overflow: hidden !important; /* Prevents internal scrolling */
        }
        
        /* Specific Fix for iFrames */
        iframe.no-scrollbar {
          overflow: hidden !important;
        }
      `}</style>
    </section>
  );
};

export default function Home() {
  const [form, setForm] = useState({ 
    firstName: "", 
    lastName: "", 
    mobile: "", 
    email: "", 
    message: "" 
  });
  
  // State for UI feedback
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!form.email || !form.message) {
      alert("Please fill in at least your email and message.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/contact/send`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Enquiry Sent Successfully!");
        // Clear the form after success
        setForm({ firstName: "", lastName: "", mobile: "", email: "", message: "" });
      } else {
        alert("Server Error: " + (data.error || "Failed to send message"));
      }
    } catch (error) {
      console.error("Connection Error:", error);
      alert("Could not connect to the server. Please ensure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-white">
      <HeroSection />
      <AboutDetectiveSection />
      <CourseCardsSection />
      
      {/* Contact Section */}
      <div id="contact" className="px-6 md:px-12 lg:px-24 pb-16 md:pb-20 pt-10 md:pt-6">
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-gray-900">Send us a message</h2>
        <div className="max-w-4xl mx-auto space-y-4 md:space-y-8">
          <div className="grid md:grid-cols-2 gap-4 md:gap-8">
            <input 
              className="border-2 px-5 py-3 md:px-6 md:py-4 rounded-xl md:rounded-2xl w-full outline-none focus:border-orange-500 transition-colors" 
              name="firstName" 
              value={form.firstName} // Bind value for clearing
              placeholder="First Name" 
              onChange={handleChange} 
            />
            <input 
              className="border-2 px-5 py-3 md:px-6 md:py-4 rounded-xl md:rounded-2xl w-full outline-none focus:border-orange-500 transition-colors" 
              name="lastName" 
              value={form.lastName}
              placeholder="Last Name" 
              onChange={handleChange} 
            />
          </div>
          <div className="grid md:grid-cols-2 gap-4 md:gap-8">
            <input 
              className="border-2 px-5 py-3 md:px-6 md:py-4 rounded-xl md:rounded-2xl w-full outline-none focus:border-orange-500 transition-colors" 
              name="mobile" 
              value={form.mobile}
              placeholder="Mobile" 
              onChange={handleChange} 
            />
            <input 
              className="border-2 px-5 py-3 md:px-6 md:py-4 rounded-xl md:rounded-2xl w-full outline-none focus:border-orange-500 transition-colors" 
              name="email" 
              type="email"
              value={form.email}
              placeholder="Email" 
              onChange={handleChange} 
            />
          </div>
          <textarea 
            className="w-full border-2 px-5 py-3 md:px-6 md:py-4 rounded-xl md:rounded-2xl outline-none focus:border-orange-500 transition-colors" 
            rows="5" 
            name="message" 
            value={form.message}
            placeholder="Message" 
            onChange={handleChange}
          ></textarea>
          <div className="flex justify-center pt-4 md:pt-6">
            <button 
              onClick={handleSubmit} 
              disabled={loading}
              className={`w-full md:w-auto bg-orange-500 text-white px-10 md:px-16 py-3 md:py-4 rounded-xl md:rounded-2xl text-lg md:text-xl font-bold flex items-center justify-center gap-4 hover:bg-orange-600 transition-all active:scale-95 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {loading ? "Sending..." : "Send"} <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}