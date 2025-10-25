// Header.jsx

import React from "react";
import { Phone, MessageCircle } from "lucide-react";

const Header = () => {
  return (
    // Change shadow-sm to a soft, extruded look
    <header className="sticky top-0 z-50 bg-gray-100 p-4 flex justify-between items-center shadow-lg rounded-b-xl border-b border-gray-200">
      <h1 className="text-xl font-extrabold text-gray-800">
      Emirates Estates <span className="text-blue-600">Dubai</span>
      </h1>
      <div className="flex gap-4">
        {/* Neumorphic Button Style for Icons */}
        <a
          href="https://wa.me/"
          className="p-3 rounded-full bg-gray-200 shadow-md hover:shadow-xl transition-shadow duration-300 text-green-500"
        >
          <MessageCircle size={20} />
        </a>
        <a 
          href="tel:+971XXXXXXXX" 
          className="p-3 rounded-full bg-gray-200 shadow-md hover:shadow-xl transition-shadow duration-300 text-blue-500"
        >
          <Phone size={20} />
        </a>
      </div>
    </header>
  );
};

export default Header;