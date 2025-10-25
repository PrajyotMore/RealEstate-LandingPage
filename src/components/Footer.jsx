import React from "react";

const Footer = () => {
  return (
    <footer className="text-center text-sm py-6 bg-gray-100 text-gray-600">
      <p>
        © {new Date().getFullYear()} Emirates Estates Dubai — All rights reserved.
      </p>
      <p className="text-xs mt-1">
        *Prices are indicative; confirm latest offers with our sales advisor.*
      </p>
    </footer>
  );
};

export default Footer;
