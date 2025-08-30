import React from "react";
import "./Header.css";
import CartButton from "../Cart/CartButton";

const Header = () => {
  return (
    <div className="header">
      <div className="header-left">DeliveryApp</div>
      <CartButton />
    </div>
  );
};

export default Header;
