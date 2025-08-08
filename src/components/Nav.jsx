import React from "react";
import { Link } from "react-router-dom";
import CartStatus from "./CartStatus";
export default function Nav() {
  return (
    <nav>
      <div className="logo">Shopping Cart</div>
      <div className="links">
        <Link to="/" className="nav-link">
          Product Listing
        </Link>
        <Link to="/cart" className="nav-link">
         Cart<CartStatus/>
        </Link>
        {/* <Link to="/review" className="nav-link">Review</Link> */}
        {/* Your routes can go here */}
      </div>
    </nav>
  );
}
