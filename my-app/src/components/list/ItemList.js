import React from "react";
import classes from "./ItemList.module.css";
import ListProduct from "./ListProduct";

const itemList_Dummy = [
  {
    id: 1,
    name: "피자",
    price: 20000,
    counter: 1,
  },
  {
    id: 2,
    name: "김치찌개",
    price: 9000,
    counter: 1,
  },
  {
    id: 3,
    name: "자장면",
    price: 6500,
    counter: 1,
  },
  {
    id: 4,
    name: "삼겹살",
    price: 14000,
    counter: 1,
  },
  {
    id: 5,
    name: "치킨",
    price: 25000,
    counter: 1,
  },
];

const ItemList = (props) => {
  return (
    <section className={classes.itemList}>
      <ul>
        {itemList_Dummy.map((list) => (
          <ListProduct
            key={list.id}
            id={list.id}
            name={list.name}
            price={list.price}
            counter={list.counter}
          />
        ))}
      </ul>
    </section>
  );
};

export default ItemList;
