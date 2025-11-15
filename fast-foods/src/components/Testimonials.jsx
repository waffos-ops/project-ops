import React from "react";
import foodImage from "../assets/Images/Ttt.jpg"; // Replace with your actual image
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function Testimonial() {
  return (
    <section className="bg-white py-14 px-6 font-sans">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left: Testimonial Text */}
        <div className="space-y-6">
          <h2 className="text-[28px] font-bold text-gray-900 leading-snug">
            What People Are Saying<br />About Us
          </h2>
          <p className="text-[15px] text-gray-600 leading-relaxed">
            “Their meals have a perfect balance of flavor, presentation, and freshness. It’s exactly what food lovers crave — delicious, satisfying, and beautifully served.”
          </p>
          <div>
            <p className="text-sm font-semibold text-gray-800">Amina Otieno</p>
            <p className="text-sm text-gray-500">Food Critic, Nairobi Eats</p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-4 mt-4">
            <button className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-full hover:bg-gray-100 transition">
              <FaArrowLeft />
            </button>
            <button className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-full hover:bg-gray-100 transition">
              <FaArrowRight />
            </button>
          </div>
        </div>

        {/* Right: Image */}
        <div>
          <img
            src={foodImage}
            alt="Testimonial Visual"
            className="w-full h-[400px] object-cover rounded-xl shadow"
          />
        </div>
      </div>
    </section>
  );
}