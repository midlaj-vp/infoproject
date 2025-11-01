import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

function Login() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("login/", formData);
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      localStorage.setItem("username", res.data.username);
      alert(`Welcome back, ${res.data.username}!`);
      navigate("/home");
      setFormData({ username: "", password: "" });
    } catch (error) {
      console.error("Login error:", error.response?.data);
      alert("Invalid username or password. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-600 to-teal-500 text-white font-sans flex items-center justify-center px-4">
      <div className="bg-white bg-opacity-10 backdrop-blur-xl rounded-3xl shadow-xl w-full max-w-md p-10">
        <h1 className="text-4xl font-bold text-center mb-8">Login</h1>

        <form className="flex flex-col space-y-5" onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            className="p-4 rounded-lg bg-white bg-opacity-20 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-purple-400"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="p-4 rounded-lg bg-white bg-opacity-20 placeholder-white text-white focus:outline-none focus:ring-2 focus:ring-purple-400"
            required
          />

          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 transition-colors text-white font-bold py-3 rounded-lg shadow-lg"
          >
            Login
          </button>
        </form>

        <p className="text-center text-white mt-6">
          Don't have an account?{" "}
          <Link to="/signup" className="text-purple-300 hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
