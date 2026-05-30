"use client";
import ReviewCard from "@/component/ReviewCard";
import React, { useEffect, useState } from "react";
import ReviewLoading from "./ReviewLoading";

const ReviewPage = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(" https://taxi-kitchen-api.vercel.app/api/v1/reviews")
      .then((res) => res.json())
      .then((data) => {
        setLoading(false);
        setReviews(data.reviews);
      });
  }, []);

  if(loading){
    return <ReviewLoading></ReviewLoading>
  }

  return (
    <div>
      <h1>{reviews.length}</h1>

      <div className="w-11/12 mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 py-8">
        {reviews.map((review) => (
          // 3. Fixed the component tag here to match the capitalized import
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </div>
  );
};

export default ReviewPage;
