import React from "react";
import classes from "./Card.module.css";

const main = (props) => {
  return (
    <>
      <section
        className={`${classes.card} ${props.className ? props.className : ""}`}
      >
        {props.children}
      </section>
    </>
  );
};

export default main;
