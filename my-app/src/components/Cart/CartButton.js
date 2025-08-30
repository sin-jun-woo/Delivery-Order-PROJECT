import React from "react";
import "./CartButton.css";
import { useDispatch, useSelector } from "react-redux";
import Cart from "./Cart";
import { uiActions } from "../../store/uiSlice";

const CartButton = (props) => {
  const dispatch = useDispatch();
  const cartQuantity = useSelector((state) => state.cart.totalQuantity);
  const isCartOpen = useSelector((state) => state.ui.cartIsVisible);

  const toggleCart = () => {
    dispatch(uiActions.toggle());
  };

  return (
    <div>
      <button className="header-right" onClick={toggleCart}>
        장바구니 <span className="header-count">{cartQuantity || 0}</span>
      </button>
      {isCartOpen && (
        <div className="modal-overlay" onClick={toggleCart}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={toggleCart}>
              ✕
            </button>
            <Cart />
          </div>
        </div>
      )}
    </div>
  );
};

export default CartButton;
