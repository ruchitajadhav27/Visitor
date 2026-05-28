import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

const Footer = () => {
  // ✅ Linked directly to your landing page section container target IDs
  const quickLinks = [
    { name: 'Home', href: '#' },
    { name: 'Service', href: '#service' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  const businessHours = [
    { day: 'Monday', time: '09:00 AM - 18:00 PM' },
    { day: 'Tuesday', time: '09:00 AM - 18:00 PM' },
    { day: 'Wednesday', time: '09:00 AM - 18:00 PM' },
    { day: 'Thursday', time: '09:00 AM - 18:00 PM' },
    { day: 'Friday', time: '09:00 AM - 18:00 PM' },
  ];

  // Official brand logos with exact corporate hex colors and structures
  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/nexuxctc/p",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5">
          <path fill="#0A66C2" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/>
        </svg>
      ),
      shadowClass: "hover:shadow-[0_0_12px_rgba(10,102,194,0.5)]"
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/100092539515709/",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5">
          <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
      shadowClass: "hover:shadow-[0_0_12px_rgba(24,119,242,0.5)]"
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/nexus_ctc?igsh=Ymo5ZGZtemh3bm5r",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-5 h-5">
          <defs>
            <linearGradient id="ig-grad" x1="14.184%" y1="91.564%" x2="86.974%" y2="8.016%">
              <stop offset="0%" stopColor="#f09433" />
              <stop offset="30%" stopColor="#e6683c" />
              <stop offset="50%" stopColor="#dc2743" />
              <stop offset="75%" stopColor="#cc2366" />
              <stop offset="100%" stopColor="#bc1888" />
            </linearGradient>
          </defs>
          <path fill="url(#ig-grad)" d="M462.3 62.6C407.5 15.9 326 0 256 0 186 0 104.5 15.9 49.7 62.6 15.8 91.5 0 134 0 187v138c0 53 15.8 95.5 49.7 124.4 54.8 46.7 136.3 62.6 206.3 62.6 70 0 151.5-15.9 206.3-62.6 33.9-28.9 49.7-71.4 49.7-124.4V187c0-53-15.8-95.5-49.7-124.4zM256 386c-71.8 0-130-58.2-130-130s58.2-130 130-130 130 58.2 130 130-58.2 130-130 130zm122-244c-16.6 0-30-13.4-30-30s13.4-30 30-30 30 13.4 30 30-13.4 30-30 30z"/>
          <circle cx="256" cy="256" r="82" fill="url(#ig-grad)" />
        </svg>
      ),
      shadowClass: "hover:shadow-[0_0_12px_rgba(220,39,67,0.5)]"
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/@NexusCorporateTrainingCentre",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5">
          <path fill="#FF0000" d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.516 0-9.387.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.387.508 9.387.508s7.518 0 9.387-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      ),
      shadowClass: "hover:shadow-[0_0_12px_rgba(255,0,0,0.5)]"
    }
  ];

  return (
    <footer className="w-full bg-gradient-to-br from-orange-50 via-white to-orange-50 font-sans border-t border-gray-100">
      {/* Decorative top bar with gradient matching orange/purple components */}
      <div className="w-full h-1.5 bg-gradient-to-r from-purple-500 via-orange-500 to-purple-600"></div>

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand & Social Icons Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-purple-50 rounded-lg">
                <svg width="24" height="24" viewBox="0 0 40 40" fill="none">
                  <path d="M10 10C10 10 5 15 5 20C5 25 10 30 10 30H30C30 30 35 25 35 20C35 15 30 10 30 10" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round"/>
                  <path d="M15 20H25" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round"/>
                </svg>
              </div>
              
              {/* Serif Font Face matching the reference brand with the vibrant corporate orange 'X' */}
              <span className="text-3xl font-bold text-[#0F172A]" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
                NE<span className="text-[#E25A45]">X</span>US
              </span>
            </div>
            
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs font-medium">
              Providing innovative solutions and community-focused services for your professional growth.
            </p>

            {/* Interactive Real-Brand Social Icons Display */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className={`p-2 bg-slate-50 border border-slate-100/70 rounded-xl flex items-center justify-center transition-all duration-300 hover:bg-white hover:-translate-y-1 hover:border-transparent ${social.shadowClass}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="group flex items-center text-gray-600 hover:text-[#E25A45] font-medium transition-all text-sm"
                  >
                    <ArrowRight size={14} className="mr-0 opacity-0 group-hover:mr-2 group-hover:opacity-100 transition-all text-[#E25A45]" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Hours Column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-6">Business Hours</h3>
            <ul className="space-y-2">
              {businessHours.map((item) => (
                <li key={item.day} className="text-gray-600 text-sm flex">
                  <span className="font-medium text-gray-700 w-24">{item.day}</span>
                  <span className="font-medium">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="bg-gray-50 md:bg-transparent p-6 rounded-2xl md:p-0">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-800 mb-6">Get in Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <div className="p-2 bg-white rounded-full shadow-sm text-purple-600 shrink-0"><Phone size={16} /></div>
                <span className="hover:text-purple-600 cursor-pointer transition-colors pt-1 font-medium">+91 9545450788 / +91 9545450677</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <div className="p-2 bg-white rounded-full shadow-sm text-purple-600 shrink-0"><Mail size={16} /></div>
                <span className="hover:text-purple-600 cursor-pointer transition-colors pt-1 font-medium">nexusCTC2020@gmail.com</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <div className="p-2 bg-white rounded-full shadow-sm text-purple-600 shrink-0"><MapPin size={16} /></div>
                <span className="leading-relaxed font-medium">Office No. 4-B, Second Floor, Ganesham Commercial -A, Survey No. 21/8-21/24, BRTS Road, Pimple Saudagar, Pune - 411027</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-xs font-medium">
            © {new Date().getFullYear()} Nexus Training Centre. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="text-gray-400 hover:text-gray-600 text-xs transition-colors font-medium">Privacy Policy</Link>
            <Link to="/terms-of-service" className="text-gray-400 hover:text-gray-600 text-xs transition-colors font-medium">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;