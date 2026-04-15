import React from 'react';
import { Phone, Mail, Navigation } from 'lucide-react';

const Footer = () => {
  const quickLinks = ['Home', 'Service', 'About ', 'Contact '];
  const hospitalHours = [
    { day: 'Monday:', time: '9:00 - 18:00' },
    { day: 'Tuesday:', time: '9:00 - 18:00' },
    { day: 'Wednesday:', time: '9:00 - 18:00' },
    { day: 'Thursday:', time: '9:00 - 18:00' },
    { day: 'Friday:', time: '9:00 - 18:00' },
  ];

  return (
    <footer className="w-full bg-white font-sans">
      <div className="w-full h-2 bg-gray-500"></div>
      <div className="w-full px-25 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="flex items-start gap-2">
          <div className="w-8 h-8 flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
              <path d="M10 10C10 10 5 15 5 20C5 25 10 30 10 30H30C30 30 35 25 35 20C35 15 30 10 30 10" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round"/>
              <path d="M15 20H25" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-xl font-bold text-gray-800">Nexus</span>
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-6">Quick Links</h3>
          <ul className="space-y-3">
            {quickLinks.map((link) => (<li key={link}><a href="#" className="text-gray-600 hover:text-purple-600 transition-colors text-sm">{link}</a></li>))}
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-6">Hours</h3>
          <ul className="space-y-3">
            {hospitalHours.map((item) => (<li key={item.day} className="flex justify-between max-w-[220px] text-gray-600 text-sm"><span>{item.day}</span><span>{item.time}</span></li>))}
          </ul>
        </div>
        {/* Contact Block - Right aligned to match Form and Image space */}
        <div className="flex flex-col items-end md:items-start lg:items-end">
          <div className="w-full lg:max-w-[220px]">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-600 text-sm"><Phone size={18} className="text-black" /><span>000-000-000</span></li>
              <li className="flex items-center gap-3 text-gray-600 text-sm"><Mail size={18} className="text-black" /><span>info@email.com</span></li>
              <li className="flex items-center gap-3 text-gray-600 text-sm"><Navigation size={18} className="text-black" /><span>Kalutara South</span></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;