import React from 'react';

const FoodCardSkeleton = () => {
    return (
        <div>
            <div className="w-full max-w-sm rounded-2xl overflow-hidden shadow-md bg-white border border-gray-100 flex flex-col justify-between animate-pulse">
      {/* Image Skeleton */}
      <div className="relative h-48 w-full bg-gray-200">
        {/* Category Badge Skeleton */}
        <div className="absolute top-3 left-3 bg-gray-300 h-6 w-16 rounded-full" />
      </div>

      {/* Details Skeleton */}
      <div className="p-5 flex-grow flex flex-col justify-between gap-4">
        <div>
          {/* Title Line 1 */}
          <div className="h-5 bg-gray-200 rounded-md w-5/6 mb-2" />
          {/* Title Line 2 (Optional, for realistic spacing) */}
          <div className="h-5 bg-gray-200 rounded-md w-1/2 mb-3" />
          {/* ID Skeleton */}
          <div className="h-3 bg-gray-200 rounded-md w-1/4" />
        </div>

        <div className="flex items-center justify-between mt-2">
          {/* Price Skeleton */}
          <div className="h-6 bg-gray-200 rounded-md w-1/4" />
          
          {/* Button Skeleton */}
          <div className="h-9 bg-gray-200 rounded-xl w-24" />
        </div>
      </div>
    </div>
        </div>
    );
};

export default FoodCardSkeleton;