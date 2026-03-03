import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold text-amber-500 mb-6">
              Designer 1gm Jewelry
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Your destination for exquisite 1 gram gold jewelry. We bring you the finest traditional and contemporary designs at affordable prices.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Home</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">New Arrivals</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Best Sellers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6 uppercase tracking-wider">
              Customer Service
            </h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Returns & Exchange</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">FAQ</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Track Order</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6 uppercase tracking-wider">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                <span>Chennai, Tamil Nadu, India</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <a href="tel:+910000000000" className="hover:text-white transition-colors">+91 0000000000</a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <a href="mailto:1grammgold@gmail.com" className="hover:text-white transition-colors">1grammgold@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Designer 1gm Jewelry. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
