import React, { useState } from "react";
import { MessageSquare, Users, Mail, ArrowRight, ShieldCheck, CheckCircle, Lock, Search, FileText } from "lucide-react";

/* ================= 1. ENQUIRY INFO SECTION ================= */
const EnquiryInfoSection = () => {
  return (
    <section className="w-full bg-white py-20 px-10 md:px-16">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative flex justify-center items-center">
          <div className="absolute top-0 left-0 grid grid-cols-6 gap-3 opacity-30">
            {[...Array(30)].map((_, i) => (<div key={i} className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>))}
          </div>
          <div className="relative z-10 w-full max-w-md">
            <div className="absolute top-10 -right-4 bg-white border border-gray-100 rounded-2xl p-4 shadow-2xl flex items-center gap-4 animate-bounce duration-[3000ms]">
               <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white"><MessageSquare size={20} /></div>
               <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">New Enquiry</p>
                  <p className="text-sm font-bold text-gray-800">General Inquiry #240</p>
               </div>
            </div>
            <div className="absolute bottom-10 -left-8 bg-white border border-gray-100 rounded-2xl p-4 shadow-2xl flex items-center gap-4 animate-pulse">
               <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white"><Users size={20} /></div>
               <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Support</p>
                  <p className="text-sm font-bold text-gray-800">Visitor Verified</p>
               </div>
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
                <Mail size={300} className="text-blue-900" />
            </div>
          </div>
        </div>
        <div className="space-y-6 text-gray-800">
          <p className="text-xl font-medium text-blue-600 uppercase">Enquiry Management</p>
          <h2 className="text-5xl font-bold text-gray-900">How We Handle Your <span className="text-blue-600">Requirements</span></h2>
          <div className="space-y-5 text-lg text-gray-600">
            <p>Our enquiry management system ensures every visitor is tracked and every query is answered in real-time.</p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="text-sm font-bold text-gray-900">24/7 Tracking</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="text-sm font-bold text-gray-900">Verified Responses</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ================= 2. ANIMATED DETECTIVE ABOUT SECTION ================= */
const AboutDetectiveSection = () => {
  const allFeatures = [
    { icon: <ShieldCheck className="w-6 h-6 text-[#E25A45]" />, title: "Secure & Confidential", desc: "Enterprise-grade encryption and strict confidentiality protocols protect your sensitive information." },
    { icon: <Users className="w-6 h-6 text-[#E25A45]" />, title: "Verified Professionals", desc: "All detectives undergo rigorous background checks, certification, and continuous training." },
    { icon: <CheckCircle className="w-6 h-6 text-[#E25A45]" />, title: "Multi-Level Approval", desc: "Our multi-level verification system ensures that every report meets the highest standards." },
    { icon: <Lock className="w-6 h-6 text-[#E25A45]" />, title: "Privacy First", desc: "We ensure that your personal data and investigation details are never shared with third parties." },
    { icon: <Search className="w-6 h-6 text-[#E25A45]" />, title: "Deep Investigation", desc: "Advanced forensic tools and ground intelligence to uncover the deepest hidden facts." },
    { icon: <FileText className="w-6 h-6 text-[#E25A45]" />, title: "Detailed Reporting", desc: "Receive comprehensive digital reports with photo and video evidence for every case." },
  ];

  return (
    <section className="w-full bg-white py-20 px-10 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h4 className="text-4xl font-light text-gray-400">About</h4>
          <h2 className="text-6xl font-bold text-gray-900 leading-tight">Universal Detective</h2>
          <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
            <p>Founded in 2015, Global Detection System has grown to become a leading provider...</p>
            <p>With a team of over 500 certified detectives operating across 50 countries...</p>
          </div>
          <div className="flex gap-4 pt-4">
            <button className="bg-[#E25A45] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#d14d3a] transition shadow-lg">Contact us</button>
            <button className="border-2 border-gray-900 text-gray-900 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition">View Services</button>
          </div>
        </div>

        <div className="relative h-[500px] overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent z-10"></div>
          <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-white to-transparent z-10"></div>
          <div className="space-y-6 animate-vertical-scroll hover:pause-scroll">
            {[...allFeatures, ...allFeatures].map((item, index) => (
              <div key={index} className="bg-gradient-to-r from-[#E25A45] to-[#d14d3a] rounded-[30px] p-8 text-white shadow-xl mx-2">
                <div className="flex items-start gap-6">
                  <div className="bg-white p-3 rounded-2xl shrink-0">{item.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-white/80 text-sm leading-snug">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes vertical-scroll {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        .animate-vertical-scroll { animation: vertical-scroll 20s linear infinite; }
        .pause-scroll:hover { animation-play-state: paused; }
      `}</style>
    </section>
  );
};

/* ================= 3. INFINITE SLIDING COURSE CARDS (WITH VIDEO) ================= */
const CourseCardsSection = () => {
  const courses = [
    { id: 1, students: "240 students", duration: "1h 10m", title: "Ableton Live 10 : everything you need to know and more", author: "Arsène Rurangiza", price: "150€", videoUrl: "https://www.instagram.com/reel/DWNxprAApKs/?igsh=N2IxeW4xNjY0eHc3" },
    { id: 2, students: "652 students", duration: "2h 45m", title: "Create Ableton Live plugins using Max4Live", author: "Arsène Rurangiza", price: "150€", videoUrl: "https://www.instagram.com/reel/DVu7MPbAlmg/?igsh=c3ZkOGZ5aWtnbWN4" },
    { id: 3, students: "310 students", duration: "3h 20m", title: "Advanced Sound Design & Synthesis Masterclass", author: "Arsène Rurangiza", price: "150€", videoUrl: "https://www.instagram.com/reel/DVpxxA_Aj69/?igsh=MWV3ZHdrdjIxYnowZg==" },
    { id: 4, students: "120 students", duration: "4h 15m", title: "Mixing and Mastering for Electronic Music", author: "Arsène Rurangiza", price: "150€", videoUrl: "https://www.instagram.com/reel/DVgBH_qAq1g/?igsh=MWlsMGs5YzZjZDkybA==" },
    { id: 5, students: "450 students", duration: "2h 10m", title: "Music Theory for Electronic Producers", author: "Arsène Rurangiza", price: "150€", videoUrl: "https://www.instagram.com/reel/DUAH_P8AlIm/?igsh=ZWZvaGRhdTFva243" },
    { id: 6, students: "280 students", duration: "1h 50m", title: "Vocal Processing Masterclass", author: "Arsène Rurangiza", price: "150€", videoUrl: "https://www.instagram.com/reel/DTmhZiQAtu7/?igsh=eTVqY21rMGl2OXJp" },
    { id: 7, students: "500 students", duration: "3h 05m", title: "Serum Sound Design Deep Dive", author: "Arsène Rurangiza", price: "150€", videoUrl: "https://www.instagram.com/reel/DJeR-b0oqof/?igsh=czQ3c2pld2o0dm1n" },
    { id: 8, students: "190 students", duration: "2h 30m", title: "Logic Pro X: From Beginner to Pro", author: "Arsène Rurangiza", price: "150€", videoUrl: "https://www.instagram.com/reel/DJioafboQHS/?igsh=MXBjMXp4YzN2dGh4MA==" },
  ];

  const slidingCourses = [...courses, ...courses];

  return (
    <section className="w-full bg-white py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-10 md:px-16">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Featured Courses</h2>
      </div>

      <div className="relative flex overflow-hidden">
        <div className="flex animate-horizontal-scroll hover:pause-scroll gap-6 px-4">
          {slidingCourses.map((course, index) => (
            <a 
              key={index} 
              href={course.videoUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-shrink-0 w-[300px] bg-black rounded-xl overflow-hidden shadow-2xl flex flex-col transition-transform hover:scale-105 cursor-pointer"
            >
              <div className="h-44 bg-gray-200 overflow-hidden relative">
                {/* VIDEO PREVIEW */}
                <video 
                  className="w-full h-full object-cover"
                  muted 
                  loop 
                  onMouseOver={event => event.target.play()}
                  onMouseOut={event => event.target.pause()}
                >
                  <source src={course.videoUrl} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                   <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1"></div>
                   </div>
                </div>
              </div>

              <div className="p-5 flex flex-col flex-grow text-white">
                <div className="flex justify-between text-[10px] text-gray-400 font-medium mb-3 uppercase tracking-wider">
                  <span>{course.students}</span>
                  <span>{course.duration}</span>
                </div>

                <h3 className="text-base font-bold leading-snug mb-6 h-12 line-clamp-2">
                  {course.title}
                </h3>

                <div className="mt-auto flex justify-between items-end pt-4 border-t border-gray-800">
                  <span className="text-[10px] text-gray-400 font-medium italic">
                    {course.author}
                  </span>
                  <span className="text-lg font-bold tracking-tight">
                    {course.price}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes horizontal-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-300px * 8 - 1.5rem * 8)); }
        }
        .animate-horizontal-scroll {
          display: flex;
          animation: horizontal-scroll 30s linear infinite;
        }
        .pause-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

/* ================= 4. MAIN PAGE ================= */
function Home() {
  const [form, setForm] = useState({ firstName: "", lastName: "", mobile: "", email: "", message: "" });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); alert("Enquiry Sent Successfully!"); };

  return (
    <div className="min-h-screen w-full bg-white">
      <EnquiryInfoSection />
      
      <AboutDetectiveSection />

      {/* MESSAGE FORM SECTION */}
      <div className="flex items-center justify-center relative px-10 md:px-16 pb-20 bg-white">
        <div className="absolute right-0 top-0 w-[450px] h-[450px] bg-[#cfe3ff] rounded-bl-[200px] z-0 opacity-40"></div>
        <div className="w-full max-w-7xl z-10">
          <h2 className="text-center text-4xl font-bold mb-12 text-gray-900">Send us a message</h2>
          <div className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <input type="text" name="firstName" placeholder="First Name" onChange={handleChange} className="border-2 px-6 py-4 rounded-2xl w-full" />
              <input type="text" name="lastName" placeholder="Last Name" onChange={handleChange} className="border-2 px-6 py-4 rounded-2xl w-full" />
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <input type="text" name="mobile" placeholder="Mobile Number" onChange={handleChange} className="border-2 px-6 py-4 rounded-2xl w-full" />
              <input type="email" name="email" placeholder="Email" onChange={handleChange} className="border-2 px-6 py-4 rounded-2xl w-full" />
            </div>
            <textarea name="message" placeholder="Your Message" rows="5" onChange={handleChange} className="w-full border-2 px-6 py-4 rounded-2xl"></textarea>
            <div className="flex justify-center pt-6">
              <button onClick={handleSubmit} className="bg-orange-500 text-white px-16 py-4 rounded-2xl text-xl font-bold flex items-center gap-4">
                Send <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* FEATURED COURSES SECTION */}
      <CourseCardsSection />
      
    </div>
  );
}

export default Home;