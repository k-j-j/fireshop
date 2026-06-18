import { products } from "./data/products";
import { db } from "./firebase";

import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  updateDoc,
  doc
} from "firebase/firestore";

export default function ProductList() {

  const addCart = async (product) => {

    const q = query(
      collection(db, "cart01"),
      where("name", "==", product.name)
    );

    const snapshot = await getDocs(q);

    if (!snapshot.empty) {

      const item = snapshot.docs[0];

      await updateDoc(
        doc(db, "cart01", item.id),
        {
          qty: item.data().qty + 1
        }
      );

    } else {

      await addDoc(
        collection(db, "cart01"),
        {
          name: product.name,
          price: product.price,
          qty: 1
        }
      );

    }
  };

  return (
    <ul>
      {products.map(product => (
        <li key={product.id}>
          <img src={product.image} alt="" />

          <span>{product.name}</span>

          <span>{product.price.toLocaleString()}원</span>

          <button
            onClick={() => addCart(product)}
          >
            🛒
          </button>
        </li>
      ))}
    </ul>
  );
}