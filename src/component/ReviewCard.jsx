"use client"
import { useState } from "react";

const ReviewCard = ({ review }) => {
  const [likes, setLikes] = useState(review.likes || []);
  const [liked, setLiked] = useState(false);

  const currentUser = "demo@mail.com"; // change this with real logged-in user

  const handleLike = () => {
    if (!liked) {
      setLikes([...likes, currentUser]);
    } else {
      setLikes(likes.filter(email => email !== currentUser));
    }
    setLiked(!liked);
  };

  return (
    <div className="border rounded-xl p-4 shadow-md bg-white space-y-3">
      {/* User Info */}
      <div className="flex items-center gap-3">
        <img
          src={review.photo}
          alt={review.user}
          className="w-12 h-12 rounded-full"
        />
        <div>
          <h3 className="font-semibold">{review.user}</h3>
          <p className="text-sm text-gray-500">{review.email}</p>
        </div>
      </div>

      {/* Rating */}
      <div className="text-yellow-500">
        {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
      </div>

      {/* Review Text */}
      <p className="text-gray-700">{review.review}</p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2">
        {/* Like Button */}
        <button
          onClick={handleLike}
          className={`px-3 py-1 rounded-full border transition ${
            liked ? "bg-red-500 text-white" : "hover:bg-gray-100"
          }`}
        >
          ❤️ {likes.length}
        </button>

        {/* Date */}
        <span className="text-xs text-gray-400">
          {new Date(review.date).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

export default ReviewCard;