import React from "react";
import { FaPhoneAlt, FaEnvelope, FaLocationArrow } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700">

      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">

        {/* ================= LINKS ================= */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>

          <ul className="space-y-2 text-sm">
            <li className="hover:text-black cursor-pointer">Home</li>
            <li className="hover:text-black cursor-pointer">Appointment</li>
            <li className="hover:text-black cursor-pointer">Service</li>
            <li className="hover:text-black cursor-pointer">About Us</li>
            <li className="hover:text-black cursor-pointer">Contact Us</li>
          </ul>
        </div>

        {/* ================= WORKING HOURS ================= */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Working Hours</h3>

          <div className="space-y-2 text-sm">
            <p className="flex justify-between">
              <span>Monday:</span>
              <span>9:00 - 18:00</span>
            </p>
            <p className="flex justify-between">
              <span>Tuesday:</span>
              <span>9:00 - 18:00</span>
            </p>
            <p className="flex justify-between">
              <span>Wednesday:</span>
              <span>9:00 - 18:00</span>
            </p>
            <p className="flex justify-between">
              <span>Thursday:</span>
              <span>9:00 - 18:00</span>
            </p>
            <p className="flex justify-between">
              <span>Friday:</span>
              <span>9:00 - 18:00</span>
            </p>
          </div>
        </div>

        {/* ================= CONTACT ================= */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact</h3>

          <div className="space-y-3 text-sm">
            <p className="flex items-center gap-2">
              <FaPhoneAlt /> 000-000-000
            </p>

            <p className="flex items-center gap-2">
              <FaEnvelope /> info@email.com
            </p>

            <p className="flex items-center gap-2">
              <FaLocationArrow /> Kalutara South
            </p>
          </div>
        </div>

      </div>

      {/* ================= BOTTOM ================= */}
      <div className="text-center py-4 border-t text-sm text-gray-500">
        © {new Date().getFullYear()} All Rights Reserved
      </div>

    </footer>
  );
}

export default Footer;