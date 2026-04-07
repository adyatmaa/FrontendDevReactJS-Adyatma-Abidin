import React from "react";
import { Rating } from "react-simple-star-rating";

export const Rates = ({ rating }) => {
  return (
    <div>
      {/* allowFraction memungkinkan bintang tampil 3.8, bukan dibulatkan ke 4 */}
      <Rating initialValue={rating} allowFraction readonly size={25} />
      <span>({rating})</span>
    </div>
  );
};
