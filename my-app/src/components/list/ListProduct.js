import React, { useState } from "react";
import classes from "./ListProduct.module.css";
import Card from "../UI/Card";
import { useDispatch } from "react-redux";
import { cartActions } from "../../store/cartSlice";

const ListProduct = (props) => {
  const dispatch = useDispatch();

  const { name, price, id } = props;
  const [amount, setAmount] = useState("1");
  const [amountIsValid, setAmountIsValid] = useState(true);

  const amountChangeHandler = (event) => {
    setAmount(event.target.value);
  };

  const addToCartItem = (event) => {
    event.preventDefault();

    const enteredAmountNumber = +amount;

    if (
      amount.trim().length === 0 ||
      enteredAmountNumber < 1 ||
      enteredAmountNumber > 10
    ) {
      setAmountIsValid(false);
      return;
    }
    dispatch(
      cartActions.addItemToCart({
        id,
        name,
        price,
        amount: enteredAmountNumber,
      })
    );

    setAmount("1");
    setAmountIsValid(true);
  };

  return (
    <li className={classes.item}>
      <Card>
        <header className={classes.header}>
          <div className={classes.name}>{name}</div>
          <form className={classes.counter} onSubmit={addToCartItem}>
            <div className={classes.counterNumber}>
              <label htmlFor={`amount_${id}`}>수량</label>
              <input
                id={`amount_${id}`}
                type="number"
                min="1"
                max="10"
                step="1"
                value={amount}
                onChange={amountChangeHandler}
              />
            </div>
            <button className={classes.action}>추가하기</button>
            {!amountIsValid && <p>1에서 10 사이의 수량을 입력해주세요.</p>}
          </form>
        </header>
        <div className={classes.price}>{`${price.toLocaleString()}원`}</div>
      </Card>
    </li>
  );
};

export default ListProduct;
