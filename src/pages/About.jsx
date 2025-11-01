import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api"; // ✅ your Axios instance

function About() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // ✅ Secure logout using both access + refresh tokens
  const handleLogout = async () => {
    const refresh = localStorage.getItem("refresh");
    const access = localStorage.getItem("access");

    if (!refresh || !access) {
      localStorage.clear();
      window.location.href = "/login";
      return;
    }

    try {
      await api.post(
        "logout/",
        { refresh }, // body
        { headers: { Authorization: `Bearer ${access}` } } // access token
      );
      localStorage.clear();
      alert("Logged out successfully!");
      window.location.href = "/login";
    } catch (error) {
      console.error("Logout error:", error.response?.data || error.message);
      alert(error.response?.data?.error || "Logout failed. Please try again.");
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col font-sans text-gray-200
      bg-[linear-gradient(to_right,rgb(10,10,10)_65%,#72155e_100%)]"
    >
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center p-6 bg-white bg-opacity-10 backdrop-blur-md z-50">
        <div className="text-2xl font-bold">CloudIQ</div>

        <div className="hidden md:flex items-center space-x-6 text-lg">
          <Link to="/home" className="hover:text-purple-300 transition">Home</Link>
          <Link to="/images" className="hover:text-purple-300 transition">Images</Link>
          <Link to="/livecam" className="hover:text-purple-300 transition">Live</Link>
          <Link to="/contact" className="hover:text-purple-300 transition">Contact</Link>
          <Link to="/about" className="hover:text-purple-300 transition">About</Link>

          {/* ✅ Logout Button */}
          <button
            onClick={handleLogout}
            className="ml-4 px-4 py-2 rounded-xl text-white bg-white/10 backdrop-blur-md border border-transparent hover:bg-white/20 hover:scale-105 transition duration-300"
          >
            Logout
          </button>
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
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="flex flex-col items-center space-y-4 mt-20 bg-white bg-opacity-10 backdrop-blur-md p-6 md:hidden">
          <Link to="/home" className="hover:text-purple-300 transition">Home</Link>
          <Link to="/images" className="hover:text-purple-300 transition">Images</Link>
          <Link to="/livecam" className="hover:text-purple-300 transition">Live</Link>
          <Link to="/contact" className="hover:text-purple-300 transition">Contact</Link>
          <Link to="/about" className="hover:text-purple-300 transition">About</Link>
          <button
            onClick={handleLogout}
            className="mt-2 px-4 py-2 rounded-xl text-white bg-white/10 backdrop-blur-md border border-transparent hover:bg-white/20 hover:scale-105 transition duration-300"
          >
            Logout
          </button>
        </div>
      )}

      {/* About Section */}
      <section className="flex flex-col items-center justify-center px-6 pt-32 md:pt-40">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-center">About CloudIQ</h1>
        <p className="text-lg md:text-xl max-w-3xl mb-8 text-center">
          CloudIQ is an AI-powered climate prediction platform that analyzes the environment, clouds, and sky patterns in real-time.
          Our goal is to make accurate weather insights accessible to everyone, anywhere.
        </p>

        <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-xl p-8 max-w-3xl text-center text-gray-200 shadow-md">
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="mb-4">
            To provide instant, AI-powered weather predictions that help people plan their day and stay informed about their environment.
          </p>

          <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
          <p>
            To integrate climate prediction into everyday life through innovative AI technology, bridging the gap between data and actionable insights.
          </p>
        </div>
      </section>
    </div>
  );
}

export default About;
