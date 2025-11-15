import { FaPlus } from "react-icons/fa";
import fried from "../assets/Images/Fried.jpg";
import hot from "../assets/Images/Hot.jpg";
import jap from "../assets/Images/Jap.jpg";
import sea from "../assets/Images/Sea.jpg";
import piz from "../assets/Images/Piz.jpg";
import twist from "../assets/Images/Twist.jpg";
import sam from "../assets/Images/Sam.jpg";
import veg from "../assets/Images/Veg.jpg";

const products = [
  { name: "Fries", price: "200ksh",  image: fried },
  { name: "Spicy Noodles", price: "470ksh",  image: hot },
  { name: "Japanese", price: "550ksh",  image: jap },
  { name: "Seafood", price: "600ksh", image: sea },
  { name: "Pizzas", price: "850ksh",  image: piz },
  { name: "Twists Platter", price: "450ksh",image: twist },
  { name: "Samosas", price: "250ksh", image: sam },
  { name: "Vegetable Salad", price: "340ksh",  image: veg },
];

export default function FoodCatalog() {
  return (
    <section className="bg-white py-14 px-4 font-sans">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-[28px] font-bold text-gray-900">All Products</h2>
          <p className="text-gray-600 mt-3 text-[15px] max-w-[600px] mx-auto leading-relaxed">
            The products we provide only for you as our service are selected from the best meals with number 1 quality in the region.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
          {products.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border rounded-lg overflow-hidden flex flex-col h-[280px]"
            >
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-[150px] object-cover"
                />
                <button className="absolute top-3 right-3 bg-yellow-400 text-black p-2 rounded-full shadow hover:bg-yellow-500 transition">
                  <FaPlus size={14} />
                </button>
              </div>
              <div className="px-4 pt-3 pb-4 text-center flex-grow flex flex-col justify-between">
                <h4 className="text-[15px] font-semibold text-gray-800">{item.name}</h4>
                <div className="mt-1 text-[14px] text-gray-600">
                  <span className="text-yellow-600 font-semibold">{item.price}</span>
                  <span className="line-through ml-2 text-gray-400">{item.original}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-10 gap-2">
          <span className="w-2.5 h-2.5 bg-gray-400 rounded-full"></span>
          <span className="w-2.5 h-2.5 bg-gray-300 rounded-full"></span>
          <span className="w-2.5 h-2.5 bg-gray-300 rounded-full"></span>
        </div>
      </div>
    </section>
  );
}