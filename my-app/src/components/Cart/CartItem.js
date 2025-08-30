import React from "react";
import { useDispatch } from "react-redux";
import classes from "./CartItem.module.css";
import Footer from "../UI/Footer";
import { cartActions } from "../../store/cartSlice";

const CartItem = (props) => {
  const dispatch = useDispatch();

  const { name, price, quantity, total, id } = props.item;

  const removeItemHandler = () => {
    dispatch(cartActions.removeItemToCart(id));
  };

  const addItemHandler = () => {
    dispatch(
      cartActions.addItemToCart({
        id,
        name,
        price,
      })
    );
  };

  return (
    <>
      <li className={classes.item}>
        <header>
          <div className={classes.name}>{name}</div>
          <div className={classes.price}>
            {`${price.toLocaleString()}원`}
            {" X"}
            <span className={classes.quantity}>{quantity}</span>
          </div>
        </header>
        <main>
          <div className={classes.buttons}>
            <button onClick={addItemHandler}>+</button>
            <button onClick={removeItemHandler}>-</button>
          </div>
        </main>
      </li>
    </>
  );
};

export default CartItem;
