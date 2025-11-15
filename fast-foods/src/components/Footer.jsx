import React from 'react';
import {
  FaInstagram,
  FaLinkedin,
  FaFacebook,
  FaTwitter,
  FaPinterest,
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#111827] text-white py-14 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Top Row: Logo + Social Icons */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-12">
          <h2 className="text-2xl font-bold tracking-wide mb-4 lg:mb-0">FastBites</h2>
          <div className="flex space-x-5 text-white text-xl">
            <FaInstagram className="hover:text-yellow-400 cursor-pointer" />
            <FaLinkedin className="hover:text-yellow-400 cursor-pointer" />
            <FaFacebook className="hover:text-yellow-400 cursor-pointer" />
            <FaTwitter className="hover:text-yellow-400 cursor-pointer" />
            <FaPinterest className="hover:text-yellow-400 cursor-pointer" />
          </div>
        </div>

        {/* Link Columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
          <div>
            <h3 className="text-base font-semibold mb-4 text-yellow-400">Our Menu</h3>
            <ul className="space-y-2 text-sm text-white">
              <li>Burgers & Wraps</li>
              <li>Spicy Noodles</li>
              <li>Grilled Kebabs</li>
              <li>Fusion Pizza</li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-4 text-yellow-400">Top Picks</h3>
            <ul className="space-y-2 text-sm text-white">
              <li>Organic Veggies</li>
              <li>Fresh Seafood</li>
              <li>Premium Spices</li>
              <li>Handmade Sauces</li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-4 text-yellow-400">Resources</h3>
            <ul className="space-y-2 text-sm text-white">
              <li>Cooking Tips</li>
              <li>Recipe Blog</li>
              <li>Nutrition Guide</li>
              <li>Chef Interviews</li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-4 text-yellow-400">Company</h3>
            <ul className="space-y-2 text-sm text-white">
              <li>About Us</li>
              <li>Careers</li>
              <li>Press</li>
              <li>Events</li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-4 text-yellow-400">For Foodies</h3>
            <ul className="space-y-2 text-sm text-white">
              <li>Home Cooks</li>
              <li>Street Food Fans</li>
              <li>Restaurant Lovers</li>
              <li>Global Cuisine Explorers</li>
            </ul>
          </div>
        </div>

        {/* Bottom Row: Copyright */}
        <div className="mt-12 text-center text-sm text-gray-300">
          © FoodVerse 2025 - All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;