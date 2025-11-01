// src/Components/Navbar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="w-full flex justify-between items-center p-6 bg-white bg-opacity-10 backdrop-blur-md shadow-md">
      <div className="text-2xl font-bold">CloudIQ</div>

      {/* Desktop Menu */}
      <div className="hidden md:flex space-x-6 text-lg">
        <Link to="/home" className="hover:text-purple-300 transition">Home</Link>
        <Link to="/images" className="hover:text-purple-300 transition">Images</Link>
        <Link to="/live" className="hover:text-purple-300 transition">Live</Link>
        <Link to="/contact" className="hover:text-purple-300 transition">Contact</Link>
        <Link to="/about" className="hover:text-purple-300 transition">About</Link>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
          />
        </svg>
      </button>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white bg-opacity-10 backdrop-blur-md p-6 flex flex-col space-y-4 md:hidden">
          <Link to="/home" onClick={() => setMobileMenuOpen(false)}>Home</Link>
          <Link to="/images" onClick={() => setMobileMenuOpen(false)}>Images</Link>
          <Link to="/live" onClick={() => setMobileMenuOpen(false)}>Live</Link>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)}>About</Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
