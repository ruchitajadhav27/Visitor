import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function TermsOfService() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white px-6 py-12 max-w-3xl mx-auto">
      <button onClick={() => navigate('/')} className="flex items-center gap-2 text-orange-500 hover:text-orange-600 mb-8 font-medium">
        <ArrowLeft size={18} /> Back to Home
      </button>
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Terms of Service</h1>
      <p className="text-gray-400 text-sm mb-8">Last updated: June 2025</p>

      <div className="space-y-8 text-gray-600 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">1. Acceptance of Terms</h2>
          <p>By accessing or using the Nexus Corporate Training Centre website and services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">2. Use of Services</h2>
          <p>You agree to use our services only for lawful purposes and in a manner that does not infringe the rights of others. You must not misuse our platform, attempt unauthorized access, or engage in any activity that disrupts our services.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">3. Course Enrollment & Payments</h2>
          <p>All course enrollments are subject to availability. Fees are non-refundable unless otherwise stated. Nexus CTC reserves the right to modify course content, schedules, or fees with prior notice.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">4. Intellectual Property</h2>
          <p>All content on this website, including text, graphics, logos, and course materials, is the property of Nexus Corporate Training Centre and is protected by applicable intellectual property laws. You may not reproduce or distribute any content without prior written permission.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">5. User Accounts</h2>
          <p>You are responsible for maintaining the confidentiality of your account credentials. You agree to notify us immediately of any unauthorized use of your account. We are not liable for any loss resulting from unauthorized use of your account.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">6. Limitation of Liability</h2>
          <p>Nexus CTC shall not be liable for any indirect, incidental, or consequential damages arising from your use of our services. Our total liability shall not exceed the amount paid by you for the specific service in question.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">7. Termination</h2>
          <p>We reserve the right to suspend or terminate your access to our services at any time if you violate these Terms of Service or engage in conduct we deem harmful to other users or our platform.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">8. Governing Law</h2>
          <p>These terms are governed by the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Pune, Maharashtra.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">9. Contact Us</h2>
          <p>For any questions regarding these Terms of Service, please contact us at <span className="text-orange-500">nexusCTC2020@gmail.com</span> or call +91 9545450788.</p>
        </section>
      </div>
    </div>
  );
}
