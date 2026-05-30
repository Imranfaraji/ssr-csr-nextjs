
import Link from "next/link";
import React, { Suspense } from "react";

const getSingleFood = async (id) => {
  const res = await fetch(
    `https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`,
  );

  const data = await res.json();
  return data.details;
};

// Skeleton Component
const FoodDetailsSkeleton = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 animate-pulse">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
          
          {/* Image Skeleton */}
          <div className="w-full h-[400px] bg-gray-300 rounded-2xl"></div>

          {/* Content Skeleton */}
          <div className="space-y-5">
            <div className="h-10 bg-gray-300 rounded w-3/4"></div>

            <div className="flex gap-3">
              <div className="h-8 w-24 bg-gray-300 rounded-full"></div>
              <div className="h-8 w-24 bg-gray-300 rounded-full"></div>
            </div>

            <div className="h-6 bg-gray-300 rounded w-1/2"></div>

            <div className="space-y-3">
              <div className="h-4 bg-gray-300 rounded"></div>
              <div className="h-4 bg-gray-300 rounded w-5/6"></div>
              <div className="h-4 bg-gray-300 rounded w-4/6"></div>
            </div>

            <div className="h-12 w-40 bg-gray-300 rounded-xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

const FoodDetails = async ({ id }) => {
  const singleFood = await getSingleFood(id);

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
          
          {/* Image Section */}
          <div className="relative w-full h-[400px] overflow-hidden rounded-2xl">
            <img
              src={singleFood.foodImg}
              alt={singleFood.title}
              
              className="object-cover hover:scale-105 duration-500"
            />
          </div>

          {/* Details Section */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              {singleFood.title}
            </h1>

            <div className="flex flex-wrap gap-3 mb-5">
              <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold">
                {singleFood.category}
              </span>

              <span className="bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-semibold">
                {singleFood.area}
              </span>
            </div>

            <h2 className="text-3xl font-bold text-orange-500 mb-4">
              ৳ {singleFood.price}
            </h2>

            <p className="text-gray-600 leading-7 mb-6">
              Enjoy this delicious {singleFood.category} meal from{" "}
              {singleFood.area}. Perfect for food lovers who want amazing taste
              with premium quality ingredients.
            </p>

            <div className="flex gap-4">
              <a
                href={singleFood.video}
                target="_blank"
                className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-semibold transition duration-300"
              >
                Watch Recipe
              </a>

              <Link
                href="/foods"
                className="border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-6 py-3 rounded-xl font-semibold transition duration-300"
              >
                Back Menu
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Page = async ({ params }) => {
  const { id } = await params;

  return (
    <Suspense fallback={<FoodDetailsSkeleton />}>
      <FoodDetails id={id} />
    </Suspense>
  );
};

export default Page;