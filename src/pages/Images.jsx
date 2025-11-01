import React, { useState } from "react";
import Footer from "../Components/Footer";

function Images() {
  const [images, setImages] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle Image Upload
  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => ({
      id: Date.now() + Math.random(),
      url: URL.createObjectURL(file),
      file: file,
      prediction: null,
    }));
    setImages((prev) => [...prev, ...newImages]);
  };

  // API Connection — Predict Weather for each image
  const handlePredict = async (id, file) => {
    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/app2/predict/", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        console.error("Server error:", response.statusText);
        alert("Prediction failed — check Django server logs.");
        return;
      }

      const data = await response.json();

      // Update prediction in state
      setImages((prev) =>
        prev.map((img) =>
          img.id === id
            ? { ...img, prediction: data, url: data.image_url || img.url }
            : img
        )
      );
    } catch (error) {
      console.error("Error predicting weather:", error);
      alert("Something went wrong! Please check backend connection.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-200 bg-[linear-gradient(to_right,rgb(10,10,10)_65%,#72155e_100%)]">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center p-6 bg-white bg-opacity-10 backdrop-blur-md z-50">
        <div className="text-2xl font-bold">CloudIQ</div>
        <div className="hidden md:flex space-x-6 text-lg">
          <a href="/home" className="hover:text-purple-300 transition">
            Home
          </a>
          <a href="/images" className="hover:text-purple-300 transition">
            Images
          </a>
          <a href="/livecam" className="hover:text-purple-300 transition">
            Live
          </a>
          <a href="/contact" className="hover:text-purple-300 transition">
            Contact
          </a>
          <a href="/about" className="hover:text-purple-300 transition">
            About
          </a>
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

      {mobileMenuOpen && (
        <div className="flex flex-col items-center space-y-4 mt-20 bg-white bg-opacity-10 backdrop-blur-md p-6 md:hidden">
          <a href="/" className="hover:text-purple-300 transition">
            Home
          </a>
          <a href="/images" className="hover:text-purple-300 transition">
            Images
          </a>
          <a href="/livecam" className="hover:text-purple-300 transition">
            Live
          </a>
          <a href="/contact" className="hover:text-purple-300 transition">
            Contact
          </a>
          <a href="/about" className="hover:text-purple-300 transition">
            About
          </a>
        </div>
      )}

      {/* Header */}
      <header className="pt-32 p-6 text-center">
        <h1 className="text-4xl font-bold mb-2">Image Dashboard</h1>
        <p className="text-lg">
          Upload images and predict the weather below each one.
        </p>
      </header>

      {/* Upload Button */}
      <section className="flex justify-center mb-8">
        <label className="cursor-pointer bg-white text-purple-700 font-bold px-6 py-3 rounded-xl hover:scale-105 transition">
          Upload Images
          <input
            type="file"
            multiple
            onChange={handleUpload}
            className="hidden"
            accept="image/*"
          />
        </label>
      </section>

      {/* Image Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6 flex-1">
        {images.map((img) => (
          <div
            key={img.id}
            className="bg-white bg-opacity-20 backdrop-blur-md rounded-xl p-4 flex flex-col items-center shadow-md hover:shadow-lg transition"
          >
            <img
              src={img.url}
              alt="Uploaded"
              className="rounded-lg mb-4 w-full h-48 object-cover"
            />

            {/* ✅ Updated Predict Button */}
            <button
              onClick={() => {
                if (!img.prediction) {
                  handlePredict(img.id, img.file);
                }
              }}
              disabled={!!img.prediction}
              className={`px-6 py-2 rounded-xl hover:scale-105 transition ${
                img.prediction
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-purple-600 text-white"
              }`}
            >
              {img.prediction ? "Predicted" : "Predict Weather"}
            </button>

            {img.prediction && (
              <div className="mt-4 p-3 bg-white bg-opacity-20 rounded-lg text-center w-full">
                <span className="text-3xl">{img.prediction.icon}</span>
                <p className="text-lg font-semibold">
                  {img.prediction.label}
                </p>
              </div>
            )}
          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
}

export default Images;
