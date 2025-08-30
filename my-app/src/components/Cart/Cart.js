import React from "react";
import Card from "../UI/Card";
import classes from "./Cart.module.css";
import { useSelector } from "react-redux";
import CartItem from "./CartItem";
import Footer from "../UI/Footer";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const totalAmount = useSelector((state) => state.cart.totalAmount);
  const hasItems = cartItems.length > 0;

  return (
    <Card className={classes.cart}>
      <h2>장바구니</h2>
      {hasItems && (
        <ul>
          {cartItems.map((item) => (
            <CartItem
              key={item.id}
              item={{
                id: item.id,
                name: item.name,
                quantity: item.quantity,
                price: item.price,
              }}
            />
          ))}
        </ul>
      )}
      {!hasItems && <p className={classes.empty}>장바구니가 비었습니다.</p>}
      {hasItems && <Footer total={totalAmount} />}
    </Card>
  );
};

export default Cart;
