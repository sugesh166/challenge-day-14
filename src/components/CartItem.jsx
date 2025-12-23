import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function CartItem({ item }) {
  const { removeFromCart } = useContext(CartContext);

  return (
    <div className="card">
      <h3>{item.name}</h3>
      <p>₹ {item.price} x {item.qty}</p>
      <button onClick={() => removeFromCart(item.id)}>Remove</button>
    </div>
  );
}
