import React from "react";
import heroImage from "../assets/Images/Image29.jpg"; // Replace with your actual image

export default function Header() {
  return (
    <header className="relative w-full h-[600px] bg-black text-white font-sans">
      {/* Background Image */}
      <img
        src={heroImage}
        alt="Delicious food background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Strong Overlay */}
      <div className="absolute inset-0 bg-black/80" />

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-6 max-w-[1200px] mx-auto">
        {/* Text Logo */}
        <div className="text-2xl font-bold text-white tracking-wide drop-shadow-lg">
          FlavorFusion
        </div>

        {/* Nav Links */}
        <ul className="flex gap-10 text-base font-medium tracking-wide">
          <li><a href="#home" className="hover:text-yellow-400 transition">Home</a></li>
          <li><a href="#about" className="hover:text-yellow-400 transition">About</a></li>
          <li><a href="#menu" className="hover:text-yellow-400 transition">Menu</a></li>
          <li><a href="#contact" className="hover:text-yellow-400 transition">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center h-full px-6">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight text-white drop-shadow-xl mb-4">
          Creative Kitchen<br />Simplify Your Food Experience
        </h1>
        <p className="text-lg text-white/90 max-w-xl mb-6 drop-shadow-md">
          Discover bold flavors, fresh ingredients, and seamless delivery. Your next favorite dish is just a click away.
        </p>
        <a
          href="#menu"
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-8 rounded-full transition duration-300 shadow-md hover:shadow-lg"
        >
          Order Now
        </a>
      </div>
    </header>
  );
}