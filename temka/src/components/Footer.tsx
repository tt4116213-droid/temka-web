import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-10 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand Section */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <span className="text-white font-bold text-xl">K</span>
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
              K-Learning
            </span>
          </div>

          {/* Contact Section */}
          <div className="flex flex-col md:flex-row gap-6 md:gap-12">
            <div className="flex items-center space-x-3 text-gray-600 group cursor-pointer">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <span className="font-medium">95621629</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-600 group cursor-pointer">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center group-hover:bg-purple-50 group-hover:text-purple-600 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <span className="font-medium">tt4116213@gmail.com</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
