import React from "react";

function TermsOfUse() {
  return (
    <div className="min-h-screen flex justify-center items-start pt-24
      bg-[linear-gradient(to_right,rgb(10,10,10)_65%,#72155e_100%)] text-gray-200 px-6">

      <div className="max-w-4xl w-full bg-white bg-opacity-20 backdrop-blur-md p-8 rounded-2xl shadow-lg">
        <h1 className="text-4xl font-bold mb-6 text-center">Terms of Use</h1>

        <p className="mb-4">
          Welcome to <strong>CloudIQ</strong>. By accessing or using our platform, you agree to comply with and be bound by these Terms of Use.
        </p>

        <h2 className="text-2xl font-semibold mt-4 mb-2">1. Use of Service</h2>
        <p className="mb-4">
          You agree to use the platform only for lawful purposes and not to misuse the services provided.
        </p>

        <h2 className="text-2xl font-semibold mt-4 mb-2">2. Intellectual Property</h2>
        <p className="mb-4">
          All content, branding, and predictions generated remain the property of CloudIQ and may not be used without permission.
        </p>

        <h2 className="text-2xl font-semibold mt-4 mb-2">3. Limitation of Liability</h2>
        <p className="mb-4">
          CloudIQ is not responsible for any inaccuracies in predictions or consequences of their usage.
        </p>

        <p className="mt-6">
          If you do not agree with these terms, you must discontinue using the service.
        </p>
      </div>
    </div>
  );
}

export default TermsOfUse;
