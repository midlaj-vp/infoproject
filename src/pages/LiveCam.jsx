import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../Components/Footer";

function Live() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [stream, setStream] = useState(null);

  // ✅ Start camera
  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setStream(mediaStream);
      setCameraActive(true);
    } catch (err) {
      alert("Camera access denied or not available.");
    }
  };

  // ✅ Stop camera
  const closeCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
      setStream(null);
      setCameraActive(false);
    }
  };

  // ✅ Capture a frame
  const takeSnapshot = () => {
    if (videoRef.current && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      ctx.drawImage(videoRef.current, 0, 0, 320, 240);
      const imageUrl = canvasRef.current.toDataURL("image/png");

      setImages((prev) => [
        ...prev,
        {
          id: Date.now(),
          url: imageUrl,
          prediction: null,
        },
      ]);
    }
  };

  // ✅ Send snapshot to Django backend
  const handlePredict = async (id, base64Image) => {
    try {
      const res = await fetch(base64Image);
      const blob = await res.blob();
      const formData = new FormData();
      formData.append("frame", blob, "snapshot.png");

      // 🟣 Change this to your actual backend endpoint
      const response = await fetch("http://127.0.0.1:8000/api/app3/live/", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Failed to predict");

      const data = await response.json();

      // ✅ Update image prediction (no re-predict after first click)
      setImages((prev) =>
        prev.map((img) =>
          img.id === id && !img.prediction
            ? {
                ...img,
                prediction: {
                  label: data.label,
                  icon: data.icon,
                  frame_url: data.frame_url,
                },
              }
            : img
        )
      );
    } catch (error) {
      console.error("Error predicting weather:", error);
      alert("Something went wrong! Please check backend connection.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center font-sans text-gray-200 bg-[linear-gradient(to_right,rgb(10,10,10)_65%,#72155e_100%)]">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center p-6 bg-white bg-opacity-10 backdrop-blur-md z-50">
        <div className="text-2xl font-bold">CloudIQ</div>
        <div className="hidden md:flex space-x-6 text-lg">
          <Link to="/home" className="hover:text-purple-300 transition">Home</Link>
          <Link to="/images" className="hover:text-purple-300 transition">Images</Link>
          <Link to="/live" className="hover:text-purple-300 transition">Live</Link>
          <Link to="/contact" className="hover:text-purple-300 transition">Contact</Link>
          <Link to="/about" className="hover:text-purple-300 transition">About</Link>
        </div>
      </nav>

      {/* Live Camera */}
      <header className="pt-32 p-6 text-center">
        <h1 className="text-4xl font-bold mb-2">Live Camera</h1>
        <p className="text-lg">Open your camera, capture snapshots, and get live weather predictions.</p>
      </header>

      <section className="flex flex-col items-center space-y-4 mb-8">
        <video ref={videoRef} autoPlay playsInline width="320" height="240" className="rounded-xl border-2 border-white shadow-lg"></video>
        <canvas ref={canvasRef} width="320" height="240" className="hidden"></canvas>

        <div className="flex space-x-4">
          {!cameraActive ? (
            <button onClick={startCamera} className="bg-green-500 px-6 py-2 rounded-xl hover:scale-105 transition">
              Start Camera
            </button>
          ) : (
            <button onClick={closeCamera} className="bg-red-500 px-6 py-2 rounded-xl hover:scale-105 transition">
              Close Camera
            </button>
          )}
          <button
            onClick={takeSnapshot}
            disabled={!cameraActive}
            className={`px-6 py-2 rounded-xl hover:scale-105 transition ${
              cameraActive ? "bg-purple-600" : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            Capture Snapshot
          </button>
        </div>
      </section>

      {/* Captured Images */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6 py-6 flex-1 w-full max-w-6xl">
        {images.map((img) => (
          <div key={img.id} className="bg-white bg-opacity-20 backdrop-blur-md rounded-xl p-4 flex flex-col items-center shadow-md hover:shadow-lg transition">
            <img
              src={img.prediction?.frame_url || img.url}
              alt="Snapshot"
              className="rounded-lg mb-4 w-full h-48 object-cover border border-white/20"
            />

            <button
              onClick={() => handlePredict(img.id, img.url)}
              disabled={!!img.prediction}
              className={`px-6 py-2 rounded-xl text-white transition ${
                img.prediction ? "bg-gray-500 cursor-not-allowed" : "bg-purple-600 hover:scale-105"
              }`}
            >
              {img.prediction ? "Predicted" : "Predict Weather"}
            </button>

            {img.prediction && (
              <div className="mt-4 p-3 bg-white bg-opacity-20 backdrop-blur-md rounded-lg text-center w-full">
                <span className="text-4xl">{img.prediction.icon}</span>
                <p className="text-xl font-semibold mt-2">{img.prediction.label}</p>
              </div>
            )}
          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
}

export default Live;
