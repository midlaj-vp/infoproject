import React from "react";

function PrivacyPolicy() {
  return (
    <div className="min-h-screen flex justify-center items-start pt-24
      bg-[linear-gradient(to_right,rgb(10,10,10)_65%,#72155e_100%)] text-gray-200 px-6">

      <div className="max-w-4xl w-full bg-white bg-opacity-20 backdrop-blur-md p-8 rounded-2xl shadow-lg">
        <h1 className="text-4xl font-bold mb-6 text-center">Privacy Policy</h1>

        <p className="mb-4">
          At <strong>CloudIQ</strong>, your privacy is important to us. This Privacy Policy explains how we collect, use, and safeguard your information.
        </p>

        <h2 className="text-2xl font-semibold mt-4 mb-2">1. Information We Collect</h2>
        <p className="mb-4">
          We may collect images you upload, camera input, and limited usage data to provide predictions and improve our services.
        </p>

        <h2 className="text-2xl font-semibold mt-4 mb-2">2. How We Use Your Data</h2>
        <p className="mb-4">
          Data is used strictly for generating climate predictions and is not shared with third parties without your consent.
        </p>

        <h2 className="text-2xl font-semibold mt-4 mb-2">3. Security</h2>
        <p className="mb-4">
          We implement secure practices to ensure your images and personal information remain protected.
        </p>

        <p className="mt-6">
          If you have questions, please contact us at{" "}
          <a href="mailto:support@cloudiq.com" className="underline text-yellow-200">
            support@cloudiq.com
          </a>.
        </p>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
