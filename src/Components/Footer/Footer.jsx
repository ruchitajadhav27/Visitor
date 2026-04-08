import React from "react";

function Footer() {
  return (
    <footer className="bg-[#0f1420] text-white border-t border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-12">

        {/* ================= LOGO + ABOUT ================= */}
        <div>
          <h2 className="text-4xl font-bold text-[#E25A45]">
            Visitor Enquiry
          </h2>

          <p className="mt-5 text-gray-400 text-xl leading-relaxed">
            A smart visitor enquiry management system designed to
            efficiently track, manage, and organize visitor data in real time
            with enhanced security, automation, and operational simplicity for modern businesses.
          </p>
        </div>

        {/* ================= QUICK LINKS ================= */}
        <div>
          <h3 className="text-3xl font-semibold mb-6">
            Quick Links
          </h3>

          <ul className="space-y-4 text-gray-400 text-xl">
            <li>
              <a href="#" className="hover:text-[#E25A45] transition">
                Home
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-[#E25A45] transition">
                About
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-[#E25A45] transition">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* ================= CONTACT ================= */}
        <div>
          <h3 className="text-3xl font-semibold mb-6">
            Contact
          </h3>

          <p className="text-gray-400 text-xl mb-3">
            📍 Pune, India
          </p>

          <p className="text-gray-400 text-xl mb-3">
            📧 support@visitor.com
          </p>

          <p className="text-gray-400 text-xl">
            📞 +91 9876543210
          </p>
        </div>

      </div>

      {/* ================= BOTTOM BAR ================= */}
      <div className="text-center py-6 text-gray-500 text-lg border-t border-white/10">
        © {new Date().getFullYear()} Visitor Enquiry Project | All Rights Reserved
      </div>

    </footer>
  );
}

export default Footer;