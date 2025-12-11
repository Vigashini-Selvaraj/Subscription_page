import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-white py-6 mt-0">
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">

        {/* Left Section */}
        <div>
          <h2 className="text-xl font-semibold">MySubscription</h2>
          <p className="text-gray-300 text-sm mt-1">
            Manage your plans easily & securely.
          </p>
        </div>

        {/* Middle Links */}
        <div className="flex gap-6 text-gray-300">
          <a href="#" className="hover:text-white">Home</a>
          <a href="#" className="hover:text-white">Plans</a>
          <a href="#" className="hover:text-white">Contact</a>
        </div>

        {/* Right Section */}
        <div className="text-gray-300 text-sm">
          © {new Date().getFullYear()} MySubscription. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
