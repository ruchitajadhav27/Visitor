import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white px-6 py-12 max-w-3xl mx-auto">
      <button onClick={() => navigate('/')} className="flex items-center gap-2 text-orange-500 hover:text-orange-600 mb-8 font-medium">
        <ArrowLeft size={18} /> Back to Home
      </button>
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
      <p className="text-gray-400 text-sm mb-8">Last updated: June 2025</p>

      <div className="space-y-8 text-gray-600 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">1. Information We Collect</h2>
          <p>We collect information you provide directly to us, such as your name, email address, mobile number, and any messages you send through our contact form. We may also collect usage data such as pages visited and time spent on the site.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">2. How We Use Your Information</h2>
          <p>We use the information we collect to respond to your enquiries, provide and improve our services, send you updates or promotional content (only with your consent), and comply with legal obligations.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">3. Sharing of Information</h2>
          <p>We do not sell, trade, or rent your personal information to third parties. We may share information with trusted service providers who assist us in operating our website, provided they agree to keep this information confidential.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">4. Data Security</h2>
          <p>We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">5. Cookies</h2>
          <p>Our website may use cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings, though this may affect some functionality of the site.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">6. Your Rights</h2>
          <p>You have the right to access, correct, or delete your personal data at any time. To exercise these rights, please contact us at nexusCTC2020@gmail.com.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">7. Changes to This Policy</h2>
          <p>We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new policy on this page with an updated date.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">8. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us at <span className="text-orange-500">nexusCTC2020@gmail.com</span> or call us at +91 9545450788.</p>
        </section>
      </div>
    </div>
  );
}
