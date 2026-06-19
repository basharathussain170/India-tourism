// frontend/src/components/common/Footer.jsx
// ============================================
import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <MapPin className="w-6 h-6 text-orange-500" />
              <h3 className="text-xl font-bold">Incredible India</h3>
            </div>
            <p className="text-gray-400">
              Discover the beauty and diversity of India. Explore amazing tourist destinations across the country.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-orange-500 transition">Home</a></li>
              <li><a href="/about" className="text-gray-400 hover:text-orange-500 transition">About</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-orange-500 transition">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-2 text-gray-400">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>info@incredibleindia.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+91 1234567890</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Incredible India. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;