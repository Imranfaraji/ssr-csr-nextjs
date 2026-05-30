import ReviewCardSkeleton from "@/skeletons/ReviewCardSkeleton";
import React from "react";

const ReviewLoading = () => {
  return (
    <div className="w-11/12 mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 py-8">
        {
            [...Array(12)].map((_,i)=>(<ReviewCardSkeleton key={i}></ReviewCardSkeleton>))
        }
    </div>
  );
};

export default ReviewLoading;
