import React, { useState } from "react";
import { MessageSquare, Users, Mail, ArrowRight } from "lucide-react";

/* ================= ENQUIRY ABOUT SECTION ================= */
const EnquiryInfoSection = () => {
  return (
    <section className="w-full bg-white py-20 px-6 md:px-24">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        
        {/* LEFT SIDE */}
        <div className="relative flex justify-center items-center">
          
          {/* Dot Grid */}
          <div className="absolute top-0 left-0 grid grid-cols-6 gap-3 opacity-30">
            {[...Array(30)].map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
            ))}
          </div>

          {/* Main Visual */}
          <div className="relative z-10 w-full max-w-md">
            
            <div className="flex justify-center mb-[-40px]">
              
            </div>

            {/* Bubble 1 */}
            <div className="absolute top-10 -right-4 bg-white border border-gray-100 rounded-2xl p-4 shadow-2xl flex items-center gap-4 animate-bounce duration-[3000ms]">
               <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white">
                  <MessageSquare size={20} />
               </div>
               <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">New Enquiry</p>
                  <p className="text-sm font-bold text-gray-800">General Inquiry #240</p>
               </div>
            </div>

            {/* Bubble 2 */}
            <div className="absolute bottom-10 -left-8 bg-white border border-gray-100 rounded-2xl p-4 shadow-2xl flex items-center gap-4 animate-pulse">
               <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white">
                  <Users size={20} />
               </div>
               <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Support</p>
                  <p className="text-sm font-bold text-gray-800">Visitor Verified</p>
               </div>
            </div>

            {/* Background Icon */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
                <Mail size={300} className="text-blue-900" />
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6 text-gray-800">
          <p className="text-xl font-medium text-blue-600 uppercase">Enquiry Management</p>

          <h2 className="text-5xl font-bold text-gray-900">
            How We Handle Your <span className="text-blue-600">Requirements</span>
          </h2>

          <div className="space-y-5 text-lg text-gray-600">
            <p>
              Our enquiry management system ensures every visitor is tracked 
              and every query is answered in real-time.
            </p>

            <p>
              We streamline communication and improve your professional image 
              with fast, data-driven responses.
            </p>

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

            <p className="font-semibold italic text-blue-800">
              Transforming enquiries into loyal customers.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

/* ================= MAIN PAGE ================= */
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

      {/* ABOUT SECTION */}
      <EnquiryInfoSection />

      {/* CONTACT FORM */}
      <div className="flex items-center justify-center relative px-4 pb-20">

        {/* SKY BLUE SHAPE */}
        <div className="absolute right-0 top-0 w-[550px] h-[550px] bg-[#cfe3ff] rounded-bl-[250px] z-0"></div>

        <div className="w-full max-w-7xl z-10">

          {/* TITLE */}
          <h2 className="text-center text-3xl font-semibold mb-10">
            Send us a message
          </h2>

          {/* FORM */}
          <div className="space-y-8">

            <div className="grid md:grid-cols-2 gap-8">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={form.firstName}
                onChange={handleChange}
                className="border-2 border-gray-400 px-5 py-4 rounded-xl text-lg outline-none focus:border-blue-400"
              />

              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={form.lastName}
                onChange={handleChange}
                className="border-2 border-gray-400 px-5 py-4 rounded-xl text-lg outline-none focus:border-blue-400"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <input
                type="text"
                name="mobile"
                placeholder="Mobile Number"
                value={form.mobile}
                onChange={handleChange}
                className="border-2 border-gray-400 px-5 py-4 rounded-xl text-lg outline-none focus:border-blue-400"
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className="border-2 border-gray-400 px-5 py-4 rounded-xl text-lg outline-none focus:border-blue-400"
              />
            </div>

            <textarea
              name="message"
              placeholder="Message"
              rows="6"
              value={form.message}
              onChange={handleChange}
              className="w-full border-2 border-gray-400 px-5 py-4 rounded-xl text-lg outline-none focus:border-blue-400"
            ></textarea>

            <div className="flex justify-center pt-6">
              <button
                onClick={handleSubmit}
                className="bg-orange-500 text-white px-14 py-4 rounded-xl hover:bg-orange-600 transition text-xl shadow-md flex items-center gap-3"
              >
                Send
                <ArrowRight />
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Home;