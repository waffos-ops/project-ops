import React from "react";
import foodKitchen from "../assets/Images/Image78.jpg"; // Replace with your actual image

export default function Hero() {
  return (
    <section className="bg-white py-14 px-6 font-sans">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left: Text */}
        <div className="space-y-6">
          <h1 className="text-[28px] font-bold text-gray-900 leading-snug">
            The Best Food Experience<br />Of Your Choice
          </h1>
          <p className="text-[15px] text-gray-600 leading-relaxed">
            FlavorFusion is a food delivery platform designed for multi-restaurant operations. Whether you're managing a chain or running multiple cuisines, we help you serve freshness, speed, and satisfaction — all in one place.
          </p>
        </div>

        {/* Right: Image */}
        <div>
          <img
            src={foodKitchen}
            alt="Modern food prep area"
            className="w-full h-[400px] object-cover rounded-xl shadow"
          />
        </div>
      </div>
    </section>
  );
}