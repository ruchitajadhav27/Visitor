import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        
        {/* Project Info */}
        <div>
          <h2 className="text-2xl font-bold text-blue-400">
            Visitor Enquiry
          </h2>
          <p className="mt-3 text-gray-300">
            A simple visitor enquiry system to manage and track visitor details
            efficiently.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <a href="#" className="hover:text-blue-400">Home</a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400">About</a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400">Contact Us</a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Contact</h3>
          <p className="text-gray-300">📍 Pune, India</p>
          <p className="text-gray-300">📧 support@visitor.com</p>
          <p className="text-gray-300">📞 +91 9876543210</p>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="bg-gray-800 text-center py-4 text-gray-400 text-sm">
        © {new Date().getFullYear()} Visitor Enquiry Project | All Rights Reserved
      </div>

    </footer>
  );
}

export default Footer;