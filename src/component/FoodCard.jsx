import Link from "next/link";
import React from "react";
import CartButton from "./buttons/CartButton";

const FoodCard = ({ food }) => {
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(food.price / 100);

  return (
    <div className="max-w-sm rounded-2xl overflow-hidden shadow-lg bg-white border border-gray-100 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 flex flex-col justify-between">
      {/* Food Image Container */}
      <div className="relative h-48 w-full bg-gray-100">
        <img
          src={food.foodImg}
          alt={food.title}
          className="w-full h-full object-cover"
          loading="lazy" // Native browser lazy loading for performance
        />
        {/* Category Badge */}
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
          {food.category}
        </span>
      </div>

      {/* Food Details */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-900 line-clamp-1 mb-1">
            {food.title}
          </h3>
          <p className="text-xs text-gray-400 mb-4">ID: #{food.id}</p>
        </div>

        <div className="flex items-center justify-between mt-4">
          {/* Price */}
          <span className="text-xl font-extrabold text-emerald-600">
            {formattedPrice}
          </span>

          {/* Action Button */}
          <Link
            href={`/foods/${food.id}`}
            className="bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors duration-200 shadow-md shadow-emerald-100 active:scale-95"
          >
            view details
          </Link>
           <CartButton food={food}></CartButton>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
