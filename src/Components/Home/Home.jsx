import React, { useState } from "react";
import { MessageSquare, Users, Mail, ArrowRight, ShieldCheck, CheckCircle, Lock, Search, FileText } from "lucide-react";
import InstagramSlider from "./Components/Home/InstagramSlider/InstagramSlider";
/* ================= 1. ANIMATED DETECTIVE ABOUT SECTION ================= */
const AboutDetectiveSection = () => {
  const allFeatures = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#E25A45]" />,
      title: "Secure & Confidential",
      desc: "Enterprise-grade encryption and strict confidentiality protocols protect your sensitive information.",
    },
    {
      icon: <Users className="w-6 h-6 text-[#E25A45]" />,
      title: "Verified Professionals",
      desc: "All detectives undergo rigorous background checks, certification, and continuous training.",
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-[#E25A45]" />,
      title: "Multi-Level Approval",
      desc: "Our multi-level verification system ensures that every report meets the highest standards.",
    },
    {
      icon: <Lock className="w-6 h-6 text-[#E25A45]" />,
      title: "Privacy First",
      desc: "We ensure that your personal data and investigation details are never shared with third parties.",
    },
    {
      icon: <Search className="w-6 h-6 text-[#E25A45]" />,
      title: "Deep Investigation",
      desc: "Advanced forensic tools and ground intelligence to uncover the deepest hidden facts.",
    },
    {
      icon: <FileText className="w-6 h-6 text-[#E25A45]" />,
      title: "Detailed Reporting",
      desc: "Receive comprehensive digital reports with photo and video evidence for every case.",
    },
  ];

  return (
    <section className="w-full bg-white py-20 px-10 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        
        <div className="space-y-6">
          <h4 className="text-4xl font-light text-gray-400">Service</h4>
          <h2 className="text-6xl font-bold text-gray-900 leading-tight">
            Universal Detective
          </h2>
          <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
            <p>
              Founded in 2015, Global Detection System has grown to become a leading provider of professional 
              investigation and detection services worldwide. Our mission is to deliver truth, justice, and 
              peace of mind.
            </p>
            <p>
              With a team of over 500 certified detectives operating across 50 countries, we handle everything 
              from background checks to corporate investigations.
            </p>
          </div>
          
          <div className="flex gap-4 pt-4">
            <button className="bg-[#E25A45] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#d14d3a] transition shadow-lg">
              Contact us
            </button>
            <button className="border-2 border-gray-900 text-gray-900 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition">
              View Services
            </button>
          </div>
        </div>

        <div className="relative h-[500px] overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent z-10"></div>
          <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-white to-transparent z-10"></div>

          <div className="space-y-6 animate-vertical-scroll hover:pause-scroll">
            {[...allFeatures, ...allFeatures].map((item, index) => (
              <div 
                key={index}
                className="bg-gradient-to-r from-[#E25A45] to-[#d14d3a] rounded-[30px] p-8 text-white shadow-xl mx-2"
              >
                <div className="flex items-start gap-6">
                  <div className="bg-white p-3 rounded-2xl shrink-0">
                    {item.icon}
                  </div>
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
        .animate-vertical-scroll {
          animation: vertical-scroll 20s linear infinite;
        }
        .pause-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

/* ================= 2. ENQUIRY INFO SECTION ================= */
const EnquiryInfoSection = () => {
  return (
    <section className="w-full bg-white py-20 px-10 md:px-16">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        
        <div className="relative flex justify-center items-center">
          <div className="absolute top-0 left-0 grid grid-cols-6 gap-3 opacity-30">
            {[...Array(30)].map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
            ))}
          </div>

          <div className="relative z-10 w-full max-w-md">
            <div className="absolute top-10 -right-4 bg-white border border-gray-100 rounded-2xl p-4 shadow-2xl flex items-center gap-4 animate-bounce duration-[3000ms]">
               <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white">
                  <MessageSquare size={20} />
               </div>
               <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">New Enquiry</p>
                  <p className="text-sm font-bold text-gray-800">General Inquiry #240</p>
               </div>
            </div>

            <div className="absolute bottom-10 -left-8 bg-white border border-gray-100 rounded-2xl p-4 shadow-2xl flex items-center gap-4 animate-pulse">
               <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white">
                  <Users size={20} />
               </div>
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
          <h2 className="text-5xl font-bold text-gray-900">
            How We Handle Your <span className="text-blue-600">Requirements</span>
          </h2>
          <div className="space-y-5 text-lg text-gray-600">
            <p>Our enquiry management system ensures every visitor is tracked and every query is answered in real-time.</p>
            <p>We streamline communication and improve your professional image with fast, data-driven responses.</p>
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

/* ================= 3. INSTAGRAM CARDS ================= */
const InstagramCardsSection = () => {
  const profiles = [
    {
      name: "John Detective",
      desc: "Expert in corporate investigations.",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
      link: "https://instagram.com/",
    },
    {
      name: "Sarah Analyst",
      desc: "Cyber forensic specialist.",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
      link: "https://instagram.com/",
    },
    {
      name: "Mike Inspector",
      desc: "10+ years field experience.",
      img: "https://randomuser.me/api/portraits/men/75.jpg",
      link: "https://instagram.com/",
    },
  ];

  return (
    <section className="w-full bg-white py-20 px-10 md:px-16">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-12">
          Follow Our Detectives
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {profiles.map((p, i) => (
            <div
              key={i}
              onClick={() => window.open(p.link, "_blank")}
              className="cursor-pointer bg-white border rounded-3xl p-6 shadow-lg hover:scale-105 transition"
            >
              <img src={p.img} className="w-24 h-24 mx-auto rounded-full border-4 border-orange-500" />
              <h3 className="text-xl font-bold mt-4">{p.name}</h3>
              <p className="text-gray-600 text-sm mt-2">{p.desc}</p>

              <button className="mt-4 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white px-6 py-2 rounded-full">
                View Instagram
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ================= 4. MAIN PAGE ================= */
function Home() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    alert("Enquiry Sent Successfully!");
  };

  return (
    <div className="min-h-screen w-full bg-white">

      <EnquiryInfoSection />
      <AboutDetectiveSection />

      <div className="flex items-center justify-center relative px-10 md:px-16 pb-20 bg-white">
        <div className="absolute right-0 top-0 w-[450px] h-[450px] bg-[#cfe3ff] rounded-bl-[200px] z-0 opacity-40"></div>

        <div className="w-full max-w-7xl z-10">
          <h2 className="text-center text-4xl font-bold mb-12 text-gray-900">
            Send us a message
          </h2>

          <div className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <input type="text" name="firstName" placeholder="First Name" onChange={handleChange} className="border-2 px-6 py-4 rounded-2xl" />
              <input type="text" name="lastName" placeholder="Last Name" onChange={handleChange} className="border-2 px-6 py-4 rounded-2xl" />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <input type="text" name="mobile" placeholder="Mobile Number" onChange={handleChange} className="border-2 px-6 py-4 rounded-2xl" />
              <input type="email" name="email" placeholder="Email" onChange={handleChange} className="border-2 px-6 py-4 rounded-2xl" />
            </div>

            <textarea name="message" placeholder="Your Message" rows="5" onChange={handleChange} className="w-full border-2 px-6 py-4 rounded-2xl"></textarea>

            <div className="flex justify-center pt-6">
              <button onClick={handleSubmit} className="bg-orange-500 text-white px-16 py-4 rounded-2xl text-xl font-bold flex items-center gap-4">
                Send
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ INSTAGRAM SECTION ADDED */}
      <InstagramCardsSection />

    </div>
  );
}

export default Home;