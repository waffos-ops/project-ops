import React from 'react';
import foodImage from '../assets/Images/Image4.jpg'; // ✅ Confirm this path is correct

const FoodPromo = () => {
  return (
    <section className="bg-white p-8 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-4 gap-13 items-center">
        {/* Left: Food Image */}
        <div>
          <img
            src={foodImage}
            alt="Delicious plated meal"
            className="w-full h-auto rounded-lg shadow-md object-cover"
          />
        </div>

        {/* Right: Promo Text */}
        <div className="space-y-9">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            We Make Your Meals More <span className="text-red-500">Delicious</span>
          </h2>
          <p className="text-gray-600">
            FastBites is a food delivery and restaurant management platform designed to elevate your dining experience.
          </p>
          <ul className="space-y-4">
            <li>
              <h3 className="text-lg font-semibold text-gray-700">Menu Personalization</h3>
              <p className="text-gray-500">
                Customize your meals based on taste, dietary needs, and seasonal ingredients.
              </p>
            </li>
            <li>
              <h3 className="text-lg font-semibold text-gray-700">Smart Kitchen Integration</h3>
              <p className="text-gray-500">
                Seamlessly connect orders with kitchen workflows for faster, fresher service.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default FoodPromo;
