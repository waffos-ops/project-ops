import React from "react";
import image1 from "../assets/Images/image1.jpg";
import image2 from "../assets/Images/image2.jpg";
import drink from "../assets/Images/Drink.jpg";
import image7 from "../assets/Images/image7.jpg";

function Feature() {
  const items = [
    { src: image1, name: "Noodles" },
    { src: image2, name: "Burger" },
    { src: drink, name: "Pizza" },
    { src: image7, name: "Sushi" },
  ];

  return (
    <section className="bg-white py-14 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center md:justify-between gap-10">
        {/* Left: Text */}
        <div className="md:w-1/2 text-center md:text-left space-y-5">
          <h2 className="text-3xl font-bold text-gray-800">New In Store Now</h2>
          <p className="text-gray-600 text-base">
            Get the latest items immediately with promo prices. Don’t miss out!
          </p>
          <a
            href="#menu"
            className="inline-block bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 px-6 rounded-full transition duration-300 shadow-md hover:shadow-lg"
          >
            Check All →
          </a>
        </div>

        {/* Right: Scrollable Image Row */}
        <div className="md:w-1/2 flex gap-4 overflow-x-auto py-2 scrollbar-hide">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 w-24 flex flex-col items-center space-y-2"
            >
              <img
                src={item.src}
                alt={item.name}
                className="w-full h-20 object-cover rounded-lg shadow-md hover:scale-105 transition-transform duration-300"
              />
              <p className="text-xs font-semibold text-gray-800">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Feature;