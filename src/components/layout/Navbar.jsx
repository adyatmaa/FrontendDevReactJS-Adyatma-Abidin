import React from "react";
import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <Link to={`/`}>
      <h1 className="font-bold text-2xl">Restaurant</h1>
    </Link>
  );
};
