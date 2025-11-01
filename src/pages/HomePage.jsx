import React, { useState, useRef } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

function App() {
  const [preview, setPreview] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cameraOn, setCameraOn] = useState(false);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const Modal = ({ message, onClose }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
      <Navbar />
      <div className="bg-white p-6 rounded-xl shadow-lg text-center text-gray-800">
        <p className="mb-4">{message}</p>
        <button
          onClick={onClose}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          OK
        </button>
      </div>
    </div>
  );

  const [modalMessage, setModalMessage] = useState(null);
  const showModal = (message) => setModalMessage(message);
  const closeModal = () => setModalMessage(null);

  const startCamera = async () => {
    setCameraOn(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch (err) {
      showModal("Camera access denied or not available.");
      setCameraOn(false);
    }
  };

  const stopCamera = () => {
    setCameraOn(false);
    const stream = videoRef.current?.srcObject;
    if (stream) stream.getTracks().forEach((track) => track.stop());
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const imageUrl = canvas.toDataURL("image/png");
    setPreview(imageUrl);
    stopCamera();
    setPrediction(null);
  };

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => setPreview(event.target.result);
    reader.readAsDataURL(file);
    setPrediction(null);
  };

  const handlePredict = () => {
    if (!preview) {
      showModal("Please upload or capture a photo first!");
      return;
    }
    const climates = [
      { icon: "☀️", label: "Sunny" },
      { icon: "🌧️", label: "Rainy" },
      { icon: "⛅", label: "Cloudy" },
      { icon: "🌫️", label: "Foggy" },
      { icon: "❄️", label: "Snowy" },
    ];
    const random = climates[Math.floor(Math.random() * climates.length)];
    setPrediction(random);
  };

  const handleMobileMenuClick = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap');`}</style>
      <script src="https://cdn.tailwindcss.com"></script>

      <div className="min-h-screen font-sans bg-[linear-gradient(to_right,rgb(10,10,10)_65%,#72155e_100%)] text-gray-200 flex flex-col items-center">
        {/* Navbar */}
        <nav className="w-full flex justify-between items-center p-6 bg-white bg-opacity-10 backdrop-blur-md shadow-md">
          <div className="text-2xl font-bold">CloudIQ</div>

          <div className="hidden md:flex space-x-6 text-lg items-center">
            <a href="/home" className="hover:text-purple-300 transition">Home</a>
            <a href="/images" className="hover:text-purple-300 transition">Images</a>
            <a href="/livecam" className="hover:text-purple-300 transition">Live</a>
            <a href="/contact" className="hover:text-purple-300 transition">Contact</a>
            <a href="/about" className="hover:text-purple-300 transition">About</a>

            {/* Sign Up Button */}
             <a
              href="/login"
                className="ml-4 px-6 py-3 font-semibold rounded-xl text-white bg-white/10 backdrop-blur-md border border-transparent hover:bg-white/20 hover:scale-105 transition duration-300"
               >
                Login
             </a>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden" onClick={handleMobileMenuClick}>
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={mobileMenuOpen
                  ? "M6 18L18 6M6 6l12 12"
                  : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="flex flex-col items-center space-y-4 bg-white bg-opacity-10 backdrop-blur-md p-6 md:hidden w-full">
            <a href="/home" className="hover:text-purple-300 transition">Home</a>
            <a href="/images" className="hover:text-purple-300 transition">Images</a>
            <a href="/livecam" className="hover:text-purple-300 transition">Live</a>
            <a href="/contact" className="hover:text-purple-300 transition">Contact</a>
            <a href="/about" className="hover:text-purple-300 transition">About</a>
            <a
              href="/signup"
              className="bg-purple-600 text-white px-4 py-2 rounded-xl hover:bg-purple-700 transition font-semibold"
            >
              Sign Up
            </a>
          </div>
        )}

        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center text-center px-4 py-20 w-full flex-grow">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 animate-pulse">
            CloudIQ: The Future of Weather, Powered by AI
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-xl">
            Harness the power of AI to analyze sky, clouds, and environment for real-time climate prediction.
          </p>

          {/* Upload & Camera Options */}
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-xl p-8 w-full max-w-md flex flex-col items-center">
            <label className="cursor-pointer w-full mb-4">
              <input ref={fileInputRef} type="file" onChange={handleUpload} className="hidden" accept="image/*" />
              <div className="border-4 border-dashed border-white rounded-xl h-40 flex items-center justify-center hover:bg-white/10 transition duration-300">
                <p>📁 Drag & Drop or Click to Upload</p>
              </div>
            </label>

            {!cameraOn ? (
              <button
                onClick={startCamera}
                className="mb-4 bg-purple-600 text-white px-6 py-3 rounded-xl hover:scale-105 transition"
              >
                📷 Open Camera
              </button>
            ) : (
              <div className="flex flex-col items-center w-full">
                <video ref={videoRef} autoPlay playsInline className="rounded-xl mb-4 w-full h-48 object-cover" />
                <button
                  onClick={capturePhoto}
                  className="bg-green-500 text-white px-6 py-3 rounded-xl hover:scale-105 transition"
                >
                  📸 Capture
                </button>
                <button
                  onClick={stopCamera}
                  className="mt-2 bg-red-500 text-white px-6 py-2 rounded-xl hover:scale-105 transition"
                >
                  ❌ Close Camera
                </button>
              </div>
            )}

            <canvas ref={canvasRef} style={{ display: "none" }}></canvas>

            {preview && (
              <div className="mt-4 w-full h-48 rounded-xl overflow-hidden">
                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
              </div>
            )}

            <button
              onClick={handlePredict}
              className="mt-4 bg-white text-purple-700 font-bold px-6 py-3 rounded-xl hover:scale-105 transition duration-300"
            >
              Predict Climate
            </button>

            {prediction && (
              <div className="mt-6 p-4 bg-white bg-opacity-20 backdrop-blur-md rounded-xl text-center w-full">
                <span className="text-4xl">{prediction.icon}</span>
                <p className="mt-2 text-xl font-semibold">{prediction.label}</p>
              </div>
            )}
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default App;
