import { Star } from "lucide-react";
import React from "react";

export const StarRates = ({ rating }) => {
  const stars = Math.floor(rating);
  return (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i}
          className={i <= stars ? "text-yellow-500" : "text-gray-500"}
          size={14}
          fill="currentColor"
        />
      ))}
    </div>
  );
};
