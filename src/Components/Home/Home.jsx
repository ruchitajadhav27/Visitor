import React, { useState } from "react";
import { Users, ArrowRight, ShieldCheck, CheckCircle, Lock, Search, FileText } from "lucide-react";
// Jar Header folder chya baher asel tr ../ vapra, jar same folder madhe asel tr ./ vapra
import Header from "../Header/Header"; 

const HeroSection = () => {
  return (
    <section id="about" className="relative w-full bg-white pt-40 pb-20 px-25 flex flex-col md:flex-row items-center justify-between overflow-hidden">
      <div className="absolute right-0 top-0 w-[55%] h-full bg-[#EAF2FF] -z-10" style={{ borderTopLeftRadius: "300px", borderBottomLeftRadius: "300px" }}></div>
      <div className="md:w-1/2 space-y-8 z-10">
        <h1 className="text-7xl font-bold leading-[1.1] text-gray-900">We help people to <br /> get appointment <br /> in online</h1>
        <p className="text-gray-600 text-lg leading-relaxed max-w-xl font-medium">Loom Media provides innovative solutions to improve your branding and public relations. We offer businesses innovative solutions that deliver the right type of audience to you in the most effective strategies possible. WE strive to develop a community around your bussiness,polishing your barnding,and improving your public relations.</p>
      </div>
      <div className="md:w-1/2 relative flex justify-end items-center mt-12 md:mt-0 z-10">
        <img 
          src="https://static.vecteezy.com/system/resources/previews/050/980/818/non_2x/3d-young-man-working-on-laptop-while-login-on-website-illustration-png.png"
          alt="3D Character" 
          className="w-full h-auto max-w-[500px] drop-shadow-2xl"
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
    <section id="service" className="w-full bg-white py-20 px-25 overflow-hidden">
      <div className="w-full grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h4 className="text-4xl font-bold text-gray-400">Service</h4>
          <h2 className="text-6xl font-bold text-gray-900 leading-tight">Universal Detective</h2>
          <p className="text-lg text-gray-600 leading-relaxed font-medium">Professional ecosystem bridging the gap between education and employment. Loom Media provides innovative solutions to improve your branding and public relations. We offer businesses innovative solutions that deliver the right type of audience to you in the most effective strategies possible.</p>
        </div>
        <div className="relative h-[500px] overflow-hidden group">
          <div className="space-y-6 animate-vertical-scroll hover:pause-scroll">
            {[...allFeatures, ...allFeatures].map((item, index) => (
              <div key={index} className="bg-orange-500 rounded-[30px] p-8 text-white shadow-xl">
                <div className="flex items-start gap-6">
                  <div className="bg-white p-3 rounded-2xl">{item.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-orange-50 text-sm">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style jsx>{` @keyframes vertical-scroll { 0% { transform: translateY(0); } 100% { transform: translateY(-50%); } } .animate-vertical-scroll { animation: vertical-scroll 25s linear infinite; } .pause-scroll:hover { animation-play-state: paused; } `}</style>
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
    <section className="w-full bg-white py-20 overflow-hidden">
      <div className="px-25 mb-12">
        <h2 className="text-4xl font-bold text-gray-900 text-center">Featured Courses</h2>
      </div>
      <div className="relative w-full overflow-x-hidden overflow-y-hidden no-scrollbar">
        <div className="flex animate-horizontal-scroll hover:pause-scroll gap-6 px-25">
          {[...courses, ...courses].map((course, index) => (
            <a 
              href={course.videoUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              key={index} 
              className="flex-shrink-0 w-[380px] h-[520px] bg-black rounded-xl overflow-hidden shadow-2xl flex flex-col transition-transform hover:scale-105 cursor-pointer decoration-transparent"
            >
              <div className="h-80 bg-gray-200 relative">
                <iframe src={`${course.videoUrl}embed`} className="w-full h-full border-none pointer-events-none"></iframe>
              </div>
              <div className="p-6 text-white flex flex-col flex-grow">
                <div className="flex justify-between text-[10px] text-gray-400"><span>{course.students}</span><span>{course.duration}</span></div>
                <h3 className="text-lg font-bold mb-6">{course.title}</h3>
                <div className="mt-auto pt-4 border-t border-gray-800 flex justify-between items-end"><span className="text-[10px] italic">{course.author}</span><span className="text-xl font-bold">{course.price}</span></div>
              </div>
            </a>
          ))}
        </div>
      </div>
      <style jsx>{` 
        @keyframes horizontal-scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } } 
        .animate-horizontal-scroll { display: flex; width: max-content; animation: horizontal-scroll 30s linear infinite; } 
        .pause-scroll:hover { animation-play-state: paused; } 
        .no-scrollbar::-webkit-scrollbar { display: none !important; }
        .no-scrollbar { -ms-overflow-style: none !important; scrollbar-width: none !important; }
      `}</style>
    </section>
  );
};

export default function Home() {
  const [form, setForm] = useState({ firstName: "", lastName: "", mobile: "", email: "", message: "" });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); alert("Enquiry Sent Successfully!"); };

  return (
    <div className="min-h-screen w-full bg-white">
      <Header onAdminClick={() => alert("Admin Panel coming soon!")} />
      
      <HeroSection />
      
      <AboutDetectiveSection />

      <CourseCardsSection />
      
      {/* Contact Section - Full Width px-25 as requested */}
      <div id="contact" className="px-25 pb-20 pt-20">
        <h2 className="text-center text-4xl font-bold mb-12 text-gray-900">Send us a message</h2>
        <div className="space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <input className="border-2 px-6 py-4 rounded-2xl w-full" name="firstName" placeholder="First Name" onChange={handleChange} />
            <input className="border-2 px-6 py-4 rounded-2xl w-full" name="lastName" placeholder="Last Name" onChange={handleChange} />
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <input className="border-2 px-6 py-4 rounded-2xl w-full" name="mobile" placeholder="Mobile" onChange={handleChange} />
            <input className="border-2 px-6 py-4 rounded-2xl w-full" name="email" placeholder="Email" onChange={handleChange} />
          </div>
          <textarea className="w-full border-2 px-6 py-4 rounded-2xl" rows="5" name="message" placeholder="Message" onChange={handleChange}></textarea>
          <div className="flex justify-center pt-6">
            <button onClick={handleSubmit} className="bg-orange-500 text-white px-16 py-4 rounded-2xl text-xl font-bold flex items-center gap-4 hover:bg-orange-600 transition-all">
              Send <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}