import React from 'react';

const Newsletters = () => {
  return (
    <div className="min-h-screen w-full bg-white flex items-center justify-center px-6">
      <div className="max-w-xl w-full text-center text-black">
        <h2 className="text-4xl font-bold mb-2">Get more flavor</h2>
        <p className="text-2xl font-semibold mb-2">Off your order</p>
        <p className="text-lg mb-6">Join our mailing list</p>

        <div className="flex justify-center items-center gap-4">
          <input
            type="email"
            placeholder="Your email address"
            className="w-64 px-4 py-2 rounded border border-gray-300"
          />
          <button
            type="button"
            className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition"
          >
            Shop Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Newsletters;