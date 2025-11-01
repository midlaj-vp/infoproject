import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="w-full py-4 text-center text-sm text-gray-200">
      <div className="flex flex-col md:flex-row justify-center md:justify-between items-center max-w-6xl mx-auto px-4">
        {/* Brand */}
        <div className="text-lg font-bold mb-2 md:mb-0">CloudIQ</div>

        {/* Links */}
        <div className="flex space-x-4 text-xs md:text-sm">
          <Link to="/terms" className="hover:text-purple-300 transition">
            Terms of Use
          </Link>
          <Link to="/privacy" className="hover:text-purple-300 transition">
            Privacy Policy
          </Link>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-xs mt-2">
        &copy; {new Date().getFullYear()} CloudIQ. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
