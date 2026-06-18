// Cart.jsx

import { useEffect, useState } from "react";

import { db } from "./firebase";

import {
  collection,
  onSnapshot,
  updateDoc,
  deleteDoc,
  doc
} from "firebase/firestore";

export default function Cart() {

  const [cart, setCart] = useState([]);

  useEffect(() => {

    const unsubscribe = onSnapshot(
      collection(db, "cart01"),
      (snapshot) => {

        const items = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        setCart(items);
      }
    );

    return () => unsubscribe();

  }, []);

  const plusQty = async (item) => {

    await updateDoc(
      doc(db, "cart01", item.id),
      {
        qty: item.qty + 1
      }
    );
  };

  const minusQty = async (item) => {

    if (item.qty <= 1) {

      await deleteDoc(
        doc(db, "cart01", item.id)
      );

      return;
    }

    await updateDoc(
      doc(db, "cart01", item.id),
      {
        qty: item.qty - 1
      }
    );
  };

  const removeItem = async (id) => {

    await deleteDoc(
      doc(db, "cart01", id)
    );
  };

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.qty,
    0
  );

  return (
    <div id="cart">

      <h3>장바구니</h3>

      {cart.map(item => (

        <div
          key={item.id}
          className="cart-item"
        >
          <div>{item.name}</div>

          <div>
            {item.price.toLocaleString()}원
          </div>

          <div>

            <button
              onClick={() => minusQty(item)}
            >
              -
            </button>

            <span>
              {item.qty}
            </span>

            <button
              onClick={() => plusQty(item)}
            >
              +
            </button>

            <button
              className="delBtn"
              onClick={() =>
                removeItem(item.id)
              }
            >
              삭제
            </button>

          </div>

        </div>

      ))}

      <hr />

      <h3>
        총금액 :
        {total.toLocaleString()}원
      </h3>

    </div>
  );
}