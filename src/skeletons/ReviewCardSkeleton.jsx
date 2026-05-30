const ReviewCardSkeleton = () => {
  return (
    <div className="border rounded-xl p-4 shadow-md bg-white space-y-4 animate-pulse">
      
      {/* User Info */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-gray-300"></div>

        <div className="space-y-2">
          <div className="w-32 h-3 bg-gray-300 rounded"></div>
          <div className="w-24 h-2 bg-gray-200 rounded"></div>
        </div>
      </div>

      {/* Rating */}
      <div className="flex gap-1">
        <div className="w-5 h-5 bg-gray-300 rounded"></div>
        <div className="w-5 h-5 bg-gray-300 rounded"></div>
        <div className="w-5 h-5 bg-gray-300 rounded"></div>
        <div className="w-5 h-5 bg-gray-300 rounded"></div>
        <div className="w-5 h-5 bg-gray-300 rounded"></div>
      </div>

      {/* Review Text */}
      <div className="space-y-2">
        <div className="w-full h-3 bg-gray-300 rounded"></div>
        <div className="w-5/6 h-3 bg-gray-200 rounded"></div>
        <div className="w-4/6 h-3 bg-gray-200 rounded"></div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center pt-2">
        <div className="w-16 h-6 bg-gray-300 rounded-full"></div>
        <div className="w-20 h-3 bg-gray-200 rounded"></div>
      </div>
    </div>
  );
};

export default ReviewCardSkeleton;