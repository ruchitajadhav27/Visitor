import React from 'react';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

const Footer = () => {
  const quickLinks = ['Home', 'Service', 'About', 'Contact'];
  const hospitalHours = [
    { day: 'Monday', time: '9:00 - 18:00' },
    { day: 'Tuesday', time: '9:00 - 18:00' },
    { day: 'Wednesday', time: '9:00 - 18:00' },
    { day: 'Thursday', time: '9:00 - 18:00' },
    { day: 'Friday', time: '9:00 - 18:00' },
  ];

  return (
    <footer className="w-full bg-white font-sans border-t border-gray-100">
      {/* Decorative top bar with gradient */}
      <div className="w-full h-1.5 bg-gradient-to-r from-purple-400 via-orange-500 to-purple-600"></div>

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-purple-50 rounded-lg">
                <svg width="24" height="24" viewBox="0 0 40 40" fill="none">
                  <path d="M10 10C10 10 5 15 5 20C5 25 10 30 10 30H30C30 30 35 25 35 20C35 15 30 10 30 10" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round"/>
                  <path d="M15 20H25" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="text-2xl font-bold tracking-tight text-gray-900">Nexus</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Providing innovative solutions and community-focused services for your professional growth.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="group flex items-center text-gray-600 hover:text-purple-600 transition-all text-sm">
                    <ArrowRight size={14} className="mr-0 opacity-0 group-hover:mr-2 group-hover:opacity-100 transition-all" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours Column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-6">Business Hours</h3>
            <ul className="space-y-3">
              {hospitalHours.map((item) => (
                <li key={item.day} className="flex justify-between text-gray-600 text-sm border-b border-gray-50 pb-1">
                  <span className="font-medium text-gray-500">{item.day}</span>
                  <span>{item.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="bg-gray-50 p-6 rounded-2xl md:bg-transparent md:p-0">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-6">Get in Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-600 text-sm">
                <div className="p-2 bg-white rounded-full shadow-sm text-purple-600"><Phone size={16} /></div>
                <span className="hover:text-purple-600 cursor-pointer transition-colors">000-000-000</span>
              </li>
              <li className="flex items-center gap-3 text-gray-600 text-sm">
                <div className="p-2 bg-white rounded-full shadow-sm text-purple-600"><Mail size={16} /></div>
                <span className="hover:text-purple-600 cursor-pointer transition-colors">info@email.com</span>
              </li>
              <li className="flex items-center gap-3 text-gray-600 text-sm">
                <div className="p-2 bg-white rounded-full shadow-sm text-purple-600"><MapPin size={16} /></div>
                <span>Kalutara South, Sri Lanka</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-xs">
            © {new Date().getFullYear()} Nexus Media. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-gray-600 text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-gray-600 text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;