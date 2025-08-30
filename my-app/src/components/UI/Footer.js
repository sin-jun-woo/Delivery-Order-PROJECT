import React from "react";
import classes from "./Footer.module.css";

const Footer = (props) => {
  const { total } = props;

  return (
    <>
      <div className={classes.totalPrice}>
        <div className={classes.allPrice}>전체 금액</div>
        <div className={classes.sumPrice}>
          {total.toLocaleString()}
          {"원"}
        </div>
      </div>
      <div className={classes.totalButton}>
        <button>취소</button>
        <button>결제</button>
      </div>
    </>
  );
};

export default Footer;
