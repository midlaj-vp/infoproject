import React, { useState } from "react";
import { Link } from "react-router-dom";

function Contact() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Send data to Django API
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/api/app4/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to send message");

      alert(`✅ Thank you, ${formData.name}! Your message has been submitted.`);
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Error submitting contact form:", error);
      alert("❌ Error sending message. Please try again later.");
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
        <div className="hidden md:flex space-x-6 text-lg">
          <Link to="/home" className="hover:text-purple-300 transition">
            Home
          </Link>
          <Link to="/images" className="hover:text-purple-300 transition">
            Images
          </Link>
          <Link to="/livecam" className="hover:text-purple-300 transition">
            Live
          </Link>
          <Link to="/contact" className="hover:text-purple-300 transition">
            Contact
          </Link>
          <Link to="/about" className="hover:text-purple-300 transition">
            About
          </Link>
        </div>
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={
                mobileMenuOpen
                  ? "M6 18L18 6M6 6l12 12"
                  : "M4 6h16M4 12h16M4 18h16"
              }
            />
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="flex flex-col items-center space-y-4 mt-20 bg-white bg-opacity-10 backdrop-blur-md p-6 md:hidden">
          <Link to="/home" className="hover:text-purple-300 transition">
            Home
          </Link>
          <Link to="/images" className="hover:text-purple-300 transition">
            Images
          </Link>
          <Link to="/livecam" className="hover:text-purple-300 transition">
            Live
          </Link>
          <Link to="/contact" className="hover:text-purple-300 transition">
            Contact
          </Link>
          <Link to="/about" className="hover:text-purple-300 transition">
            About
          </Link>
        </div>
      )}

      {/* Contact Section */}
      <section className="flex flex-col items-center justify-center px-6 pt-36 md:pt-40">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-center">
          Contact Us
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mb-8 text-center">
          Have questions or suggestions? Reach out to the CloudIQ team using the form below.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white bg-opacity-20 backdrop-blur-md rounded-xl p-8 w-full max-w-md flex flex-col space-y-4 text-black"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
            rows={5}
            required
          />
          <button
            type="submit"
            className="bg-white text-purple-700 font-bold px-6 py-3 rounded-xl hover:scale-105 transition duration-300"
          >
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}

export default Contact;
